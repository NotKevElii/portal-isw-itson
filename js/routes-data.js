/* =========================================================
   routes-data.js · Datos oficiales IMTES / UNE Ciudad Obregón
   Incluye las polilíneas oficiales extraídas de movilidadytransporte.sonora.gob.mx
   Se carga ANTES de une-live.js y paths.js.
   ========================================================= */
(() => {
  'use strict';

  const ITSON = { lat: 27.4926, lng: -109.9708, name: 'ITSON Campus Náinari' };
  window.ITSON_DEST = ITSON;
  window.IMTES_LIVE_URL = 'https://movilidadytransporte.sonora.gob.mx/rutas/ubica-tu-camion';

  /* ---------- Decodificador oficial Google Encoded Polyline (precisión 1e-5) ---------- */
  function decodePolyline(str) {
    if (!str) return [];
    let index = 0, lat = 0, lng = 0;
    const coords = [];
    while (index < str.length) {
      let shift = 0, result = 0, byte;
      do {
        byte = str.charCodeAt(index++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);
      lat += (result & 1) ? ~(result >> 1) : (result >> 1);

      shift = 0; result = 0;
      do {
        byte = str.charCodeAt(index++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);
      lng += (result & 1) ? ~(result >> 1) : (result >> 1);

      coords.push([lat * 1e-5, lng * 1e-5]);
    }
    return coords;
  }

  /* ---------- Polilíneas oficiales del servidor IMTES (id_city = 2 · Obregón) ---------- */
  const OFFICIAL_POLYLINES = {
    O0102: "}uvfDz{`~S?uE{w@@?ikBu{BC@_YMkBmBuICqAVo^CeUyAS_AD{@`@{D?k]DB{_@@kTA}ZJcDCkHiHxEwWdPyBxABi^eFYwHD@aKeB@ApGfK?vF?CfFdEC@nBfGCHfAKb@EdKrH}EzLaIBjHMpCBrN?z`@A``@vc@Ir@AnBHBzh@Hf@E|IBz@b@fBhAvEJ~BC~P?pNbXCfyA@lHCAz_@@xs@BfJ~IE~YAvQB@hf@C|a@CpEFzHCtIeJGcJBInR@zP@~X?pO|S?r@DFtZ?xU}LD_DABzZ@fL?p@^lELbBsDu@mAOoH?_E?BgFFaB?sQ_A{IBgS@uPSk@oBuBg@y@CaADoAV]Eg@]Ua@FOTwA@DiJ_KC_LDgIAWk@GcAYkBL_Al@s@xAi@j@]Xg@Z_ATkBl@iAv@g@bBKlBm@fA{@bAiCx@{Cx@cBfAsAxDkCb@w@BiAo@cAgAUeBL{D|@yDn@}BRmAFzCwNdC}LlBCVHdODxT@vCEAyJKgPCyn@@eFhVBAqF",
    O101:  "g__gDz_w}SEmG{KAyHBDfGlUC?~D?jFBfRKvXCRCHALDFJDfBA|I?F@Dn@@p@ARB`@?vF?lB@r@?|AEvMCP?b@E`HbKEDWFwAB_BAs@Eu@Ck@CWVGR?NXPjAHh@@|@?f@E\\I\\G`@Cb@NDdBD|KCpDCBh@@vJ?vG@jT?|L?xAEzC?lBAfI`BAvDE~A?lP@zBBA`E@lG@rH@X|D@|CEjNDdXEfL@fTAjXDfLE@dG?~B?xk@Bze@FVxAAfD?~F@rP@pU?@D?pBBrSEJUD}K@iH?AdMB|EAlBBrBAjFAdL@fG@bCHhNaEAiV@gPFS?KvAg@tBiAjFoCzMQf@Sb@QZKR@\\HPPFPEJGBS?c@HUJSVIbAM|Ce@tAQjHsAd@Ab@Lh@`@Pv@Cd@Gh@UP{@h@k@d@UPi@`@YT_@`@[`@O\\Wb@Qd@Of@_@bAWp@Or@Wx@OXk@^o@Zm@TcAVo@By@RWNY^Ub@Ml@Ij@CRMr@KXY\\YVg@RmAl@[`@Ob@EZ?j@Hd@BTL|@Jp@BPFLLPHDNFdB?jD@rN@hH??T?h@?l@?nFZ@^@T?R?LADBHFFDDFDH?`AAv@FRJb@NTfCrCBR@jCAlDAtNAhDC|D?v@Jf@NrATlBH|ADn@C`A?lDB`EAzB?pAAxB@~ABPnCCpA@tFFjABxAXdAPl@NVDK{B_@yD@]CoB?oD?oPAgL?_@\\?nE@nH?ZALO?g@@qD@iDAkV?mM?SCM?QEMEGKEQ?O@c@AmA?gH?qCAkBA?kBAaB?kBEaIBaG@_D@{D?gSCcR~IBlJ?T@?oK?qBCc[?{XB_TEqFgAAcH?m@?gX@eQAOECk@?{D@qIEa]@uUCW?iE?i@?qAD}XAa@]CcBD{PFmS?iS@{TAsXAeMCIUCy@?uHAeDa@BwEA{L?oJF?aA@uFBgG?gA@oAAuC?uB?gAAcB?iB?mC@yCCoB?oCBkACkQCOgGCuL@CG?WH_@Fa@@_@Dc@Cg@Gq@Kq@Mw@GMOC[BKFCD?F@H?N@VFdDIvCg@@QAqC?_ABoBE@W@eBBaBDkA@wF@o@@k@@oA?gA?w@?s@Aw@@s@A{A@mBAoA?k@AOBk@@e@Aa@AMIKKEwA?kIGC?MGIMASCa@?}@BqP?sM?}PAcC",
    O201:  "q|mfDdw_~S{F?wD@{A?{D?q@EgDuAyDqAkBHgB?{A?{ACkBAgC@wEAgEBqDBmE?wBFkCAsE?eF?wD?kCJcCBwCCgD?eCCkD?wD?eCIqC@cDC_E?qDA?cC?}DEqG?sE?yCmBA}BAcB?_B?uBAgB@iBAiBBsA?cBBcB@aB?iBAkB?oB?{A?cB?uBAyB@_D?aD?kD?{C?eD?aD?uC?gC?aD?gC?mAA@oB?gDAwCiCFgC@{C?mC?{CB}CAgE?sEBaDAiB?cDAcB??uB?yB_DB}ABaDCaE@uE?sD?uF?C`C?hB?`FBbEA`EBfEC~D@~D?fEAdE?dE?~D?fE?`EBpJ@xEC~E@hFAlF?lE?|E?dF?zE@zEAbF?tE@|ECjF`A@~CBtDAxC?hDA`@@LNT\\@b@YvAu@xCqAbHoAdH^j@lAO|ASfCWpB[tAa@~@Qp@G^@ZSJ]Ek@SKA_A^Dl@Rr@Pb@l@t@x@jAx@bBBvAB@`CArBCrDBvCAnC?vC?vD@|CBrC_@~@w@nBc@nAg@A{E?uD@aDAoCByCAmD?gC@oC@SaAY}BGw@Pk@h@a@bAg@v@e@j@y@XcAH{@XeAv@y@fBWrB_@zAcAx@cBp@cCp@oBr@oA~@_A`Aw@fA_Ax@u@F}AGYs@s@}@Q}@JoCn@wDn@iFj@Y_@VgAv@wDt@{Dz@yD|@oFBs@uBC_C?aDAmD@{CAwAA@_B?gDAkD?{E?qF?cF?uE?uE?}E?oF?{E?qE?iE?}E?mE?qE?aD?eF?{D?yD?_E?gE?yD?uD@sD?{D?wE?yD?{D?uAz@?|@AzA?tD?bD?nFClE?zE?xADtB?|@?Ax@?lDzAApD@pDE~C?`D?hC?pE?|D?dD?hA@A|BBzD?fBrD?rB?lD?rC?|D@fEA`E@bE?bE?nD?bC?|DArB?lB@dB?fB?`BArDApE?|E?hEAxB@bB@?fEA|ABhD@lB?|E?bDAjC?pC?hC?xEjA@@oCByD?yHxC@zCB~C?jC?jCDrD@nD?bCBbD?dDBbC?vCKvC@hC?lCAlC?bD?vBErBAbB@vB?pC?vC@lC?jBA~B?fD?xC?jB@dBn@jBj@jCv@z@HlAAbC?zC?rB@jB?|BAAK",
    O300:  "cqofD|e{}S?`D?dDHl@d@@vA?vF?`FAjIBBxECpJGjMpQGHrLAdOcWEuF?qG@qEBwBBgMAsEAwIBqMAiIDiIC}L?}N?}LAgMAwO@iZ@_\\BcJ?{JBm@tAs@x@k@h@_An@_CBsHA_JCsM@eGHGbB?`FBbLAtO@nQ?nQC`OgE@wMAA|A@vPAvGAjIBpIAh`@?zLIfAeA~E}BtKsApGn@Dd@EfAKhEo@hEy@rB[l@Dd@X^l@Fh@I|@[XcBlAaBlAcAjAk@nAe@dBi@pBSt@k@t@_Ad@mA`@kAPu@Li@V[b@a@~@M`AM~@]p@c@\\mAf@o@d@]d@Mf@BfATlAHn@Ul@]`@qA@kV@c@hBg@xAg@dBc@zAY|@[x@c@~@{@jAq@r@m@l@s@^eAb@cC|@uFlBgDdAkAd@_Ad@q@h@i@r@k@|@c@z@a@bAcAjCs@dBeEnK_BtDoChHaAbC_AfCiCjG`@Zr@RLBI|AOxCOdEGbFxCFN^fA|Bv@|@JNA^Yh@yAnBw@dAQUu@q@Te@LWuAyA_DsCyCeC_Au@bBqE~@cCtCeHh@uAf@kApCiHDO[KyA@qQI\\iI?]rU?pABbACv@sBrC_HdDoIlCgGbAkAh@_@vAs@jC{@pE}A~FqBh@W\\ONKXU^]p@q@\\c@Zc@\\o@\\y@Ti@v@qCd@yAh@gBVy@FUXEpAA~@?tC@fE@vC?nCAPYT]JQHQ@GOw@MaAGw@Be@Rc@Z]b@[TIf@SRKROTYN[Lg@LeAH_@J[P]PWZYRId@G`@E`@G\\IZKXKPGXM`@UROLSLOLYXgA`@yAX_ANk@LWZm@Za@`@a@\\[b@[j@c@t@i@^WTUHWFc@Cg@Me@W]a@Wc@Em@?uAVwAZ_@HaCb@}@Lq@H}ARc@@OCMW@i@fAmF`ByH`AuEPuAFaB@iG@sG@sF?{GCiI?eDAkQ@{R@}Fq@UaCByF?DiZGg~@AqAzGB~HAzCBbF?bEBtOCjG?dEBnFC|DBd@Dl@KVQTa@p@aBn@wAbAA|T?d\\ElZ?bMCvM?~K@nH@lS@|IC`EBlCC`HBtH?~N?xK@|B@`LA`G@~WBEcSGaJgQDCyVC{G}F?aL?sDA}@?@}FAsA@k@g@@@BAV",
    O401:  "gqofDxba~SkE?wD?wD@kBBEjJ@nJEpGArB}B@uDA}A@CcE@cEAsDDoDC{FAwBCsGBeG?eJ_GAoBCsGGCjB@jHAjKB|EC`H?hJ@bJcC?_ACkHAeH@cK@eBVeF?kH?wABi@WNg@@qMkBC?rGCpBLbBx@nBDfEC~G@rHaC?iDCcEAkEAgE?iEBqEC_EBwDCcAA[M}@g@_B_BqBqBAsEAmHBoCoC?oCD_Cj@wCBA}D?oD?uCCiHoC?kC?qCAyB?eCmAaBgAyA{A}A{AA}D?oFaCByECeC@wCByBAeD?kB?}D@yA?@cFCeE@_E@aE?eE@eEAcE?aEA_E?iE@aE?mE?qBuCCsB?sC@sBA@sBA}AhGA|FG@jEAnF?`ECdEDdEA`EC`E@dE?dE@hE?zD?fE@nEfC?tCClGCvGAbFF`FAAbC?|EBzEnAbAxApAzBxAnClA~B@lC?nC?`C?@hHzCClC?lCAjCB?zCChGAfDAbE@tE?vBpBnB~A`BdAn@^HbA?tD@`ECnE?dE?nE?bEBhE?fDAhC??sE?sIEaGTYl@UbEEhEBlECjBUxDDjDAxE@|CAbD@zDAjBACeEAkD?gDAeE@}GA}EAgE@kD@qE@cElC@|B?|C@bEA@hD?zBAhDAxCAdDDpD@~CAlCAjDD|D?vB?nBB~C|CAlGAD_GA_E@aE@kECqGvDChE@hDClB@?Q",
    O501:  "m{xfDn_x}StD?rEEFbLAtNmK?iIEqLEyIOeI@Jnj@@lGC|EuGEyCHcDCsA?@nGBpDvEBlD?IxJB~GvL@fLGvG?hGA`HAvK?CnGfL@xKAfIC|H@lK?AxGChEWf@s@SwHCmHDcIGwKAwLFAjG?rG?xEDzFAhF?~FdGB@zEhG?vK@xKDjMID~K?jE@`EA`H@`BbD@lCEhC?dDBxB?DeEnBDlBCfB@lBBhBAfB@hBAhB?pB@hAApEApE@jB?fE?bHApH?vBAnE?lBAlB?AvJA~RlAD@{HAiIrAAlABhA?nA@vC?xCDtC@vA?`CB|BAdBD|C?bBDzB?n@AjEIhCAnCCdC?xAAlB@xB@|BIzA?rBAfB@tDAzA?|A?`B?`B?jAD~DCxHHrJbDkBbIiCxK|Aj@zAj@xAd@nAb@pA`@nA_FfAkEl@_Cp@oCh@wBA{Bi@@?oB?eB@{HC}D?eECuEIeEcBCoB?aBDcBAoBAiB@{A?uA@oBCChD?pC?rD@nE@vBCpA?fCAzBcBA_BAyA?cBA}@@iBA}A@}AA}AA}B@aC?oBB{B?yBFiCAaB?yA?cB@e@AqA?y@@eCDsBBuAB_AAcBEgA?wAAwB?}A?aCA_CAsACmABiAAmA?qACgAAmA?iA?qA?gACqA@wA?}AToB?gBAoB?oB?eB@aBAkBBaBEaBFaBA}AAgB@mBAiBAaB@eB?qB?iA?iBAkBBoB?eBAmB@iB?mB@gBAsB?eB?{A?cB@gC?kC?oC@eFAyF?uGCgG@wCA}B@wDBwA?eCAwBAwF?oDBmEAmEF@iBB_B@cBA}AAyA@gBEeBB{AEgBB}AAcB@aB@mBAoB?wB@uBpEBlE?lDBnFABeC?uB?qFAoF@yE?gEAqA?mGkCBsCAeCDgFCgD?gF@sD?yEAgE@?eCCcC?}BBmBEiCAuBxKErGDlGCzG@`LEBiG@{BC_D?sN@uB?{G?kB@gC@aE?cEpDDzDEbEAlDFhG?|FBzF@zA?fDErA??Mq@Bi@IgD@wAEaDDsAAgE@qCCiDAaF?oC?aECsDCmFD{DCEaEFoDDwEAoFAkFBmEAgFB{D?}A",
    O502:  "m{xfDp_x}SnD?~BA`B??dECxEAnEEdC@bEzEBrD?hD@jD@jB?xD@lDAlCDbDAzC@bEBBtEEfEHtCCjCCfCq@C]QcD@sBBuCCoABwC?aBI_DBqCCoD?qC@qEAyDCCxGDvEEbD@zD@nD?hEErEBxBBxCEhC@dFuE@cE@{CAgC?_CCkCBgC?iCA{EBaE?@fG?zGAhG`FA|DArE@rE@rDA`F@`D?|FACpF?|CAvDBvCF`@CnEApF@`GhGA@fFnCEzBBvD@bFI~DBtECpFDtE?DjE?rECfE?`EBxDCnEdDEpC@bC@hDCzB?AaEtB@hB?hBBnBCdBBhBCfBBpBCnBBdACnB?bB?dB?hB@nBAdBA`BBbBC`BB~A@bBCdB@hBAlB?lBAdB?nB@jB??zD?rD?fHA|IjA@@oDBmCCiD?_DrA?xCDrCBxC?|CDzCA`CD`C?vF@hBB`D@hBErBIhC?jCAhC@lC?vD?tBEvA?xBCbCBvC?`B?pAA`B@jBBx@?lBCxA@~A@dBA?eG@iE@eFCaD@wE?aBjBDtAA`BAdB?lB?dBChBFhBAdB?BxDBvE?`EBbEA|EBfECjBj@BBrBm@tBm@lCo@lCkAdEcAfEuAe@oAc@uAg@}Ag@uAi@t@yCtAyFt@uCv@eDs@QkAg@yAk@yA]_Bk@gBDoB?yA@}A?iBA_A@eB?aBCoA@eBAwC@aCCyB@yA?sBFyDEqC?mC@uC?wB@yBHaBDaDCkBEcD?sEAcCA}C@yCCyCAsCCkFE{A@{AXoBAgBAsBAiBDgBAcBAiBBeBA_B?_BBaB?eBAkB?iB?eBAeB?uB?aA@mB?gB?mB?kB@gB?kB@iBCoB@qB@_BC{ADgB?iC?kCAcDAcGBgEC_D?oB?mG?wGA_DBeBCwC@qB@iF?sD?{E?_E?@{AAgBAaB@yA?eB@aBA_BAeB?aE@eE@{E?kFpD@`F?fFC~D@AwFAoFBqEFg@CqCCwD?}CBsFzD?lEAfEBvEEjD@zC?pDBpC@vDAzB?VZLf@ZNTKH[@}ECyD?eE{DDwEBwC?}C@@{BAmCyD?cC@uD?eF?gE?_FAqECgE@{C?iGA{FB{CCsIBeJB}D?BoFCiCBmDC{A}CEoC@sAC@iD?sD?{A|C?tA@pCAzA@bE??{AA{AAmDB}AA}GAgLHcI?}IjE@`HB`J@~H?pFB@qF@mE@uG?cF",
    O601:  "ofxfD|_~}S|FAbE@|EAvDA`FCzEBbGA@aBTuAt@cB_@m@i@e@AqBAcG?_GBwAh@yEDsAAeE?kE?mECgF?{G?_FAqEAkG?wD?_D?}C@iALa@bABnB?dCAxB@dBCfCAjD?jCBjCA@aB?oBCaB?aBC{Bx@CrA@pBAxBAtCErBDnCAByFE{H@kFjDF|D?vI?jBArBChAQv@y@|@q@h@On@Jh@h@hA|@`C~BxA`Bx@zARbBFzCJdHAhM_PBD^`PC@iFJuFXUtBFrB]hCm@pE@j@Vt@]`CJbDl@tDJlI?pD@f@Ar@Vd@OBs@Ss@C{JBiDBsBGwC_@cDAu@MY]IkB}AyBaAiC[a@Ga@BOd@RVVBRSp@EpANvBr@|AtAVn@Xf@f@vBF|CGjFDfE@xBAjC_@fATn@VBb@ShA?j@Dr@`@f@|@lCjGrAjCwH?a@TCvGeDCiDCkE?cD?eD?_AZcADkDDyD@oEAsBv@}AXy@CiBEFzL?vE?bECvDB`EAbC?zFBzDD`AV|A@xD?|F?nEBrE@jA[d@E|@C|A?nBG`DKfEA`@u@~@CbACtC?zD@tHAnG@nFBtCCzEBvF@pEAjE?~E@jGCbF?fFBvD?|CAdECrCDvAPp@\\`ANvA@`B@hA?pC?bC?|B?lDBdEAbD?hC@zCCfDAlGmB?wA?}C?kB@wA?qAAwC@oB?wA@uA@qACwADuA@@{A?}D@cBNaCDy@@}@AoBCiCAaF?oD?wBAuCA}BAY_BBwA?iBFs@~@aB~BcB~BuAlBgAgAq@o@}A?qB@}@@qB\\kATwBBuA?aB@eB?iB?_B?{B?kC?aABcD?AzD?zD@`E@bFCzAiA?wCEcEC_D?aC?sC?sD@qDAqDCkC@kD@eD@sD?gC@i@@Gz@g@hCo@nCgAdFaApEk@~C[h@_@n@Eh@LTXDXSB]Ai@Xs@RwAj@gCv@kE~@uEr@sDRyAHg@_BAwC?qA?yA?qDG}CBsDAcDDm@?}BA_D@{@@@sAAcC?_FA_F?{E?}E@aF@sEAkF_AAmB@}BAcC?gC?sC@oBCCQ@cA?cC@}E?eFqA@_BBqD?}CCqC?aD@}C?cDAuBBiCCmCA{C@eE@oD@_EA{DCuC?u@GA\\nBGxBAxDBfC?zB?rAAdB?AiAAeGAkF@gF?oE@aG?kE?qE@}FCuD?{D@kE?sF?qG?kE?aGAcF@yB~@mBZk@j@Uh@?zBrAbAt@dBjAv@h@Fe@@sBC{F@aHCgGqB@yC?oA@gAAuA?{A?yA?_BA{A@_B@{AAA}ABuE@uBDkEAaGBcFEmH@oEzA?xAA|A?|A@xA?bBA|ACzA@tAApBBBoA?yCBwB~@AzAAvA?vACvA@vA??`B?`G~ABlBAzFCjDApDAnCA~B@pD?jEDCvAApDAbC@|DAxH@bGFbHhC?jDCdD?|D@hEAlD@pEC`F?`FBzEAxD@?pB?|H?lHJZExEA~FAlFlG?kEA",
    O600:  "mfxfDb_~}SyABc@AeCA?qBAcF@_E?mEBsPCqD_GCoC@eL@aL?mZCG[?cE@mP@cSe@E{ECsBAoY?aFJSGEu@BcHKMoADwC?}B@kBBU@IDKDGF?Z?d@CTAJGBAJ@jA@xB?@APS@m@@}E?}E@aKEM?M?AzA@pE?|ECvW@nI~DAlVApB@AhC?fABvHGHY?qAAcBBa@B[DI@MBSFQHQNc@b@c@x@Ub@Uf@Q\\O\\]|@?t@@|F?v[@bd@?`]@tLI?y@@ePAm@Co@AYAEFBJR@Z?xCBzL@~GE`JBbE?dRA`LE?l@@`BAvE?tA?xC@l@HNLJnK@tK??bFBxZ@vS~IAb`@@b@RRd@Cl@cFjVa@xAQh@SRIXA^RPTALWH]D]J]Fa@TwApBoJlBkKRiApKAzKBbOAvSBrFAAgQ?_I`A@~CClQCfG?bEq@x@CrECvBtB`AhAb@\\dA`@XFjCFzGE@tFAtB@zBAvAO~AElAAn@@dH@j@vF@rDCzVAtBA?wIAkHP]HWHcAAaCG{^P{@Rm@@sA@kb@AmCAu^?yA@qc@AkKCeA?iA?iF?y@LeDFqB@q@?kG?oOCuCUsAM_BCcCCwOA}T?iKX@z@A~@?j@AbA]r@[n@OjAA~DCr@?xAAbDCx@GhBUnBGzFBdGArDBN?b@@?O?UAi@@}@?w@UAA`@?Z@XAP?X@l@Y@eAAwK?aI?[Fg@D_ALw@FaADWA_F@y@A_D?e@Ae@H??q@^WNe@PUF}@?m@C_@ESKGQIm@AcACeHFaF?a@Di@Bm@?i@Bi@@_@ZGj@Cr@@`ACdA[xA_@nAKlBAj@BVJ\\JVEPOp@CjA@|ATdCd@vA@|B?nKAt@@t@B`@JZMHa@OQSGU?QL??W@c@?sC?kC?wD?kC?yAKiAUgCWcACUG_@UYEWJQT[BmBCwA?k@Ls@Vy@Vc@J_B@y@CQSMu@@eAAuAGq@AmCI_@Oq@Ws@_@e@cAgAuBwBu@u@u@w@k@g@]Q_@C_@Da@JWJk@Vq@\\i@VWB{B?{A?gRDqACKA?\\?rCBdR?b@MJm@BgDAgABaMDU?KPCx@ChDAl@?X?`A?t@?d@GN_@@y@@qDAw@?mGFaMBg@?YHIHGTCt@?|CBzn@?zC@dJ?f@Uj@KPGNATAf@Eh@A`A?jCCpJBxO@rEsE?qXAoN@",
    O700:  "y|mfDpf~}ScUK@q[AyH_P?yH?}B@DtBE~GHXFz@DL\\\\`DBAnHAzJwAAoF@mZ?y]@i^AqRFe_@Aug@Ayi@?qI@qv@HyB?@zGA~O@fKB`g@?pTBzXC~m@IjBK`AWhBcF`Vo@~AYt@@j@`@BXa@J{@XYfBWrDg@fF}@hASd@Ih@@NKLWCa@IKIKAcA\\?`Bj@LJZb@x@|@hAl@f@@jC@@rDC~KDfIEtHB`DqAlDi@pAoEA}J?oVBOSOw@Is@Is@M_ALg@Te@p@m@pAo@XQh@cAZ_Cp@oAj@e@jAMdBYb@MpAy@Zi@ZcAn@uBh@_BZo@v@kAdA{@xAiAnAkAJ[?c@As@_@o@u@Y}ABmAZ{Cj@kBZwCVm@JOEWGDk@hDcQnAyGFcAFqb@Ku{@?eA@oJGss@@oEAsDpHBdj@EfOD~@BzA?pH@lDEpl@E~r@Bp_@Ix_A?zSEBwQ?cCcDCAmNfV@`D?BfO@jIEbKd@@hA?lRF@Y",
    O801:  "ihxfDv_~}SRAV?R?d@@f@?l@@f@?^?JBLDFX@p@@j@F`@CP?f@?j@?r@Ar@AZAJ?l@@h@Bn@@f@AJBRCZAn@?p@Av@@~@?~@@`A@z@@|@?x@C~@?~@?|@@~@@z@Aj@AT?N@P@h@@h@@j@@j@Aj@?r@@t@Av@Av@?r@Ap@@b@?LERRXPAXBd@Al@Ar@Ar@?t@?t@?v@?z@?z@?r@?n@?r@?t@?n@@d@Ab@?h@@d@@b@?d@@b@?^?X@VAb@?`@?LBNATCZ?T@Z?d@BP@X?X?d@?d@?p@Ct@Ax@?p@?h@Aj@?n@?p@@t@?n@?j@?b@?d@?l@?r@?v@?x@?p@?p@?p@?ZAH?X@b@?h@?n@?t@?x@?n@BPBd@Af@Cj@An@?f@AP@T?f@?j@?r@?n@?TBJCN?V?X?d@?j@?p@At@?t@?p@@p@?p@?t@Ap@@V@R?XAd@AX?P?X?j@?j@?p@@d@?l@Ap@@t@?v@?p@?X@L?h@Ad@Cl@?n@@Z?L@N?V?^?`@Bl@Nf@J\\D\\?n@?r@Er@@v@Bt@?v@@p@?r@?j@?R@P@L?TCf@Bl@?r@@r@@t@?b@?P@RAV@`@@b@An@@p@?v@?z@@r@@N?N?T@`@?L?^?b@?f@?J@H@TAd@Cn@?t@?z@@z@Al@Ad@BRBP?N?XCf@?l@?p@?p@DZ@P?RA`@?j@?l@@n@Aj@Ep@Dr@?^@R?H@HEZAd@?P?ZAd@?j@?j@@n@A^?N?H?F?LAJ@JT?l@?n@?x@@z@A~@?~@Ax@AZIF@XFf@@r@?|@?~@@dA?bAAl@?P@H@`@?n@@p@@v@?r@At@?VAR@V@f@?t@A|@AdA?bA?dA?jA?rA?jA?`@@VD^?L@JJXh@Dl@?r@?x@?|@?bAAfA?fA@~@?b@FZBf@Fr@Dv@?~@?|@A|@?~@?`A?`AA~@?p@A`@?RJHV?l@Cv@?x@?|@AbA?z@@~@?~@?~@?r@ERAJDVLFM?ICLCLU?i@Ao@Au@As@Au@?y@A{@@}@?aA?w@?m@?YAS?M@U?_@Ai@Aq@Co@?q@?w@Ak@D[@Q@OBM\\Eh@@^?b@ANAR@d@Bj@Ap@?j@?J?H?`@@h@Cn@Ct@?v@@p@@j@?d@Al@?d@B^VX\\RTLJRXNJT@^U^]\\a@Tk@Fg@?]AYA[?_@Ai@@g@?m@Aq@?k@?g@?k@?i@Ac@AYAM@KAOSAIF@PFJDFFHDF@T@PBT?ZC^CR?NBV?`@@l@?l@?l@?j@Ap@?f@A`@Od@[^]Z[ZUTMBSGU[UWOMSa@US]ISBM?Q?Y@WA_@?e@@e@?QCI@Q?_@@g@@e@?O@UEQ?O?[?m@@o@?SCK@c@Ak@@q@?k@AQ@MBOJ?N@P@TAj@?l@@p@?t@?v@Cd@AR@PDTAb@?l@At@?|@?dA?dA?`A?fAA`A?z@Al@?`@JNM?I?V]Be@?m@@o@?o@?s@?y@Ay@?_A?_A?{@Aw@@[AQIQa@Si@Co@Am@?_@?M?U@c@Ai@Ba@@KEK?_@@e@@k@@u@@i@Eg@Gk@Go@Ei@?k@?m@?s@@q@@u@@w@Aw@As@Ai@?e@@S@SCMK?e@@m@?o@?u@?y@?w@?_@C[Aa@?k@?q@?w@@}@?s@?e@?k@?]A[@g@As@?w@A}@@y@@e@@O@]Cg@Ak@?u@@_A?_A?eA?gA?mAAkA?gA?eA?_A?e@AMISWKK?U?_@Fa@?k@As@?s@?UEYC_@@e@?e@@_@@g@?q@?s@?s@A[@O?Q?OAO?YAWAY?g@@o@Ay@@o@@O@M@Q@_@?i@?o@?w@Cy@A}@?}@?m@?O?KCQAU@g@@i@?k@AM?[@_@@k@?q@Aw@Aw@@e@?YAM?MA[Ae@CKAQ?c@?g@?s@?y@?y@?e@A]A_@@c@?i@?q@Aq@?a@AK?OC]@g@@m@Ag@CMAK?W@W?I?I?QYAq@@w@A_A?cA?gA?aA?{@?o@Ao@?g@AWIGu@B_@HK\\@VAN@PBp@@z@A~@?dA?fA?dACn@AN?HA\\?f@@t@@z@?~@@fA?hA?bA?t@CZKLK?QCWBe@@i@?k@?u@@w@A_AAcA?cA?gA?_A?{@?}@?y@?m@AYAIAQA[@g@Bg@?o@@w@@s@@e@Ca@ASAk@?g@Bk@@e@Ba@Ag@Ci@A_@?_@ASAS?WBg@?e@AYCW?a@Bg@Bs@Bq@CW?[AUBe@Bm@?s@Aw@?m@CU?K?OA[Cc@Ba@@g@?k@?w@A}@Ay@?s@C_@?K?Y?i@Do@?u@@}@C{@@m@@q@?s@Au@@_@?OEICW@a@?KEMDW?MBUA_@Ag@?g@Bm@@u@@w@?{@?y@?e@AUCGG_@@a@Be@Dm@@m@?m@?q@?u@Au@?w@@o@?_@?KCQAUBm@?k@Au@@w@@o@?_@CKOAe@Be@Bg@@OCc@Co@@s@?{@@m@?g@@o@@q@?i@?k@Ao@@o@Ag@?m@Aq@?s@?s@?q@?c@AS?IA_@?e@?m@Aw@?w@?{@@aA?eA?eA?gAAcABk@?o@?aAAeAAkAAmA?cA?m@@W?M@KAc@?o@?y@?_AAcA?iA@_A?k@K]]Mi@?q@@w@?c@AICOBY?_@?e@@k@@i@BU@GGGDe@D[d@Cv@?t@?\\@R?d@@j@@t@@~@@`AA`AAp@CT?TA`@@n@@t@@x@?~@?bAAx@Ah@?JBR@V?l@?r@?z@@|@Av@?v@?x@?p@?h@Al@Ad@ATAN?NBV@h@?f@?l@?j@Aj@@h@?h@?d@AR?X?\\?d@Aj@@p@?l@@h@Ah@AJ?R@j@@j@Ar@?n@?d@?N?ZAXCTDV@d@?j@@r@?|@?n@@l@?r@?v@C~@A`A?p@AN?h@?f@@r@?v@Az@@~@?dA@~@Al@AP?J?R@f@?n@Bt@?~@C`ACp@@V@JUXe@@m@?s@@s@?q@Am@Aa@?O@[?Y\\An@?v@?z@?~@?`A?x@?|@?z@?v@?f@?N?L?Z?j@?l@?t@Ad@AJ?LBh@?j@Ax@@|@?|@?~@?fA@hA@z@Cl@AX?JATA^Cj@Ip@Kp@Kl@Or@Qn@K\\ELCLCLETG^ENGTI\\Kf@Mh@If@I`@EXGXGXIf@?JCHEHCTK`@Kl@Kn@Sh@[d@SZAJAPDLPHb@YLq@Jw@L{@P}@Nw@Jg@FSBI@IDYHi@Lo@Nu@Pw@He@BMFW@GBMF_@Jc@Hc@Le@Jg@Lc@Ha@FWDU@IFg@Bk@Dm@@q@BQ@IAO?WA]?g@?i@?w@?s@@Y?KAU@e@?k@?m@?w@@YAM?S?_@?c@?U?S?S?_@?k@?s@?_A?_ABe@?KA[?m@As@?}@?y@?e@?K@g@Ai@DYPGb@?n@?v@?z@?r@?l@?b@@R?PMHm@As@CaA@w@?gABo@@e@@c@@k@Ao@Ay@A{@?aA@gA@s@?K@Q?U?e@?q@Co@Aw@A{@A}@A_A?uAAaA@u@@k@?SBMAYA]?g@?o@Bi@@Q@O?SAWAa@?q@Aq@Ae@?S@OAO?W@e@@c@?U?i@@q@@y@AaA?aA?aAAgAAy@@o@@]?OAKE]Bq@@s@?w@@_A?cAAeA?cA?iAAoAAiAAkA?iA@y@@a@BO?K?SAK?QA]AU@O?W?i@?k@?c@?]AK?S?_@?k@@y@@_A@u@A[BQPEf@Bn@?t@?d@B",
    O802:  "}zmfDbha~SDjCCn@sFAeTBsJ?KgJaKCA}VFeENkDAeLeA?@`H?rf@wSB@e[mFHuNA}MEgLCgOGiYOBuDCkMmBRDta@kL?e_@CgK@gQ?eT?gLB}MAqGA_P@CmL@qT@u^EcRuEA}HBAp[@rc@A`f@Bz]yE@iDD]X?~e@AdGSzAmFtWo@zBe@t@?h@VJ\\WLk@XuB`CwL~BcLFsABeNDo^?Mv@CzIEEgYBes@C{n@BoGdKAtB?@|P@nPCtZAbEzCCtb@BtHE|RDf\\?vg@AzIBb@Bt@Pt@H~FFdH@xGD|JB`KBpH@jGFtLExI?D`SA`G~DAdJAnDAG}ZF{ALoB@_JEeBk@@@bEBfME~J@zIClDfA?jHCj@@DdJfG?|FAvFCdG@dH?@eEOICHDF",
    O901:  "ywpfDjiz}S`@HxKB`MAfG?r@?N?VxA@nBArJAxH}AIaF@_K?u_@?YA@vEHV?xDnDAbEApT@?lJI\\ApJ@nFmD@ePA}E@sB?_C?{EAiF@{A?oD@aI?_E?qHHmCFqACmL@_C@iKCgBC}@?cC?}EDcLAiE@?d@?x@?hFDvRwKC{GFoD?oB?qKA[?Yl@GNq@|@]^_Ax@@dB?~CqB?gD?sDA{C@cA?uSBeEAgGAaVDqN?uSAU?{C?mF?Y??nF?~E@bE@dE?|DAjK@r]?dIAhM@|E@`FBhFCdH?hJ@nFAlI@nH@lF{D?qEC?tHApHNBdK@jE?`CAfA??zN@dHLxJFTTvIL~CNlDGpCa@vBpA?`D?rBA~L?PIh@u@Hq@WcCIc@Le@Ve@XUbCyAd@eAZ}Br@oATOVMvBUdA[x@a@l@c@Xi@lA}D`@yAvA}BxC}BTO`AaAJ]@s@E_@i@m@]Qg@AEEkB\\aCb@uB^gDf@wARe@Of@sBrBoK~AaINgB@OO?YL[?sDAeN?gWC?fH@~AqB@iGDaHE{B@KCBeIAuGfEBxCAh@@JM?_IBiE?oICwE@_F@sGAgS?aF?}E?uP?iWAeK?oQ@aLCgFj@?vFAdI?~E@vD?~N@hLCtU?|H@~E?zPAhECjC@AI@gBHo@j@mAZy@`BuDpGAhF@lC@dCCxBClG@~C?r@??WA_A?{AAaEAkC?aC?gB?wA?aA?s@?GNAp@?hA?zA?xA?|A?bB?fC@z@Az@AjCAj@?dB@hB@nA@bE?dB@tDAlA?pDA`EBhACfACh@?rDEzAAz@?jD?|A?|DAlC?nEAxD?tA?~C?`A?l@@zDA`BAj@@vE?rE?~C@tACRA?}@@wA@mB?kB@oA?cAAo@?k@K]?q@?qA?mA@m@AsBK@{B?uAAeC?sC?aB?{A?{E@sC@?sDD]BqE\\?jF@`G?~H?fK?`F?vDAjBHV??cA@sA@qC?mE?}BAgDUAW{A?C?YmA@eD@_DCeGFqEAkDAqA@aB?gAWiBCWi@aPD}KEkE?sIAwUReQGNf@xOKBgFD}EVk@fDA~D}@dFG`@Zj@M`@S`CPbDn@jHJfLEp@Zd@QAq@ImAAkAAqAAiMAcEQmAMwAO_Ae@O_CkByBq@sBWw@Ia@b@Xl@d@S`@KvCXlCdBj@v@^l@b@tBJfMBpIIlBU`@Fn@^Fd@SzA?~@Vl@v@hBnEf@dAh@bAn@zAtAEvA\\",
    O1002: "svmfD|e~}SXBGks@mz@F_GGmAAgw@@sl@HeQF[A@rLmABsC@wKG_M@mMD@~C?bJcDAm^@gFA[v@i@x@[b@a@\\a@\\SJi@VS@}@?mA?@?kA@@?_@Cm^BqNCBjF?jVB~{@El@qID{c@Ama@?qi@DBhTySDsZO_k@G}]FwHCEhf@Udf@|@AR{sALeMke@I{VAeh@@i\\G_U?q^Hii@Bo^I?uC?mF~HEfRBnBBzDDhEi@nCa@xCaApFgFdDqEpAuD\\{CB_MwHCACTyFXgKHeBFcBFkATu@b@u@l@s@t@y@x@}@hHaK`@w@Tw@GmAHg@RMBA@?TGB?@APAt@Ara@F|SC|TIxY?lR@v^BzTGA@rZ@xj@ApP@jHZdGhA~HlC~DjCpElDpA\\hAXdARxA@zBDtB?hb@Ed`@Bhb@?A?zB@|u@@p@@^Kb@g@Vs@^w@b@{@P]t@A`E@p@?ba@E?mI?qDvBA`k@ENI@iEE}EzECdKAv@CzCAjg@Gdd@?r[Lvx@?@rr@",
    O1001: "uvmfDtf~}SZQGis@wcAEkZDyZAkU?cGBsNDm@?yB@mCAaJB@bA@|H?b@WPyACuABkCCmHCs@@_KAaE@qGB@~EBdH_A?cG?gA?eP@yJ?qA?q@|Ag@h@g@h@c@^e@Tm@HkAA}NHkS?sOEeS?iV?cV@k`@?eNA_AGoAWsAe@gA{@wByBiByAiBkAwB}@yBi@}A]gGiAo@CmBKwBIuC?cR@yTC_LOyGFmFHkEDmDA}C?qA?mP?{V?q^KkUHo]OsDEoEDkHJ{T?_BCoB@o@DIDCXCZEj@A|@E|@KV]l@{@jA{AfB{CvDaBfBgAtAo@fA]dAIxBaA~VBJd@ApBA|ABxB?@dBCjD@l@?r@Ev@El@K`AUdAW|@]~@uAvB{@nAiAnAoAvAaCbBoCdAyC`@gEh@iHK_C?}HBwBEwJD@lK@XvG@jM?f\\@~B?pWIbB?`KCtHDjYMzQRra@G~}@A|H?I`SEll@IdN@jGCdBIvE|@B?eJBcC@u@?_A?m@Aa@?cCBoBBiMBsRAgMJkPAeBDi@h@@t@@R?lGCjN?tR@~UC`F@Z@LRHh@vA`ORnA@^JJZFj@C`AMPCx@@x@CtBE`F@lK?l\\@rLAbLCtX?|S?nV?tMAV?@c@AyEAiD?iHB}YGwZ?qNAW@eEFg@CwE?qExA@hD?dM?lLAvQAd@Dp@AVK\\[Pg@Vm@z@kBLOd@Av@BvUAxPEGgH?sE~BCfC?rLEjB?xJAvA?jGCDS?_DE{F|C?`B?bHGhABdAAbBCtJEl@@lYCnT?fX?xSP|@Ct@BbTArB?n\\A?fs@",
    O1102: "ujxfD|_~}S|BAhTEpQApGC?pE@rAAt\\?n\\?zQ?xR?zZBzCAnb@?zL?ha@LXL?^c@lD}EnEcGFCDV@jFBlG@HnB?tB?vF?VAZIXULQLEf@?r@C`HE@mKhK?`O@nX?@zB?fHxAEpIBVW?y@A_F?wF@{E@eAGOuD@uB?_Q@AqIB}G`BLrAAfCCxDK?wA?_DAyE?uH?yHxA?~BGxCER@Bs@EmBf@gB?qA?yK@{@?cNaB?iEBqFEmPBsKA}UCmLJE??tEODuBBcDA}EAg@G}B_A}BgBy@s@cA{@Ws@Go@BwB?iF?_CAkK@iQ?iEEiW?yLgCBkBEmNF{P?eOCuGBiCE{K?BqE|K@hMAhA@",
    O1101: "ujxfDz_~}ShIC|Z?bME@pFAnVCjm@DzSLj@XVPLv@r@x@x@b@`@z@l@t@f@dAd@`@NZC~@ExMFD?@iFtPCz]BfOA`NBBnO@`K?`ANZ`@lA?zBI^UHU@qFLg@@q@@?pF?tEAbS_EH}B@A?yDAC`IFnIbC@jV@CbHA~K@`AKLi@@C@iF?wBAQO?a@AuC?wDAKgEBs@AiQC_Q@kI@@`KuBBiEFc@FU?OFa@`@UJYHe@CyK?YACgJAmD?YMQOD_@l@mJ`MKEAi@?eBAwF?mJ@k~@Di`@C_F@wXCao@@cMkADgj@@md@C@uEjI@`RF",
    O1202: "_hxfDdg~}SnC@dLGvMBbOAv@ABoBCkDBs@ZqA^_ANc@lBaErA?tM?fICnN??{NtOEf^CFU?q\\pE@dHCDzK`@~B?|[[`AOlMMdDw@jA?vDA~b@A|r@_C?cRCsFDcGAuK@uM@uL?C`BD~BiCBsK?a@QuBgA{@c@oBeBuAcBYWOVGrADbY@lQ@d\\ExU@|X?xZClGMZ]PwOL}UIcm@Ge@iBSuBP{@Zg@^W`Ag@h@[\\_@Tc@PcAJq@Po@P[T]VOVIl@In@Id@I\\M`@Mt@_@^WPWVi@Ja@ZeAb@aB^eAXq@l@w@t@s@TSd@]x@k@z@q@T_@Fi@?AAc@Og@e@g@s@Qy@@qCh@cF|@iC^gACKOE[f@_CfC}LfAiFRaA_@WkBByECiAAcE?iC?gKBAiB@_FA}X?sR@{EcBBcKBmGA}XCAsF@iX?qS?cPEwZBy\\tD?l_@?lICAtCBzAt@BvT@@hAB|CnIFdTEv@A",
    O1201: "olxfDrf~}SiD?eICyB?oGGII@uEo@@g@AgIAY?_A?gFA?GAkA?eABoAqB?iBA{HBA?kM@kJEwFB@pE@~E?tS?AAhAApa@?t\\HbZBLHH@@RBrA@tBAhH@|G@~AC~RDD@@`@@zC?|@AvR@xZ?vDHLBFNPh@@rDCd@?hJ@pL@VDNL@?HN??BJ?@@F?B@TE\\g@nBqBdKoA`GETCVERIHUj@MJOHG\\FZZNTKPW?CE[EWLUJOXInBOxC_@lCe@bEy@LCLBL@R?DCHIBQ@UGUMIAu@?UBCX@p@Vf@RNJTTR\\l@p@n@X^PxBBt@?D?AlD?tA@bSCnH@tD?@{BbG?PLJV?lE?x@?jLAlQAlBBLAJM@c@?YA_H@gM?kR@uB@eJ@sR@qZCsq@FcBJWNC\\Nf@j@`@\\b@^j@^b@X\\Vd@Xh@Tf@RP?b@GxA@|K@L?@gFdCA|VCxU@`\\DfAAb@A?cFAmM?gI?oB?cO@g]A{@?}A@yAAqBA}@Cq@?_A?eHXiIIi[Am@UaBO{CCuGsFDqG@B|H@zEA`L}C?eB?{MB}J@mK?]@BpE@lHA@u@?gA@kA?{PBqRAmB~CiA~@B~M@FaI@y_@E}IDIA",
    O1300: "anxfD`}x}SpF?b[H~QH@zEAADzPAZ{BBcCAmT@mYECrEBxa@?xt@DzXBdIEti@@rg@?zEaGB{CB@zRAvn@Ch]Gz@e@xBgF`VO`@Wl@MNIRCb@FLd@FNa@@m@T]`@KlBUrEo@~FeAh@On@Ff@V^x@IzAuBbB}AjAaAbAq@zAo@bBk@tB]dA_@d@_Bz@}Bb@cAPq@b@Uf@[`BKp@G^QZC?QTQLo@^s@Z]RUXI^Kt@BVPnAFl@EXANCDGHIJGHIDUFe@B_OAcDDq@@OAM?YVWfAuBnHg@vAm@nAe@r@m@v@}@t@u@j@[NwG`C_DdA{FrBq@`@e@\\q@t@_A|Ak@vAA?eGpOyAlDc@jAQZ?@OPC@EBg@@_ABqCBuQ?kKEsFOmEOoBCmAAm@@}@Ds@DiDLsCBkRNuGDsAAyAMoAe@aHgEaBeAyIkFuA{@sNaJs@{@e@yAk@kBg@gCg@yD_@sCUoBGEaEj@cEVc@uFiEl@bArU`Fa@]wF|Hy@fAKPR^pCRvAFVVdAd@tAh@dBR`@R\\fAv@xFnDnFfDrAv@fM|H`EhCVJ@?p@Zb@NRH|@FlADvLG`LKnHMnACf@CrCMxABjBDtITfIJtA?hG?nA?hMC@?dAAb@CZEp@_BtGkPbDuHj@_An@m@p@e@lAo@tA_@nHiClE}A|@c@~@g@t@y@x@iA~@wArAkEdAgDn@{BVEnEErEArJ@RM^c@J[Fe@Ii@Ks@I{@Bg@N_@\\_@|@g@z@_@aAb@fAi@n@w@V}APcAXy@t@k@`AOxAWfA_@t@]b@m@^_ANe@r@eC~@uBl@aAdA_AzBaBl@m@P}@?BCy@So@m@[q@MgBX{Bb@aATmAR{@Nc@Do@J{@Jm@DWIG]T{@z@yDnDqRHk@BiCB{c@Eye@CiQwBBiABoE@ICIUB_AAwFB}GA{VCe]ByJnK@pL?@eGAo_@Civ@Fuf@BmN?{IBE",
    O1403: "q{xfDn}x}SpKEC~Y?xh@?~tADb|A}KE?v`BgHp^jUoDLSL_@Ia@a@ESPE^B^oStCbHo]BqLCg}@tKBA_hAEqc@H_e@AeS@i^?{d@B}_@~x@PIw`@oZKsACwAF_B^}Bv@eBRyZCE|[",
    O1501: "qfxfD|_~}SdGGnD?lF@bE@vE?fE?|FC?dFDrEApEAfE@`E?|D@fE?dE?`E?fE?|DAfE?bE?~B?jF?zE@~E?bF?xE?`F?bF?nF@xEClE?zD?fIBpJ?xGEpI@tG?rGCxH?fF?xH@lG?pFLvCAfI?hMAjH?bK@vGA~H?jHAlJD|FAdI@xF?tJ?pFAtGArFB|HA~F@vHAzHqF?aCF}Cv@gAA@|G?vGAhFBh@_ATiD?{J@S{ACiDB}HEeIgAI{FGq@_@_@q@IwB?uOCgIAsIk@uD{AiIWoBEuHW@?dFDvANrAl@pCz@xE^hCL|@BbHgMBAGGEGCKBCJALDDFDH?JIbVEtC?dF?tAApA@pAWvC]vFw@vA?~AAlAApBBA_GBsG?eGEuJB{F?eICwF?oJ@oHA}H?{GA_K?mH@iM@gIGsC?sFDoG?yHCaF?_I?mG@{GAoIByGAuJCeIB{D?mEAwEBqFA_F?aFC}EB_FA}EBaFCkFB}BAcE?gE?cEAcE?_EAeE?iEA}D@aE?eE@uEEqEAuFmG@iE@yK@iFCsD@@kFqC@yB?AxBDdC",
    O1601: "gqofDjfb~SqBSqK@mOAu{@LaALiQH}BcAoZ@aM?qP?cKD_Dl@o[?y}@HGsp@ceADsP?iWAyV@mDBC}eAAyYvBqFdCvAxCxBpEdCdEr@nmDAdCwFfODfjAKA_]|F?na@ElIClICfP?fP@hI?lIAlK?PfsD",
    O1602: "uoofDl_b~SJjFmDMsK?kO?}g@BuPDeCRkH?{GFoCw@oLCqL@qFEeJHcPC{F@yCb@gMFkMIk~@HC{`AgdABeUAsS@oWAcD@J}u@AiYdDeIpCvBnCbCxCjC|Ad@jBNxiDBrBcArBkDnOAbPMry@CC}\\dGFvNCzLC`DCnI?jIAhPA`PBhIAjIAjMAJ~lAAvWI`fA",
    O1701: "mdsfDhb|}SEoj@BmAIySLuB?mAXYfDIjBg@dB_@r@?jABdAB\\Vf@?XUbAIZ@rANlBb@tBNjC?lCAnBCfA?|CBv@Xr@MDq@Om@GsA?yCCiIAiBIsDY}DxFuEtHgI`KyMb@QHw@OWy@aCcA{@iAk@yAu@A`@`CjAnAnAj@bBEr@Sj@aIpK{HtIqGjFs@@iBeBiC_AkBWAb@zBXv@RrAv@l@`@nAlCRfBH|BCxKA`HEj@Yd@HXJHl@@rAUvA\\dAzBhC~F|@rBcHEk@TA`CAhCWPuLAqIGqANsC^eJ?eE?mA^g@XeAPiDGCvPF|]HzE\\fEDrOCdKYf@Cj@ElHS|GE^w@hAHri@gFFJza@CjOyq@CqUDG}@}OAMnGcCiAyF}Eg@]?rBCf_Dek@C{i@@Ea@Mu@Qu@QsADiAL_@~BwAd@Wd@q@ViAXmBZa@Z]hAWlAMjAe@t@]~@w@jAwEjAmCrAiBbCaBb@_@`@e@Ni@Ek@Mq@YQ_@Ye@E{BT}FhAqDh@y@@a@QEUjG{ZUQkb@C?o}@sp@BA}~Bl`@GbNBAjFxVABdFzqA?HkInAaEuAsBDsI?cJf@}EFgCEwB?cqBm_@RJ|U?nA?|@`JChSDL|tAcAzDHn[`YBtVAEa]jo@AIgOdO?",
    O1702: "_esfDbb|}S?{U?mS?u@dDDjAStBw@fP@dFq@hWHXSDiGNSxHAaFuL}@{@eAO{BZQy@X{@BoSAaDc@aDeAcBoDqBiC_@]Nq@NUe@b@s@|AVhE~@`ClBf@NdD_CnCcC|EuFnFaHbDgEASPg@Mo@Wm@q@aAoA{@aB}@Dc@lAr@pAp@~@z@l@tAV`AZTQd@m@X_GzHqDtEeGnGyEnDc@bAv@bGAlVZvAu@Tm@_@iT?wB_@gFi@aAv@o@m@uABqBA_ATkCj@oB@oANG|Z?fQE~\\@nCBtB^jCNdKCpPSzIIlIBnBCt|@JzI@rTmBMux@CgGBmMTCgA}OIE|GcDcAyE_EULO`@@hl@CdrBmwAB?}@EoA[aB@{@Lm@p@s@vAg@VSj@u@XkA^kBPc@^_@ZOf@MtB]~Ak@bAuA~@sD|@eCjA_BfCqBv@c@f@i@Je@Am@Sk@OQc@Ss@EaBRcGnAqDXy@RcATG|Ac@RUYEs@~@iAJe@~FcYq@{@qa@?Aw}@_p@@Ck[C}`A@sa@`a@@nOAIhFxU@HbFlSBr|@ADkIA_D?sCGmI@eJI}ERgBb@_AJiA@iuAsXT}D]Au@MkYxEFfY_@G`v@@`VIlk@k@rI@vN~WHrVGE}\\lo@CKcO|N@"
  };

  /* ---------- Puntos de referencia y paradas ---------- */
  const A = {
    central:        [27.4850, -109.9380, 'Central de Autobuses'],
    sufragio:       [27.4860, -109.9395, 'Calle Sufragio Efectivo'],
    sufragioN:      [27.5040, -109.9395, 'Calle Sufragio Efectivo'],
    guerrero:       [27.4838, -109.9450, 'Calle Guerrero'],
    aleman:         [27.4850, -109.9500, 'Av. Miguel Alemán'],
    nainari:        [27.4895, -109.9640, 'Calle Náinari'],
    laguna:         [27.4920, -109.9680, 'Laguna del Náinari'],
    miravalle:      [27.4690, -109.9700, 'Col. Miravalle'],
    c200:           [27.4740, -109.9660, 'Calle 200'],
    jalisco:        [27.4810, -109.9355, 'Calle Jalisco'],
    elias:          [27.4880, -109.9700, 'Blvd. Rodolfo Elías Calles'],
    providencia:    [27.5152, -110.0042, 'Providencia'],
    esperanza:      [27.5010, -109.9350, 'Col. Esperanza'],
    zaragoza:       [27.4930, -109.9380, 'Calle Zaragoza'],
    mercado:        [27.4835, -109.9385, 'Mercado Municipal'],
    constitucion:   [27.5000, -109.9250, 'Col. Constitución'],
    coahuila:       [27.5000, -109.9450, 'Calle Coahuila'],
    cortinas:       [27.5080, -109.9620, 'Col. Cortinas'],
    cajeme:         [27.5100, -109.9500, 'Col. Cajeme'],
    allende:        [27.4920, -109.9440, 'Calle Allende / Guerrero'],
    sahuaripa:      [27.4960, -109.9560, 'Calle Sahuaripa'],
    urbi:           [27.4880, -109.9880, 'Urbi Villa del Rey'],
    orquideas:      [27.4975, -109.9800, 'Las Orquídeas'],
    casablanca:     [27.4900, -109.9780, 'Blvd. Casa Blanca'],
    california:     [27.4900, -109.9720, 'Calle California'],
    cumuripa:       [27.4640, -109.9400, 'Col. Cumuripa'],
    potam:          [27.4560, -109.9250, 'Puente de Pótam'],
    ctm:            [27.4650, -109.9520, 'Blvd. CTM'],
    ramirez:        [27.4700, -109.9620, 'Blvd. Ramírez'],
    planoriente:    [27.4950, -109.9050, 'Plano Oriente'],
    c300:           [27.4900, -109.9150, 'Calle 300'],
    quintana:       [27.4890, -109.9300, 'Calle Quintana Roo'],
    mision:         [27.4580, -109.9850, 'Misión del Real'],
    valledorado:    [27.4640, -109.9800, 'Valle Dorado'],
    paris:          [27.4780, -109.9740, 'Calle París / California'],
    itsoncentro:    [27.4885, -109.9390, 'ITSON Campus Centro'],
    cinco:          [27.4870, -109.9420, 'Calle 5 de Febrero'],
    sochiloa:       [27.4750, -109.9250, 'Col. Sochiloa'],
    campestre:      [27.4950, -109.9560, 'Col. Campestre'],
    hidalgo:        [27.4845, -109.9470, 'Calle Hidalgo'],
    russo:          [27.4600, -109.9650, 'Col. Russo Vogel'],
    libertad:       [27.5050, -109.9300, 'Col. Libertad'],
    sonora:         [27.4990, -109.9350, 'Calle Sonora'],
    morelos:        [27.4870, -109.9920, 'Col. Morelos'],
    guerreroP:      [27.4930, -109.9750, 'Calle Guerrero Poniente'],
    palmira:        [27.4500, -109.9700, 'Col. Nueva Palmira'],
    c400:           [27.4560, -109.9720, 'Calle 400']
  };

  /* ---------- Las 17 líneas con sus group_id oficiales de UNE ---------- */
  const DEFS = [
    {
      num: 1, groupIds: ['O0102', 'O101'],
      name: 'Línea 1 · Blvd. – 200 / Derecho – J. García',
      color: '#e5391f', freq: '10–15 min', hours: '5:00 AM – 10:30 PM',
      directToItson: true,
      keys: ['central', 'sufragio', 'guerrero', 'aleman', 'nainari']
    },
    {
      num: 2, groupIds: ['O201'],
      name: 'Línea 2 · Villa ITSON – Calle 200',
      color: '#1f9d55', freq: '15–20 min', hours: '5:20 AM – 9:30 PM',
      directToItson: true,
      keys: ['miravalle', 'c200', 'elias']
    },
    {
      num: 3, groupIds: ['O300'],
      name: 'Línea 3 · Providencia – Náinari – Centro – Jalisco',
      color: '#dc2626', freq: '12–18 min', hours: '5:00 AM – 10:00 PM',
      directToItson: true,
      keys: ['providencia', 'laguna', 'nainari', 'guerrero', 'jalisco']
    },
    {
      num: 4, groupIds: ['O401'],
      name: 'Línea 4 · Esperanza – Centro – Náinari',
      color: '#f59e0b', freq: '12–18 min', hours: '5:20 AM – 9:45 PM',
      directToItson: true,
      keys: ['esperanza', 'zaragoza', 'mercado', 'nainari']
    },
    {
      num: 5, groupIds: ['O501', 'O502'],
      name: 'Línea 5 · Norte / Sur – Cortinas – ITSON',
      color: '#0284c7', freq: '12–15 min', hours: '5:18 AM – 10:28 PM',
      directToItson: true,
      keys: ['constitucion', 'coahuila', 'cortinas', 'nainari', 'laguna']
    },
    {
      num: 6, groupIds: ['O601', 'O600'],
      name: 'Línea 6 · Sochiloa – Libertad – Centro',
      color: '#6366f1', freq: '15–20 min', hours: '5:02 AM – 10:39 PM',
      directToItson: false,
      transferPoint: { at: 'Zona Centro (Mercado Municipal)', lines: 'L1, L3, L4, L17' },
      keys: ['sochiloa', 'cinco', 'mercado']
    },
    {
      num: 7, groupIds: ['O700'],
      name: 'Línea 7 · Exprés – Cajeme – Náinari',
      color: '#0ea5e9', freq: '15 min', hours: '5:00 AM – 10:00 PM',
      directToItson: true,
      keys: ['cajeme', 'sufragioN', 'allende', 'nainari']
    },
    {
      num: 8, groupIds: ['O801', 'O802'],
      name: 'Línea 8 · Michoacán / Directo',
      color: '#14b8a6', freq: '15–20 min', hours: '5:00 AM – 10:00 PM',
      directToItson: false,
      transferPoint: { at: 'Calle Miguel Alemán', lines: 'L1, L3' },
      keys: ['campestre', 'hidalgo', 'aleman']
    },
    {
      num: 9, groupIds: ['O901'],
      name: 'Línea 9 · Cajeme – Las Orquídeas – ITSON',
      color: '#d946ef', freq: '12 min', hours: '5:30 AM – 10:30 PM',
      directToItson: true,
      keys: ['urbi', 'orquideas', 'casablanca', 'california', 'nainari']
    },
    {
      num: 10, groupIds: ['O1001', 'O1002'],
      name: 'Línea 10 · Miguel Alemán / California',
      color: '#10b981', freq: '15–20 min', hours: '4:10 AM – 10:40 PM',
      directToItson: true,
      keys: ['cumuripa', 'potam', 'ctm', 'ramirez', 'elias']
    },
    {
      num: 11, groupIds: ['O1101', 'O1102'],
      name: 'Línea 11 · Ramón Guzmán / Calle 200',
      color: '#84cc16', freq: '20 min', hours: '5:20 AM – 9:45 PM',
      directToItson: false,
      transferPoint: { at: 'Calle 200 y Jalisco', lines: 'L2, L3' },
      keys: ['russo', 'jalisco', 'c200']
    },
    {
      num: 12, groupIds: ['O1202', 'O1201'],
      name: 'Línea 12 · Galmar / Exprés – ITSON',
      color: '#8b5cf6', freq: '15–20 min', hours: '5:20 AM – 10:40 PM',
      directToItson: true,
      keys: ['planoriente', 'c300', 'quintana', 'nainari']
    },
    {
      num: 13, groupIds: ['O1300'],
      name: 'Línea 13 · Portón – Norte – Centro',
      color: '#eab308', freq: '20 min', hours: '5:20 AM – 9:55 PM',
      directToItson: false,
      transferPoint: { at: 'Zona Centro / Calle Guerrero', lines: 'L1, L3, L17' },
      keys: ['libertad', 'sonora', 'guerrero']
    },
    {
      num: 14, groupIds: ['O1403'],
      name: 'Línea 14 · Misión del Real – Valle Dorado – ITSON',
      color: '#f97316', freq: '20–25 min', hours: '5:30 AM – 9:30 PM',
      directToItson: true,
      keys: ['mision', 'valledorado', 'c200', 'paris', 'elias']
    },
    {
      num: 15, groupIds: ['O1501'],
      name: 'Línea 15 · Antonio Caso – Poniente',
      color: '#ec4899', freq: '15–20 min', hours: '5:15 AM – 10:01 PM',
      directToItson: false,
      transferPoint: { at: 'Calle Náinari y California', lines: 'L9 o caminata' },
      keys: ['morelos', 'california', 'guerreroP']
    },
    {
      num: 16, groupIds: ['O1601', 'O1602'],
      name: 'Línea 16 · Lado A / Lado B – Nueva Palmira',
      color: '#64748b', freq: '20–25 min', hours: '5:05 AM – 10:01 PM',
      directToItson: false,
      transferPoint: { at: 'Calle 200 y Jalisco', lines: 'L2, L3' },
      keys: ['palmira', 'c400', 'jalisco', 'c200']
    },
    {
      num: 17, groupIds: ['O1701', 'O1702'],
      name: 'Línea 17 · Lado A / Lado B (Circuito Universitario)',
      color: '#1f6fe5', freq: '10–15 min', hours: '5:00 AM – 10:31 PM',
      directToItson: true,
      keys: ['itsoncentro', 'cinco', 'guerrero', 'nainari']
    }
  ];

  function build(d) {
    const r = Object.assign({}, d);
    r.id = 'l' + d.num;

    /* Decodifica las polilíneas oficiales de UNE para esta línea */
    const decoded = (d.groupIds || [])
      .map(gid => decodePolyline(OFFICIAL_POLYLINES[gid]))
      .filter(arr => arr.length > 1);

    r.official = decoded.length > 0;
    r.officialPath = decoded.length === 1 ? decoded[0] : (decoded.length > 1 ? decoded : null);

    r.way = d.keys.map(k => A[k]).concat(d.directToItson ? [[ITSON.lat, ITSON.lng, null]] : []);
    r.via = d.keys.map(k => A[k][2]);
    r.path = r.officialPath || r.way.map(w => [w[0], w[1]]);
    r.stops = r.way.filter(w => w[2]).map(w => ({ n: w[2], p: [w[0], w[1]] }));
    return r;
  }

  window.ROUTES_DATA = DEFS.map(build);

  /* ---------- Importadores adicionales GeoJSON / KML ---------- */
  const findRoute = (id) => {
    const n = String(id).toLowerCase().replace(/^(?:l[ií]nea|ruta|l)\s*/, '').trim();
    return window.ROUTES_DATA.find(r => r.id === 'l' + n);
  };

  function collectLines(g, out) {
    if (!g) return out;
    if (g.type === 'FeatureCollection') g.features.forEach(f => collectLines(f, out));
    else if (g.type === 'Feature') collectLines(g.geometry, out);
    else if (g.type === 'GeometryCollection') g.geometries.forEach(x => collectLines(x, out));
    else if (g.type === 'LineString') out.push(g.coordinates);
    else if (g.type === 'MultiLineString') g.coordinates.forEach(c => out.push(c));
    return out;
  }

  window.importGeoJSONRoute = function importGeoJSONRoute(routeId, geojson) {
    const r = findRoute(routeId);
    if (!r) throw new Error('Línea no encontrada: ' + routeId);
    const lines = collectLines(geojson, [])
      .map(c => c.map(p => [p[1], p[0]]))
      .filter(l => l.length > 1);
    if (!lines.length) throw new Error('El GeoJSON no contiene LineString/MultiLineString');
    r.officialPath = lines.length === 1 ? lines[0] : lines;
    r.official = true;
    if (typeof window.applyRouteGeometry === 'function') window.applyRouteGeometry(r.id, r.officialPath);
    return r;
  };

  window.importKMLRoute = function importKMLRoute(routeId, kmlText) {
    const doc = new DOMParser().parseFromString(kmlText, 'text/xml');
    const coords = [...doc.getElementsByTagName('coordinates')].map(el =>
      el.textContent
        .trim()
        .split(/\s+/)
        .map(s => s.split(',').map(Number))
        .filter(p => p.length >= 2 && !p.some(isNaN))
    );
    return window.importGeoJSONRoute(routeId, { type: 'MultiLineString', coordinates: coords });
  };
})();