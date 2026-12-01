/* PREVIEW SITE ONLY (graysyh.github.io/yst-preview) — not part of the real YST.
 * Adds a "Preview" banner and a shortcut to the results with sample answers.
 * Loaded in <head> so the sample answers are in place before results.html reads them.
 */
(function () {
  var base = new URL('./', document.currentScript.src);
  var resultsUrl = new URL('screener/results.html?sample', base).href;

  if (/results\.html$/.test(location.pathname) && /[?&]sample\b/.test(location.search)) {
    var ids = ['yst5b_sxl_prtn','yst5c_nn_dscls','yst5d_stis','yst5_ldr_prtnr','yst5f_bsv_prtn','yst7_cnnctns_x',
      'yst7b_gang','yst7d_trffckn_','yst7e_hides_nf','yst8b_trnsprtt','yst8d_ntrnt_bh','yst8_trffckng','yst8f_awol',
      'yst8h_id','yst8_rprts_sx','yst9_csh_nd_gd','yst9b_hotels','yst9c_cll_phns','yst1f_fnncll__','yst3a_sexul_bs',
      'yst4_crgrvr_spr','yst4_pr_rltnsh','yst6c_fearful','yst6d_self_hrm','yst7f_neds_nmt','yst8c_schl_ttn',
      'yst7c_xpsd_dr_','yst8a_sbstnc_s','yst1h_jstc_sys','yst6g_physcl_t','yst8g_housing','yst6f_chngd_pp'];
    var vals = [0, 0, 0, 0, 2, 3, 1];
    try {
      ids.forEach(function (id, i) { localStorage.setItem(id, String(vals[(i * 5) % vals.length])); });
      localStorage.setItem('factor1_score', '0');
      localStorage.setItem('factor2_score', '0');
    } catch (e) {}
    history.replaceState(null, '', location.pathname);
  }

  function addBanner() {
    var css = document.createElement('style');
    css.textContent =
      '.pv-bar{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:40;' +
      'display:flex;align-items:center;gap:10px;max-width:calc(100% - 24px);padding:8px 8px 8px 14px;border-radius:999px;' +
      'background:#1f2a30;color:#fff;font:500 13px/1.3 "IBM Plex Sans",system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25)}' +
      '.pv-bar b{font-weight:700;letter-spacing:.04em;text-transform:uppercase;font-size:11px;color:#8FD0D1}' +
      '.pv-bar a{flex:none;padding:7px 12px;border-radius:999px;background:#fff;color:#1f2a30;font-weight:600;text-decoration:none}' +
      '@media (max-width:480px){.pv-bar span{display:none}}' +
      '@media print{.pv-bar{display:none}}';
    document.head.appendChild(css);
    var bar = document.createElement('div');
    bar.className = 'pv-bar';
    bar.innerHTML = '<b>Preview</b><span>Not the live YST.</span><a href="' + resultsUrl + '">See results with sample answers</a>';
    document.body.appendChild(bar);
  }
  if (document.readyState !== 'loading') addBanner();
  else document.addEventListener('DOMContentLoaded', addBanner);
})();
