/* =========================================================
   une-live.js · Rastreo de unidades estilo UNE Obregón (IMTES)
   Soporta:
   1) Feed JSON directo con la estructura oficial de IMTES
      (latitude, longitude, cape, code, group_id: "O0102".."O1702", inactive_reason)
   2) Pegado directo de respuesta DevTools (ej. respuesta de "0300" o "O300")
   3) Simulación realista sobre la polilínea oficial cuando no hay feed CORS
   ========================================================= */
(() => {
  'use strict';

  class UNELiveTracker {
    constructor(map, routes) {
      this.map = map;
      this.routes = routes;
      this.layer = L.layerGroup().addTo(map);
      this.activeRouteId = null;
      this.liveSnapshots = {}; // { 'O300': [ ...objetos JSON de UNE... ] }
      this.simTimer = null;
      this.simProgress = {};
      this.mode = 'sim'; // 'live' | 'sim'
    }

    /* Empareja cualquier group_id oficial (ej. O0102, O101, O300, O1702) con la línea */
    matchesRoute(gid, route) {
      const code = String(gid || '').toUpperCase().trim();
      if (Array.isArray(route.groupIds) && route.groupIds.includes(code)) return true;
      const m = code.match(/^O0?(\d{1,2})\d{2}$/);
      return m ? Number(m[1]) === route.num : false;
    }

    /* Carga el arreglo JSON crudo copiado de Network -> O300 / 0300 */
    ingestIMTESPayload(payloadArray) {
      if (!Array.isArray(payloadArray)) return 0;
      let count = 0;
      payloadArray.forEach(u => {
        if (!u || typeof u.latitude !== 'number' || typeof u.longitude !== 'number') return;
        const gid = String(u.group_id || '').toUpperCase().trim();
        if (!gid) return;
        if (!this.liveSnapshots[gid]) this.liveSnapshots[gid] = [];
        const idx = this.liveSnapshots[gid].findIndex(x => x.id === u.id || x.code === u.code);
        if (idx >= 0) this.liveSnapshots[gid][idx] = u;
        else this.liveSnapshots[gid].push(u);
        count++;
      });
      if (count > 0) {
        this.mode = 'live';
        this.render();
      }
      return count;
    }

    setActiveRoute(routeId) {
      this.activeRouteId = routeId;
      this.stopSim();
      this.render();
      if (routeId && this.mode === 'sim') this.startSim();
    }

    /* Dibuja el marcador rojo estilo UNE con flecha negra de rumbo (cape) */
    createBusIcon(headingDeg = 0, active = true) {
      const bg = active ? '#e5391f' : '#64748b';
      return L.divIcon({
        className: '',
        iconSize: [34, 46],
        iconAnchor: [17, 34],
        html: `
          <div style="position:relative;width:34px;height:46px;display:flex;flex-direction:column;align-items:center;">
            <div style="width:18px;height:18px;border-radius:50%;background:#111827;color:#fff;
                        display:grid;place-items:center;font-size:10px;margin-bottom:2px;
                        transform:rotate(${headingDeg}deg);box-shadow:0 2px 6px rgba(0,0,0,.35);">▲</div>
            <div style="width:30px;height:30px;border-radius:50%;background:${bg};color:#fff;
                        border:2.5px solid #fff;display:grid;place-items:center;font-size:14px;
                        box-shadow:0 3px 10px rgba(0,0,0,.3);">🚌</div>
          </div>`
      });
    }

    render() {
      this.layer.clearLayers();
      if (!this.activeRouteId) return;
      const route = this.routes.find(r => r.id === this.activeRouteId);
      if (!route) return;

      const realUnits = Object.entries(this.liveSnapshots)
        .filter(([gid]) => this.matchesRoute(gid, route))
        .flatMap(([, list]) => list);

      if (realUnits.length) {
        realUnits.forEach(u => {
          const isOut = Boolean(u.disabled || u.inactive_reason);
          const heading = Number(u.cape ?? u.raw_data?.direct ?? 0);
          const speed = u.raw_data?.speed
            ? `${u.raw_data.speed} km/h`
            : (u.speed !== '--' && u.speed !== undefined ? `${u.speed} km/h` : 'Detenido');
          const status = isOut ? `⚠️ ${u.inactive_reason || 'Fuera de ruta'}` : '🟢 En servicio';

          L.marker([u.latitude, u.longitude], { icon: this.createBusIcon(heading, !isOut) })
            .bindPopup(`
              <b>${route.name.split(' · ')[0]} · Unidad ${u.code || u.id}</b><br>
              Estado: ${status}<br>
              Velocidad: ${speed}<br>
              Rumbo: ${heading}°
            `)
            .addTo(this.layer);
        });
        return;
      }

      /* Respaldo: 2 unidades estimadas circulando sobre la polilínea oficial */
      const raw = route.officialPath || route.path;
      const pts = Array.isArray(raw[0]?.[0]) ? raw[0] : raw;
      if (!pts || pts.length < 2) return;
      if (!this.simProgress[route.id]) this.simProgress[route.id] = [0.22, 0.68];

      this.simProgress[route.id].forEach((t, idx) => {
        const pos = this.interpolate(pts, t);
        L.marker([pos.lat, pos.lng], { icon: this.createBusIcon(pos.bearing, true) })
          .bindPopup(`
            <b>${route.name.split(' · ')[0]} · Unidad ${route.groupIds?.[0] || 'UNE'}-${idx + 1} (Estimada)</b><br>
            Horario oficial: ${route.hours}<br>
            <small>Usa "Cargar JSON GPS de UNE" para ver unidades reales.</small>
          `)
          .addTo(this.layer);
      });
    }

    interpolate(pts, ratio) {
      const i = Math.min(Math.floor(ratio * (pts.length - 1)), pts.length - 2);
      const localT = (ratio * (pts.length - 1)) - i;
      const a = pts[i], b = pts[i + 1];
      const lat = a[0] + (b[0] - a[0]) * localT;
      const lng = a[1] + (b[1] - a[1]) * localT;
      const bearing = Math.round((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 360) % 360);
      return { lat, lng, bearing };
    }

    startSim() {
      this.simTimer = setInterval(() => {
        if (!this.activeRouteId) return;
        const arr = this.simProgress[this.activeRouteId] || [0.2, 0.7];
        this.simProgress[this.activeRouteId] = arr.map(v => (v + 0.008) % 1);
        this.render();
      }, 2500);
    }

    stopSim() {
      if (this.simTimer) { clearInterval(this.simTimer); this.simTimer = null; }
    }
  }

  window.UNELiveTracker = UNELiveTracker;
})();