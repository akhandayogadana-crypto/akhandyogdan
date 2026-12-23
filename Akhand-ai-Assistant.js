/* ============================================================
   Akhand AI Assistant v1.0 FINAL
   Akhand Yogdan Association, Sultanpur
   Website: akhandyogdan.in
   ------------------------------------------------------------
   USE: index.html ke end me assistant script ki 1 line add karein

   Features:
   - Top advertisement banner (auto festival / countdown)
   - Floating AI Assistant chat widget
   - Auto greeting popup (din me 1 baar)
   - Shubhkamna message generator + Copy
   - Mobile + PC responsive, koi library nahi chahiye
   ============================================================ */
(function () {
  "use strict";
  if (window.__AKHAND_AI_LOADED__) return;
  window.__AKHAND_AI_LOADED__ = true;

  /* ---------------- CONFIG (yahi se change karein) ---------------- */
  var CONFIG = {
    association: "Akhand Yogdan Association",
    place: "Sultanpur",
    website: "akhandyogdan.in",
    assistantName: "Akhand AI Assistant",
    ownerName: "Om Kumar Verma",
    banner: true,          // top advertisement banner ON/OFF
    assistant: true,       // floating assistant ON/OFF
    popup: true,           // greeting popup ON/OFF
    rotateSeconds: 5,      // banner change time
    customAd: "",          // apna advertisement likhein, khali = festival ad
    customAdLink: "",      // advertisement par click link, khali = no link
    whatsapp: "918565072821"           // apna WhatsApp number, jaise 919999999999
  };
  // Bahar se config badalna ho to index.html me script se pehle:
  // window.AKHAND_AI_CONFIG={customAd:"Admission Open"};
  if (window.AKHAND_AI_CONFIG) {
    for (var k in window.AKHAND_AI_CONFIG) CONFIG[k] = window.AKHAND_AI_CONFIG[k];
  }

  /* ---------------- FESTIVAL DATA 2026-2027 ----------------
     date = MM-DD (har saal wahi), ya YYYY-MM-DD (sirf us saal)
     Lunar festivals (Holi, Diwali, Eid aadi) ki date har saal
     badalti hai, isliye saal ke saath di gayi hai.            */
  var FESTIVALS = [
    { d:"01-01", hi:"नव वर्ष", en:"New Year", icon:"🎉", c:"#7c3aed", msg:"नव वर्ष आपके जीवन में सुख, समृद्धि और नई सफलताएँ लेकर आए।" },
    { d:"01-14", hi:"मकर संक्रांति", en:"Makar Sankranti", icon:"🪁", c:"#f97316", msg:"मकर संक्रांति की हार्दिक शुभकामनाएँ, आपका जीवन मिठास से भरा रहे।" },
    { d:"01-26", hi:"गणतंत्र दिवस", en:"Republic Day", icon:"🇮🇳", c:"#2563eb", msg:"गणतंत्र दिवस की हार्दिक शुभकामनाएँ। जय हिंद!" },
    { d:"2026-01-23", hi:"बसंत पंचमी", en:"Basant Panchami", icon:"🌼", c:"#eab308", msg:"माँ सरस्वती की कृपा आप पर सदैव बनी रहे।" },
    { d:"2027-02-11", hi:"बसंत पंचमी", en:"Basant Panchami", icon:"🌼", c:"#eab308", msg:"माँ सरस्वती की कृपा आप पर सदैव बनी रहे।" },
    { d:"2026-02-15", hi:"महाशिवरात्रि", en:"Maha Shivratri", icon:"🔱", c:"#334155", msg:"हर हर महादेव! भगवान शिव आपकी सभी मनोकामनाएँ पूर्ण करें।" },
    { d:"2027-03-06", hi:"महाशिवरात्रि", en:"Maha Shivratri", icon:"🔱", c:"#334155", msg:"हर हर महादेव! भगवान शिव आपकी सभी मनोकामनाएँ पूर्ण करें।" },
    { d:"03-08", hi:"अंतर्राष्ट्रीय महिला दिवस", en:"Women's Day", icon:"🌸", c:"#db2777", msg:"नारी शक्ति को नमन। महिला दिवस की शुभकामनाएँ।" },
    { d:"2026-03-04", hi:"होली", en:"Holi", icon:"🎨", c:"#ec4899", msg:"रंगों का त्योहार होली आपके जीवन में खुशियों के रंग भर दे।" },
    { d:"2027-03-22", hi:"होली", en:"Holi", icon:"🎨", c:"#ec4899", msg:"रंगों का त्योहार होली आपके जीवन में खुशियों के रंग भर दे।" },
    { d:"2026-03-20", hi:"ईद-उल-फितर", en:"Eid-ul-Fitr", icon:"🌙", c:"#059669", msg:"ईद मुबारक! आपके जीवन में अमन, चैन और बरकत हो।" },
    { d:"2027-03-10", hi:"ईद-उल-फितर", en:"Eid-ul-Fitr", icon:"🌙", c:"#059669", msg:"ईद मुबारक! आपके जीवन में अमन, चैन और बरकत हो।" },
    { d:"2026-03-26", hi:"राम नवमी", en:"Ram Navami", icon:"🏹", c:"#ea580c", msg:"जय श्री राम! राम नवमी की हार्दिक शुभकामनाएँ।" },
    { d:"2027-04-15", hi:"राम नवमी", en:"Ram Navami", icon:"🏹", c:"#ea580c", msg:"जय श्री राम! राम नवमी की हार्दिक शुभकामनाएँ।" },
    { d:"04-14", hi:"डॉ. भीमराव अंबेडकर जयंती", en:"Ambedkar Jayanti", icon:"📘", c:"#1d4ed8", msg:"बाबा साहेब को शत-शत नमन। शिक्षा ही शक्ति है।" },
    { d:"2026-05-01", hi:"बुद्ध पूर्णिमा", en:"Buddha Purnima", icon:"🪷", c:"#b45309", msg:"भगवान बुद्ध का शांति और करुणा का संदेश आपके जीवन में प्रकाश लाए।" },
    { d:"2027-05-20", hi:"बुद्ध पूर्णिमा", en:"Buddha Purnima", icon:"🪷", c:"#b45309", msg:"भगवान बुद्ध का शांति और करुणा का संदेश आपके जीवन में प्रकाश लाए।" },
    { d:"06-05", hi:"विश्व पर्यावरण दिवस", en:"Environment Day", icon:"🌳", c:"#16a34a", msg:"एक पेड़ माँ के नाम। पर्यावरण बचाएँ, भविष्य बचाएँ।" },
    { d:"06-21", hi:"अंतर्राष्ट्रीय योग दिवस", en:"Yoga Day", icon:"🧘", c:"#0d9488", msg:"करें योग, रहें निरोग। योग दिवस की शुभकामनाएँ।" },
    { d:"2026-08-28", hi:"रक्षाबंधन", en:"Raksha Bandhan", icon:"🧵", c:"#be185d", msg:"भाई-बहन के अटूट प्रेम का त्योहार रक्षाबंधन मुबारक हो।" },
    { d:"2027-08-17", hi:"रक्षाबंधन", en:"Raksha Bandhan", icon:"🧵", c:"#be185d", msg:"भाई-बहन के अटूट प्रेम का त्योहार रक्षाबंधन मुबारक हो।" },
    { d:"08-15", hi:"स्वतंत्रता दिवस", en:"Independence Day", icon:"🇮🇳", c:"#ea580c", msg:"स्वतंत्रता दिवस की हार्दिक शुभकामनाएँ। जय हिंद, जय भारत!" },
    { d:"2026-09-04", hi:"श्रीकृष्ण जन्माष्टमी", en:"Janmashtami", icon:"🦚", c:"#1e40af", msg:"हाथी घोड़ा पालकी, जय कन्हैया लाल की!" },
    { d:"2027-08-25", hi:"श्रीकृष्ण जन्माष्टमी", en:"Janmashtami", icon:"🦚", c:"#1e40af", msg:"हाथी घोड़ा पालकी, जय कन्हैया लाल की!" },
    { d:"09-05", hi:"शिक्षक दिवस", en:"Teacher's Day", icon:"👨‍🏫", c:"#7c2d12", msg:"गुरुजनों को शत-शत नमन। शिक्षक दिवस की शुभकामनाएँ।" },
    { d:"2026-09-14", hi:"गणेश चतुर्थी", en:"Ganesh Chaturthi", icon:"🐘", c:"#c2410c", msg:"गणपति बप्पा मोरया! विघ्नहर्ता आपके सभी विघ्न दूर करें।" },
    { d:"2027-09-04", hi:"गणेश चतुर्थी", en:"Ganesh Chaturthi", icon:"🐘", c:"#c2410c", msg:"गणपति बप्पा मोरया! विघ्नहर्ता आपके सभी विघ्न दूर करें।" },
    { d:"09-14", hi:"हिंदी दिवस", en:"Hindi Diwas", icon:"✍️", c:"#b91c1c", msg:"हिंदी है हम, वतन है हिंदुस्तान हमारा। हिंदी दिवस की शुभकामनाएँ।" },
    { d:"10-02", hi:"गांधी जयंती", en:"Gandhi Jayanti", icon:"🕊️", c:"#57534e", msg:"राष्ट्रपिता महात्मा गांधी को शत-शत नमन। सत्य और अहिंसा ही मार्ग है।" },
    { d:"2026-10-20", hi:"दशहरा", en:"Dussehra", icon:"🏹", c:"#991b1b", msg:"बुराई पर अच्छाई की जीत का पर्व दशहरा मुबारक हो।" },
    { d:"2027-10-09", hi:"दशहरा", en:"Dussehra", icon:"🏹", c:"#991b1b", msg:"बुराई पर अच्छाई की जीत का पर्व दशहरा मुबारक हो।" },
    { d:"2026-11-08", hi:"दीपावली", en:"Diwali", icon:"🪔", c:"#d97706", msg:"दीपों का त्योहार दीपावली आपके जीवन में सुख, समृद्धि और प्रकाश लाए।" },
    { d:"2027-10-28", hi:"दीपावली", en:"Diwali", icon:"🪔", c:"#d97706", msg:"दीपों का त्योहार दीपावली आपके जीवन में सुख, समृद्धि और प्रकाश लाए।" },
    { d:"2026-11-10", hi:"भाई दूज", en:"Bhai Dooj", icon:"💛", c:"#ca8a04", msg:"भाई दूज की हार्दिक शुभकामनाएँ। भाई-बहन का प्रेम सदैव बना रहे।" },
    { d:"2026-11-15", hi:"छठ पूजा", en:"Chhath Puja", icon:"🌅", c:"#ea580c", msg:"छठी मैया की कृपा आप और आपके परिवार पर बनी रहे।" },
    { d:"2027-11-03", hi:"छठ पूजा", en:"Chhath Puja", icon:"🌅", c:"#ea580c", msg:"छठी मैया की कृपा आप और आपके परिवार पर बनी रहे।" },
    { d:"11-14", hi:"बाल दिवस", en:"Children's Day", icon:"🎈", c:"#0284c7", msg:"बच्चे देश का भविष्य हैं। बाल दिवस की शुभकामनाएँ।" },
    { d:"2026-11-24", hi:"गुरु नानक जयंती", en:"Guru Nanak Jayanti", icon:"🙏", c:"#a16207", msg:"वाहेगुरु जी का खालसा, वाहेगुरु जी की फतेह।" },
    { d:"2027-11-14", hi:"गुरु नानक जयंती", en:"Guru Nanak Jayanti", icon:"🙏", c:"#a16207", msg:"वाहेगुरु जी का खालसा, वाहेगुरु जी की फतेह।" },
    { d:"12-25", hi:"क्रिसमस", en:"Christmas", icon:"🎄", c:"#15803d", msg:"मेरी क्रिसमस! आपके जीवन में प्रेम, शांति और खुशियाँ हों।" },
    { d:"12-31", hi:"वर्ष का अंतिम दिन", en:"Year End", icon:"✨", c:"#6d28d9", msg:"बीते वर्ष की यादों के साथ, आने वाले नव वर्ष का स्वागत करें।" }
  ];

  /* ---------------- DATE LOGIC ---------------- */
  function startOfDay(d){ return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function festDate(f, year){
    if (f.d.length === 10) { var p=f.d.split("-"); return new Date(+p[0], +p[1]-1, +p[2]); }
    var q=f.d.split("-"); return new Date(year, +q[0]-1, +q[1]);
  }
  var today = startOfDay(new Date());
  var all = [];
  FESTIVALS.forEach(function(f){
    [today.getFullYear(), today.getFullYear()+1].forEach(function(y){
      var dt = festDate(f, y);
      if (f.d.length===10 && dt.getFullYear()!==y) return;
      all.push({ f:f, date:dt, days:Math.round((dt-today)/86400000) });
    });
  });
  all.sort(function(a,b){ return a.date-b.date; });
  var todays   = all.filter(function(x){ return x.days===0; });
  var upcoming = all.filter(function(x){ return x.days>0; });
  var next     = upcoming[0] || null;
  var MONTHS = ["जनवरी","फरवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"];
  function fmt(dt){ return dt.getDate()+" "+MONTHS[dt.getMonth()]+" "+dt.getFullYear(); }
  function greetingText(x){
    return x.f.icon+" "+x.f.hi+" की हार्दिक शुभकामनाएँ! 🙏\n"+x.f.msg+
      "\n\n— "+CONFIG.ownerName+"\n"+CONFIG.association+", "+CONFIG.place+"\n🌐 "+CONFIG.website;
  }

  /* ---------------- STYLE ---------------- */
  var css = ""
  + "#ak-banner{position:sticky;top:0;z-index:99998;color:#fff;text-align:center;"
  + "font-family:'Segoe UI',system-ui,sans-serif;padding:10px 42px 10px 12px;font-size:15px;"
  + "font-weight:600;line-height:1.45;box-shadow:0 2px 10px rgba(0,0,0,.25);transition:background .6s}"
  + "#ak-banner small{display:block;font-size:12px;font-weight:500;opacity:.92}"
  + "#ak-banner a{color:#fff;text-decoration:underline}"
  + "#ak-banner-x{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.22);"
  + "border:0;color:#fff;width:28px;height:28px;border-radius:50%;font-size:16px;cursor:pointer}"
  + "#ak-fab{position:fixed;right:16px;bottom:16px;z-index:99999;width:60px;height:60px;border-radius:50%;border:3px solid #f5c542;"
  + "background:linear-gradient(135deg,#1e3a8a,#7c2d12);color:#fff;font-size:27px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35)}"
  + "#ak-fab span{position:absolute;top:-4px;right:-4px;background:#dc2626;color:#fff;font-size:11px;font-weight:700;"
  + "min-width:20px;height:20px;border-radius:10px;line-height:20px;padding:0 4px}"
  + "#ak-chat{position:fixed;right:16px;bottom:86px;z-index:99999;width:min(370px,calc(100vw - 24px));"
  + "max-height:min(560px,calc(100vh - 110px));display:none;flex-direction:column;background:#fff;border-radius:18px;overflow:hidden;"
  + "box-shadow:0 14px 44px rgba(0,0,0,.35);font-family:'Segoe UI',system-ui,sans-serif}"
  + "#ak-chat.open{display:flex}"
  + "#ak-head{background:linear-gradient(135deg,#1e3a8a,#7c2d12);color:#fff;padding:14px 16px}"
  + "#ak-head b{font-size:16px}#ak-head small{display:block;opacity:.9;font-size:12px;margin-top:2px}"
  + "#ak-body{padding:14px;overflow-y:auto;background:#fffbeb;font-size:14.5px;line-height:1.55;color:#1f2937}"
  + ".ak-msg{background:#fff;border:1px solid #fde68a;border-radius:12px;padding:10px 12px;margin-bottom:10px;white-space:pre-wrap}"
  + ".ak-btns{display:flex;flex-wrap:wrap;gap:7px;padding:10px 12px;background:#fff;border-top:1px solid #eee}"
  + ".ak-btns button{border:1.5px solid #b45309;color:#92400e;background:#fffbeb;border-radius:20px;"
  + "padding:7px 12px;font-size:13px;font-weight:600;cursor:pointer}"
  + ".ak-copy{background:#b45309!important;color:#fff!important;border-color:#b45309!important}"
  + "#ak-pop{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:18px}"
  + "#ak-pop.open{display:flex}"
  + "#ak-card{background:#fff;border-radius:20px;max-width:420px;width:100%;text-align:center;padding:28px 22px;"
  + "font-family:'Segoe UI',system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.4)}"
  + "#ak-card .ic{font-size:56px}#ak-card h2{margin:8px 0 6px;color:#7c2d12;font-size:24px}"
  + "#ak-card p{color:#374151;line-height:1.6;margin:6px 0}"
  + "#ak-card button{background:linear-gradient(135deg,#b45309,#dc2626);color:#fff;border:0;border-radius:24px;"
  + "padding:11px 30px;font-size:15px;font-weight:700;cursor:pointer;margin-top:14px}"
  + "@media(max-width:600px){#ak-banner{font-size:13.5px}#ak-fab{width:56px;height:56px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------------- TOP ADVERTISEMENT BANNER ---------------- */
  var slides = [];
  todays.forEach(function(x){
    slides.push({ bg:"linear-gradient(90deg,"+x.f.c+",#b45309)",
      html: x.f.icon+" "+x.f.hi+" की हार्दिक शुभकामनाएँ! 🙏<small>"+x.f.msg+" — "+CONFIG.association+", "+CONFIG.place+"</small>" });
  });
  if (next) slides.push({ bg:"linear-gradient(90deg,#1e3a8a,"+next.f.c+")",
    html: next.f.icon+" आगामी: "+next.f.hi+" — "+fmt(next.date)+" (सिर्फ "+next.days+" दिन बाकी!)"+
          "<small>"+CONFIG.association+", "+CONFIG.place+" की ओर से अग्रिम शुभकामनाएँ</small>" });
  if (CONFIG.customAd) slides.push({ bg:"linear-gradient(90deg,#7c2d12,#b45309)",
    html: (CONFIG.customAdLink ? '<a href="'+CONFIG.customAdLink+'">'+CONFIG.customAd+"</a>" : CONFIG.customAd) +
          "<small>"+CONFIG.association+", "+CONFIG.place+"</small>" });
  if (!slides.length) slides.push({ bg:"linear-gradient(90deg,#1e3a8a,#b45309)",
    html:"🙏 "+CONFIG.association+", "+CONFIG.place+" में आपका स्वागत है<small>"+CONFIG.website+"</small>" });

  if (CONFIG.banner) {
    var banner = document.createElement("div"); banner.id = "ak-banner";
    banner.innerHTML = '<div id="ak-banner-txt"></div><button id="ak-banner-x" aria-label="बंद करें">×</button>';
    document.body.insertBefore(banner, document.body.firstChild);
    var si = 0, txt = banner.querySelector("#ak-banner-txt");
    function showSlide(){ banner.style.background = slides[si].bg; txt.innerHTML = slides[si].html; si = (si+1)%slides.length; }
    showSlide();
    var timer = slides.length>1 ? setInterval(showSlide, CONFIG.rotateSeconds*1000) : null;
    banner.querySelector("#ak-banner-x").onclick = function(){ banner.remove(); if(timer) clearInterval(timer); };
  }

  /* ---------------- GREETING POPUP (din me 1 baar) ---------------- */
  if (CONFIG.popup && todays.length) {
    var key = "akhand_greet_" + today.toISOString().slice(0,10);
    var seen = false; try { seen = !!localStorage.getItem(key); } catch(e){}
    if (!seen) {
      var x0 = todays[0], pop = document.createElement("div"); pop.id = "ak-pop";
      pop.innerHTML = '<div id="ak-card"><div class="ic">'+x0.f.icon+'</div><h2>'+x0.f.hi+
        ' की शुभकामनाएँ!</h2><p>'+x0.f.msg+'</p><p><b>'+CONFIG.ownerName+'</b><br>'+
        CONFIG.association+', '+CONFIG.place+'</p><button id="ak-pop-ok">धन्यवाद 🙏</button></div>';
      document.body.appendChild(pop);
      setTimeout(function(){ pop.classList.add("open"); }, 900);
      pop.querySelector("#ak-pop-ok").onclick = function(){
        pop.remove(); try { localStorage.setItem(key,"1"); } catch(e){}
      };
    }
  }

  /* ---------------- AI ASSISTANT WIDGET ---------------- */
  if (!CONFIG.assistant) return;
  var fab = document.createElement("button"); fab.id = "ak-fab"; fab.innerHTML = "🤖<span>1</span>";
  fab.setAttribute("aria-label", CONFIG.assistantName);
  var chat = document.createElement("div"); chat.id = "ak-chat";
  chat.innerHTML =
    '<div id="ak-head"><b>🤖 '+CONFIG.assistantName+'</b><small>'+CONFIG.association+', '+CONFIG.place+' • Online</small></div>'+
    '<div id="ak-body"></div>'+
    '<div class="ak-btns">'+
      '<button data-a="today">📅 आज क्या special है?</button>'+
      '<button data-a="next">🎉 आगामी त्योहार</button>'+
      '<button data-a="wish">✍️ शुभकामना बनाओ</button>'+
      '<button data-a="about">🏛️ संस्था के बारे में</button>'+
      '<button data-a="whatsapp">💬 WhatsApp करें</button>'+
    '</div>';
  document.body.appendChild(chat); document.body.appendChild(fab);
  var body = chat.querySelector("#ak-body"), lastWish = "";
  function say(text, copyable){
    var m = document.createElement("div"); m.className = "ak-msg"; m.textContent = text; body.appendChild(m);
    if (copyable) {
      lastWish = text;
      var b = document.createElement("button"); b.className = "ak-copy"; b.textContent = "📋 Message Copy करें";
      b.style.cssText = "border:0;border-radius:18px;padding:7px 14px;font-weight:700;cursor:pointer;margin:-4px 0 10px";
      b.onclick = function(){
        (navigator.clipboard ? navigator.clipboard.writeText(lastWish) : Promise.reject())
          .then(function(){ b.textContent = "✅ Copy हो गया!"; })
          .catch(function(){ prompt("Message copy करें:", lastWish); });
      };
      body.appendChild(b);
    }
    body.scrollTop = body.scrollHeight;
  }
  var hour = new Date().getHours();
  var greet = hour<12 ? "सुप्रभात ☀️" : hour<17 ? "नमस्कार 🙏" : "शुभ संध्या 🌇";
  say(greet+"! मैं "+CONFIG.assistantName+" हूँ।\nआज "+fmt(today)+" है।"+
      (todays.length ? "\n"+todays[0].f.icon+" आज "+todays[0].f.hi+" है!" :
       next ? "\n"+next.f.icon+" अगला त्योहार "+next.f.hi+" है, "+next.days+" दिन बाद।" : "")+
      "\nनीचे button दबाकर पूछिए 👇");
  fab.onclick = function(){ chat.classList.toggle("open"); var s=fab.querySelector("span"); if(s) s.remove(); };
  chat.querySelectorAll(".ak-btns button").forEach(function(btn){
    btn.onclick = function(){
      var a = btn.getAttribute("data-a");
      if (a==="today") say(todays.length ? greetingText(todays[0])
        : "आज कोई बड़ा त्योहार नहीं है।"+(next ? "\n"+next.f.icon+" अगला: "+next.f.hi+", "+fmt(next.date)+" ("+next.days+" दिन बाद)" : ""));
      if (a==="next") say("🎉 आगामी त्योहार:\n\n"+upcoming.slice(0,6).map(function(x){
        return x.f.icon+" "+x.f.hi+" — "+fmt(x.date)+" ("+x.days+" दिन बाद)"; }).join("\n"));
      if (a==="wish") say(greetingText(todays[0] || next), true);
      if (a==="whatsapp") window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent("नमस्कार 🙏 Akhand Yogdan Association के बारे में जानकारी चाहिए।"),"_blank");
      if (a==="about") say("🏛️ "+CONFIG.association+", "+CONFIG.place+
        "\n🌐 Website: "+CONFIG.website+
        (CONFIG.whatsapp ? "\n📱 WhatsApp: https://wa.me/"+CONFIG.whatsapp : "")+
        "\n\nशिक्षा, सेवा और समाज कल्याण के लिए समर्पित संस्था। 🙏");
    };
  });
})();
