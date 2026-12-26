var o=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)o(n,r,{get:e[r],enumerable:!0});return t&1||o(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},t=e({AttributeToStateChangeEventMap:()=>u,AvailabilityStates:()=>h,MediaStateChangeEvents:()=>c,MediaStateReceiverAttributes:()=>i,MediaUIAttributes:()=>s,MediaUIEvents:()=>y,MediaUIProps:()=>a,PointerTypes:()=>m,ReadyStates:()=>p,StateChangeEventToAttributeMap:()=>l,StreamTypes:()=>g,TextTrackKinds:()=>d,TextTrackModes:()=>f,VolumeLevels:()=>ee,WebkitPresentationModes:()=>te}),y={MEDIA_PLAY_REQUEST:`mediaplayrequest`,MEDIA_PAUSE_REQUEST:`mediapauserequest`,MEDIA_MUTE_REQUEST:`mediamuterequest`,MEDIA_UNMUTE_REQUEST:`mediaunmuterequest`,MEDIA_LOOP_REQUEST:`medialooprequest`,MEDIA_VOLUME_REQUEST:`mediavolumerequest`,MEDIA_SEEK_REQUEST:`mediaseekrequest`,MEDIA_AIRPLAY_REQUEST:`mediaairplayrequest`,MEDIA_ENTER_FULLSCREEN_REQUEST:`mediaenterfullscreenrequest`,MEDIA_EXIT_FULLSCREEN_REQUEST:`mediaexitfullscreenrequest`,MEDIA_PREVIEW_REQUEST:`mediapreviewrequest`,MEDIA_ENTER_PIP_REQUEST:`mediaenterpiprequest`,MEDIA_EXIT_PIP_REQUEST:`mediaexitpiprequest`,MEDIA_ENTER_CAST_REQUEST:`mediaentercastrequest`,MEDIA_EXIT_CAST_REQUEST:`mediaexitcastrequest`,MEDIA_SHOW_TEXT_TRACKS_REQUEST:`mediashowtexttracksrequest`,MEDIA_HIDE_TEXT_TRACKS_REQUEST:`mediahidetexttracksrequest`,MEDIA_SHOW_SUBTITLES_REQUEST:`mediashowsubtitlesrequest`,MEDIA_DISABLE_SUBTITLES_REQUEST:`mediadisablesubtitlesrequest`,MEDIA_TOGGLE_SUBTITLES_REQUEST:`mediatogglesubtitlesrequest`,MEDIA_PLAYBACK_RATE_REQUEST:`mediaplaybackraterequest`,MEDIA_RENDITION_REQUEST:`mediarenditionrequest`,MEDIA_AUDIO_TRACK_REQUEST:`mediaaudiotrackrequest`,MEDIA_SEEK_TO_LIVE_REQUEST:`mediaseektoliverequest`,REGISTER_MEDIA_STATE_RECEIVER:`registermediastatereceiver`,UNREGISTER_MEDIA_STATE_RECEIVER:`unregistermediastatereceiver`},i={MEDIA_CHROME_ATTRIBUTES:`mediachromeattributes`,MEDIA_CONTROLLER:`mediacontroller`},a={MEDIA_AIRPLAY_UNAVAILABLE:`mediaAirplayUnavailable`,MEDIA_AUDIO_TRACK_ENABLED:`mediaAudioTrackEnabled`,MEDIA_AUDIO_TRACK_LIST:`mediaAudioTrackList`,MEDIA_AUDIO_TRACK_UNAVAILABLE:`mediaAudioTrackUnavailable`,MEDIA_BUFFERED:`mediaBuffered`,MEDIA_CAST_UNAVAILABLE:`mediaCastUnavailable`,MEDIA_CHAPTERS_CUES:`mediaChaptersCues`,MEDIA_CURRENT_TIME:`mediaCurrentTime`,MEDIA_DURATION:`mediaDuration`,MEDIA_ENDED:`mediaEnded`,MEDIA_ERROR:`mediaError`,MEDIA_ERROR_CODE:`mediaErrorCode`,MEDIA_ERROR_MESSAGE:`mediaErrorMessage`,MEDIA_FULLSCREEN_UNAVAILABLE:`mediaFullscreenUnavailable`,MEDIA_HAS_PLAYED:`mediaHasPlayed`,MEDIA_HAS_SEEKED:`mediaHasSeeked`,MEDIA_HEIGHT:`mediaHeight`,MEDIA_IS_AIRPLAYING:`mediaIsAirplaying`,MEDIA_IS_CASTING:`mediaIsCasting`,MEDIA_IS_FULLSCREEN:`mediaIsFullscreen`,MEDIA_IS_PIP:`mediaIsPip`,MEDIA_LOADING:`mediaLoading`,MEDIA_MUTED:`mediaMuted`,MEDIA_LOOP:`mediaLoop`,MEDIA_PAUSED:`mediaPaused`,MEDIA_PIP_UNAVAILABLE:`mediaPipUnavailable`,MEDIA_PLAYBACK_RATE:`mediaPlaybackRate`,MEDIA_PREVIEW_CHAPTER:`mediaPreviewChapter`,MEDIA_PREVIEW_COORDS:`mediaPreviewCoords`,MEDIA_PREVIEW_IMAGE:`mediaPreviewImage`,MEDIA_PREVIEW_TIME:`mediaPreviewTime`,MEDIA_RENDITION_LIST:`mediaRenditionList`,MEDIA_RENDITION_SELECTED:`mediaRenditionSelected`,MEDIA_RENDITION_UNAVAILABLE:`mediaRenditionUnavailable`,MEDIA_SEEKABLE:`mediaSeekable`,MEDIA_STREAM_TYPE:`mediaStreamType`,MEDIA_SUBTITLES_LIST:`mediaSubtitlesList`,MEDIA_SUBTITLES_SHOWING:`mediaSubtitlesShowing`,MEDIA_TARGET_LIVE_WINDOW:`mediaTargetLiveWindow`,MEDIA_TIME_IS_LIVE:`mediaTimeIsLive`,MEDIA_VOLUME:`mediaVolume`,MEDIA_VOLUME_LEVEL:`mediaVolumeLevel`,MEDIA_VOLUME_UNAVAILABLE:`mediaVolumeUnavailable`,MEDIA_LANG:`mediaLang`,MEDIA_WIDTH:`mediaWidth`},n=Object.entries(a),s=n.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{}),c=n.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{USER_INACTIVE_CHANGE:`userinactivechange`,BREAKPOINTS_CHANGE:`breakpointchange`,BREAKPOINTS_COMPUTED:`breakpointscomputed`}),l=Object.entries(c).reduce((e,[t,n])=>{let r=s[t];return r&&(e[n]=r),e},{userinactivechange:`userinactive`}),u=Object.entries(s).reduce((e,[t,n])=>{let r=c[t];return r&&(e[n]=r),e},{userinactive:`userinactivechange`}),d={SUBTITLES:`subtitles`,CAPTIONS:`captions`,DESCRIPTIONS:`descriptions`,CHAPTERS:`chapters`,METADATA:`metadata`},f={DISABLED:`disabled`,HIDDEN:`hidden`,SHOWING:`showing`},p={HAVE_NOTHING:0,HAVE_METADATA:1,HAVE_CURRENT_DATA:2,HAVE_FUTURE_DATA:3,HAVE_ENOUGH_DATA:4},m={MOUSE:`mouse`,PEN:`pen`,TOUCH:`touch`},h={UNAVAILABLE:`unavailable`,UNSUPPORTED:`unsupported`},g={LIVE:`live`,ON_DEMAND:`on-demand`,UNKNOWN:`unknown`},ee={HIGH:`high`,MEDIUM:`medium`,LOW:`low`,OFF:`off`},te={INLINE:`inline`,FULLSCREEN:`fullscreen`,PICTURE_IN_PICTURE:`picture-in-picture`};function ne(e){if(e){let{id:t,width:n,height:r}=e;return[t,n,r].filter(e=>e!=null).join(`:`)}}function re(e){if(e){let{id:t,kind:n,language:r,label:i}=e;return[t,n,r,i].filter(e=>e!=null).join(`:`)}}function ie(e){return typeof e==`number`&&!Number.isNaN(e)&&Number.isFinite(e)}var ae=e=>new Promise(t=>setTimeout(t,e)),oe={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function se(e){return String(e).replace(/[&<>"']/g,e=>oe[e])}var _={en:{"Start airplay":`Start airplay`,"Stop airplay":`Stop airplay`,Audio:`Audio`,Captions:`Captions`,"Enable captions":`Enable captions`,"Disable captions":`Disable captions`,"Start casting":`Start casting`,"Stop casting":`Stop casting`,"Enter fullscreen mode":`Enter fullscreen mode`,"Exit fullscreen mode":`Exit fullscreen mode`,Mute:`Mute`,Unmute:`Unmute`,Loop:`Loop`,"Enter picture in picture mode":`Enter picture in picture mode`,"Exit picture in picture mode":`Exit picture in picture mode`,Play:`Play`,Pause:`Pause`,"Playback rate":`Playback rate`,"Playback rate {playbackRate}":`Playback rate {playbackRate}`,Quality:`Quality`,"Seek backward":`Seek backward`,"Seek forward":`Seek forward`,Settings:`Settings`,Auto:`Auto`,"audio player":`audio player`,"video player":`video player`,volume:`volume`,seek:`seek`,"closed captions":`closed captions`,"current playback rate":`current playback rate`,"playback time":`playback time`,"media loading":`media loading`,settings:`settings`,"audio tracks":`audio tracks`,quality:`quality`,play:`play`,pause:`pause`,mute:`mute`,unmute:`unmute`,"chapter: {chapterName}":`chapter: {chapterName}`,live:`live`,Off:`Off`,"start airplay":`start airplay`,"stop airplay":`stop airplay`,"start casting":`start casting`,"stop casting":`stop casting`,"enter fullscreen mode":`enter fullscreen mode`,"exit fullscreen mode":`exit fullscreen mode`,"enter picture in picture mode":`enter picture in picture mode`,"exit picture in picture mode":`exit picture in picture mode`,"seek to live":`seek to live`,"playing live":`playing live`,"seek back {seekOffset} seconds":`seek back {seekOffset} seconds`,"seek forward {seekOffset} seconds":`seek forward {seekOffset} seconds`,"Network Error":`Network Error`,"Decode Error":`Decode Error`,"Source Not Supported":`Source Not Supported`,"Encryption Error":`Encryption Error`,"A network error caused the media download to fail.":`A network error caused the media download to fail.`,"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":`A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.`,"An unsupported error occurred. The server or network failed, or your browser does not support this format.":`An unsupported error occurred. The server or network failed, or your browser does not support this format.`,"The media is encrypted and there are no keys to decrypt it.":`The media is encrypted and there are no keys to decrypt it.`,hour:`hour`,hours:`hours`,minute:`minute`,minutes:`minutes`,second:`second`,seconds:`seconds`,"{time} remaining":`{time} remaining`,"{currentTime} of {totalTime}":`{currentTime} of {totalTime}`,"video not loaded, unknown time.":`video not loaded, unknown time.`}},ce=globalThis.navigator?.language||`en`,le=e=>{ce=e},ue=e=>{let[t]=ce.split(`-`);return _[ce]?.[e]||_[t]?.[e]||_.en?.[e]||e},de=()=>{let[e]=ce.split(`-`);return _[ce]?ce:_[e]?e:`en`},v=(e,t={})=>ue(e).replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):`{${n}}`),r=e({emptyTimeRanges:()=>ge,formatAsTimePhrase:()=>me,formatTime:()=>he,serializeTimeRanges:()=>_e}),fe=[{singular:`hour`,plural:`hours`},{singular:`minute`,plural:`minutes`},{singular:`second`,plural:`seconds`}],pe=(e,t)=>`${e} ${v(e===1?fe[t].singular:fe[t].plural)}`,me=e=>{if(!ie(e))return``;let t=Math.abs(e),n=t!==e,r=[Math.floor(t/3600),Math.floor(t/60%60),Math.floor(t%60)].map((e,t)=>e&&pe(e,t)).filter(e=>e).join(`, `)||pe(0,2);return n?v(`{time} remaining`,{time:r}):r};function he(e,t){let n=!1;e<0&&(n=!0,e=0-e),e=e<0?0:e;let r=Math.floor(e%60),i=Math.floor(e/60%60),a=Math.floor(e/3600),o=Math.floor(t/60%60),s=Math.floor(t/3600);return(isNaN(e)||e===1/0)&&(a=i=r=`0`),a=a>0||s>0?a+`:`:``,i=((a||o>=10)&&i<10?`0`+i:i)+`:`,r=r<10?`0`+r:r,(n?`-`:``)+a+i+r}var ge=Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});function _e(e=ge){return Array.from(e).map((t,n)=>[Number(e.start(n).toFixed(3)),Number(e.end(n).toFixed(3))].join(`:`)).join(` `)}var et=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},tt=class extends et{},nt=class extends tt{constructor(){super(...arguments),this.role=null}},rt=class{observe(){}unobserve(){}disconnect(){}},it={createElement:function(){return new at.HTMLElement},createElementNS:function(){return new at.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(e){return!1}},at={ResizeObserver:rt,document:it,Node:tt,Element:nt,HTMLElement:class extends nt{constructor(){super(...arguments),this.innerHTML=``}get content(){return new at.DocumentFragment}},DocumentFragment:class extends et{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(e){return null},setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return``}},matchMedia(e){return{matches:!1,media:e}},DOMParser:class{parseFromString(e,t){return{body:{textContent:e}}}}},ot=`global`in globalThis&&(globalThis==null?void 0:globalThis.global)===globalThis||typeof window>`u`||window.customElements===void 0,st=Object.keys(at).every(e=>e in globalThis),b=ot&&!st?at:globalThis,x=ot&&!st?it:globalThis.document,ct=new WeakMap,lt=e=>{let t=ct.get(e);return t||ct.set(e,t=new Set),t},ut=new b.ResizeObserver(e=>{for(let t of e)for(let e of lt(t.target))e(t)});function dt(e,t){lt(e).add(t),ut.observe(e)}function ft(e,t){let n=lt(e);n.delete(t),n.size||ut.unobserve(e)}function pt(e){let t={};for(let n of e)t[n.name]=n.value;return t}var mt=(e,t,n=`.value`)=>{let r=e.querySelector(n);r&&(r.textContent=t)},ht=(e,t)=>{let n=`slot[name="${t}"]`,r=e.shadowRoot.querySelector(n);return r?r.children:[]},gt=(e,t)=>ht(e,t)[0],_t=(e,t)=>!e||!t?!1:e?.contains(t)?!0:_t(e,t.getRootNode().host),en=(e,t)=>e?e.closest(t)||en(e.getRootNode().host,t):null;function tn(e=document){let t=e?.activeElement;return t?tn(t.shadowRoot)??t:null}function nn(e,{depth:t=3,checkOpacity:n=!0,checkVisibilityCSS:r=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:n,checkVisibilityCSS:r});let i=e;for(;i&&t>0;){let e=getComputedStyle(i);if(n&&e.opacity===`0`||r&&e.visibility===`hidden`||e.display===`none`)return!1;i=i.parentElement,t--}return!0}function S(e,t){return function(e,t){let n;for(n of e.querySelectorAll(`style:not([media])`)??[]){let e;try{e=n.sheet?.cssRules}catch{continue}for(let n of e??[])if(t(n.selectorText))return n}}(e,e=>e===t)||rn(e,t)}function rn(e,t){let n=e.querySelectorAll(`style:not([media])`)??[],r=n?.[n.length-1];if(!r?.sheet)return console.warn(`Media Chrome: No style sheet found on style tag of`,e),{style:{setProperty:()=>{},removeProperty:()=>``,getPropertyValue:()=>``}};let i=r?.sheet.insertRule(`${t}{}`,r.sheet.cssRules.length);return r.sheet.cssRules?.[i]}function C(e,t,n=NaN){let r=e.getAttribute(t);return r==null?n:+r}function w(e,t,n){let r=+n;n==null||Number.isNaN(r)?e.hasAttribute(t)&&e.removeAttribute(t):C(e,t,void 0)!==r&&e.setAttribute(t,`${r}`)}function T(e,t){return e.hasAttribute(t)}function E(e,t,n){n==null?e.hasAttribute(t)&&e.removeAttribute(t):T(e,t)!=n&&e.toggleAttribute(t,n)}function D(e,t,n=null){return e.getAttribute(t)??n}function O(e,t,n){if(n==null){e.hasAttribute(t)&&e.removeAttribute(t);return}let r=`${n}`;D(e,t,void 0)!==r&&e.setAttribute(t,r)}var an=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},k=(e,t,n)=>(an(e,t,`read from private field`),n?n.call(e):t.get(e)),on=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},sn=(e,t,n,r)=>(an(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),A,cn=class extends b.HTMLElement{constructor(){if(super(),on(this,A,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[i.MEDIA_CONTROLLER,s.MEDIA_PAUSED]}attributeChangedCallback(e,t,n){var r,a,o,s;e===i.MEDIA_CONTROLLER&&(t&&((a=(r=k(this,A))?.unassociateElement)==null||a.call(r,this),sn(this,A,null)),n&&this.isConnected&&(sn(this,A,this.getRootNode()?.getElementById(n)),(s=(o=k(this,A))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,t;this.tabIndex=-1,this.setAttribute(`aria-hidden`,`true`),sn(this,A,function(e){let t=e.getAttribute(i.MEDIA_CONTROLLER);return t?e.getRootNode()?.getElementById(t):en(e,`media-controller`)}(this)),this.getAttribute(i.MEDIA_CONTROLLER)&&((t=(e=k(this,A))?.associateElement)==null||t.call(e,this)),k(this,A)&&(k(this,A).addEventListener(`pointerdown`,this),k(this,A).addEventListener(`click`,this),k(this,A).hasAttribute(`tabindex`)||(k(this,A).tabIndex=0))}disconnectedCallback(){var e,t,n,r;this.getAttribute(i.MEDIA_CONTROLLER)&&((t=(e=k(this,A))?.unassociateElement)==null||t.call(e,this)),(n=k(this,A))==null||n.removeEventListener(`pointerdown`,this),(r=k(this,A))==null||r.removeEventListener(`click`,this),sn(this,A,null)}handleEvent(e){let t=e.composedPath()?.[0];if([`video`,`media-controller`].includes(t?.localName)){if(e.type===`pointerdown`)this._pointerType=e.pointerType;else if(e.type===`click`){let{clientX:t,clientY:n}=e,{left:r,top:i,width:a,height:o}=this.getBoundingClientRect(),s=t-r,c=n-i;if(s<0||c<0||s>a||c>o||a===0&&o===0)return;let l=this._pointerType||`mouse`;if(this._pointerType=void 0,l===m.TOUCH){this.handleTap(e);return}(l===m.MOUSE||l===m.PEN)&&this.handleMouseClick(e)}}}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){E(this,s.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let t=this.mediaPaused?y.MEDIA_PLAY_REQUEST:y.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new b.CustomEvent(t,{composed:!0,bubbles:!0}))}};A=new WeakMap,cn.shadowRootOptions={mode:`open`},cn.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `},b.customElements.get(`media-gesture-receiver`)||b.customElements.define(`media-gesture-receiver`,cn);var ln=cn,un=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},j=(e,t,n)=>(un(e,t,`read from private field`),n?n.call(e):t.get(e)),M=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},N=(e,t,n,r)=>(un(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),P=(e,t,n)=>(un(e,t,`access private method`),n),dn,fn,pn,mn,hn,gn,_n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,F={AUDIO:`audio`,AUTOHIDE:`autohide`,BREAKPOINTS:`breakpoints`,GESTURES_DISABLED:`gesturesdisabled`,KEYBOARD_CONTROL:`keyboardcontrol`,NO_AUTOHIDE:`noautohide`,USER_INACTIVE:`userinactive`,AUTOHIDE_OVER_CONTROLS:`autohideovercontrols`},pr=Object.values(s),mr=`sm:384 md:576 lg:768 xl:960`;function hr(e,t){if(!e.isConnected)return;let n=function(e){let t=e.split(/\s+/);return Object.fromEntries(t.map(e=>e.split(`:`)))}(e.getAttribute(F.BREAKPOINTS)??mr),r=function(e,t){return Object.keys(e).filter(n=>t>=parseInt(e[n]))}(n,t),i=!1;if(Object.keys(n).forEach(t=>{r.includes(t)?e.hasAttribute(`breakpoint${t}`)||(e.setAttribute(`breakpoint${t}`,``),i=!0):e.hasAttribute(`breakpoint${t}`)&&(e.removeAttribute(`breakpoint${t}`),i=!0)}),i){let t=new CustomEvent(c.BREAKPOINTS_CHANGE,{detail:r});e.dispatchEvent(t)}e.breakpointsComputed||(e.breakpointsComputed=!0,e.dispatchEvent(new CustomEvent(c.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}var gr=class extends b.HTMLElement{constructor(){if(super(),M(this,tr),M(this,rr),M(this,ar),M(this,sr),M(this,lr),M(this,dn,void 0),M(this,fn,0),M(this,pn,null),M(this,mn,null),M(this,hn,void 0),this.breakpointsComputed=!1,M(this,gn,e=>{let t=this.media;for(let n of e){if(n.type!==`childList`)continue;let e=n.removedNodes;for(let r of e){if(r.slot!=`media`||n.target!=this)continue;let e=n.previousSibling&&n.previousSibling.previousElementSibling;if(!e||!t)this.mediaUnsetCallback(r);else{let t=e.slot!==`media`;for(;(e=e.previousSibling)!==null;)e.slot==`media`&&(t=!1);t&&this.mediaUnsetCallback(r)}}if(t)for(let e of n.addedNodes)e===t&&this.handleMediaUpdated(t)}}),M(this,_n,!1),M(this,er,e=>{j(this,_n)||(setTimeout(()=>{(function(e){hr(e.target,e.contentRect.width)})(e),N(this,_n,!1)},0),N(this,_n,!0))}),M(this,dr,void 0),M(this,fr,()=>{j(this,dr).assignedElements({flatten:!0}).length?this.handleMediaUpdated(this.media):j(this,pn)&&this.mediaUnsetCallback(j(this,pn))}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}N(this,dn,new MutationObserver(j(this,gn)))}static get observedAttributes(){return[F.AUTOHIDE,F.GESTURES_DISABLED].concat(pr).filter(e=>![s.MEDIA_RENDITION_LIST,s.MEDIA_AUDIO_TRACK_LIST,s.MEDIA_CHAPTERS_CUES,s.MEDIA_WIDTH,s.MEDIA_HEIGHT,s.MEDIA_ERROR,s.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,t,n){e.toLowerCase()==F.AUTOHIDE&&(this.autohide=n)}get media(){let e=this.querySelector(`:scope > [slot=media]`);return e?.nodeName==`SLOT`&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(N(this,pn,e),e.localName.includes(`-`)&&await b.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;j(this,dn).observe(this,{childList:!0,subtree:!0}),dt(this,j(this,er));let t=this.getAttribute(F.AUDIO)==null?v(`video player`):v(`audio player`);this.setAttribute(`role`,`region`),this.setAttribute(`aria-label`,t),this.handleMediaUpdated(this.media),this.setAttribute(F.USER_INACTIVE,``),hr(this,this.getBoundingClientRect().width);let n=this.querySelector(`:scope > slot[slot=media]`);n&&(N(this,dr,n),j(this,dr).addEventListener(`slotchange`,j(this,fr))),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointermove`,this),this.addEventListener(`pointerup`,this),this.addEventListener(`mouseleave`,this),this.addEventListener(`keyup`,this),(e=b.window)==null||e.addEventListener(`mouseup`,this)}disconnectedCallback(){var e;ft(this,j(this,er)),clearTimeout(j(this,mn)),j(this,dn).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=b.window)==null||e.removeEventListener(`mouseup`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointermove`,this),this.removeEventListener(`pointerup`,this),this.removeEventListener(`mouseleave`,this),this.removeEventListener(`keyup`,this),j(this,dr)&&(j(this,dr).removeEventListener(`slotchange`,j(this,fr)),N(this,dr,null)),N(this,_n,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){N(this,pn,null)}handleEvent(e){switch(e.type){case`pointerdown`:N(this,fn,e.timeStamp);break;case`pointermove`:P(this,tr,nr).call(this,e);break;case`pointerup`:P(this,rr,ir).call(this,e);break;case`mouseleave`:P(this,ar,or).call(this);break;case`mouseup`:this.removeAttribute(F.KEYBOARD_CONTROL);break;case`keyup`:P(this,lr,ur).call(this),this.setAttribute(F.KEYBOARD_CONTROL,``)}}set autohide(e){let t=Number(e);N(this,hn,isNaN(t)?0:t)}get autohide(){return(j(this,hn)===void 0?2:j(this,hn)).toString()}get breakpoints(){return D(this,F.BREAKPOINTS)}set breakpoints(e){O(this,F.BREAKPOINTS,e)}get audio(){return T(this,F.AUDIO)}set audio(e){E(this,F.AUDIO,e)}get gesturesDisabled(){return T(this,F.GESTURES_DISABLED)}set gesturesDisabled(e){E(this,F.GESTURES_DISABLED,e)}get keyboardControl(){return T(this,F.KEYBOARD_CONTROL)}set keyboardControl(e){E(this,F.KEYBOARD_CONTROL,e)}get noAutohide(){return T(this,F.NO_AUTOHIDE)}set noAutohide(e){E(this,F.NO_AUTOHIDE,e)}get autohideOverControls(){return T(this,F.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){E(this,F.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return T(this,F.USER_INACTIVE)}set userInteractive(e){E(this,F.USER_INACTIVE,e)}};dn=new WeakMap,fn=new WeakMap,pn=new WeakMap,mn=new WeakMap,hn=new WeakMap,gn=new WeakMap,_n=new WeakMap,er=new WeakMap,tr=new WeakSet,nr=function(e){if(e.pointerType!==`mouse`&&e.timeStamp-j(this,fn)<250)return;P(this,sr,cr).call(this),clearTimeout(j(this,mn));let t=this.hasAttribute(F.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(e.target)||t)&&P(this,lr,ur).call(this)},rr=new WeakSet,ir=function(e){if(e.pointerType===`touch`){let t=!this.hasAttribute(F.USER_INACTIVE);[this,this.media].includes(e.target)&&t?P(this,ar,or).call(this):P(this,lr,ur).call(this)}else e.composedPath().some(e=>[`media-play-button`,`media-fullscreen-button`].includes(e?.localName))&&P(this,lr,ur).call(this)},ar=new WeakSet,or=function(){if(j(this,hn)<0||this.hasAttribute(F.USER_INACTIVE))return;this.setAttribute(F.USER_INACTIVE,``);let e=new b.CustomEvent(c.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},sr=new WeakSet,cr=function(){if(!this.hasAttribute(F.USER_INACTIVE))return;this.removeAttribute(F.USER_INACTIVE);let e=new b.CustomEvent(c.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},lr=new WeakSet,ur=function(){P(this,sr,cr).call(this),clearTimeout(j(this,mn));let e=parseInt(this.autohide);e<0||N(this,mn,setTimeout(()=>{P(this,ar,or).call(this)},e*1e3))},dr=new WeakMap,fr=new WeakMap,gr.shadowRootOptions={mode:`open`},gr.getTemplateHTML=function(e){return`
    <style>
      
      :host([${s.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${F.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${F.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${F.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${F.AUDIO}])[${F.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${F.AUDIO}])[${F.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${F.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${F.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${F.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${F.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${F.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${F.USER_INACTIVE}]:not([${s.MEDIA_PAUSED}]):not([${s.MEDIA_IS_AIRPLAYING}]):not([${s.MEDIA_IS_CASTING}]):not([${F.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${F.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${F.USER_INACTIVE}]:not([${F.NO_AUTOHIDE}]):not([${s.MEDIA_PAUSED}]):not([${s.MEDIA_IS_CASTING}]):not([${F.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${F.USER_INACTIVE}][${F.AUTOHIDE_OVER_CONTROLS}]:not([${F.NO_AUTOHIDE}]):not([${s.MEDIA_PAUSED}]):not([${s.MEDIA_IS_CASTING}]):not([${F.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${F.AUDIO}])[${s.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${F.AUDIO}])[${s.MEDIA_STREAM_TYPE}="${g.ON_DEMAND}"][${s.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${ln.shadowRootOptions.mode}">
          ${ln.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `},b.customElements.get(`media-container`)||b.customElements.define(`media-container`,gr);var _r=gr,ei=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},ti=(e,t,n)=>(ei(e,t,`read from private field`),n?n.call(e):t.get(e)),ni=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ri=(e,t,n,r)=>(ei(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ii=(e,t,n)=>(ei(e,t,`access private method`),n),ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,gi,_i,ea,ta,na={OPEN:`open`,ANCHOR:`anchor`},ra=class extends b.HTMLElement{constructor(){super(),ni(this,ci),ni(this,ui),ni(this,fi),ni(this,mi),ni(this,gi),ni(this,ea),ni(this,ai,!1),ni(this,oi,null),ni(this,si,null)}static get observedAttributes(){return[na.OPEN,na.ANCHOR]}get open(){return T(this,na.OPEN)}set open(e){E(this,na.OPEN,e)}handleEvent(e){switch(e.type){case`invoke`:ii(this,mi,hi).call(this,e);break;case`focusout`:ii(this,gi,_i).call(this,e);break;case`keydown`:ii(this,ea,ta).call(this,e)}}connectedCallback(){ii(this,ci,li).call(this),this.role||=`dialog`,this.addEventListener(`invoke`,this),this.addEventListener(`focusout`,this),this.addEventListener(`keydown`,this)}disconnectedCallback(){this.removeEventListener(`invoke`,this),this.removeEventListener(`focusout`,this),this.removeEventListener(`keydown`,this)}attributeChangedCallback(e,t,n){ii(this,ci,li).call(this),e===na.OPEN&&n!==t&&(this.open?ii(this,ui,di).call(this):ii(this,fi,pi).call(this))}focus(){ri(this,oi,tn());let e=!this.dispatchEvent(new Event(`focus`,{composed:!0,cancelable:!0})),t=!this.dispatchEvent(new Event(`focusin`,{composed:!0,bubbles:!0,cancelable:!0}));e||t||this.querySelector(`[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]`)?.focus()}get keysUsed(){return[`Escape`,`Tab`]}};ai=new WeakMap,oi=new WeakMap,si=new WeakMap,ci=new WeakSet,li=function(){if(!ti(this,ai)&&(ri(this,ai,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e),queueMicrotask(()=>{let{style:e}=S(this.shadowRoot,`:host`);e.setProperty(`transition`,`display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in`)})}},ui=new WeakSet,di=function(){var e;(e=ti(this,si))==null||e.setAttribute(`aria-expanded`,`true`),this.dispatchEvent(new Event(`open`,{composed:!0,bubbles:!0})),this.addEventListener(`transitionend`,()=>this.focus(),{once:!0})},fi=new WeakSet,pi=function(){var e;(e=ti(this,si))==null||e.setAttribute(`aria-expanded`,`false`),this.dispatchEvent(new Event(`close`,{composed:!0,bubbles:!0}))},mi=new WeakSet,hi=function(e){ri(this,si,e.relatedTarget),_t(this,e.relatedTarget)||(this.open=!this.open)},gi=new WeakSet,_i=function(e){var t;_t(this,e.relatedTarget)||((t=ti(this,oi))==null||t.focus(),ti(this,si)&&ti(this,si)!==e.relatedTarget&&this.open&&(this.open=!1))},ea=new WeakSet,ta=function(e){var t,n,r,i,a;let{key:o,ctrlKey:s,altKey:c,metaKey:l}=e;s||c||l||this.keysUsed.includes(o)&&(e.preventDefault(),e.stopPropagation(),o===`Tab`?(e.shiftKey?(n=(t=this.previousElementSibling)?.focus)==null||n.call(t):(i=(r=this.nextElementSibling)?.focus)==null||i.call(r),this.blur()):o===`Escape`&&((a=ti(this,oi))==null||a.focus(),this.open=!1))},ra.shadowRootOptions={mode:`open`},ra.getTemplateHTML=function(e){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(e)}
  `},ra.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},b.customElements.get(`media-chrome-dialog`)||b.customElements.define(`media-chrome-dialog`,ra);var ia=ra,aa=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},oa=(e,t,n)=>(aa(e,t,`read from private field`),n?n.call(e):t.get(e)),sa=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ca,la,ua={HOTKEYS:`hotkeys`},da=[{keys:[{key:` `,label:`Space`},{key:`k`}],description:`Toggle Playback`},{keys:[{key:`m`}],description:`Toggle mute`},{keys:[{key:`f`}],description:`Toggle fullscreen`},{keys:[{key:`c`}],description:`Toggle captions or subtitles, if available`},{keys:[{key:`p`}],description:`Toggle Picture in Picture`},{keys:[{key:`ArrowLeft`,label:`←`},{key:`j`}],description:`Seek back 10s`},{keys:[{key:`ArrowRight`,label:`→`},{key:`l`}],description:`Seek forward 10s`},{keys:[{key:`ArrowUp`,label:`↑`}],description:`Turn volume up`},{keys:[{key:`ArrowDown`,label:`↓`}],description:`Turn volume down`},{keys:[{key:`<`,label:`< (SHIFT+,)`}],description:`Decrease playback rate`},{keys:[{key:`>`,label:`> (SHIFT+.)`}],description:`Increase playback rate`},{keys:[{key:`shift+/`,label:`SHIFT+/`}],description:`Show keyboard shortcuts`}];function fa(e){return e===` `?`nospace`:`no${e.toLowerCase()}`}function pa(e){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${function(e){let t=new Set(e?.split(/\s+/));return da.map(({keys:e,description:n})=>({keys:e.filter(({key:e})=>!t.has(fa(e))),description:n})).filter(({keys:e})=>e.length)}(e).map(({keys:e,description:t})=>`
        <tr>
          <td>
            <div class="key-combo">${e.map(({key:e,label:t=e},n)=>n>0?`<span class="key-separator">or</span><span class="key">${t}</span>`:`<span class="key">${t}</span>`).join(``)}</div>
          </td>
          <td class="description">${t}</td>
        </tr>
      `).join(``)}</table>
  `}var ma=class extends ra{constructor(){super(...arguments),sa(this,ca,e=>{if(!this.open)return;let t=this.shadowRoot?.querySelector(`#content`);if(!t)return;let n=e.composedPath(),r=n[0]===this||n.includes(this),i=n.includes(t);r&&!i&&(this.open=!1)}),sa(this,la,e=>{if(!this.open)return;let t=e.shiftKey&&(e.key===`/`||e.key===`?`);e.key!==`Escape`&&!t||e.ctrlKey||e.altKey||e.metaKey||(this.open=!1,e.preventDefault(),e.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,ua.HOTKEYS]}get hotkeys(){return D(this,ua.HOTKEYS)??void 0}set hotkeys(e){O(this,ua.HOTKEYS,e)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener(`click`,oa(this,ca)),document.addEventListener(`keydown`,oa(this,la)))}disconnectedCallback(){this.removeEventListener(`click`,oa(this,ca)),document.removeEventListener(`keydown`,oa(this,la))}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`open`)this.open?(this.addEventListener(`click`,oa(this,ca)),document.addEventListener(`keydown`,oa(this,la))):(this.removeEventListener(`click`,oa(this,ca)),document.removeEventListener(`keydown`,oa(this,la)));else if(e===ua.HOTKEYS&&n!==t){let e=this.shadowRoot?.querySelector(`#content`);e&&(e.innerHTML=pa(n))}}};ca=new WeakMap,la=new WeakMap,ma.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${pa(e[ua.HOTKEYS])}
    </slot>
  `},b.customElements.get(`media-keyboard-shortcuts-dialog`)||b.customElements.define(`media-keyboard-shortcuts-dialog`,ma);var ha=ma,ga=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},I=(e,t,n)=>(ga(e,t,`read from private field`),n?n.call(e):t.get(e)),_a=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},eo=(e,t,n,r)=>(ga(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),to,no,ro,io,ao,oo,so=class{constructor(e,t,{defaultValue:n}={defaultValue:void 0}){_a(this,ao),_a(this,to,void 0),_a(this,no,void 0),_a(this,ro,void 0),_a(this,io,new Set),eo(this,to,e),eo(this,no,t),eo(this,ro,new Set(n))}[Symbol.iterator](){return I(this,ao,oo).values()}get length(){return I(this,ao,oo).size}get value(){return[...I(this,ao,oo)].join(` `)??``}set value(e){e!==this.value&&(eo(this,io,new Set),this.add(...e?.split(` `)??[]))}toString(){return this.value}item(e){return[...I(this,ao,oo)][e]}values(){return I(this,ao,oo).values()}forEach(e,t){I(this,ao,oo).forEach(e,t)}add(...e){var t;e.forEach(e=>I(this,io).add(e)),this.value===``&&!I(this,to)?.hasAttribute(`${I(this,no)}`)||(t=I(this,to))==null||t.setAttribute(`${I(this,no)}`,`${this.value}`)}remove(...e){var t;e.forEach(e=>I(this,io).delete(e)),(t=I(this,to))==null||t.setAttribute(`${I(this,no)}`,`${this.value}`)}contains(e){return I(this,ao,oo).has(e)}toggle(e,t){return t===void 0?this.contains(e)?(this.remove(e),!1):(this.add(e),!0):t?(this.add(e),!0):(this.remove(e),!1)}replace(e,t){return this.remove(e),this.add(t),e===t}};to=new WeakMap,no=new WeakMap,ro=new WeakMap,io=new WeakMap,ao=new WeakSet,oo=function(){return I(this,io).size?I(this,io):I(this,ro)};var co=(e=``)=>e.split(/\s+/),lo=(e=``)=>{let[t,n,r]=e.split(`:`),i=r===void 0?void 0:decodeURIComponent(r);return{kind:t===`cc`?d.CAPTIONS:d.SUBTITLES,language:n,label:i}},uo=(e=``,t={})=>co(e).map(e=>{let n=lo(e);return{...t,...n}}),fo=e=>e?Array.isArray(e)?e.map(e=>typeof e==`string`?lo(e):e):typeof e==`string`?uo(e):[e]:[],po=({kind:e,label:t,language:n}={kind:`subtitles`})=>`${e===`captions`?`cc`:`sb`}:${n}:${encodeURIComponent(t??``)}`,mo=(e=[])=>Array.prototype.map.call(e,po).join(` `),ho=(e,t)=>n=>n[e]===t,go=e=>{let t=Object.entries(e).map(([e,t])=>ho(e,t));return e=>t.every(t=>t(e))},_o=(e,t=[],n=[])=>{let r=fo(n).map(go);Array.from(t).filter(e=>r.some(t=>t(e))).forEach(t=>{t.mode=e})},es=(e,t=()=>!0)=>{if(!e?.textTracks)return[];let n=typeof t==`function`?t:go(t);return Array.from(e.textTracks).filter(n)},ts=e=>!!e.mediaSubtitlesShowing?.length||e.hasAttribute(s.MEDIA_SUBTITLES_SHOWING),ns=e=>{let{media:t,fullscreenElement:n}=e;try{let e=n&&`requestFullscreen`in n?`requestFullscreen`:n&&`webkitRequestFullScreen`in n?`webkitRequestFullScreen`:void 0;if(e){let t=n[e]?.call(n);if(t instanceof Promise)return t.catch(()=>{})}else t?.webkitEnterFullscreen?t.webkitEnterFullscreen():t?.requestFullscreen&&t.requestFullscreen()}catch(e){console.error(e)}},rs=`exitFullscreen`in x?`exitFullscreen`:`webkitExitFullscreen`in x?`webkitExitFullscreen`:`webkitCancelFullScreen`in x?`webkitCancelFullScreen`:void 0,is=e=>{let{documentElement:t}=e;if(rs){let e=(t?.[rs])?.call(t);if(e instanceof Promise)return e.catch(()=>{})}},as=`fullscreenElement`in x?`fullscreenElement`:`webkitFullscreenElement`in x?`webkitFullscreenElement`:void 0,os=e=>{let{documentElement:t,media:n}=e,r=t?.[as];return!r&&`webkitDisplayingFullscreen`in n&&`webkitPresentationMode`in n&&n.webkitDisplayingFullscreen&&n.webkitPresentationMode===te.FULLSCREEN?n:r},ss=e=>{let{media:t,documentElement:n,fullscreenElement:r=t}=e;if(!t||!n)return!1;let i=os(e);if(!i)return!1;if(i===r||i===t)return!0;if(i.localName.includes(`-`)){let e=i.shadowRoot;if(!(as in e))return _t(i,r);for(;e?.[as];){if(e[as]===r)return!0;e=e[as]?.shadowRoot}}return!1},cs=`fullscreenEnabled`in x?`fullscreenEnabled`:`webkitFullscreenEnabled`in x?`webkitFullscreenEnabled`:void 0,ls=e=>{let{documentElement:t,media:n}=e;return!!t?.[cs]||n&&`webkitSupportsFullscreen`in n},us,ds=()=>{var e;return us||=((e=x)?.createElement)?.call(e,`video`)},fs=async(e=ds())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let n=new AbortController,r=await Promise.race([ps(e,n.signal),ms(e,t)]);return n.abort(),r},ps=(e,t)=>new Promise(n=>{e.addEventListener(`volumechange`,()=>n(!0),{signal:t})}),ms=async(e,t)=>{for(let n=0;n<10;n++){if(e.volume===t)return!1;await ae(10)}return e.volume!==t},hs=/.*Version\/.*Safari\/.*/.test(b.navigator.userAgent),gs=(e=ds())=>b.matchMedia(`(display-mode: standalone)`).matches&&hs?!1:typeof e?.requestPictureInPicture==`function`,_s=(e=ds())=>ls({documentElement:x,media:e}),ec=_s(),tc=gs(),nc=!!b.WebKitPlaybackTargetAvailabilityEvent,rc=!!b.chrome,ic=e=>es(e.media,e=>[d.SUBTITLES,d.CAPTIONS].includes(e.kind)).sort((e,t)=>e.kind>=t.kind?1:-1),ac=e=>es(e.media,e=>e.mode===f.SHOWING&&[d.SUBTITLES,d.CAPTIONS].includes(e.kind)),oc=(e,t)=>{let n=ic(e),r=ac(e),i=!!r.length;if(n.length){if(t===!1||i&&t!==!0)_o(f.DISABLED,n,r);else if(t===!0||!i&&t!==!1){let t=n[0],{options:i}=e;if(!i?.noSubtitlesLangPref){let e=b.localStorage.getItem(`media-chrome-pref-subtitles-lang`),r=e?[e,...b.navigator.languages]:b.navigator.languages,i=n.filter(e=>r.some(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))).sort((e,t)=>r.findIndex(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))-r.findIndex(e=>t.language.toLowerCase().startsWith(e.split(`-`)[0])));i[0]&&(t=i[0])}let{language:a,label:o,kind:s}=t;_o(f.DISABLED,n,r),_o(f.SHOWING,n,[{language:a,label:o,kind:s}])}}},sc=(e,t)=>e===t?!0:e==null||t==null||typeof e!=typeof t?!1:typeof e==`number`&&Number.isNaN(e)&&Number.isNaN(t)?!0:typeof e==`object`?Array.isArray(e)?cc(e,t):Object.entries(e).every(([e,n])=>e in t&&sc(n,t[e])):!1,cc=(e,t)=>{let n=Array.isArray(e),r=Array.isArray(t);return n===r?n||r?e.length===t.length&&e.every((e,n)=>sc(e,t[n])):!0:!1},lc=Object.values(g),uc,dc=fs().then(e=>uc=e),fc=async(...e)=>{await Promise.all(e.filter(e=>e).map(async e=>{if(!(`localName`in e&&e instanceof b.HTMLElement))return;let t=e.localName;if(!t.includes(`-`))return;let n=b.customElements.get(t);n&&e instanceof n||(await b.customElements.whenDefined(t),b.customElements.upgrade(e))}))},pc=new b.DOMParser,mc=e=>e&&(pc.parseFromString(e,`text/html`).body.textContent||e),hc={mediaError:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorCode:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.code},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorMessage:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.message??``},mediaEvents:[`emptied`,`error`,`playing`]},mediaWidth:{get(e){let{media:t}=e;return t?.videoWidth??0},mediaEvents:[`resize`]},mediaHeight:{get(e){let{media:t}=e;return t?.videoHeight??0},mediaEvents:[`resize`]},mediaPaused:{get(e){let{media:t}=e;return t?.paused??!0},set(e,t){var n;let{media:r}=t;r&&(e?r.pause():(n=r.play())==null||n.catch(()=>{}))},mediaEvents:[`play`,`playing`,`pause`,`emptied`]},mediaHasPlayed:{get(e,t){let{media:n}=e;return n?t?t.type===`playing`:!n.paused:!1},mediaEvents:[`playing`,`emptied`]},mediaHasSeeked:{get(e,t){let{media:n}=e;return n?t?t.type===`seeking`:!!n.seeking:!1},mediaEvents:[`seeking`,`emptied`]},mediaEnded:{get(e){let{media:t}=e;return t?.ended??!1},mediaEvents:[`seeked`,`ended`,`emptied`]},mediaPlaybackRate:{get(e){let{media:t}=e;return t?.playbackRate??1},set(e,t){let{media:n}=t;n&&Number.isFinite(+e)&&(n.playbackRate=+e)},mediaEvents:[`ratechange`,`loadstart`]},mediaMuted:{get(e){let{media:t}=e;return t?.muted??!1},set(e,t){let{media:n,options:{noMutedPref:r}={}}=t;if(n){n.muted=e;try{let t=b.localStorage.getItem(`media-chrome-pref-muted`)!==null,i=n.hasAttribute(`muted`);if(r){t&&b.localStorage.removeItem(`media-chrome-pref-muted`);return}if(i&&!t)return;b.localStorage.setItem(`media-chrome-pref-muted`,e?`true`:`false`)}catch(e){console.debug(`Error setting muted pref`,e)}}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noMutedPref:n}}=t,{media:r}=t;if(!(!r||r.muted||n))try{let n=b.localStorage.getItem(`media-chrome-pref-muted`)===`true`;hc.mediaMuted.set(n,t),e(n)}catch(e){console.debug(`Error getting muted pref`,e)}}]},mediaLoop:{get(e){let{media:t}=e;return t?.loop},set(e,t){let{media:n}=t;n&&(n.loop=e)},mediaEvents:[`medialooprequest`]},mediaVolume:{get(e){let{media:t}=e;return t?.volume??1},set(e,t){let{media:n,options:{noVolumePref:r}={}}=t;if(n){try{e==null?b.localStorage.removeItem(`media-chrome-pref-volume`):!n.hasAttribute(`muted`)&&!r&&b.localStorage.setItem(`media-chrome-pref-volume`,e.toString())}catch(e){console.debug(`Error setting volume pref`,e)}Number.isFinite(+e)&&(n.volume=+e)}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:n}}=t;if(!n)try{let{media:n}=t;if(!n)return;let r=b.localStorage.getItem(`media-chrome-pref-volume`);if(r==null)return;hc.mediaVolume.set(+r,t),e(+r)}catch(e){console.debug(`Error getting volume pref`,e)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return t?.volume===void 0?`high`:t.muted||t.volume===0?`off`:t.volume<.5?`low`:t.volume<.75?`medium`:`high`},mediaEvents:[`volumechange`]},mediaCurrentTime:{get(e){let{media:t}=e;return t?.currentTime??0},set(e,t){let{media:n}=t;n&&ie(e)&&(n.currentTime=e)},mediaEvents:[`timeupdate`,`loadedmetadata`,`seeking`]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:n}={}}=e;return n&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?n:Number.isFinite(t?.duration)?t.duration:NaN},mediaEvents:[`durationchange`,`loadedmetadata`,`emptied`]},mediaLoading:{get(e){let{media:t}=e;return t?.readyState<3},mediaEvents:[`waiting`,`playing`,`emptied`]},mediaSeekable:{get(e){let{media:t}=e;if(!t?.seekable?.length)return;let n=t.seekable.start(0),r=t.seekable.end(t.seekable.length-1);if(n||r)return[Number(n.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:[`loadedmetadata`,`emptied`,`progress`,`seekablechange`]},mediaBuffered:{get(e){let{media:t}=e,n=t?.buffered??[];return Array.from(n).map((e,t)=>[Number(n.start(t).toFixed(3)),Number(n.end(t).toFixed(3))])},mediaEvents:[`progress`,`emptied`]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:n}={}}=e,r=[g.LIVE,g.ON_DEMAND].includes(n)?n:void 0;if(!t)return r;let{streamType:i}=t;if(lc.includes(i))return i===g.UNKNOWN?r:i;let a=t.duration;return a===1/0?g.LIVE:Number.isFinite(a)?g.ON_DEMAND:r},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return NaN;let{targetLiveWindow:n}=t,r=hc.mediaStreamType.get(e);return(n==null||Number.isNaN(n))&&r===g.LIVE?0:n},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`,`targetlivewindowchange`]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:n=10}={}}=e;if(!t)return!1;if(typeof t.liveEdgeStart==`number`)return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(hc.mediaStreamType.get(e)!==g.LIVE)return!1;let r=t.seekable;if(!r)return!0;if(!r.length)return!1;let i=r.end(r.length-1)-n;return t.currentTime>=i},mediaEvents:[`playing`,`timeupdate`,`progress`,`waiting`,`emptied`]},mediaSubtitlesList:{get(e){return ic(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`]},mediaSubtitlesShowing:{get(e){return ac(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{var n,r;let{media:i,options:a}=t;if(!i)return;let o=e=>{a.defaultSubtitles&&(!e||[d.CAPTIONS,d.SUBTITLES].includes(e?.track?.kind))&&oc(t,!0)};return i.addEventListener(`loadstart`,o),(n=i.textTracks)==null||n.addEventListener(`addtrack`,o),(r=i.textTracks)==null||r.addEventListener(`removetrack`,o),()=>{var e,t;i.removeEventListener(`loadstart`,o),(e=i.textTracks)==null||e.removeEventListener(`addtrack`,o),(t=i.textTracks)==null||t.removeEventListener(`removetrack`,o)}}]},mediaChaptersCues:{get(e){let{media:t}=e;if(!t)return[];let[n]=es(t,{kind:d.CHAPTERS});return Array.from(n?.cues??[]).map(({text:e,startTime:t,endTime:n})=>({text:mc(e),startTime:t,endTime:n}))},mediaEvents:[`loadstart`,`loadedmetadata`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{let{media:n}=t;if(!n)return;let r=n.querySelector(`track[kind="chapters"][default][src]`),i=n.shadowRoot?.querySelector(`:is(video,audio) > track[kind="chapters"][default][src]`);return r?.addEventListener(`load`,e),i?.addEventListener(`load`,e),()=>{r?.removeEventListener(`load`,e),i?.removeEventListener(`load`,e)}}]},mediaIsPip:{get(e){let{media:t,documentElement:n}=e;if(!t||!n||!n.pictureInPictureElement)return!1;if(n.pictureInPictureElement===t)return!0;if(n.pictureInPictureElement instanceof HTMLMediaElement)return t.localName?.includes(`-`)?_t(t,n.pictureInPictureElement):!1;if(n.pictureInPictureElement.localName.includes(`-`)){let e=n.pictureInPictureElement.shadowRoot;for(;e?.pictureInPictureElement;){if(e.pictureInPictureElement===t)return!0;e=e.pictureInPictureElement?.shadowRoot}}return!1},set(e,t){let{media:n}=t;if(n){if(e){if(!x.pictureInPictureEnabled){console.warn(`MediaChrome: Picture-in-picture is not enabled`);return}if(!n.requestPictureInPicture){console.warn(`MediaChrome: The current media does not support picture-in-picture`);return}let e=()=>{console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.`)};n.requestPictureInPicture().catch(t=>{if(t.code===11){if(!n.src){console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a src set.`);return}if(n.readyState===0&&n.preload===`none`){let t=()=>{n.removeEventListener(`loadedmetadata`,r),n.preload=`none`},r=()=>{n.requestPictureInPicture().catch(e),t()};n.addEventListener(`loadedmetadata`,r),n.preload=`metadata`,setTimeout(()=>{n.readyState===0&&e(),t()},1e3)}else throw t}else throw t})}else x.pictureInPictureElement&&x.exitPictureInPicture()}},mediaEvents:[`enterpictureinpicture`,`leavepictureinpicture`]},mediaRenditionList:{get(e){let{media:t}=e;return[...t?.videoRenditions??[]].map(e=>({...e}))},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaRenditionSelected:{get(e){let{media:t}=e;return t?.videoRenditions?.[t.videoRenditions?.selectedIndex]?.id},set(e,t){let{media:n}=t;if(!n?.videoRenditions){console.warn(`MediaController: Rendition selection not supported by this media.`);return}let r=e,i=Array.prototype.findIndex.call(n.videoRenditions,e=>e.id==r);n.videoRenditions.selectedIndex!=i&&(n.videoRenditions.selectedIndex=i)},mediaEvents:[`emptied`],videoRenditionsEvents:[`addrendition`,`removerendition`,`change`]},mediaAudioTrackList:{get(e){let{media:t}=e;return[...t?.audioTracks??[]]},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaAudioTrackEnabled:{get(e){let{media:t}=e;return[...t?.audioTracks??[]].find(e=>e.enabled)?.id},set(e,t){let{media:n}=t;if(!n?.audioTracks){console.warn(`MediaChrome: Audio track selection not supported by this media.`);return}let r=e;for(let e of n.audioTracks)e.enabled=r==e.id},mediaEvents:[`emptied`],audioTracksEvents:[`addtrack`,`removetrack`,`change`]},mediaIsFullscreen:{get(e){return ss(e)},set(e,t,n){var r;e?(ns(t),n.detail&&!t.media?.inert&&((r=t.media)==null||r.focus())):is(t)},rootEvents:[`fullscreenchange`,`webkitfullscreenchange`],mediaEvents:[`webkitbeginfullscreen`,`webkitendfullscreen`,`webkitpresentationmodechanged`]},mediaIsCasting:{get(e){let{media:t}=e;return!t?.remote||t.remote?.state===`disconnected`?!1:t.remote.state===`connected`},set(e,t){let{media:n}=t;n&&(e&&n.remote?.state!==`disconnected`||(e||n.remote?.state===`connected`)&&(typeof n.remote.prompt==`function`?n.remote.prompt().catch(()=>{}):console.warn(`MediaChrome: Casting is not supported in this environment`)))},remoteEvents:[`connect`,`connecting`,`disconnect`]},mediaIsAirplaying:{get(){return!1},set(e,t){let{media:n}=t;n&&(n.webkitShowPlaybackTargetPicker&&b.WebKitPlaybackTargetAvailabilityEvent?n.webkitShowPlaybackTargetPicker():console.error(`MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment`))},mediaEvents:[`webkitcurrentplaybacktargetiswirelesschanged`]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!ec||!_s(t))return h.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;if(!tc||!gs(t))return h.UNSUPPORTED;if(t?.disablePictureInPicture)return h.UNAVAILABLE}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(uc===!1||t?.volume==null)return h.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{uc??dc.then(t=>e(t?void 0:h.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t=`not-available`}={}){let{media:n}=e;if(!rc||!n?.remote?.state)return h.UNSUPPORTED;if(t!=null&&t!==`available`)return h.UNAVAILABLE},stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get(e,t){if(!nc)return h.UNSUPPORTED;if(t?.availability===`not-available`)return h.UNAVAILABLE},mediaEvents:[`webkitplaybacktargetavailabilitychanged`],stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){let{media:t}=e;if(!t?.videoRenditions)return h.UNSUPPORTED;if(!t.videoRenditions?.length)return h.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaAudioTrackUnavailable:{get(e){let{media:t}=e;if(!t?.audioTracks)return h.UNSUPPORTED;if((t.audioTracks?.length??0)<=1)return h.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaLang:{get(e){let{options:{mediaLang:t}={}}=e;return t??`en`}}},gc={[y.MEDIA_PREVIEW_REQUEST](e,t,{detail:n}){let{media:r}=t,i=n??void 0,a,o;if(r&&i!=null){let[e]=es(r,{kind:d.METADATA,label:`thumbnails`}),t=Array.prototype.find.call(e?.cues??[],(e,t,n)=>t===0?e.endTime>i:t===n.length-1?e.startTime<=i:e.startTime<=i&&e.endTime>i);if(t){let e=/'^(?:[a-z]+:)?\/\//i.test(t.text)?void 0:r?.querySelector(`track[label="thumbnails"]`)?.src,n=new URL(t.text,e);o=new URLSearchParams(n.hash).get(`#xywh`).split(`,`).map(e=>+e),a=n.href}}let s=e.mediaDuration.get(t),c=e.mediaChaptersCues.get(t).find((e,t,n)=>t===n.length-1&&s===e.endTime?e.startTime<=i&&e.endTime>=i:e.startTime<=i&&e.endTime>i)?.text;return n!=null&&c==null&&(c=``),{mediaPreviewTime:i,mediaPreviewImage:a,mediaPreviewCoords:o,mediaPreviewChapter:c}},[y.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[y.MEDIA_PLAY_REQUEST](e,t){let n=e.mediaStreamType.get(t)===g.LIVE,r=!t.options?.noAutoSeekToLive,i=e.mediaTargetLiveWindow.get(t)>0;if(n&&r&&!i){let n=e.mediaSeekable.get(t)?.[1];if(n){let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)}}e.mediaPaused.set(!1,t)},[y.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:n}){let r=n;e.mediaPlaybackRate.set(r,t)},[y.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[y.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[y.MEDIA_LOOP_REQUEST](e,t,{detail:n}){let r=!!n;return e.mediaLoop.set(r,t),{mediaLoop:r}},[y.MEDIA_VOLUME_REQUEST](e,t,{detail:n}){let r=n;r&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(r,t)},[y.MEDIA_SEEK_REQUEST](e,t,{detail:n}){let r=n;e.mediaCurrentTime.set(r,t)},[y.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){let n=e.mediaSeekable.get(t)?.[1];if(Number.isNaN(Number(n)))return;let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)},[y.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:n}){let{options:r}=t,i=ic(t),a=fo(n),o=a[0]?.language;o&&!r.noSubtitlesLangPref&&b.localStorage.setItem(`media-chrome-pref-subtitles-lang`,o),_o(f.SHOWING,i,a)},[y.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:n}){let r=ic(t),i=n??[];_o(f.DISABLED,r,i)},[y.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:n}){oc(t,n)},[y.MEDIA_RENDITION_REQUEST](e,t,{detail:n}){let r=n;e.mediaRenditionSelected.set(r,t)},[y.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:n}){let r=n;e.mediaAudioTrackEnabled.set(r,t)},[y.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[y.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[y.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t,n){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t,n)},[y.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[y.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[y.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[y.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}},_c=({media:e,fullscreenElement:t,documentElement:n,stateMediator:r=hc,requestMap:i=gc,options:a={},monitorStateOwnersOnlyWithSubscriptions:o=!0})=>{let s=[],c={options:{...a}},l=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),u=e=>{e!=null&&(sc(e,l)||(l=Object.freeze({...l,...e}),s.forEach(e=>e(l))))},d=()=>{let e=Object.entries(r).reduce((e,[t,{get:n}])=>(e[t]=n(c),e),{});u(e)},f={},p,m=async(e,t)=>{let n=!!p;if(p={...c,...p??{},...e},n)return;await fc(...Object.values(e));let i=s.length>0&&t===0&&o,a=c.media!==p.media,l=c.media?.textTracks!==p.media?.textTracks,m=c.media?.videoRenditions!==p.media?.videoRenditions,h=c.media?.audioTracks!==p.media?.audioTracks,g=c.media?.remote!==p.media?.remote,ee=c.documentElement!==p.documentElement,te=!!c.media&&(a||i),ne=!!c.media?.textTracks&&(l||i),re=!!c.media?.videoRenditions&&(m||i),ie=!!c.media?.audioTracks&&(h||i),ae=!!c.media?.remote&&(g||i),oe=!!c.documentElement&&(ee||i),se=te||ne||re||ie||ae||oe,_=s.length===0&&t===1&&o,ce=!!p.media&&(a||_),le=!!p.media?.textTracks&&(l||_),ue=!!p.media?.videoRenditions&&(m||_),de=!!p.media?.audioTracks&&(h||_),v=!!p.media?.remote&&(g||_),y=!!p.documentElement&&(ee||_),fe=ce||le||ue||de||v||y;(se||fe)&&Object.entries(r).forEach(([e,{get:t,mediaEvents:n=[],textTracksEvents:r=[],videoRenditionsEvents:i=[],audioTracksEvents:a=[],remoteEvents:o=[],rootEvents:s=[],stateOwnersUpdateHandlers:l=[]}])=>{f[e]||(f[e]={});let d=n=>{let r=t(c,n);u({[e]:r})},m;m=f[e].mediaEvents,n.forEach(t=>{m&&te&&(c.media.removeEventListener(t,m),f[e].mediaEvents=void 0),ce&&(p.media.addEventListener(t,d),f[e].mediaEvents=d)}),m=f[e].textTracksEvents,r.forEach(t=>{var n,r;m&&ne&&((n=c.media.textTracks)==null||n.removeEventListener(t,m),f[e].textTracksEvents=void 0),le&&((r=p.media.textTracks)==null||r.addEventListener(t,d),f[e].textTracksEvents=d)}),m=f[e].videoRenditionsEvents,i.forEach(t=>{var n,r;m&&re&&((n=c.media.videoRenditions)==null||n.removeEventListener(t,m),f[e].videoRenditionsEvents=void 0),ue&&((r=p.media.videoRenditions)==null||r.addEventListener(t,d),f[e].videoRenditionsEvents=d)}),m=f[e].audioTracksEvents,a.forEach(t=>{var n,r;m&&ie&&((n=c.media.audioTracks)==null||n.removeEventListener(t,m),f[e].audioTracksEvents=void 0),de&&((r=p.media.audioTracks)==null||r.addEventListener(t,d),f[e].audioTracksEvents=d)}),m=f[e].remoteEvents,o.forEach(t=>{var n,r;m&&ae&&((n=c.media.remote)==null||n.removeEventListener(t,m),f[e].remoteEvents=void 0),v&&((r=p.media.remote)==null||r.addEventListener(t,d),f[e].remoteEvents=d)}),m=f[e].rootEvents,s.forEach(t=>{m&&oe&&(c.documentElement.removeEventListener(t,m),f[e].rootEvents=void 0),y&&(p.documentElement.addEventListener(t,d),f[e].rootEvents=d)});let h=f[e].stateOwnersUpdateHandlers;if(h&&se&&(Array.isArray(h)?h:[h]).forEach(e=>{typeof e==`function`&&e()}),fe){let t=l.map(e=>e(d,p)).filter(e=>typeof e==`function`);f[e].stateOwnersUpdateHandlers=t.length===1?t[0]:t}else se&&(f[e].stateOwnersUpdateHandlers=void 0)}),Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0};return m({media:e,fullscreenElement:t,documentElement:n,options:a}),{dispatch(e){let{type:t,detail:n}=e;i[t]&&l.mediaErrorCode==null?u(i[t](r,c,e)):t===`mediaelementchangerequest`?m({media:n}):t===`fullscreenelementchangerequest`?m({fullscreenElement:n}):t===`documentelementchangerequest`?m({documentElement:n}):t===`optionschangerequest`&&(Object.entries(n??{}).forEach(([e,t])=>{c.options[e]=t}),d())},getState(){return l},subscribe(e){return m({},s.length+1),s.push(e),e(l),()=>{let t=s.indexOf(e);t>=0&&(m({},s.length-1),s.splice(t,1))}}}},el=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},L=(e,t,n)=>(el(e,t,`read from private field`),n?n.call(e):t.get(e)),R=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},z=(e,t,n,r)=>(el(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),tl=(e,t,n)=>(el(e,t,`access private method`),n),nl,rl,B,V,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l=[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Enter`,` `,`f`,`m`,`k`,`c`,`l`,`j`,`>`,`<`,`p`],eu=10,tu=.025,nu=.25,ru=.25,iu=2,H={DEFAULT_SUBTITLES:`defaultsubtitles`,DEFAULT_STREAM_TYPE:`defaultstreamtype`,DEFAULT_DURATION:`defaultduration`,FULLSCREEN_ELEMENT:`fullscreenelement`,HOTKEYS:`hotkeys`,KEYBOARD_BACKWARD_SEEK_OFFSET:`keyboardbackwardseekoffset`,KEYBOARD_FORWARD_SEEK_OFFSET:`keyboardforwardseekoffset`,KEYBOARD_DOWN_VOLUME_STEP:`keyboarddownvolumestep`,KEYBOARD_UP_VOLUME_STEP:`keyboardupvolumestep`,KEYS_USED:`keysused`,LANG:`lang`,LOOP:`loop`,LIVE_EDGE_OFFSET:`liveedgeoffset`,NO_AUTO_SEEK_TO_LIVE:`noautoseektolive`,NO_DEFAULT_STORE:`nodefaultstore`,NO_HOTKEYS:`nohotkeys`,NO_MUTED_PREF:`nomutedpref`,NO_SUBTITLES_LANG_PREF:`nosubtitleslangpref`,NO_VOLUME_PREF:`novolumepref`,SEEK_TO_LIVE_OFFSET:`seektoliveoffset`},au=class extends gr{constructor(){super(),R(this,cl),R(this,dl),R(this,pl),R(this,hl),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,R(this,nl,new so(this,H.HOTKEYS)),R(this,rl,void 0),R(this,B,void 0),R(this,V,null),R(this,il,void 0),R(this,al,void 0),R(this,ol,e=>{var t;(t=L(this,B))==null||t.dispatch(e)}),R(this,sl,void 0),R(this,ul,e=>{let{key:t,shiftKey:n}=e;n&&(t===`/`||t===`?`)||_l.includes(t)?this.keyboardShortcutHandler(e):this.removeEventListener(`keyup`,L(this,ul))}),this.associateElement(this);let e={};z(this,il,t=>{Object.entries(t).forEach(([t,n])=>{if(t in e&&e[t]===n)return;this.propagateMediaState(t,n);let r=t.toLowerCase(),i=new b.CustomEvent(u[r],{composed:!0,detail:n});this.dispatchEvent(i)}),e=t})}static get observedAttributes(){return super.observedAttributes.concat(H.NO_HOTKEYS,H.HOTKEYS,H.DEFAULT_STREAM_TYPE,H.DEFAULT_SUBTITLES,H.DEFAULT_DURATION,H.NO_MUTED_PREF,H.NO_VOLUME_PREF,H.LANG,H.LOOP,H.LIVE_EDGE_OFFSET,H.SEEK_TO_LIVE_OFFSET,H.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return L(this,B)}set mediaStore(e){var t;L(this,B)&&((t=L(this,al))==null||t.call(this),z(this,al,void 0)),z(this,B,e),!L(this,B)&&!this.hasAttribute(H.NO_DEFAULT_STORE)?tl(this,cl,ll).call(this):z(this,al,L(this,B)?.subscribe(L(this,il)))}get fullscreenElement(){return L(this,rl)??this}set fullscreenElement(e){var t;this.hasAttribute(H.FULLSCREEN_ELEMENT)&&this.removeAttribute(H.FULLSCREEN_ELEMENT),z(this,rl,e),(t=L(this,B))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}get defaultSubtitles(){return T(this,H.DEFAULT_SUBTITLES)}set defaultSubtitles(e){E(this,H.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return D(this,H.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){O(this,H.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return C(this,H.DEFAULT_DURATION)}set defaultDuration(e){w(this,H.DEFAULT_DURATION,e)}get noHotkeys(){return T(this,H.NO_HOTKEYS)}set noHotkeys(e){E(this,H.NO_HOTKEYS,e)}get keysUsed(){return D(this,H.KEYS_USED)}set keysUsed(e){O(this,H.KEYS_USED,e)}get liveEdgeOffset(){return C(this,H.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){w(this,H.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return T(this,H.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){E(this,H.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return T(this,H.NO_VOLUME_PREF)}set noVolumePref(e){E(this,H.NO_VOLUME_PREF,e)}get noMutedPref(){return T(this,H.NO_MUTED_PREF)}set noMutedPref(e){E(this,H.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return T(this,H.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){E(this,H.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return T(this,H.NO_DEFAULT_STORE)}set noDefaultStore(e){E(this,H.NO_DEFAULT_STORE,e)}get resolvedLang(){return de()}attributeChangedCallback(e,t,n){var r,i,a,o,s,c,l,u,d,f;if(super.attributeChangedCallback(e,t,n),e===H.NO_HOTKEYS)n!==t&&n===``?(this.hasAttribute(H.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):n!==t&&n===null&&this.enableHotkeys(),tl(this,pl,ml).call(this);else if(e===H.HOTKEYS)L(this,nl).value=n,tl(this,pl,ml).call(this);else if(e===H.DEFAULT_SUBTITLES&&n!==t)(r=L(this,B))==null||r.dispatch({type:`optionschangerequest`,detail:{defaultSubtitles:this.hasAttribute(H.DEFAULT_SUBTITLES)}});else if(e===H.DEFAULT_STREAM_TYPE)(i=L(this,B))==null||i.dispatch({type:`optionschangerequest`,detail:{defaultStreamType:this.getAttribute(H.DEFAULT_STREAM_TYPE)??void 0}});else if(e===H.LIVE_EDGE_OFFSET&&n!==t)(a=L(this,B))==null||a.dispatch({type:`optionschangerequest`,detail:{liveEdgeOffset:this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(H.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(H.SEEK_TO_LIVE_OFFSET):this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0}});else if(e===H.SEEK_TO_LIVE_OFFSET&&n!==t)(o=L(this,B))==null||o.dispatch({type:`optionschangerequest`,detail:{seekToLiveOffset:this.hasAttribute(H.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(H.SEEK_TO_LIVE_OFFSET):this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0}});else if(e===H.NO_AUTO_SEEK_TO_LIVE)(s=L(this,B))==null||s.dispatch({type:`optionschangerequest`,detail:{noAutoSeekToLive:this.hasAttribute(H.NO_AUTO_SEEK_TO_LIVE)}});else if(e===H.FULLSCREEN_ELEMENT){let e=n?this.getRootNode()?.getElementById(n):void 0;z(this,rl,e),(c=L(this,B))==null||c.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}else e===H.LANG&&n!==t?(le(n),(l=L(this,B))==null||l.dispatch({type:`optionschangerequest`,detail:{mediaLang:n}})):e===H.LOOP&&n!==t?(u=L(this,B))==null||u.dispatch({type:y.MEDIA_LOOP_REQUEST,detail:n!=null}):e===H.NO_VOLUME_PREF&&n!==t?(d=L(this,B))==null||d.dispatch({type:`optionschangerequest`,detail:{noVolumePref:this.hasAttribute(H.NO_VOLUME_PREF)}}):e===H.NO_MUTED_PREF&&n!==t&&((f=L(this,B))==null||f.dispatch({type:`optionschangerequest`,detail:{noMutedPref:this.hasAttribute(H.NO_MUTED_PREF)}}))}connectedCallback(){var e,t;this.associateElement(this),!L(this,B)&&!this.hasAttribute(H.NO_DEFAULT_STORE)&&tl(this,cl,ll).call(this),(e=L(this,B))==null||e.dispatch({type:`documentelementchangerequest`,detail:x}),(t=L(this,B))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement}),super.connectedCallback(),L(this,B)&&!L(this,al)&&z(this,al,L(this,B)?.subscribe(L(this,il))),L(this,sl)!==void 0&&L(this,B)&&this.media&&setTimeout(()=>{var e;this.media?.textTracks?.length&&((e=L(this,B))==null||e.dispatch({type:y.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:L(this,sl)}))},0),this.hasAttribute(H.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,t,n,r,i;if((e=super.disconnectedCallback)==null||e.call(this),this.disableHotkeys(),L(this,B)){let e=L(this,B).getState();z(this,sl,!!e.mediaSubtitlesShowing?.length),(t=L(this,B))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:void 0}),(n=L(this,B))==null||n.dispatch({type:`documentelementchangerequest`,detail:void 0}),(r=L(this,B))==null||r.dispatch({type:y.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}L(this,al)&&((i=L(this,al))==null||i.call(this),z(this,al,void 0)),this.unassociateElement(this),L(this,V)&&(L(this,V).remove(),z(this,V,null))}mediaSetCallback(e){var t;super.mediaSetCallback(e),(t=L(this,B))==null||t.dispatch({type:`mediaelementchangerequest`,detail:e}),e.hasAttribute(`tabindex`)||(e.tabIndex=-1)}mediaUnsetCallback(e){var t;super.mediaUnsetCallback(e),(t=L(this,B))==null||t.dispatch({type:`mediaelementchangerequest`,detail:void 0})}propagateMediaState(e,t){gu(this.mediaStateReceivers,e,t)}associateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;if(t.has(e))return;let n=_u(e,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(y).forEach(t=>{e.addEventListener(t,L(this,ol))}),t.set(e,n)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;t.has(e)&&(t.get(e)(),t.delete(e),Object.values(y).forEach(t=>{e.removeEventListener(t,L(this,ol))}))}registerMediaStateReceiver(e){if(!e)return;let t=this.mediaStateReceivers;t.indexOf(e)>-1||(t.push(e),L(this,B)&&Object.entries(L(this,B).getState()).forEach(([t,n])=>{gu([e],t,n)}))}unregisterMediaStateReceiver(e){let t=this.mediaStateReceivers,n=t.indexOf(e);n<0||t.splice(n,1)}enableHotkeys(){this.addEventListener(`keydown`,tl(this,dl,fl))}disableHotkeys(){this.removeEventListener(`keydown`,tl(this,dl,fl)),this.removeEventListener(`keyup`,L(this,ul))}get hotkeys(){return L(this,nl)}set hotkeys(e){O(this,H.HOTKEYS,e)}keyboardShortcutHandler(e){let t=e.target,n,r,i;if(!(t.getAttribute(H.KEYS_USED)?.split(` `)??t?.keysUsed??[]).map(e=>e===`Space`?` `:e).filter(Boolean).includes(e.key)&&!L(this,nl).contains(fa(e.key))&&(!e.shiftKey||e.key!==`/`&&e.key!==`?`||!L(this,nl).contains(`noshift+/`)))switch(e.key){case` `:case`k`:n=L(this,B).getState().mediaPaused?y.MEDIA_PLAY_REQUEST:y.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new b.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`m`:n=this.mediaStore.getState().mediaVolumeLevel===`off`?y.MEDIA_UNMUTE_REQUEST:y.MEDIA_MUTE_REQUEST,this.dispatchEvent(new b.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`f`:n=this.mediaStore.getState().mediaIsFullscreen?y.MEDIA_EXIT_FULLSCREEN_REQUEST:y.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new b.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`c`:this.dispatchEvent(new b.CustomEvent(y.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case`ArrowLeft`:case`j`:{let e=this.hasAttribute(H.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(H.KEYBOARD_BACKWARD_SEEK_OFFSET):eu;r=Math.max((this.mediaStore.getState().mediaCurrentTime??0)-e,0),i=new b.CustomEvent(y.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowRight`:case`l`:{let e=this.hasAttribute(H.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(H.KEYBOARD_FORWARD_SEEK_OFFSET):eu;r=Math.max((this.mediaStore.getState().mediaCurrentTime??0)+e,0),i=new b.CustomEvent(y.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowUp`:{let e=this.hasAttribute(H.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(H.KEYBOARD_UP_VOLUME_STEP):tu;r=Math.min((this.mediaStore.getState().mediaVolume??1)+e,1),i=new b.CustomEvent(y.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowDown`:{let e=this.hasAttribute(H.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(H.KEYBOARD_DOWN_VOLUME_STEP):tu;r=Math.max((this.mediaStore.getState().mediaVolume??1)-e,0),i=new b.CustomEvent(y.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`<`:{let e=this.mediaStore.getState().mediaPlaybackRate??1;r=Math.max(e-nu,ru).toFixed(2),i=new b.CustomEvent(y.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`>`:{let e=this.mediaStore.getState().mediaPlaybackRate??1;r=Math.min(e+nu,iu).toFixed(2),i=new b.CustomEvent(y.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`/`:case`?`:e.shiftKey&&tl(this,hl,gl).call(this);break;case`p`:n=this.mediaStore.getState().mediaIsPip?y.MEDIA_EXIT_PIP_REQUEST:y.MEDIA_ENTER_PIP_REQUEST,i=new b.CustomEvent(n,{composed:!0,bubbles:!0}),this.dispatchEvent(i)}}};nl=new WeakMap,rl=new WeakMap,B=new WeakMap,V=new WeakMap,il=new WeakMap,al=new WeakMap,ol=new WeakMap,sl=new WeakMap,cl=new WeakSet,ll=function(){this.mediaStore=_c({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(H.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(H.DEFAULT_DURATION)?+this.getAttribute(H.DEFAULT_DURATION):void 0,defaultStreamType:this.getAttribute(H.DEFAULT_STREAM_TYPE)??void 0,liveEdgeOffset:this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(H.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(H.SEEK_TO_LIVE_OFFSET):this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(H.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(H.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(H.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(H.NO_SUBTITLES_LANG_PREF)}})},ul=new WeakMap,dl=new WeakSet,fl=function(e){let{metaKey:t,altKey:n,ctrlKey:r,key:i,shiftKey:a}=e,o=a&&(i===`/`||i===`?`);if(o&&L(this,V)?.open||t||n||r||!o&&!_l.includes(i)){this.removeEventListener(`keyup`,L(this,ul));return}let s=e.target,c=s instanceof HTMLElement&&(s.tagName.toLowerCase()===`media-volume-range`||s.tagName.toLowerCase()===`media-time-range`);[` `,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(i)&&!L(this,nl).contains(fa(i))&&!c&&e.preventDefault(),this.addEventListener(`keyup`,L(this,ul),{once:!0})},pl=new WeakSet,ml=function(){L(this,V)&&(L(this,V).hotkeys=L(this,nl).value||void 0,this.noHotkeys||L(this,nl).contains(`noshift+/`))&&(L(this,V).open=!1)},hl=new WeakSet,gl=function(){L(this,V)||(z(this,V,x.createElement(`media-keyboard-shortcuts-dialog`)),tl(this,pl,ml).call(this),this.appendChild(L(this,V))),L(this,V).open=!0};var ou=Object.values(s),su=Object.values(a),cu=e=>{var t;let{observedAttributes:n}=e.constructor;!n&&e.nodeName?.includes(`-`)&&(b.customElements.upgrade(e),{observedAttributes:n}=e.constructor);let r=((t=(e?.getAttribute)?.call(e,i.MEDIA_CHROME_ATTRIBUTES))?.split)?.call(t,/\s+/);return Array.isArray(n||r)?(n||r).filter(e=>ou.includes(e)):[]},lu=e=>(e.nodeName?.includes(`-`)&&b.customElements.get(e.nodeName?.toLowerCase())&&!(e instanceof b.customElements.get(e.nodeName.toLowerCase()))&&b.customElements.upgrade(e),su.some(t=>t in e)),uu=e=>lu(e)||!!cu(e).length,du=e=>(e?.join)?.call(e,`:`),fu={[s.MEDIA_SUBTITLES_LIST]:mo,[s.MEDIA_SUBTITLES_SHOWING]:mo,[s.MEDIA_SEEKABLE]:du,[s.MEDIA_BUFFERED]:e=>e?.map(du).join(` `),[s.MEDIA_PREVIEW_COORDS]:e=>e?.join(` `),[s.MEDIA_RENDITION_LIST]:function(e){return e?.map(ne).join(` `)},[s.MEDIA_AUDIO_TRACK_LIST]:function(e){return e?.map(re).join(` `)}},pu=async(e,t,n)=>{if(e.isConnected||await ae(0),typeof n==`boolean`||n==null)return E(e,t,n);if(typeof n==`number`)return w(e,t,n);if(typeof n==`string`)return O(e,t,n);if(Array.isArray(n)&&!n.length)return e.removeAttribute(t);let r=fu[t]?.call(fu,n)??n;return e.setAttribute(t,r)},mu=e=>!!e.closest?.call(e,`*[slot="media"]`),hu=(e,t)=>{if(mu(e))return;let n=(e,t)=>{uu(e)&&t(e);let{children:n=[]}=e??{},r=e?.shadowRoot?.children??[];[...n,...r].forEach(e=>hu(e,t))},r=e?.nodeName.toLowerCase();r.includes(`-`)&&!uu(e)?b.customElements.whenDefined(r).then(()=>{n(e,t)}):n(e,t)},gu=(e,t,n)=>{e.forEach(e=>{if(t in e){e[t]=n;return}let r=cu(e),i=t.toLowerCase();r.includes(i)&&pu(e,i,n)})},_u=(e,t,n)=>{hu(e,t);let r=e=>{t(e?.composedPath()[0]??e.target)},a=e=>{n(e?.composedPath()[0]??e.target)};e.addEventListener(y.REGISTER_MEDIA_STATE_RECEIVER,r),e.addEventListener(y.UNREGISTER_MEDIA_STATE_RECEIVER,a);let o=e=>{e.forEach(e=>{let{addedNodes:r=[],removedNodes:a=[],type:o,target:s,attributeName:c}=e;o===`childList`?(Array.prototype.forEach.call(r,e=>hu(e,t)),Array.prototype.forEach.call(a,e=>hu(e,n))):o===`attributes`&&c===i.MEDIA_CHROME_ATTRIBUTES&&(uu(s)?t(s):n(s))})},s=[],c=e=>{let r=e.target;r.name!==`media`&&(s.forEach(e=>hu(e,n)),s=[...r.assignedElements({flatten:!0})],s.forEach(e=>hu(e,t)))};e.addEventListener(`slotchange`,c);let l=new MutationObserver(o);return l.observe(e,{childList:!0,attributes:!0,subtree:!0}),()=>{hu(e,n),e.removeEventListener(`slotchange`,c),l.disconnect(),e.removeEventListener(y.REGISTER_MEDIA_STATE_RECEIVER,r),e.removeEventListener(y.UNREGISTER_MEDIA_STATE_RECEIVER,a)}};b.customElements.get(`media-controller`)||b.customElements.define(`media-controller`,au);var ed=au,td={PLACEMENT:`placement`,BOUNDS:`bounds`},nd=class extends b.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{if(!nn(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let e=this.placement;if(e===`left`||e===`right`){this.style.removeProperty(`--media-tooltip-offset-x`);return}let t=getComputedStyle(this),n=en(this,`#`+this.bounds)??function(e){return function(e){let{MEDIA_CONTROLLER:t}=i,n=e.getAttribute(t);if(n)return function(e){let t=(e?.getRootNode)?.call(e);return t instanceof ShadowRoot||t instanceof Document?t:null}(e)?.getElementById(n)}(e)??en(e,`media-controller`)}(this);if(!n)return;let{x:r,width:a}=n.getBoundingClientRect(),{x:o,width:s}=this.getBoundingClientRect(),c=o+s,l=r+a,u=t.getPropertyValue(`--media-tooltip-offset-x`),d=u?parseFloat(u.replace(`px`,``)):0,f=t.getPropertyValue(`--media-tooltip-container-margin`),p=f?parseFloat(f.replace(`px`,``)):0,m=o-r+d-p,h=c-l+d+p;m<0?this.style.setProperty(`--media-tooltip-offset-x`,`${m}px`):h>0?this.style.setProperty(`--media-tooltip-offset-x`,`${h}px`):this.style.removeProperty(`--media-tooltip-offset-x`)},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector(`#arrow`),Object.prototype.hasOwnProperty.call(this,`placement`)){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[td.PLACEMENT,td.BOUNDS]}get placement(){return D(this,td.PLACEMENT)}set placement(e){O(this,td.PLACEMENT,e)}get bounds(){return D(this,td.BOUNDS)}set bounds(e){O(this,td.BOUNDS,e)}};nd.shadowRootOptions={mode:`open`},nd.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `},b.customElements.get(`media-tooltip`)||b.customElements.define(`media-tooltip`,nd);var rd=nd,id=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},U=(e,t,n)=>(id(e,t,`read from private field`),n?n.call(e):t.get(e)),ad=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},od=(e,t,n,r)=>(id(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),sd=(e,t,n)=>(id(e,t,`access private method`),n),cd,ld,ud,dd,fd,pd,md,hd,gd,_d={TOOLTIP_PLACEMENT:`tooltipplacement`,DISABLED:`disabled`,NO_TOOLTIP:`notooltip`},W=class extends b.HTMLElement{constructor(){if(super(),ad(this,ud),ad(this,hd),ad(this,cd,void 0),this.preventClick=!1,this.tooltipEl=null,ad(this,ld,e=>{this.preventClick||this.handleClick(e),setTimeout(U(this,fd),0)}),ad(this,fd,()=>{var e,t;(t=(e=this.tooltipEl)?.updateXOffset)==null||t.call(e)}),ad(this,pd,e=>{let{key:t}=e;this.keysUsed.includes(t)?this.preventClick||this.handleClick(e):this.removeEventListener(`keyup`,U(this,pd))}),ad(this,md,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!this.keysUsed.includes(r)?this.removeEventListener(`keyup`,U(this,pd)):this.addEventListener(`keyup`,U(this,pd),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.tooltipEl=this.shadowRoot.querySelector(`media-tooltip`)}static get observedAttributes(){return[`disabled`,_d.TOOLTIP_PLACEMENT,i.MEDIA_CONTROLLER,s.MEDIA_LANG]}enable(){this.addEventListener(`click`,U(this,ld)),this.addEventListener(`keydown`,U(this,md)),this.tabIndex=0}disable(){this.removeEventListener(`click`,U(this,ld)),this.removeEventListener(`keydown`,U(this,md)),this.removeEventListener(`keyup`,U(this,pd)),this.tabIndex=-1}attributeChangedCallback(e,t,n){var r,a,o,c;e===i.MEDIA_CONTROLLER?(t&&((a=(r=U(this,cd))?.unassociateElement)==null||a.call(r,this),od(this,cd,null)),n&&this.isConnected&&(od(this,cd,this.getRootNode()?.getElementById(n)),(c=(o=U(this,cd))?.associateElement)==null||c.call(o,this))):e===`disabled`&&n!==t?n==null?this.enable():this.disable():e===_d.TOOLTIP_PLACEMENT&&this.tooltipEl&&n!==t?this.tooltipEl.placement=n:e===s.MEDIA_LANG&&(this.shadowRoot.querySelector(`slot[name="tooltip-content"]`).innerHTML=this.constructor.getTooltipContentHTML()),sd(this,ud,dd).call(this)&&U(this,fd).call(this)}connectedCallback(){var e,t;let{style:n}=S(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute(`disabled`)?this.disable():this.enable(),this.setAttribute(`role`,`button`);let r=this.getAttribute(i.MEDIA_CONTROLLER);r&&(od(this,cd,this.getRootNode()?.getElementById(r)),(t=(e=U(this,cd))?.associateElement)==null||t.call(e,this)),b.customElements.whenDefined(`media-tooltip`).then(()=>sd(this,hd,gd).call(this))}disconnectedCallback(){var e,t;this.disable(),(t=(e=U(this,cd))?.unassociateElement)==null||t.call(e,this),od(this,cd,null),this.removeEventListener(`mouseenter`,U(this,fd)),this.removeEventListener(`focus`,U(this,fd)),this.removeEventListener(`click`,U(this,ld))}get keysUsed(){return[`Enter`,` `]}get tooltipPlacement(){return D(this,_d.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){O(this,_d.TOOLTIP_PLACEMENT,e)}get mediaController(){return D(this,i.MEDIA_CONTROLLER)}set mediaController(e){O(this,i.MEDIA_CONTROLLER,e)}get disabled(){return T(this,_d.DISABLED)}set disabled(e){E(this,_d.DISABLED,e)}get noTooltip(){return T(this,_d.NO_TOOLTIP)}set noTooltip(e){E(this,_d.NO_TOOLTIP,e)}handleClick(e){}};cd=new WeakMap,ld=new WeakMap,ud=new WeakSet,dd=function(){try{return this.matches(`:hover, :focus-visible`)}catch{return this.matches(`:hover, :focus`)}},fd=new WeakMap,pd=new WeakMap,md=new WeakMap,hd=new WeakSet,gd=function(){this.addEventListener(`mouseenter`,U(this,fd)),this.addEventListener(`focus`,U(this,fd)),this.addEventListener(`click`,U(this,ld));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},W.shadowRootOptions={mode:`open`},W.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${rd.shadowRootOptions.mode}">
          ${rd.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(e)}
        </slot>
      </media-tooltip>
    </slot>
  `},W.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},W.getTooltipContentHTML=function(){return``},b.customElements.get(`media-chrome-button`)||b.customElements.define(`media-chrome-button`,W);var ef=W,tf=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,nf=e=>{let t=e.mediaIsAirplaying?v(`stop airplay`):v(`start airplay`);e.setAttribute(`aria-label`,t)},rf=class extends W{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_IS_AIRPLAYING,s.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),nf(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===s.MEDIA_IS_AIRPLAYING&&nf(this)}get mediaIsAirplaying(){return T(this,s.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){E(this,s.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return D(this,s.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){O(this,s.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){let e=new b.CustomEvent(y.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}};rf.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${s.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${s.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${s.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${s.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${tf}</slot>
      <slot name="exit">${tf}</slot>
    </slot>
  `},rf.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${v(`start airplay`)}</slot>
    <slot name="tooltip-exit">${v(`stop airplay`)}</slot>
  `},b.customElements.get(`media-airplay-button`)||b.customElements.define(`media-airplay-button`,rf);var af=rf,of=e=>{e.setAttribute(`aria-checked`,ts(e).toString())},sf=class extends W{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_SUBTITLES_LIST,s.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`switch`),this.setAttribute(`aria-label`,v(`closed captions`)),of(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===s.MEDIA_SUBTITLES_SHOWING&&of(this)}get mediaSubtitlesList(){return cf(this,s.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){lf(this,s.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return cf(this,s.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){lf(this,s.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new b.CustomEvent(y.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}};sf.getSlotTemplateHTML=function(e){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on"><svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg></slot>
      <slot name="off"><svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg></slot>
    </slot>
  `},sf.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enable">${v(`Enable captions`)}</slot>
    <slot name="tooltip-disable">${v(`Disable captions`)}</slot>
  `};var cf=(e,t)=>{let n=e.getAttribute(t);return n?uo(n):[]},lf=(e,t,n)=>{if(!n?.length){e.removeAttribute(t);return}let r=mo(n);e.getAttribute(t)!==r&&e.setAttribute(t,r)};b.customElements.get(`media-captions-button`)||b.customElements.define(`media-captions-button`,sf);var uf=sf,df=e=>{let t=e.mediaIsCasting?v(`stop casting`):v(`start casting`);e.setAttribute(`aria-label`,t)},ff=class extends W{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_IS_CASTING,s.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),df(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===s.MEDIA_IS_CASTING&&df(this)}get mediaIsCasting(){return T(this,s.MEDIA_IS_CASTING)}set mediaIsCasting(e){E(this,s.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return D(this,s.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){O(this,s.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){let e=this.mediaIsCasting?y.MEDIA_EXIT_CAST_REQUEST:y.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new b.CustomEvent(e,{composed:!0,bubbles:!0}))}};ff.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${s.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${s.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${s.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${s.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg></slot>
      <slot name="exit"><svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg></slot>
    </slot>
  `},ff.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${v(`Start casting`)}</slot>
    <slot name="tooltip-exit">${v(`Stop casting`)}</slot>
  `},b.customElements.get(`media-cast-button`)||b.customElements.define(`media-cast-button`,ff);var pf=ff,mf=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},G=(e,t,n)=>(mf(e,t,`read from private field`),n?n.call(e):t.get(e)),K=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},hf=(e,t,n,r)=>(mf(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),gf=(e,t,n)=>(mf(e,t,`access private method`),n),_f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,em,tm,nm,rm,im,am,om=class extends b.HTMLElement{constructor(){if(super(),K(this,cp),K(this,up),K(this,fp),K(this,mp),K(this,gp),K(this,em),K(this,nm),K(this,im),K(this,_f,void 0),K(this,ep,void 0),K(this,tp,void 0),K(this,np,void 0),K(this,rp,{}),K(this,ip,[]),K(this,ap,()=>{if(this.range.matches(`:focus-visible`)){let{style:e}=S(this.shadowRoot,`:host`);e.setProperty(`--_focus-visible-box-shadow`,`var(--_focus-box-shadow)`)}}),K(this,op,()=>{let{style:e}=S(this.shadowRoot,`:host`);e.removeProperty(`--_focus-visible-box-shadow`)}),K(this,sp,()=>{let e=this.shadowRoot.querySelector(`#segments-clipping`);e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.container=this.shadowRoot.querySelector(`#container`),hf(this,tp,this.shadowRoot.querySelector(`#startpoint`)),hf(this,np,this.shadowRoot.querySelector(`#endpoint`)),this.range=this.shadowRoot.querySelector(`#range`),this.appearance=this.shadowRoot.querySelector(`#appearance`)}static get observedAttributes(){return[`disabled`,`aria-disabled`,i.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,a,o,s;e===i.MEDIA_CONTROLLER?(t&&((a=(r=G(this,_f))?.unassociateElement)==null||a.call(r,this),hf(this,_f,null)),n&&this.isConnected&&(hf(this,_f,this.getRootNode()?.getElementById(n)),(s=(o=G(this,_f))?.associateElement)==null||s.call(o,this))):(e===`disabled`||e===`aria-disabled`&&t!==n)&&(n==null?(this.range.removeAttribute(e),gf(this,up,dp).call(this)):(this.range.setAttribute(e,n),gf(this,fp,pp).call(this)))}connectedCallback(){var e,t;let{style:n}=S(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),G(this,rp).pointer=S(this.shadowRoot,`#pointer`),G(this,rp).progress=S(this.shadowRoot,`#progress`),G(this,rp).thumb=S(this.shadowRoot,`#thumb, ::slotted([slot="thumb"])`),G(this,rp).activeSegment=S(this.shadowRoot,`#segments-clipping rect:nth-child(0)`);let r=this.getAttribute(i.MEDIA_CONTROLLER);r&&(hf(this,_f,this.getRootNode()?.getElementById(r)),(t=(e=G(this,_f))?.associateElement)==null||t.call(e,this)),this.updateBar(),this.shadowRoot.addEventListener(`focusin`,G(this,ap)),this.shadowRoot.addEventListener(`focusout`,G(this,op)),gf(this,up,dp).call(this),dt(this.container,G(this,sp))}disconnectedCallback(){var e,t;gf(this,fp,pp).call(this),(t=(e=G(this,_f))?.unassociateElement)==null||t.call(e,this),hf(this,_f,null),this.shadowRoot.removeEventListener(`focusin`,G(this,ap)),this.shadowRoot.removeEventListener(`focusout`,G(this,op)),ft(this.container,G(this,sp))}updatePointerBar(e){var t;(t=G(this,rp).pointer)==null||t.style.setProperty(`width`,`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,t;let n=this.range.valueAsNumber*100;(e=G(this,rp).progress)==null||e.style.setProperty(`width`,`${n}%`),(t=G(this,rp).thumb)==null||t.style.setProperty(`left`,`${n}%`)}updateSegments(e){let t=this.shadowRoot.querySelector(`#segments-clipping`);if(t.textContent=``,this.container.classList.toggle(`segments`,!!e?.length),!e?.length)return;let n=[...new Set([+this.range.min,...e.flatMap(e=>[e.start,e.end]),+this.range.max])];hf(this,ip,[...n]);let r=n.pop();for(let[e,i]of n.entries()){let[a,o]=[e===0,e===n.length-1],s=a?`calc(var(--segments-gap) / -1)`:`${i*100}%`,c=`calc(${((o?r:n[e+1])-i)*100}%${a||o?``:` - var(--segments-gap)`})`,l=x.createElementNS(`http://www.w3.org/2000/svg`,`rect`),u=rn(this.shadowRoot,`#segments-clipping rect:nth-child(${e+1})`);u.style.setProperty(`x`,s),u.style.setProperty(`width`,c),t.append(l)}}getPointerRatio(e){return function(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a;if(o===0)return 0;let s=((e-n.x)*i+(t-n.y)*a)/o;return Math.max(0,Math.min(1,s))}(e.clientX,e.clientY,G(this,tp).getBoundingClientRect(),G(this,np).getBoundingClientRect())}get dragging(){return this.hasAttribute(`dragging`)}handleEvent(e){switch(e.type){case`pointermove`:gf(this,im,am).call(this,e);break;case`input`:this.updateBar();break;case`pointerenter`:gf(this,gp,_p).call(this,e);break;case`pointerdown`:gf(this,mp,hp).call(this,e);break;case`pointerup`:gf(this,em,tm).call(this);break;case`pointerleave`:gf(this,nm,rm).call(this)}}get keysUsed(){return[`ArrowUp`,`ArrowRight`,`ArrowDown`,`ArrowLeft`]}};_f=new WeakMap,ep=new WeakMap,tp=new WeakMap,np=new WeakMap,rp=new WeakMap,ip=new WeakMap,ap=new WeakMap,op=new WeakMap,sp=new WeakMap,cp=new WeakSet,lp=function(e){let t=G(this,rp).activeSegment;if(!t)return;let n=this.getPointerRatio(e),r=`#segments-clipping rect:nth-child(${G(this,ip).findIndex((e,t,r)=>{let i=r[t+1];return i!=null&&n>=e&&n<=i})+1})`;t.selectorText==r&&t.style.transform||(t.selectorText=r,t.style.setProperty(`transform`,`var(--media-range-segment-hover-transform, scaleY(2))`))},up=new WeakSet,dp=function(){!this.hasAttribute(`disabled`)&&this.isConnected&&(this.addEventListener(`input`,this),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointerenter`,this))},fp=new WeakSet,pp=function(){var e,t;this.removeEventListener(`input`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointerenter`,this),this.removeEventListener(`pointerleave`,this),(e=b.window)==null||e.removeEventListener(`pointerup`,this),(t=b.window)==null||t.removeEventListener(`pointermove`,this)},mp=new WeakSet,hp=function(e){var t;hf(this,ep,e.composedPath().includes(this.range)),(t=b.window)==null||t.addEventListener(`pointerup`,this,{once:!0})},gp=new WeakSet,_p=function(e){var t;e.pointerType!==`mouse`&&gf(this,mp,hp).call(this,e),this.addEventListener(`pointerleave`,this,{once:!0}),(t=b.window)==null||t.addEventListener(`pointermove`,this)},em=new WeakSet,tm=function(){var e;(e=b.window)==null||e.removeEventListener(`pointerup`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`)},nm=new WeakSet,rm=function(){var e,t;this.removeEventListener(`pointerleave`,this),(e=b.window)==null||e.removeEventListener(`pointermove`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`),(t=G(this,rp).activeSegment)==null||t.style.removeProperty(`transform`)},im=new WeakSet,am=function(e){(e.pointerType!==`pen`||e.buttons!==0)&&(this.toggleAttribute(`dragging`,e.buttons===1||e.pointerType!==`mouse`),this.updatePointerBar(e),gf(this,cp,lp).call(this,e),this.dragging&&(e.pointerType!==`mouse`||!G(this,ep))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))))},om.shadowRootOptions={mode:`open`},om.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(e)}
    </div>
    <div id="rightgap"></div>
  `},om.getContainerTemplateHTML=function(e){return``},b.customElements.get(`media-chrome-range`)||b.customElements.define(`media-chrome-range`,om);var sm=om,cm=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},lm=(e,t,n)=>(cm(e,t,`read from private field`),n?n.call(e):t.get(e)),um=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},dm=(e,t,n,r)=>(cm(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),fm,pm=class extends b.HTMLElement{constructor(){if(super(),um(this,fm,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[i.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,a,o,s;e===i.MEDIA_CONTROLLER&&(t&&((a=(r=lm(this,fm))?.unassociateElement)==null||a.call(r,this),dm(this,fm,null)),n&&this.isConnected&&(dm(this,fm,this.getRootNode()?.getElementById(n)),(s=(o=lm(this,fm))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,t;let n=this.getAttribute(i.MEDIA_CONTROLLER);n&&(dm(this,fm,this.getRootNode()?.getElementById(n)),(t=(e=lm(this,fm))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=lm(this,fm))?.unassociateElement)==null||t.call(e,this),dm(this,fm,null)}};fm=new WeakMap,pm.shadowRootOptions={mode:`open`},pm.getTemplateHTML=function(e){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `},b.customElements.get(`media-control-bar`)||b.customElements.define(`media-control-bar`,pm);var mm=pm,hm=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},gm=(e,t,n)=>(hm(e,t,`read from private field`),n?n.call(e):t.get(e)),_m=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},eh=(e,t,n,r)=>(hm(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),th,nh=class extends b.HTMLElement{constructor(){if(super(),_m(this,th,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[i.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,a,o,s;e===i.MEDIA_CONTROLLER&&(t&&((a=(r=gm(this,th))?.unassociateElement)==null||a.call(r,this),eh(this,th,null)),n&&this.isConnected&&(eh(this,th,this.getRootNode()?.getElementById(n)),(s=(o=gm(this,th))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,t;let{style:n}=S(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let r=this.getAttribute(i.MEDIA_CONTROLLER);r&&(eh(this,th,this.getRootNode()?.getElementById(r)),(t=(e=gm(this,th))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=gm(this,th))?.unassociateElement)==null||t.call(e,this),eh(this,th,null)}};th=new WeakMap,nh.shadowRootOptions={mode:`open`},nh.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}
  `},nh.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},b.customElements.get(`media-text-display`)||b.customElements.define(`media-text-display`,nh);var rh=nh,ih=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},ah=(e,t,n)=>(ih(e,t,`read from private field`),n?n.call(e):t.get(e)),oh=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},sh=(e,t,n,r)=>(ih(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ch,lh=class extends nh{constructor(){super(),oh(this,ch,void 0),sh(this,ch,this.shadowRoot.querySelector(`slot`)),ah(this,ch).textContent=he(this.mediaDuration??0)}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_DURATION]}attributeChangedCallback(e,t,n){e===s.MEDIA_DURATION&&(ah(this,ch).textContent=he(+n)),super.attributeChangedCallback(e,t,n)}get mediaDuration(){return C(this,s.MEDIA_DURATION)}set mediaDuration(e){w(this,s.MEDIA_DURATION,e)}};ch=new WeakMap,lh.getSlotTemplateHTML=function(e,t){return`
    <slot>${he(t.mediaDuration)}</slot>
  `},b.customElements.get(`media-duration-display`)||b.customElements.define(`media-duration-display`,lh);var uh=lh,dh={2:v(`Network Error`),3:v(`Decode Error`),4:v(`Source Not Supported`),5:v(`Encryption Error`)},fh={2:v(`A network error caused the media download to fail.`),3:v(`A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.`),4:v(`An unsupported error occurred. The server or network failed, or your browser does not support this format.`),5:v(`The media is encrypted and there are no keys to decrypt it.`)},ph=e=>e.code===1?null:{title:dh[e.code]??`Error ${e.code}`,message:fh[e.code]??e.message},mh=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},hh=(e,t,n)=>(mh(e,t,`read from private field`),n?n.call(e):t.get(e)),gh=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},_h=(e,t,n,r)=>(mh(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),eg;function tg(e){let{title:t,message:n}=ph(e)??{},r=se(e.code),i=``;return t&&(i+=`<slot name="error-${r}-title"><h3>${se(t)}</h3></slot>`),n&&(i+=`<slot name="error-${r}-message"><p>${se(n)}</p></slot>`),i}var ng=[s.MEDIA_ERROR_CODE,s.MEDIA_ERROR_MESSAGE],rg=class extends ra{constructor(){super(...arguments),gh(this,eg,null)}static get observedAttributes(){return[...super.observedAttributes,...ng]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),!ng.includes(e))return;let r=this.mediaError??{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=function(e){return e.code&&ph(e)!==null}(r),this.open&&(this.shadowRoot.querySelector(`slot`).name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector(`#content`).innerHTML=this.formatErrorMessage(r),!this.hasAttribute(`aria-label`))){let{title:e}=ph(r);e&&this.setAttribute(`aria-label`,e)}}get mediaError(){return hh(this,eg)}set mediaError(e){_h(this,eg,e)}get mediaErrorCode(){return C(this,`mediaerrorcode`)}set mediaErrorCode(e){w(this,`mediaerrorcode`,e)}get mediaErrorMessage(){return D(this,`mediaerrormessage`)}set mediaErrorMessage(e){O(this,`mediaerrormessage`,e)}};eg=new WeakMap,rg.getSlotTemplateHTML=function(e){let t=+e.mediaerrorcode;return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${t}" id="content">
      ${tg({code:t,message:e.mediaerrormessage})}
    </slot>
  `},rg.formatErrorMessage=tg,b.customElements.get(`media-error-dialog`)||b.customElements.define(`media-error-dialog`,rg);var ig=rg,ag=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},og=(e,t,n)=>(ag(e,t,`read from private field`),n?n.call(e):t.get(e)),sg=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},cg=(e,t,n,r)=>(ag(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),lg,ug=e=>{let t=e.mediaIsFullscreen?v(`exit fullscreen mode`):v(`enter fullscreen mode`);e.setAttribute(`aria-label`,t)},dg=class extends W{constructor(){super(...arguments),sg(this,lg,null)}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_IS_FULLSCREEN,s.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),ug(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===s.MEDIA_IS_FULLSCREEN&&ug(this)}get mediaFullscreenUnavailable(){return D(this,s.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){O(this,s.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return T(this,s.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){E(this,s.MEDIA_IS_FULLSCREEN,e)}handleClick(e){cg(this,lg,e);let t=og(this,lg)instanceof PointerEvent,n=this.mediaIsFullscreen?new b.CustomEvent(y.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new b.CustomEvent(y.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(n)}};lg=new WeakMap,dg.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${s.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${s.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${s.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${s.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter"><svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg></slot>
      <slot name="exit"><svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg></slot>
    </slot>
  `},dg.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${v(`Enter fullscreen mode`)}</slot>
    <slot name="tooltip-exit">${v(`Exit fullscreen mode`)}</slot>
  `},b.customElements.get(`media-fullscreen-button`)||b.customElements.define(`media-fullscreen-button`,dg);var fg=dg,{MEDIA_TIME_IS_LIVE:pg,MEDIA_PAUSED:mg}=s,{MEDIA_SEEK_TO_LIVE_REQUEST:hg,MEDIA_PLAY_REQUEST:gg}=y,_g=e=>{let t=e.mediaPaused||!e.mediaTimeIsLive,n=v(t?`seek to live`:`playing live`);e.setAttribute(`aria-label`,n);let r=e.shadowRoot?.querySelector(`slot[name="text"]`);r&&(r.textContent=v(`live`)),t?e.removeAttribute(`aria-disabled`):e.setAttribute(`aria-disabled`,`true`)},e_=class extends W{static get observedAttributes(){return[...super.observedAttributes,pg,mg]}connectedCallback(){super.connectedCallback(),_g(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),_g(this)}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){E(this,s.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return T(this,s.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){E(this,s.MEDIA_TIME_IS_LIVE,e)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new b.CustomEvent(hg,{composed:!0,bubbles:!0})),this.hasAttribute(mg)&&this.dispatchEvent(new b.CustomEvent(gg,{composed:!0,bubbles:!0})))}};e_.getSlotTemplateHTML=function(e){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${pg}]:not([${mg}])) slot[name=indicator] > *,
      :host([${pg}]:not([${mg}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${pg}]:not([${mg}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator"><svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg></slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${v(`live`)}</slot>
  `},b.customElements.get(`media-live-button`)||b.customElements.define(`media-live-button`,e_);var t_=e_,n_=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},r_=(e,t,n)=>(n_(e,t,`read from private field`),n?n.call(e):t.get(e)),i_=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},a_=(e,t,n,r)=>(n_(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),o_,s_,c_={LOADING_DELAY:`loadingdelay`,NO_AUTOHIDE:`noautohide`},l_=500,u_=class extends b.HTMLElement{constructor(){if(super(),i_(this,o_,void 0),i_(this,s_,l_),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[i.MEDIA_CONTROLLER,s.MEDIA_PAUSED,s.MEDIA_LOADING,c_.LOADING_DELAY]}attributeChangedCallback(e,t,n){var r,a,o,s;e===c_.LOADING_DELAY&&t!==n?this.loadingDelay=Number(n):e===i.MEDIA_CONTROLLER&&(t&&((a=(r=r_(this,o_))?.unassociateElement)==null||a.call(r,this),a_(this,o_,null)),n&&this.isConnected&&(a_(this,o_,this.getRootNode()?.getElementById(n)),(s=(o=r_(this,o_))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,t;let n=this.getAttribute(i.MEDIA_CONTROLLER);n&&(a_(this,o_,this.getRootNode()?.getElementById(n)),(t=(e=r_(this,o_))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=r_(this,o_))?.unassociateElement)==null||t.call(e,this),a_(this,o_,null)}get loadingDelay(){return r_(this,s_)}set loadingDelay(e){a_(this,s_,e);let{style:t}=S(this.shadowRoot,`:host`);t.setProperty(`--_loading-indicator-delay`,`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){E(this,s.MEDIA_PAUSED,e)}get mediaLoading(){return T(this,s.MEDIA_LOADING)}set mediaLoading(e){E(this,s.MEDIA_LOADING,e)}get mediaController(){return D(this,i.MEDIA_CONTROLLER)}set mediaController(e){O(this,i.MEDIA_CONTROLLER,e)}get noAutohide(){return T(this,c_.NO_AUTOHIDE)}set noAutohide(e){E(this,c_.NO_AUTOHIDE,e)}};o_=new WeakMap,s_=new WeakMap,u_.shadowRootOptions={mode:`open`},u_.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${l_}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${s.MEDIA_LOADING}]:not([${s.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${s.MEDIA_LOADING}]:not([${s.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${s.MEDIA_LOADING}]:not([${s.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
</slot>
    <div id="status" role="status" aria-live="polite">${v(`media loading`)}</div>
  `},b.customElements.get(`media-loading-indicator`)||b.customElements.define(`media-loading-indicator`,u_);var d_=u_,f_=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,p_=e=>{let t=e.mediaVolumeLevel===`off`?v(`unmute`):v(`mute`);e.setAttribute(`aria-label`,t)},m_=class extends W{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),p_(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===s.MEDIA_VOLUME_LEVEL&&p_(this)}get mediaVolumeLevel(){return D(this,s.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){O(this,s.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e=this.mediaVolumeLevel===`off`?y.MEDIA_UNMUTE_REQUEST:y.MEDIA_MUTE_REQUEST;this.dispatchEvent(new b.CustomEvent(e,{composed:!0,bubbles:!0}))}};m_.getSlotTemplateHTML=function(e){return`
    <style>
      :host(:not([${s.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${s.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${s.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${s.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${s.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${s.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${s.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off"><svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg></slot>
      <slot name="low">${f_}</slot>
      <slot name="medium">${f_}</slot>
      <slot name="high"><svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg></slot>
    </slot>
  `},m_.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${v(`Mute`)}</slot>
    <slot name="tooltip-unmute">${v(`Unmute`)}</slot>
  `},b.customElements.get(`media-mute-button`)||b.customElements.define(`media-mute-button`,m_);var h_=m_,g_=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,__=e=>{let t=e.mediaIsPip?v(`exit picture in picture mode`):v(`enter picture in picture mode`);e.setAttribute(`aria-label`,t)},e1=class extends W{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_IS_PIP,s.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),__(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===s.MEDIA_IS_PIP&&__(this)}get mediaPipUnavailable(){return D(this,s.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){O(this,s.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return T(this,s.MEDIA_IS_PIP)}set mediaIsPip(e){E(this,s.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?y.MEDIA_EXIT_PIP_REQUEST:y.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new b.CustomEvent(e,{composed:!0,bubbles:!0}))}};e1.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${s.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${s.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${s.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${s.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${g_}</slot>
      <slot name="exit">${g_}</slot>
    </slot>
  `},e1.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${v(`Enter picture in picture mode`)}</slot>
    <slot name="tooltip-exit">${v(`Exit picture in picture mode`)}</slot>
  `},b.customElements.get(`media-pip-button`)||b.customElements.define(`media-pip-button`,e1);var t1=e1,n1=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},r1=(e,t,n)=>(n1(e,t,`read from private field`),n?n.call(e):t.get(e)),i1=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},a1,o1={RATES:`rates`},s1=[1,1.2,1.5,1.7,2];function c1(e){return Math.round(e*100)/100}var l1=class extends W{constructor(){super(),i1(this,a1,new so(this,o1.RATES,{defaultValue:s1})),this.container=this.shadowRoot.querySelector(`slot[name="icon"]`),this.container.innerHTML=`${c1(this.mediaPlaybackRate??1)}x`}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PLAYBACK_RATE,o1.RATES]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===o1.RATES&&(r1(this,a1).value=n),e===s.MEDIA_PLAYBACK_RATE){let e=n?+n:NaN,t=c1(Number.isNaN(e)?1:e);this.container.innerHTML=`${t}x`,this.setAttribute(`aria-label`,v(`Playback rate {playbackRate}`,{playbackRate:t}))}}get rates(){return r1(this,a1)}set rates(e){e?Array.isArray(e)?r1(this,a1).value=e.join(` `):typeof e==`string`&&(r1(this,a1).value=e):r1(this,a1).value=``}get mediaPlaybackRate(){return C(this,s.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){w(this,s.MEDIA_PLAYBACK_RATE,e)}handleClick(){let e=Array.from(r1(this,a1).values(),e=>+e).sort((e,t)=>e-t),t=e.find(e=>e>this.mediaPlaybackRate)??e[0]??1,n=new b.CustomEvent(y.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(n)}};a1=new WeakMap,l1.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${e.mediaplaybackrate?c1(+e.mediaplaybackrate):1}x</slot>
  `},l1.getTooltipContentHTML=function(){return v(`Playback rate`)},b.customElements.get(`media-playback-rate-button`)||b.customElements.define(`media-playback-rate-button`,l1);var u1=l1,d1=e=>{let t=e.mediaPaused?v(`play`):v(`pause`);e.setAttribute(`aria-label`,t)},f1=class extends W{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PAUSED,s.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),d1(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===s.MEDIA_PAUSED||e===s.MEDIA_LANG)&&d1(this)}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){E(this,s.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?y.MEDIA_PLAY_REQUEST:y.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new b.CustomEvent(e,{composed:!0,bubbles:!0}))}};f1.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${s.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${s.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${s.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${s.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play"><svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg></slot>
      <slot name="pause"><svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg></slot>
    </slot>
  `},f1.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${v(`Play`)}</slot>
    <slot name="tooltip-pause">${v(`Pause`)}</slot>
  `},b.customElements.get(`media-play-button`)||b.customElements.define(`media-play-button`,f1);var p1=f1,m1={PLACEHOLDER_SRC:`placeholdersrc`,SRC:`src`},h1=e=>{e.style.removeProperty(`background-image`)},g1=(e,t)=>{e.style[`background-image`]=`url('${t}')`},_1=class extends b.HTMLElement{static get observedAttributes(){return[m1.PLACEHOLDER_SRC,m1.SRC]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector(`#image`)}attributeChangedCallback(e,t,n){e===m1.SRC&&(n==null?this.image.removeAttribute(m1.SRC):this.image.setAttribute(m1.SRC,n)),e===m1.PLACEHOLDER_SRC&&(n==null?h1(this.image):g1(this.image,n))}get placeholderSrc(){return D(this,m1.PLACEHOLDER_SRC)}set placeholderSrc(e){O(this,m1.SRC,e)}get src(){return D(this,m1.SRC)}set src(e){O(this,m1.SRC,e)}};_1.shadowRootOptions={mode:`open`},_1.getTemplateHTML=function(e){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `},b.customElements.get(`media-poster-image`)||b.customElements.define(`media-poster-image`,_1);var e0=_1,t0=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},n0=(e,t,n)=>(t0(e,t,`read from private field`),n?n.call(e):t.get(e)),r0=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},i0=(e,t,n,r)=>(t0(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),a0,o0=class extends nh{constructor(){super(),r0(this,a0,void 0),i0(this,a0,this.shadowRoot.querySelector(`slot`))}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PREVIEW_CHAPTER,s.MEDIA_LANG]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),(e===s.MEDIA_PREVIEW_CHAPTER||e===s.MEDIA_LANG)&&n!==t&&n!=null){if(n0(this,a0).textContent=n,n!==``){let e=v(`chapter: {chapterName}`,{chapterName:n});this.setAttribute(`aria-valuetext`,e)}else this.removeAttribute(`aria-valuetext`)}}get mediaPreviewChapter(){return D(this,s.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){O(this,s.MEDIA_PREVIEW_CHAPTER,e)}};a0=new WeakMap,b.customElements.get(`media-preview-chapter-display`)||b.customElements.define(`media-preview-chapter-display`,o0);var s0=o0,c0=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},l0=(e,t,n)=>(c0(e,t,`read from private field`),n?n.call(e):t.get(e)),u0=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},d0=(e,t,n,r)=>(c0(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),f0,p0=class extends b.HTMLElement{constructor(){if(super(),u0(this,f0,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[i.MEDIA_CONTROLLER,s.MEDIA_PREVIEW_IMAGE,s.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,t;let n=this.getAttribute(i.MEDIA_CONTROLLER);n&&(d0(this,f0,this.getRootNode()?.getElementById(n)),(t=(e=l0(this,f0))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=l0(this,f0))?.unassociateElement)==null||t.call(e,this),d0(this,f0,null)}attributeChangedCallback(e,t,n){var r,a,o,c;[s.MEDIA_PREVIEW_IMAGE,s.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===i.MEDIA_CONTROLLER&&(t&&((a=(r=l0(this,f0))?.unassociateElement)==null||a.call(r,this),d0(this,f0,null)),n&&this.isConnected&&(d0(this,f0,this.getRootNode()?.getElementById(n)),(c=(o=l0(this,f0))?.associateElement)==null||c.call(o,this)))}get mediaPreviewImage(){return D(this,s.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){O(this,s.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(s.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(e=>+e)}set mediaPreviewCoords(e){e?this.setAttribute(s.MEDIA_PREVIEW_COORDS,e.join(` `)):this.removeAttribute(s.MEDIA_PREVIEW_COORDS)}update(){let e=this.mediaPreviewCoords,t=this.mediaPreviewImage;if(!(e&&t))return;let[n,r,i,a]=e,o=t.split(`#`)[0],s=getComputedStyle(this),{maxWidth:c,maxHeight:l,minWidth:u,minHeight:d}=s,f=s.getPropertyValue(`--media-preview-thumbnail-object-fit`).trim()||`contain`,p,m;if(f===`fill`){let e=parseInt(c)/i,t=parseInt(l)/a,n=parseInt(u)/i,r=parseInt(d)/a;p=e<1?e:Math.max(e,n),m=t<1?t:Math.max(t,r)}else{let e=Math.min(parseInt(c)/i,parseInt(l)/a),t=Math.max(parseInt(u)/i,parseInt(d)/a);m=p=e<1?e:t>1?t:1}let{style:h}=S(this.shadowRoot,`:host`),g=S(this.shadowRoot,`img`).style,ee=this.shadowRoot.querySelector(`img`),te=Math.min(p,m)<1?`min`:`max`;h.setProperty(`${te}-width`,`initial`,`important`),h.setProperty(`${te}-height`,`initial`,`important`),h.width=`${i*p}px`,h.height=`${a*m}px`;let ne=()=>{g.width=`${this.imgWidth*p}px`,g.height=`${this.imgHeight*m}px`,g.display=`block`};ee.src!==o&&(ee.onload=()=>{this.imgWidth=ee.naturalWidth,this.imgHeight=ee.naturalHeight,ne(),ee.onload=null},ee.src=o,ne()),ne(),g.transform=`translate(-${n*p}px, -${r*m}px)`}};f0=new WeakMap,p0.shadowRootOptions={mode:`open`},p0.getTemplateHTML=function(e){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `},b.customElements.get(`media-preview-thumbnail`)||b.customElements.define(`media-preview-thumbnail`,p0);var m0=p0,h0=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},g0=(e,t,n)=>(h0(e,t,`read from private field`),n?n.call(e):t.get(e)),_0=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ev=(e,t,n,r)=>(h0(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),tv,nv=class extends nh{constructor(){super(),_0(this,tv,void 0),ev(this,tv,this.shadowRoot.querySelector(`slot`)),g0(this,tv).textContent=he(0)}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===s.MEDIA_PREVIEW_TIME&&n!=null&&(g0(this,tv).textContent=he(parseFloat(n)))}get mediaPreviewTime(){return C(this,s.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){w(this,s.MEDIA_PREVIEW_TIME,e)}};tv=new WeakMap,b.customElements.get(`media-preview-time-display`)||b.customElements.define(`media-preview-time-display`,nv);var rv=nv,iv={SEEK_OFFSET:`seekoffset`},av=30,ov=e=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${e}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`,sv=(e,t)=>{e.setAttribute(`aria-label`,v(`seek back {seekOffset} seconds`,{seekOffset:t}))},cv=0,lv=class extends W{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_CURRENT_TIME,iv.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=C(this,iv.SEEK_OFFSET,av)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),sv(this,this.seekOffset),e===iv.SEEK_OFFSET&&(this.seekOffset=C(this,iv.SEEK_OFFSET,av))}get seekOffset(){return C(this,iv.SEEK_OFFSET,av)}set seekOffset(e){w(this,iv.SEEK_OFFSET,e),this.setAttribute(`aria-label`,v(`seek back {seekOffset} seconds`,{seekOffset:this.seekOffset})),mt(gt(this,`icon`),this.seekOffset)}get mediaCurrentTime(){return C(this,s.MEDIA_CURRENT_TIME,cv)}set mediaCurrentTime(e){w(this,s.MEDIA_CURRENT_TIME,e)}handleClick(){let e=Math.max(this.mediaCurrentTime-this.seekOffset,0),t=new b.CustomEvent(y.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};lv.getSlotTemplateHTML=function(e,t){return`
    <slot name="icon">${ov(t.seekOffset)}</slot>
  `},lv.getTooltipContentHTML=function(){return v(`Seek backward`)},b.customElements.get(`media-seek-backward-button`)||b.customElements.define(`media-seek-backward-button`,lv);var uv=lv,dv={SEEK_OFFSET:`seekoffset`},fv=30,pv=e=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${e}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`,mv=(e,t)=>{e.setAttribute(`aria-label`,v(`seek forward {seekOffset} seconds`,{seekOffset:t}))},hv=0,gv=class extends W{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_CURRENT_TIME,dv.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=C(this,dv.SEEK_OFFSET,fv)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),mv(this,this.seekOffset),e===dv.SEEK_OFFSET&&(this.seekOffset=C(this,dv.SEEK_OFFSET,fv))}get seekOffset(){return C(this,dv.SEEK_OFFSET,fv)}set seekOffset(e){w(this,dv.SEEK_OFFSET,e),this.setAttribute(`aria-label`,v(`seek forward {seekOffset} seconds`,{seekOffset:this.seekOffset})),mt(gt(this,`icon`),this.seekOffset)}get mediaCurrentTime(){return C(this,s.MEDIA_CURRENT_TIME,hv)}set mediaCurrentTime(e){w(this,s.MEDIA_CURRENT_TIME,e)}handleClick(){let e=this.mediaCurrentTime+this.seekOffset,t=new b.CustomEvent(y.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};gv.getSlotTemplateHTML=function(e,t){return`
    <slot name="icon">${pv(t.seekOffset)}</slot>
  `},gv.getTooltipContentHTML=function(){return v(`Seek forward`)},b.customElements.get(`media-seek-forward-button`)||b.customElements.define(`media-seek-forward-button`,gv);var _v=gv,ey=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},q=(e,t,n)=>(ey(e,t,`read from private field`),n?n.call(e):t.get(e)),ty=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ny=(e,t,n,r)=>(ey(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ry=(e,t,n)=>(ey(e,t,`access private method`),n),iy,ay,oy,sy,cy,ly,uy,dy,fy,py,my,hy={REMAINING:`remaining`,SHOW_DURATION:`showduration`,NO_TOGGLE:`notoggle`},gy=[...Object.values(hy),s.MEDIA_CURRENT_TIME,s.MEDIA_DURATION,s.MEDIA_SEEKABLE],_y=[`Enter`,` `],e2=`&nbsp;/&nbsp;`,t2=(e,{timesSep:t=e2}={})=>{let n=e.mediaCurrentTime??0,[,r]=e.mediaSeekable??[],i=0;Number.isFinite(e.mediaDuration)?i=e.mediaDuration:Number.isFinite(r)&&(i=r);let a=e.remaining?he(0-(i-n)):he(n);return e.showDuration?`${a}${t}${he(i)}`:a},n2=e=>{let t=e.mediaCurrentTime,[,n]=e.mediaSeekable??[],r=null;if(Number.isFinite(e.mediaDuration)?r=e.mediaDuration:Number.isFinite(n)&&(r=n),t==null||r===null){e.setAttribute(`aria-description`,v(`video not loaded, unknown time.`));return}let i=e.remaining?me(0-(r-t)):me(t);if(!e.showDuration){e.setAttribute(`aria-description`,i);return}let a=v(`{currentTime} of {totalTime}`,{currentTime:i,totalTime:me(r)});e.setAttribute(`aria-description`,a)},r2=e=>{e.setAttribute(`aria-label`,v(`playback time`))},i2=class extends nh{constructor(){super(),ty(this,sy),ty(this,ly),ty(this,dy),ty(this,py),ty(this,iy,void 0),ty(this,ay,null),ty(this,oy,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!_y.includes(r)?this.removeEventListener(`keyup`,q(this,ay)):this.addEventListener(`keyup`,q(this,ay))}),ny(this,iy,this.shadowRoot.querySelector(`slot`)),q(this,iy).innerHTML=`${t2(this)}`}static get observedAttributes(){return[...super.observedAttributes,...gy,`disabled`]}connectedCallback(){let{style:e}=S(this.shadowRoot,`:host(:hover:not([notoggle]))`);e.setProperty(`cursor`,`var(--media-cursor, pointer)`),e.setProperty(`background`,`var(--media-control-hover-background, rgba(50 50 70 / .7))`),this.setAttribute(`aria-label`,v(`playback time`)),ry(this,dy,fy).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute(`remaining`)?this.removeAttribute(`remaining`):this.setAttribute(`remaining`,``))}disconnectedCallback(){this.disable(),ry(this,ly,uy).call(this),super.disconnectedCallback()}attributeChangedCallback(e,t,n){r2(this),gy.includes(e)?this.update():e===`disabled`&&n!==t?n==null?ry(this,dy,fy).call(this):ry(this,py,my).call(this):e===hy.NO_TOGGLE&&n!==t&&(this.noToggle?ry(this,py,my).call(this):ry(this,dy,fy).call(this)),super.attributeChangedCallback(e,t,n)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return T(this,hy.REMAINING)}set remaining(e){E(this,hy.REMAINING,e)}get showDuration(){return T(this,hy.SHOW_DURATION)}set showDuration(e){E(this,hy.SHOW_DURATION,e)}get noToggle(){return T(this,hy.NO_TOGGLE)}set noToggle(e){E(this,hy.NO_TOGGLE,e)}get mediaDuration(){return C(this,s.MEDIA_DURATION)}set mediaDuration(e){w(this,s.MEDIA_DURATION,e)}get mediaCurrentTime(){return C(this,s.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){w(this,s.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(s.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(s.MEDIA_SEEKABLE):this.setAttribute(s.MEDIA_SEEKABLE,e.join(`:`))}update(){let e=t2(this);n2(this),e!==q(this,iy).innerHTML&&(q(this,iy).innerHTML=e)}};iy=new WeakMap,ay=new WeakMap,oy=new WeakMap,sy=new WeakSet,cy=function(){q(this,ay)||(ny(this,ay,e=>{let{key:t}=e;_y.includes(t)?this.toggleTimeDisplay():this.removeEventListener(`keyup`,q(this,ay))}),this.addEventListener(`keydown`,q(this,oy)),this.addEventListener(`click`,this.toggleTimeDisplay))},ly=new WeakSet,uy=function(){q(this,ay)&&(this.removeEventListener(`keyup`,q(this,ay)),this.removeEventListener(`keydown`,q(this,oy)),this.removeEventListener(`click`,this.toggleTimeDisplay),ny(this,ay,null))},dy=new WeakSet,fy=function(){!this.noToggle&&!this.hasAttribute(`disabled`)&&(this.setAttribute(`role`,`button`),this.enable(),ry(this,sy,cy).call(this))},py=new WeakSet,my=function(){this.removeAttribute(`role`),this.disable(),ry(this,ly,uy).call(this)},i2.getSlotTemplateHTML=function(e,t){return`
    <slot>${t2(t)}</slot>
  `},b.customElements.get(`media-time-display`)||b.customElements.define(`media-time-display`,i2);var a2=i2,o2=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},J=(e,t,n)=>(o2(e,t,`read from private field`),n?n.call(e):t.get(e)),s2=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Y=(e,t,n,r)=>(o2(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),c2=(e,t,n,r)=>({set _(r){Y(e,t,r,n)},get _(){return J(e,t,r)}}),l2,u2,d2,f2,p2,m2,h2,g2,_2,e4,t4=class{constructor(e,t,n){s2(this,l2,void 0),s2(this,u2,void 0),s2(this,d2,void 0),s2(this,f2,void 0),s2(this,p2,void 0),s2(this,m2,void 0),s2(this,h2,void 0),s2(this,g2,void 0),s2(this,_2,0),s2(this,e4,(e=performance.now())=>{Y(this,_2,requestAnimationFrame(J(this,e4))),Y(this,f2,performance.now()-J(this,d2));let t=1e3/this.fps;if(J(this,f2)>t){Y(this,d2,e-J(this,f2)%t);let n=1e3/((e-J(this,u2))/++c2(this,p2)._),r=(e-J(this,m2))/1e3/this.duration,i=J(this,h2)+r*this.playbackRate;i-J(this,l2).valueAsNumber>0?Y(this,g2,this.playbackRate/this.duration/n):(Y(this,g2,.995*J(this,g2)),i=J(this,l2).valueAsNumber+J(this,g2)),this.callback(i)}}),Y(this,l2,e),this.callback=t,this.fps=n}start(){J(this,_2)===0&&(Y(this,d2,performance.now()),Y(this,u2,J(this,d2)),Y(this,p2,0),J(this,e4).call(this))}stop(){J(this,_2)!==0&&(cancelAnimationFrame(J(this,_2)),Y(this,_2,0))}update({start:e,duration:t,playbackRate:n}){let r=e-J(this,l2).valueAsNumber,i=Math.abs(t-this.duration);(r>0||r<-.5/t||i>=.5)&&this.callback(e),Y(this,h2,e),Y(this,m2,performance.now()),this.duration=t,this.playbackRate=n}};l2=new WeakMap,u2=new WeakMap,d2=new WeakMap,f2=new WeakMap,p2=new WeakMap,m2=new WeakMap,h2=new WeakMap,g2=new WeakMap,_2=new WeakMap,e4=new WeakMap;var n4=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},X=(e,t,n)=>(n4(e,t,`read from private field`),n?n.call(e):t.get(e)),Z=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Q=(e,t,n,r)=>(n4(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),$=(e,t,n)=>(n4(e,t,`access private method`),n),r4,i4,a4,o4,s4,c4,l4,u4,d4,f4,p4,m4,h4,g4,_4,e3,t3,n3,r3,i3,a3,o3,s3,c3,l3,u3,d3=e=>{let t=e.range,n=me(+p3(e)),r=me(+e.mediaSeekableEnd),i=n&&r?v(`{currentTime} of {totalTime}`,{currentTime:n,totalTime:r}):v(`video not loaded, unknown time.`);t.setAttribute(`aria-valuetext`,i)},f3=(e,t=e.mediaCurrentTime)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;if(Number.isNaN(r))return 0;let i=(t-n)/(r-n);return Math.max(0,Math.min(i,1))},p3=(e,t=e.range.valueAsNumber)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(r)?0:t*(r-n)+n},m3=class extends om{constructor(){super(),Z(this,m4),Z(this,_4),Z(this,t3),Z(this,r3),Z(this,a3),Z(this,s3),Z(this,l3),Z(this,r4,null),Z(this,i4,void 0),Z(this,a4,void 0),Z(this,o4,void 0),Z(this,s4,void 0),Z(this,c4,void 0),Z(this,l4,void 0),Z(this,u4,void 0),Z(this,d4,void 0),Z(this,f4,void 0),Z(this,p4,()=>{$(this,m4,h4).call(this)?X(this,i4).start():X(this,i4).stop()}),Z(this,g4,e=>{this.dragging||(ie(e)&&(this.range.valueAsNumber=e),X(this,f4)||this.updateBar())}),this.shadowRoot.querySelector(`#track`).insertAdjacentHTML(`afterbegin`,`<div id="buffered" part="buffered"></div>`),Q(this,a4,this.shadowRoot.querySelectorAll(`[part~="box"]`)),Q(this,s4,this.shadowRoot.querySelector(`[part~="preview-box"]`)),Q(this,c4,this.shadowRoot.querySelector(`[part~="current-box"]`));let e=getComputedStyle(this);Q(this,l4,parseInt(e.getPropertyValue(`--media-box-padding-left`))),Q(this,u4,parseInt(e.getPropertyValue(`--media-box-padding-right`))),Q(this,i4,new t4(this.range,X(this,g4),60))}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PAUSED,s.MEDIA_DURATION,s.MEDIA_SEEKABLE,s.MEDIA_CURRENT_TIME,s.MEDIA_PREVIEW_IMAGE,s.MEDIA_PREVIEW_TIME,s.MEDIA_PREVIEW_CHAPTER,s.MEDIA_BUFFERED,s.MEDIA_PLAYBACK_RATE,s.MEDIA_LOADING,s.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute(`aria-label`,v(`seek`)),X(this,p4).call(this),Q(this,r4,this.getRootNode()),(e=X(this,r4))==null||e.addEventListener(`transitionstart`,this)}disconnectedCallback(){var e;super.disconnectedCallback(),X(this,i4).stop(),(e=X(this,r4))==null||e.removeEventListener(`transitionstart`,this),Q(this,r4,null)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),t!=n&&(e===s.MEDIA_CURRENT_TIME||e===s.MEDIA_PAUSED||e===s.MEDIA_ENDED||e===s.MEDIA_LOADING||e===s.MEDIA_DURATION||e===s.MEDIA_SEEKABLE?(X(this,i4).update({start:f3(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),X(this,p4).call(this),d3(this)):e===s.MEDIA_BUFFERED&&this.updateBufferedBar(),e===s.MEDIA_DURATION||e===s.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=X(this,d4),this.updateBar())}get mediaChaptersCues(){return X(this,d4)}set mediaChaptersCues(e){Q(this,d4,e),this.updateSegments(X(this,d4)?.map(e=>({start:f3(this,e.startTime),end:f3(this,e.endTime)})))}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){E(this,s.MEDIA_PAUSED,e)}get mediaLoading(){return T(this,s.MEDIA_LOADING)}set mediaLoading(e){E(this,s.MEDIA_LOADING,e)}get mediaDuration(){return C(this,s.MEDIA_DURATION)}set mediaDuration(e){w(this,s.MEDIA_DURATION,e)}get mediaCurrentTime(){return C(this,s.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){w(this,s.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return C(this,s.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){w(this,s.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(s.MEDIA_BUFFERED);return e?e.split(` `).map(e=>e.split(`:`).map(e=>+e)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(s.MEDIA_BUFFERED);return}let t=e.map(e=>e.join(`:`)).join(` `);this.setAttribute(s.MEDIA_BUFFERED,t)}get mediaSeekable(){let e=this.getAttribute(s.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(s.MEDIA_SEEKABLE):this.setAttribute(s.MEDIA_SEEKABLE,e.join(`:`))}get mediaSeekableEnd(){let[,e=this.mediaDuration]=this.mediaSeekable??[];return e}get mediaSeekableStart(){let[e=0]=this.mediaSeekable??[];return e}get mediaPreviewImage(){return D(this,s.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){O(this,s.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return C(this,s.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){w(this,s.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return T(this,s.MEDIA_ENDED)}set mediaEnded(e){E(this,s.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){let e=this.mediaBuffered,t;if(!e.length)return;if(this.mediaEnded)t=1;else{let n=this.mediaCurrentTime,[,r=this.mediaSeekableStart]=e.find(([e,t])=>e<=n&&n<=t)??[];t=f3(this,r)}let{style:n}=S(this.shadowRoot,`#buffered`);n.setProperty(`width`,`${t*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector(`slot[name="current"]`).assignedElements().length)return;let e=S(this.shadowRoot,`#current-rail`),t=S(this.shadowRoot,`[part~="current-box"]`),n=$(this,_4,e3).call(this,X(this,c4)),r=$(this,t3,n3).call(this,n,this.range.valueAsNumber),i=$(this,r3,i3).call(this,n,this.range.valueAsNumber);e.style.transform=`translateX(${r})`,e.style.setProperty(`--_range-width`,`${n.range.width}`),t.style.setProperty(`--_box-shift`,`${i}`),t.style.setProperty(`--_box-width`,`${n.box.width}px`),t.style.setProperty(`visibility`,`initial`)}handleEvent(e){switch(super.handleEvent(e),e.type){case`input`:$(this,l3,u3).call(this);break;case`pointermove`:$(this,a3,o3).call(this,e);break;case`pointerup`:X(this,f4)&&Q(this,f4,!1);break;case`pointerdown`:Q(this,f4,!0);break;case`pointerleave`:$(this,s3,c3).call(this,null);break;case`transitionstart`:_t(e.target,this)&&setTimeout(()=>X(this,p4).call(this),0)}}};r4=new WeakMap,i4=new WeakMap,a4=new WeakMap,o4=new WeakMap,s4=new WeakMap,c4=new WeakMap,l4=new WeakMap,u4=new WeakMap,d4=new WeakMap,f4=new WeakMap,p4=new WeakMap,m4=new WeakSet,h4=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&nn(this)},g4=new WeakMap,_4=new WeakSet,e3=function(e){let t=((this.getAttribute(`bounds`)?en(this,`#${this.getAttribute(`bounds`)}`):this.parentElement)??this).getBoundingClientRect(),n=this.range.getBoundingClientRect(),r=e.offsetWidth;return{box:{width:r,min:-(n.left-t.left-r/2),max:t.right-n.left-r/2},bounds:t,range:n}},t3=new WeakSet,n3=function(e,t){let n=`${t*100}%`,{width:r,min:i,max:a}=e.box;if(!r)return n;if(Number.isNaN(i)||(n=`max(calc(1 / var(--_range-width) * 100 * ${i}% + var(--media-box-padding-left)), ${n})`),!Number.isNaN(a)){let e=`calc(1 / var(--_range-width) * 100 * ${a}% - var(--media-box-padding-right))`;n=`min(${n}, ${e})`}return n},r3=new WeakSet,i3=function(e,t){let{width:n,min:r,max:i}=e.box,a=t*e.range.width;if(a<r+X(this,l4)){let t=e.range.left-e.bounds.left-X(this,l4);return`${a-n/2+t}px`}if(a>i-X(this,u4)){let t=e.bounds.right-e.range.right-X(this,u4);return`${a+n/2-t-e.range.width}px`}return 0},a3=new WeakSet,o3=function(e){let t=[...X(this,a4)].some(t=>e.composedPath().includes(t));if(!this.dragging&&(t||!e.composedPath().includes(this))){$(this,s3,c3).call(this,null);return}let n=this.mediaSeekableEnd;if(!n)return;let r=S(this.shadowRoot,`#preview-rail`),i=S(this.shadowRoot,`[part~="preview-box"]`),a=$(this,_4,e3).call(this,X(this,s4)),o=(e.clientX-a.range.left)/a.range.width;o=Math.max(0,Math.min(1,o));let s=$(this,t3,n3).call(this,a,o),c=$(this,r3,i3).call(this,a,o);r.style.transform=`translateX(${s})`,r.style.setProperty(`--_range-width`,`${a.range.width}`),i.style.setProperty(`--_box-shift`,`${c}`),i.style.setProperty(`--_box-width`,`${a.box.width}px`);let l=Math.round(X(this,o4))-Math.round(o*n);Math.abs(l)<1&&o>.01&&o<.99||(Q(this,o4,o*n),$(this,s3,c3).call(this,X(this,o4)))},s3=new WeakSet,c3=function(e){this.dispatchEvent(new b.CustomEvent(y.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:e}))},l3=new WeakSet,u3=function(){X(this,i4).stop();let e=p3(this);this.dispatchEvent(new b.CustomEvent(y.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e}))},m3.shadowRootOptions={mode:`open`},m3.getContainerTemplateHTML=function(e){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${s.MEDIA_PREVIEW_IMAGE}], [${s.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${s.MEDIA_PREVIEW_IMAGE}], [${s.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${s.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${s.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${s.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${s.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${s.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${s.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${s.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${s.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${s.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${s.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${s.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${s.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${m0.shadowRootOptions.mode}">
            ${m0.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `},b.customElements.get(`media-time-range`)||b.customElements.define(`media-time-range`,m3);var h3=m3,g3=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},_3=(e,t,n)=>(g3(e,t,`read from private field`),n?n.call(e):t.get(e)),e6=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},t6,n6=1,r6=e=>e.mediaMuted?0:e.mediaVolume,i6=e=>`${Math.round(e*100)}%`,a6=class extends om{constructor(){super(...arguments),e6(this,t6,()=>{let e=this.range.value,t=new b.CustomEvent(y.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)})}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_VOLUME,s.MEDIA_MUTED,s.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute(`aria-label`,v(`volume`)),this.range.addEventListener(`input`,_3(this,t6))}disconnectedCallback(){this.range.removeEventListener(`input`,_3(this,t6)),super.disconnectedCallback()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===s.MEDIA_VOLUME||e===s.MEDIA_MUTED)&&(this.range.valueAsNumber=r6(this),this.range.setAttribute(`aria-valuetext`,i6(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return C(this,s.MEDIA_VOLUME,n6)}set mediaVolume(e){w(this,s.MEDIA_VOLUME,e)}get mediaMuted(){return T(this,s.MEDIA_MUTED)}set mediaMuted(e){E(this,s.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return D(this,s.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){O(this,s.MEDIA_VOLUME_UNAVAILABLE,e)}};t6=new WeakMap,b.customElements.get(`media-volume-range`)||b.customElements.define(`media-volume-range`,a6);var o6=a6,s6=class extends W{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_LOOP]}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`switch`),this.container=this.shadowRoot?.querySelector(`#icon`)||null,this.container&&(this.container.textContent=v(`Loop`))}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===s.MEDIA_LOOP&&this.container&&this.setAttribute(`aria-checked`,this.mediaLoop?`true`:`false`)}get mediaLoop(){return T(this,s.MEDIA_LOOP)}set mediaLoop(e){E(this,s.MEDIA_LOOP,e)}handleClick(){let e=!this.mediaLoop,t=new b.CustomEvent(y.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};s6.getSlotTemplateHTML=function(e){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${s.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `},s6.getTooltipContentHTML=function(){return v(`Loop`)},b.customElements.get(`media-loop-button`)||b.customElements.define(`media-loop-button`,s6);var c6=s6;export{af as MediaAirplayButton,uf as MediaCaptionsButton,pf as MediaCastButton,ef as MediaChromeButton,ia as MediaChromeDialog,sm as MediaChromeRange,_r as MediaContainer,mm as MediaControlBar,ed as MediaController,uh as MediaDurationDisplay,ig as MediaErrorDialog,fg as MediaFullscreenButton,ln as MediaGestureReceiver,ha as MediaKeyboardShortcutsDialog,t_ as MediaLiveButton,d_ as MediaLoadingIndicator,c6 as MediaLoopButton,h_ as MediaMuteButton,t1 as MediaPipButton,p1 as MediaPlayButton,u1 as MediaPlaybackRateButton,e0 as MediaPosterImage,s0 as MediaPreviewChapterDisplay,m0 as MediaPreviewThumbnail,rv as MediaPreviewTimeDisplay,uv as MediaSeekBackwardButton,_v as MediaSeekForwardButton,rh as MediaTextDisplay,a2 as MediaTimeDisplay,h3 as MediaTimeRange,rd as MediaTooltip,o6 as MediaVolumeRange,t as constants,v as t,r as timeUtils};