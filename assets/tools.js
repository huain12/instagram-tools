/* Instagram Tools — client-side tool logic. No data leaves the browser. */
var IGTools=(function(){
  function pick(a){return a[Math.floor(Math.random()*a.length)];}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function cap(s){return s?s.charAt(0).toUpperCase()+s.slice(1):s;}

  /* ---------- Bio Generator (Instagram limit: 150 characters) ---------- */
  var BIO_LIMIT=150;
  var BIO_T={
    professional:[
      "{role} | {niche}\nHelping {audience} grow with {kw}\nDM for collaborations",
      "{niche} specialist\n{role} — {kw}\nNew content every week",
      "Official account\n{role} · {niche}\n{kw} | DM to work with me",
      "{role}\nSharing {kw} for {audience}\nLink below for more"
    ],
    friendly:[
      "Hi, I'm into {niche} ✨\n{kw} lover\nHere to share the good stuff",
      "{niche} enthusiast\nCoffee, {kw} and good vibes\nSay hi in the DMs",
      "Just a {role} who loves {kw}\nPosting my {niche} journey\nWelcome aboard",
      "Your friendly {niche} account\n{kw} daily\nThanks for stopping by"
    ],
    creative:[
      "Creating {kw}, one post at a time\n{niche} | {role}\nWatch this space",
      "Turning ideas into {kw}\n{niche} creator\nNew drops weekly",
      "{kw} is my language\n{role} · {niche}\nCollabs open",
      "Less perfection, more {kw}\n{niche} stories\nEst. with love"
    ],
    minimal:[
      "{role}.\n{niche}.",
      "{kw}\n{niche}",
      "{role} — {niche}",
      "simply {kw}"
    ],
    business:[
      "{niche} brand\n{kw} delivered worldwide\nShop via the link below",
      "Helping {audience} with {kw}\n{role} | {niche}\nDM 'START' to begin",
      "{niche} services\nTrusted by {audience}\n{kw} — enquire today",
      "Your {niche} partner\n{kw} that works\nContact via DM"
    ],
    funny:[
      "Professional {kw} enjoyer\n{niche} is my cardio\nNo, I will not fix your Wi-Fi",
      "{role} by day, {kw} fan by night\n{niche} content, zero drama",
      "Here for {kw} and snacks\n{niche} account\nFollow for questionable decisions",
      "Certified {niche} overthinker\n{kw} daily\nSend memes"
    ]
  };
  function makeBio(opts){
    var niche=(opts.niche||'lifestyle').trim()||'lifestyle';
    var role=(opts.role||'Creator').trim()||'Creator';
    var kw=(opts.keywords||niche).trim()||niche;
    var audience=(opts.audience||'you').trim()||'you';
    var style=BIO_T[opts.style]?opts.style:'professional';
    var out=[],seen={};
    var templates=shuffle(BIO_T[style]);
    for(var i=0;i<templates.length&&out.length<4;i++){
      var b=templates[i].replace(/\{niche\}/g,niche).replace(/\{role\}/g,role)
        .replace(/\{kw\}/g,kw).replace(/\{audience\}/g,audience);
      if(!opts.emoji)b=b.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,'').replace(/ {2,}/g,' ').trim();
      if(b.length>BIO_LIMIT)b=b.slice(0,BIO_LIMIT).trim();
      if(!seen[b]){seen[b]=1;out.push(b);}
    }
    return out;
  }

  /* ---------- Hashtag Generator ---------- */
  var TAG_CATS={
    general:['instagood','photooftheday','love','beautiful','happy','picoftheday','follow','instadaily','like4like','instalike'],
    travel:['travel','travelgram','wanderlust','instatravel','travelphotography','adventure','explore','vacation','travelblogger','passportready'],
    fitness:['fitness','gym','workout','fitfam','healthylifestyle','training','fitnessmotivation','gymlife','strong','fitlife'],
    food:['food','foodie','instafood','foodphotography','yummy','delicious','foodstagram','homemade','foodlover','tasty'],
    fashion:['fashion','style','ootd','fashionblogger','instafashion','streetstyle','fashionista','outfitoftheday','trendy','lookbook'],
    business:['business','entrepreneur','marketing','smallbusiness','success','motivation','branding','startup','entrepreneurlife','digitalmarketing'],
    photography:['photography','photo','photographer','naturephotography','portrait','landscape','canon','nikon','streetphotography','photooftheday'],
    beauty:['beauty','makeup','skincare','beautiful','mua','makeupartist','glowup','beautyblogger','cosmetics','selfcare'],
    nature:['nature','naturephotography','landscape','sunset','mountains','ocean','forest','wildlife','earth','outdoors'],
    lifestyle:['lifestyle','life','daily','vibes','aesthetic','mood','inspiration','grateful','mindfulness','slowliving']
  };
  function makeHashtags(keyword,category,count){
    count=count||30;
    var kw=(keyword||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim();
    var words=kw.split(/\s+/).filter(Boolean);
    var tags=[],seen={};
    function add(t){t=t.toLowerCase().replace(/[^a-z0-9]/g,'');if(t&&!seen[t]){seen[t]=1;tags.push('#'+t);}}
    if(words.length){
      add(words.join(''));
      words.forEach(add);
      ['daily','lover','life','gram','community','vibes','tips','inspo','goals','world'].forEach(function(s){add(words.join('')+s);});
      if(words.length>1)add(words[0]+'photography');
    }
    var pool=(TAG_CATS[category]||TAG_CATS.general).concat(TAG_CATS.general);
    shuffle(pool).forEach(add);
    return tags.slice(0,count);
  }

  /* ---------- Caption Generator ---------- */
  var CAP={
    business:{
      short:["Built on {kw}. Backed by results.","Your {kw}, handled.","Small steps, big {kw} energy.","Quality {kw} you can trust."],
      long:["We believe great {kw} starts with listening. That is why every project begins with your goals, your timeline and your budget — and ends with work we are proud to put our name on. Ready to start? Send us a DM today.",
            "Behind every result is a process. Ours is simple: understand the problem, craft the {kw}, refine until it is right. Thank you to every client who trusts us with their vision.",
            "Another week, another {kw} milestone. Thank you to everyone who shared, saved and supported — this growth belongs to the community as much as to us. DM us to be next.",
            "What does good {kw} look like? Clear communication, honest pricing and work delivered on time. That is the standard we hold ourselves to, every single project."]
    },
    lifestyle:{
      short:["Slow mornings and {kw}.","Collecting moments, not things. {kw} edition.","This is your sign to enjoy {kw}.","Grateful for days like this."],
      long:["Some days ask for nothing more than good light, a quiet moment and a little {kw}. Saving this one to remember that the simple days are usually the best ones.",
            "A reminder that {kw} does not need to be perfect to be meaningful. Show up, breathe, enjoy where you are — the rest follows.",
            "Not every {kw} day needs a plan. Sometimes the best reset is a walk, a playlist and nowhere to be. Saving this feeling for the busy weeks ahead.",
            "Building a life around {kw} and the people who make it better. Small routines, real rest, and gratitude for how far things have come."]
    },
    travel:{
      short:["Wander often, wonder always. {kw}.","Take only memories, leave only footprints.","{kw} looks good from here.","Next stop: everywhere."],
      long:["There is something about {kw} that resets everything. New streets, new sounds, the same sky — and suddenly your problems feel smaller and your plans feel bigger. Where should we go next?",
            "Travel tip from today: slow down. The best {kw} moments rarely happen on schedule. They happen in the detours, the wrong turns and the extra coffee stop.",
            "Day one of {kw} and already lost count of the views. Travel has a way of shrinking your worries and stretching your imagination at the same time.",
            "If {kw} is on your list, this is your sign to book it. Go in the shoulder season, wake up early once, and leave one afternoon completely unplanned."]
    },
    fitness:{
      short:["Stronger than yesterday. {kw}.","No shortcuts, just {kw}.","Show up for yourself today.","Progress over perfection."],
      long:["Motivation gets you started, habit keeps you going. Today was about {kw} — not the heaviest session, not the fastest, just an honest one. Stack enough honest days and the results take care of themselves.",
            "Reminder: rest is part of {kw} too. Train hard, recover harder, and never compare your chapter one to someone else's chapter twenty.",
            "Week after week of {kw} and the lesson stays the same: consistency beats intensity. You do not need a perfect program, you need one you will actually repeat.",
            "Form first, ego last. Slowing down my {kw} today to build the strength that lasts. Save this as your reminder to train smart, not just hard."]
    },
    entertainment:{
      short:["POV: {kw} just got interesting.","Wait for it… {kw}.","This {kw} moment lives rent-free.","Tag someone who needs this."],
      long:["Okay but can we talk about {kw} for a second? Because this was not on today's bingo card and yet here we are. Drop your reaction below — wrong answers only.",
            "The {kw} content you did not know you needed, delivered. Save this for later and send it to the friend who will appreciate it most.",
            "The {kw} saga continues and honestly the plot twists write themselves. Part two drops when this hits a thousand saves — your move.",
            "Rating today\'s {kw} a solid ten out of ten, no notes. If you know, you know. If you do not, the comments will explain everything."]
    },
    general:{
      short:["{kw}, but make it memorable.","Just a little {kw} for your feed.","Saving this {kw} moment here.","Good vibes only."],
      long:["Sharing a little {kw} with you today. If this made you pause for even a second, it did its job. Thanks for being here — more coming soon.",
            "Some posts are for the algorithm, this one is for the memories. {kw} deserves a permanent spot on the grid.",
            "A small {kw} appreciation post, because the ordinary days deserve documenting too. Future me will be glad this made the grid.",
            "New chapter, same {kw} energy. Thank you for every like, save and kind word — this little corner of the internet keeps growing because of you."]
    }
  };
  function makeCaptions(opts){
    var cat=CAP[opts.category]?opts.category:'general';
    var kw=(opts.keyword||'this moment').trim()||'this moment';
    var len=opts.length==='long'?'long':'short';
    var pool=shuffle(CAP[cat][len]);
    var out=[];
    for(var i=0;i<Math.min(4,pool.length);i++){
      var c=pool[i].replace(/\{kw\}/g,kw);
      if(opts.emoji)c=c+' '+pick(['✨','📸','💫','🌿','🔥','💛']);
      out.push(c);
    }
    return out;
  }

  /* ---------- Image sizing helpers (pure math, unit-tested) ---------- */
  var PRESETS={
    'post-square':{w:1080,h:1080,label:'Post — Square 1:1'},
    'post-portrait':{w:1080,h:1350,label:'Post — Portrait 4:5'},
    'post-landscape':{w:1080,h:566,label:'Post — Landscape 1.91:1'},
    'story':{w:1080,h:1920,label:'Story 9:16'},
    'reels-cover':{w:1080,h:1920,label:'Reels Cover 9:16'},
    'profile':{w:1080,h:1080,label:'Profile Picture'}
  };
  /* Cover-fit draw rect: source image scaled to cover target, centered + offsets (in target px), zoom>=1 */
  function coverRect(sw,sh,tw,th,zoom,ox,oy){
    zoom=Math.max(1,zoom||1);ox=ox||0;oy=oy||0;
    var scale=Math.max(tw/sw,th/sh)*zoom;
    var dw=sw*scale,dh=sh*scale;
    var dx=(tw-dw)/2+ox,dy=(th-dh)/2+oy;
    dx=Math.min(0,Math.max(tw-dw,dx));
    dy=Math.min(0,Math.max(th-dh,dy));
    return {dx:dx,dy:dy,dw:dw,dh:dh,scale:scale};
  }

  return {makeBio:makeBio,makeHashtags:makeHashtags,makeCaptions:makeCaptions,
          coverRect:coverRect,PRESETS:PRESETS,BIO_LIMIT:BIO_LIMIT,TAG_CATS:Object.keys(TAG_CATS)};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=IGTools;

/* ---------- Browser wiring ---------- */
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',function(){
  function $(id){return document.getElementById(id);}
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}

  /* Bio */
  var bioBtn=$('bioGenerate');
  if(bioBtn){
    function runBio(){
      var bios=IGTools.makeBio({niche:$('bioNiche').value,role:$('bioRole').value,
        keywords:$('bioKeywords').value,audience:$('bioAudience').value,
        style:$('bioStyle').value,emoji:$('bioEmoji').checked});
      $('bioResults').innerHTML=bios.map(function(b){
        return '<div class="result">'+esc(b)+'<div class="meta"><span>'+b.length+' / 150 characters</span>'+
          '<button class="btn ghost small" data-copy="'+encodeURIComponent(b)+'">Copy bio</button></div></div>';
      }).join('');
      wireCopy($('bioResults'));
    }
    bioBtn.addEventListener('click',runBio);
    $('bioRegen').addEventListener('click',runBio);
    runBio();
  }

  /* Hashtags */
  var tagBtn=$('tagGenerate');
  if(tagBtn){
    var current=[];
    function runTags(){
      current=IGTools.makeHashtags($('tagKeyword').value,$('tagCategory').value,parseInt($('tagCount').value,10));
      $('tagResults').innerHTML=current.map(function(t){
        return '<button class="tag" data-copy="'+encodeURIComponent(t)+'">'+t+'</button>';
      }).join('');
      $('tagMeta').textContent=current.length+' hashtags — tap any tag to copy it, or copy all below.';
      wireCopy($('tagResults'));
    }
    tagBtn.addEventListener('click',runTags);
    $('tagCopyAll').addEventListener('click',function(){if(current.length)copyText(current.join(' '));});
    runTags();
  }

  /* Caption */
  var capBtn=$('capGenerate');
  if(capBtn){
    function runCap(){
      var caps=IGTools.makeCaptions({keyword:$('capKeyword').value,category:$('capCategory').value,
        length:$('capLength').value,emoji:$('capEmoji').checked});
      $('capResults').innerHTML=caps.map(function(c){
        return '<div class="result">'+esc(c)+'<div class="meta"><span>'+c.length+' characters</span>'+
          '<button class="btn ghost small" data-copy="'+encodeURIComponent(c)+'">Copy caption</button></div></div>';
      }).join('');
      wireCopy($('capResults'));
    }
    capBtn.addEventListener('click',runCap);
    $('capRegen').addEventListener('click',runCap);
    runCap();
  }

  function wireCopy(root){
    root.querySelectorAll('[data-copy]').forEach(function(el){
      el.addEventListener('click',function(){copyText(decodeURIComponent(el.getAttribute('data-copy')));});
    });
  }

  /* ---------- Image resizers (profile + post/story share the engine) ---------- */
  document.querySelectorAll('[data-resizer]').forEach(function(root){
    var mode=root.getAttribute('data-resizer'); /* 'profile' | 'post' */
    var drop=root.querySelector('.drop'),file=root.querySelector('input[type=file]'),
        canvas=root.querySelector('canvas.preview'),ctx=canvas.getContext('2d'),
        zoom=root.querySelector('.zoom'),bg=root.querySelector('.bgcolor'),
        err=root.querySelector('.err'),dl=root.querySelector('.download'),
        presetSel=root.querySelector('.preset-row'),customW=root.querySelector('.custom-w'),
        customH=root.querySelector('.custom-h');
    var img=null,tw=1080,th=1080,ox=0,oy=0,drag=null;
    if(mode==='profile'){tw=th=1080;}
    function setTarget(w,h){tw=w;th=h;ox=oy=0;draw();}
    if(presetSel)presetSel.querySelectorAll('.preset').forEach(function(p){
      p.addEventListener('click',function(){
        presetSel.querySelectorAll('.preset').forEach(function(x){x.classList.remove('on');});
        p.classList.add('on');
        var pr=IGTools.PRESETS[p.getAttribute('data-preset')];
        if(pr)setTarget(pr.w,pr.h);
      });
    });
    var customBtn=root.querySelector('.custom-apply');
    if(customBtn)customBtn.addEventListener('click',function(){
      var w=Math.max(50,Math.min(4096,parseInt(customW.value,10)||1080));
      var h=Math.max(50,Math.min(4096,parseInt(customH.value,10)||1080));
      if(presetSel)presetSel.querySelectorAll('.preset').forEach(function(x){x.classList.remove('on');});
      setTarget(w,h);
    });
    function load(f){
      if(!f)return;
      if(!/^image\//.test(f.type)){err.textContent='Please choose an image file (JPG, PNG or WebP).';err.style.display='block';return;}
      err.style.display='none';
      var url=URL.createObjectURL(f),im=new Image();
      im.onload=function(){img=im;ox=oy=0;zoom.value=1;draw();URL.revokeObjectURL(url);};
      im.onerror=function(){err.textContent='That image could not be read. Try a different file.';err.style.display='block';};
      im.src=url;
    }
    drop.addEventListener('click',function(){file.click();});
    file.addEventListener('change',function(){load(file.files[0]);});
    ['dragover','dragleave','drop'].forEach(function(ev){
      drop.addEventListener(ev,function(e){e.preventDefault();
        drop.classList.toggle('over',ev==='dragover');
        if(ev==='drop')load(e.dataTransfer.files[0]);});
    });
    function draw(){
      var maxW=520,scale=Math.min(1,maxW/tw);
      canvas.width=Math.round(tw*scale);canvas.height=Math.round(th*scale);
      ctx.fillStyle=bg?bg.value:'#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);
      if(!img){
        ctx.fillStyle='#999';ctx.font='15px sans-serif';ctx.textAlign='center';
        ctx.fillText('Your preview will appear here',canvas.width/2,canvas.height/2);
        return;
      }
      var r=IGTools.coverRect(img.naturalWidth,img.naturalHeight,tw,th,parseFloat(zoom.value),ox,oy);
      ox=r.dx-(tw-r.dw)/2;oy=r.dy-(th-r.dh)/2;
      ctx.drawImage(img,r.dx*scale,r.dy*scale,r.dw*scale,r.dh*scale);
    }
    zoom.addEventListener('input',draw);
    if(bg)bg.addEventListener('input',draw);
    canvas.addEventListener('pointerdown',function(e){if(img){drag={x:e.clientX,y:e.clientY,ox:ox,oy:oy};canvas.setPointerCapture(e.pointerId);}});
    canvas.addEventListener('pointermove',function(e){
      if(!drag)return;
      var scale=canvas.width/tw;
      ox=drag.ox+(e.clientX-drag.x)/scale;oy=drag.oy+(e.clientY-drag.y)/scale;draw();
    });
    canvas.addEventListener('pointerup',function(){drag=null;});
    dl.addEventListener('click',function(){
      if(!img){err.textContent='Upload an image first, then download.';err.style.display='block';return;}
      var out=document.createElement('canvas');out.width=tw;out.height=th;
      var octx=out.getContext('2d');
      octx.fillStyle=bg?bg.value:'#ffffff';octx.fillRect(0,0,tw,th);
      var r=IGTools.coverRect(img.naturalWidth,img.naturalHeight,tw,th,parseFloat(zoom.value),ox,oy);
      octx.drawImage(img,r.dx,r.dy,r.dw,r.dh);
      var fmt=root.querySelector('.format')?root.querySelector('.format').value:'png';
      out.toBlob(function(blob){
        var a=document.createElement('a');
        a.href=URL.createObjectURL(blob);
        a.download=(mode==='profile'?'instagram-profile-picture':'instagram-'+tw+'x'+th)+'.'+(fmt==='jpeg'?'jpg':'png');
        a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
        toast('Download started');
      },'image/'+fmt,0.92);
    });
    draw();
  });
});
