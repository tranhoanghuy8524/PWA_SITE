(function(){
  'use strict';
  var DEFAULT_BACKEND_URL = 'https://script.google.com/macros/s/AKfycbwp5K9-SuqGuXcp3ia5xF7nHdO0FPfBpgmrGItFS6xAEoVbpvFaY6S-Jtyxqzsrra5d/exec';
  var STORAGE_KEY = 'bdc_bg_backend_url_embed_v324';
  var params = new URLSearchParams(location.search);
  var fromQuery = (params.get('backend') || '').trim();
  if (fromQuery && /^https:\/\/script\.google\.com\/macros\/s\//i.test(fromQuery)) {
    try { localStorage.setItem(STORAGE_KEY, fromQuery); } catch(e) {}
  }
  var saved='';
  try { saved=(localStorage.getItem(STORAGE_KEY)||'').trim(); } catch(e) {}
  window.BDC_CONFIG = Object.freeze({
    VERSION: '3.2.4-embedded-direct',
    STORAGE_KEY: STORAGE_KEY,
    BACKEND_URL: fromQuery || saved || DEFAULT_BACKEND_URL
  });
})();
