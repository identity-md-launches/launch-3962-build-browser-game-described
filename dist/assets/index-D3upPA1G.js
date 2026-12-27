(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Vg={exports:{}},ac={},Wg={exports:{}},it={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ja=Symbol.for("react.element"),ay=Symbol.for("react.portal"),ly=Symbol.for("react.fragment"),uy=Symbol.for("react.strict_mode"),cy=Symbol.for("react.profiler"),hy=Symbol.for("react.provider"),fy=Symbol.for("react.context"),dy=Symbol.for("react.forward_ref"),py=Symbol.for("react.suspense"),my=Symbol.for("react.memo"),gy=Symbol.for("react.lazy"),gm=Symbol.iterator;function vy(t){return t===null||typeof t!="object"?null:(t=gm&&t[gm]||t["@@iterator"],typeof t=="function"?t:null)}var Xg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Yg=Object.assign,qg={};function Ro(t,e,n){this.props=t,this.context=e,this.refs=qg,this.updater=n||Xg}Ro.prototype.isReactComponent={};Ro.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ro.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function $g(){}$g.prototype=Ro.prototype;function Pd(t,e,n){this.props=t,this.context=e,this.refs=qg,this.updater=n||Xg}var Ld=Pd.prototype=new $g;Ld.constructor=Pd;Yg(Ld,Ro.prototype);Ld.isPureReactComponent=!0;var vm=Array.isArray,Kg=Object.prototype.hasOwnProperty,Nd={current:null},Zg={key:!0,ref:!0,__self:!0,__source:!0};function Jg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Kg.call(e,i)&&!Zg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ja,type:t,key:s,ref:o,props:r,_owner:Nd.current}}function _y(t,e){return{$$typeof:Ja,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Id(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ja}function xy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var _m=/\/+/g;function Pc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?xy(""+t.key):e.toString(36)}function ou(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ja:case ay:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Pc(o,0):i,vm(r)?(n="",t!=null&&(n=t.replace(_m,"$&/")+"/"),ou(r,e,n,"",function(u){return u})):r!=null&&(Id(r)&&(r=_y(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(_m,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",vm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Pc(s,a);o+=ou(s,e,n,l,r)}else if(l=vy(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Pc(s,a++),o+=ou(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ol(t,e,n){if(t==null)return t;var i=[],r=0;return ou(t,i,"","",function(s){return e.call(n,s,r++)}),i}function yy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var On={current:null},au={transition:null},My={ReactCurrentDispatcher:On,ReactCurrentBatchConfig:au,ReactCurrentOwner:Nd};function Qg(){throw Error("act(...) is not supported in production builds of React.")}it.Children={map:ol,forEach:function(t,e,n){ol(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ol(t,function(){e++}),e},toArray:function(t){return ol(t,function(e){return e})||[]},only:function(t){if(!Id(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};it.Component=Ro;it.Fragment=ly;it.Profiler=cy;it.PureComponent=Pd;it.StrictMode=uy;it.Suspense=py;it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=My;it.act=Qg;it.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Yg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Nd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Kg.call(e,l)&&!Zg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Ja,type:t.type,key:r,ref:s,props:i,_owner:o}};it.createContext=function(t){return t={$$typeof:fy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:hy,_context:t},t.Consumer=t};it.createElement=Jg;it.createFactory=function(t){var e=Jg.bind(null,t);return e.type=t,e};it.createRef=function(){return{current:null}};it.forwardRef=function(t){return{$$typeof:dy,render:t}};it.isValidElement=Id;it.lazy=function(t){return{$$typeof:gy,_payload:{_status:-1,_result:t},_init:yy}};it.memo=function(t,e){return{$$typeof:my,type:t,compare:e===void 0?null:e}};it.startTransition=function(t){var e=au.transition;au.transition={};try{t()}finally{au.transition=e}};it.unstable_act=Qg;it.useCallback=function(t,e){return On.current.useCallback(t,e)};it.useContext=function(t){return On.current.useContext(t)};it.useDebugValue=function(){};it.useDeferredValue=function(t){return On.current.useDeferredValue(t)};it.useEffect=function(t,e){return On.current.useEffect(t,e)};it.useId=function(){return On.current.useId()};it.useImperativeHandle=function(t,e,n){return On.current.useImperativeHandle(t,e,n)};it.useInsertionEffect=function(t,e){return On.current.useInsertionEffect(t,e)};it.useLayoutEffect=function(t,e){return On.current.useLayoutEffect(t,e)};it.useMemo=function(t,e){return On.current.useMemo(t,e)};it.useReducer=function(t,e,n){return On.current.useReducer(t,e,n)};it.useRef=function(t){return On.current.useRef(t)};it.useState=function(t){return On.current.useState(t)};it.useSyncExternalStore=function(t,e,n){return On.current.useSyncExternalStore(t,e,n)};it.useTransition=function(){return On.current.useTransition()};it.version="18.3.1";Wg.exports=it;var la=Wg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sy=la,wy=Symbol.for("react.element"),Ey=Symbol.for("react.fragment"),Ty=Object.prototype.hasOwnProperty,Ay=Sy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,by={key:!0,ref:!0,__self:!0,__source:!0};function jg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Ty.call(e,i)&&!by.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:wy,type:t,key:s,ref:o,props:r,_owner:Ay.current}}ac.Fragment=Ey;ac.jsx=jg;ac.jsxs=jg;Vg.exports=ac;var ev=Vg.exports;const lu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Ry="arcade-sdk",Cy="arcade-host",tv=2,zh=/^[a-z][a-z0-9-]{1,23}$/,nv=4096;let uu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:lu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},xm=!1,Hh=new Set,Gh="",Vh=null,ua=!1,Wh=null,ea=!1,cu="",ta=null;function os(t){window.parent!==window&&window.parent.postMessage({ns:Ry,v:tv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Cy||e.v!==tv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Hh=new Set(e.owned.filter(n=>typeof n=="string"&&zh.test(n))),typeof e.saved=="string"&&e.saved.length<=nv&&(Gh=e.saved),ea=e.store===!0,cu=typeof e.coin=="string"&&zh.test(e.coin)?e.coin:"",ta==null||ta(),ta=null):e.type==="continue"&&ua&&Vh?(ua=!1,Vh()):e.type==="pause"&&Wh&&Wh())});function Py(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);ta=()=>{window.clearTimeout(n),e()},os({type:"hello"})})}const _n={ready(){xm||(xm=!0,os({type:"ready"}))},gameplayStart(){ua=!1,os({type:"gameplayStart"})},gameOver(t,e){ua=!e,os({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){uu=t},owns(t){return Hh.has(t)},setOwnedForPreview(t){Hh=new Set(t.filter(e=>zh.test(e)))},onContinue(t){Vh=t},onPause(t){Wh=t},hasStore(){return ea},hasContinue(){return ea&&cu!==""},openStore(){ea&&os({type:"store"})},offerContinue(){ea&&cu&&ua&&os({type:"store",item:cu})},loadSaved(){return Gh},save(t){t.length>nv||(Gh=t,os({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...uu,stats:{...uu.stats},camera:[...uu.camera]}),writable:!1,configurable:!1});var iv={exports:{}},ri={},rv={exports:{}},sv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(F,O){var G=F.length;F.push(O);e:for(;0<G;){var q=G-1>>>1,le=F[q];if(0<r(le,O))F[q]=O,F[G]=le,G=q;else break e}}function n(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var O=F[0],G=F.pop();if(G!==O){F[0]=G;e:for(var q=0,le=F.length,ie=le>>>1;q<ie;){var V=2*(q+1)-1,ne=F[V],se=V+1,oe=F[se];if(0>r(ne,G))se<le&&0>r(oe,ne)?(F[q]=oe,F[se]=G,q=se):(F[q]=ne,F[V]=G,q=V);else if(se<le&&0>r(oe,G))F[q]=oe,F[se]=G,q=se;else break e}}return O}function r(F,O){var G=F.sortIndex-O.sortIndex;return G!==0?G:F.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,f=null,h=3,p=!1,m=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(F){for(var O=n(u);O!==null;){if(O.callback===null)i(u);else if(O.startTime<=F)i(u),O.sortIndex=O.expirationTime,e(l,O);else break;O=n(u)}}function x(F){if(y=!1,M(F),!m)if(n(l)!==null)m=!0,k(w);else{var O=n(u);O!==null&&P(x,O.startTime-F)}}function w(F,O){m=!1,y&&(y=!1,d(S),S=-1),p=!0;var G=h;try{for(M(O),f=n(l);f!==null&&(!(f.expirationTime>O)||F&&!N());){var q=f.callback;if(typeof q=="function"){f.callback=null,h=f.priorityLevel;var le=q(f.expirationTime<=O);O=t.unstable_now(),typeof le=="function"?f.callback=le:f===n(l)&&i(l),M(O)}else i(l);f=n(l)}if(f!==null)var ie=!0;else{var V=n(u);V!==null&&P(x,V.startTime-O),ie=!1}return ie}finally{f=null,h=G,p=!1}}var E=!1,_=null,S=-1,C=5,R=-1;function N(){return!(t.unstable_now()-R<C)}function U(){if(_!==null){var F=t.unstable_now();R=F;var O=!0;try{O=_(!0,F)}finally{O?W():(E=!1,_=null)}}else E=!1}var W;if(typeof g=="function")W=function(){g(U)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,I=b.port2;b.port1.onmessage=U,W=function(){I.postMessage(null)}}else W=function(){v(U,0)};function k(F){_=F,E||(E=!0,W())}function P(F,O){S=v(function(){F(t.unstable_now())},O)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(F){F.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,k(w))},t.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<F?Math.floor(1e3/F):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(F){switch(h){case 1:case 2:case 3:var O=3;break;default:O=h}var G=h;h=O;try{return F()}finally{h=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(F,O){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var G=h;h=F;try{return O()}finally{h=G}},t.unstable_scheduleCallback=function(F,O,G){var q=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?q+G:q):G=q,F){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=G+le,F={id:c++,callback:O,priorityLevel:F,startTime:G,expirationTime:le,sortIndex:-1},G>q?(F.sortIndex=G,e(u,F),n(l)===null&&F===n(u)&&(y?(d(S),S=-1):y=!0,P(x,G-q))):(F.sortIndex=le,e(l,F),m||p||(m=!0,k(w))),F},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(F){var O=h;return function(){var G=h;h=O;try{return F.apply(this,arguments)}finally{h=G}}}})(sv);rv.exports=sv;var Ly=rv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ny=la,ni=Ly;function ve(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ov=new Set,wa={};function Es(t,e){po(t,e),po(t+"Capture",e)}function po(t,e){for(wa[t]=e,t=0;t<e.length;t++)ov.add(e[t])}var ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xh=Object.prototype.hasOwnProperty,Iy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ym={},Mm={};function Dy(t){return Xh.call(Mm,t)?!0:Xh.call(ym,t)?!1:Iy.test(t)?Mm[t]=!0:(ym[t]=!0,!1)}function Uy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Fy(t,e,n,i){if(e===null||typeof e>"u"||Uy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function kn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var pn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){pn[t]=new kn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];pn[e]=new kn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){pn[t]=new kn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){pn[t]=new kn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){pn[t]=new kn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){pn[t]=new kn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){pn[t]=new kn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){pn[t]=new kn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){pn[t]=new kn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Dd=/[\-:]([a-z])/g;function Ud(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Dd,Ud);pn[e]=new kn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Dd,Ud);pn[e]=new kn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Dd,Ud);pn[e]=new kn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){pn[t]=new kn(t,1,!1,t.toLowerCase(),null,!1,!1)});pn.xlinkHref=new kn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){pn[t]=new kn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Fd(t,e,n,i){var r=pn.hasOwnProperty(e)?pn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Fy(e,n,r,i)&&(n=null),i||r===null?Dy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var hr=Ny.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,al=Symbol.for("react.element"),Ys=Symbol.for("react.portal"),qs=Symbol.for("react.fragment"),Od=Symbol.for("react.strict_mode"),Yh=Symbol.for("react.profiler"),av=Symbol.for("react.provider"),lv=Symbol.for("react.context"),kd=Symbol.for("react.forward_ref"),qh=Symbol.for("react.suspense"),$h=Symbol.for("react.suspense_list"),Bd=Symbol.for("react.memo"),Mr=Symbol.for("react.lazy"),uv=Symbol.for("react.offscreen"),Sm=Symbol.iterator;function Oo(t){return t===null||typeof t!="object"?null:(t=Sm&&t[Sm]||t["@@iterator"],typeof t=="function"?t:null)}var kt=Object.assign,Lc;function na(t){if(Lc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Lc=e&&e[1]||""}return`
`+Lc+t}var Nc=!1;function Ic(t,e){if(!t||Nc)return"";Nc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Nc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?na(t):""}function Oy(t){switch(t.tag){case 5:return na(t.type);case 16:return na("Lazy");case 13:return na("Suspense");case 19:return na("SuspenseList");case 0:case 2:case 15:return t=Ic(t.type,!1),t;case 11:return t=Ic(t.type.render,!1),t;case 1:return t=Ic(t.type,!0),t;default:return""}}function Kh(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case qs:return"Fragment";case Ys:return"Portal";case Yh:return"Profiler";case Od:return"StrictMode";case qh:return"Suspense";case $h:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case lv:return(t.displayName||"Context")+".Consumer";case av:return(t._context.displayName||"Context")+".Provider";case kd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Bd:return e=t.displayName||null,e!==null?e:Kh(t.type)||"Memo";case Mr:e=t._payload,t=t._init;try{return Kh(t(e))}catch{}}return null}function ky(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Kh(e);case 8:return e===Od?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Gr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function cv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function By(t){var e=cv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ll(t){t._valueTracker||(t._valueTracker=By(t))}function hv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=cv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ru(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Zh(t,e){var n=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function wm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Gr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function fv(t,e){e=e.checked,e!=null&&Fd(t,"checked",e,!1)}function Jh(t,e){fv(t,e);var n=Gr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Qh(t,e.type,n):e.hasOwnProperty("defaultValue")&&Qh(t,e.type,Gr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Em(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Qh(t,e,n){(e!=="number"||Ru(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ia=Array.isArray;function ro(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Gr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function jh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ve(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Tm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ve(92));if(ia(n)){if(1<n.length)throw Error(ve(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Gr(n)}}function dv(t,e){var n=Gr(e.value),i=Gr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Am(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function pv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ef(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?pv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ul,mv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(ul=ul||document.createElement("div"),ul.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ul.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ea(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ca={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},zy=["Webkit","ms","Moz","O"];Object.keys(ca).forEach(function(t){zy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ca[e]=ca[t]})});function gv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ca.hasOwnProperty(t)&&ca[t]?(""+e).trim():e+"px"}function vv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=gv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Hy=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function tf(t,e){if(e){if(Hy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ve(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ve(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ve(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ve(62))}}function nf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rf=null;function zd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var sf=null,so=null,oo=null;function bm(t){if(t=el(t)){if(typeof sf!="function")throw Error(ve(280));var e=t.stateNode;e&&(e=fc(e),sf(t.stateNode,t.type,e))}}function _v(t){so?oo?oo.push(t):oo=[t]:so=t}function xv(){if(so){var t=so,e=oo;if(oo=so=null,bm(t),e)for(t=0;t<e.length;t++)bm(e[t])}}function yv(t,e){return t(e)}function Mv(){}var Dc=!1;function Sv(t,e,n){if(Dc)return t(e,n);Dc=!0;try{return yv(t,e,n)}finally{Dc=!1,(so!==null||oo!==null)&&(Mv(),xv())}}function Ta(t,e){var n=t.stateNode;if(n===null)return null;var i=fc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ve(231,e,typeof n));return n}var of=!1;if(ar)try{var ko={};Object.defineProperty(ko,"passive",{get:function(){of=!0}}),window.addEventListener("test",ko,ko),window.removeEventListener("test",ko,ko)}catch{of=!1}function Gy(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var ha=!1,Cu=null,Pu=!1,af=null,Vy={onError:function(t){ha=!0,Cu=t}};function Wy(t,e,n,i,r,s,o,a,l){ha=!1,Cu=null,Gy.apply(Vy,arguments)}function Xy(t,e,n,i,r,s,o,a,l){if(Wy.apply(this,arguments),ha){if(ha){var u=Cu;ha=!1,Cu=null}else throw Error(ve(198));Pu||(Pu=!0,af=u)}}function Ts(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function wv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Rm(t){if(Ts(t)!==t)throw Error(ve(188))}function Yy(t){var e=t.alternate;if(!e){if(e=Ts(t),e===null)throw Error(ve(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Rm(r),t;if(s===i)return Rm(r),e;s=s.sibling}throw Error(ve(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ve(189))}}if(n.alternate!==i)throw Error(ve(190))}if(n.tag!==3)throw Error(ve(188));return n.stateNode.current===n?t:e}function Ev(t){return t=Yy(t),t!==null?Tv(t):null}function Tv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Tv(t);if(e!==null)return e;t=t.sibling}return null}var Av=ni.unstable_scheduleCallback,Cm=ni.unstable_cancelCallback,qy=ni.unstable_shouldYield,$y=ni.unstable_requestPaint,Gt=ni.unstable_now,Ky=ni.unstable_getCurrentPriorityLevel,Hd=ni.unstable_ImmediatePriority,bv=ni.unstable_UserBlockingPriority,Lu=ni.unstable_NormalPriority,Zy=ni.unstable_LowPriority,Rv=ni.unstable_IdlePriority,lc=null,Hi=null;function Jy(t){if(Hi&&typeof Hi.onCommitFiberRoot=="function")try{Hi.onCommitFiberRoot(lc,t,void 0,(t.current.flags&128)===128)}catch{}}var Pi=Math.clz32?Math.clz32:eM,Qy=Math.log,jy=Math.LN2;function eM(t){return t>>>=0,t===0?32:31-(Qy(t)/jy|0)|0}var cl=64,hl=4194304;function ra(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Nu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=ra(a):(s&=o,s!==0&&(i=ra(s)))}else o=n&~r,o!==0?i=ra(o):s!==0&&(i=ra(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Pi(e),r=1<<n,i|=t[n],e&=~r;return i}function tM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Pi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=tM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function lf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Cv(){var t=cl;return cl<<=1,!(cl&4194240)&&(cl=64),t}function Uc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Qa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Pi(e),t[e]=n}function iM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Pi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Gd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Pi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var xt=0;function Pv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Lv,Vd,Nv,Iv,Dv,uf=!1,fl=[],Ir=null,Dr=null,Ur=null,Aa=new Map,ba=new Map,Er=[],rM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Pm(t,e){switch(t){case"focusin":case"focusout":Ir=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Ur=null;break;case"pointerover":case"pointerout":Aa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ba.delete(e.pointerId)}}function Bo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=el(e),e!==null&&Vd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function sM(t,e,n,i,r){switch(e){case"focusin":return Ir=Bo(Ir,t,e,n,i,r),!0;case"dragenter":return Dr=Bo(Dr,t,e,n,i,r),!0;case"mouseover":return Ur=Bo(Ur,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Aa.set(s,Bo(Aa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ba.set(s,Bo(ba.get(s)||null,t,e,n,i,r)),!0}return!1}function Uv(t){var e=us(t.target);if(e!==null){var n=Ts(e);if(n!==null){if(e=n.tag,e===13){if(e=wv(n),e!==null){t.blockedOn=e,Dv(t.priority,function(){Nv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function hu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=cf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);rf=i,n.target.dispatchEvent(i),rf=null}else return e=el(n),e!==null&&Vd(e),t.blockedOn=n,!1;e.shift()}return!0}function Lm(t,e,n){hu(t)&&n.delete(e)}function oM(){uf=!1,Ir!==null&&hu(Ir)&&(Ir=null),Dr!==null&&hu(Dr)&&(Dr=null),Ur!==null&&hu(Ur)&&(Ur=null),Aa.forEach(Lm),ba.forEach(Lm)}function zo(t,e){t.blockedOn===e&&(t.blockedOn=null,uf||(uf=!0,ni.unstable_scheduleCallback(ni.unstable_NormalPriority,oM)))}function Ra(t){function e(r){return zo(r,t)}if(0<fl.length){zo(fl[0],t);for(var n=1;n<fl.length;n++){var i=fl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ir!==null&&zo(Ir,t),Dr!==null&&zo(Dr,t),Ur!==null&&zo(Ur,t),Aa.forEach(e),ba.forEach(e),n=0;n<Er.length;n++)i=Er[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Er.length&&(n=Er[0],n.blockedOn===null);)Uv(n),n.blockedOn===null&&Er.shift()}var ao=hr.ReactCurrentBatchConfig,Iu=!0;function aM(t,e,n,i){var r=xt,s=ao.transition;ao.transition=null;try{xt=1,Wd(t,e,n,i)}finally{xt=r,ao.transition=s}}function lM(t,e,n,i){var r=xt,s=ao.transition;ao.transition=null;try{xt=4,Wd(t,e,n,i)}finally{xt=r,ao.transition=s}}function Wd(t,e,n,i){if(Iu){var r=cf(t,e,n,i);if(r===null)Xc(t,e,i,Du,n),Pm(t,i);else if(sM(r,t,e,n,i))i.stopPropagation();else if(Pm(t,i),e&4&&-1<rM.indexOf(t)){for(;r!==null;){var s=el(r);if(s!==null&&Lv(s),s=cf(t,e,n,i),s===null&&Xc(t,e,i,Du,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Xc(t,e,i,null,n)}}var Du=null;function cf(t,e,n,i){if(Du=null,t=zd(i),t=us(t),t!==null)if(e=Ts(t),e===null)t=null;else if(n=e.tag,n===13){if(t=wv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Du=t,null}function Fv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ky()){case Hd:return 1;case bv:return 4;case Lu:case Zy:return 16;case Rv:return 536870912;default:return 16}default:return 16}}var Rr=null,Xd=null,fu=null;function Ov(){if(fu)return fu;var t,e=Xd,n=e.length,i,r="value"in Rr?Rr.value:Rr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return fu=r.slice(t,1<i?1-i:void 0)}function du(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function dl(){return!0}function Nm(){return!1}function si(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?dl:Nm,this.isPropagationStopped=Nm,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=dl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=dl)},persist:function(){},isPersistent:dl}),e}var Co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yd=si(Co),ja=kt({},Co,{view:0,detail:0}),uM=si(ja),Fc,Oc,Ho,uc=kt({},ja,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ho&&(Ho&&t.type==="mousemove"?(Fc=t.screenX-Ho.screenX,Oc=t.screenY-Ho.screenY):Oc=Fc=0,Ho=t),Fc)},movementY:function(t){return"movementY"in t?t.movementY:Oc}}),Im=si(uc),cM=kt({},uc,{dataTransfer:0}),hM=si(cM),fM=kt({},ja,{relatedTarget:0}),kc=si(fM),dM=kt({},Co,{animationName:0,elapsedTime:0,pseudoElement:0}),pM=si(dM),mM=kt({},Co,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gM=si(mM),vM=kt({},Co,{data:0}),Dm=si(vM),_M={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function MM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=yM[t])?!!e[t]:!1}function qd(){return MM}var SM=kt({},ja,{key:function(t){if(t.key){var e=_M[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=du(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qd,charCode:function(t){return t.type==="keypress"?du(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?du(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),wM=si(SM),EM=kt({},uc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Um=si(EM),TM=kt({},ja,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qd}),AM=si(TM),bM=kt({},Co,{propertyName:0,elapsedTime:0,pseudoElement:0}),RM=si(bM),CM=kt({},uc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),PM=si(CM),LM=[9,13,27,32],$d=ar&&"CompositionEvent"in window,fa=null;ar&&"documentMode"in document&&(fa=document.documentMode);var NM=ar&&"TextEvent"in window&&!fa,kv=ar&&(!$d||fa&&8<fa&&11>=fa),Fm=" ",Om=!1;function Bv(t,e){switch(t){case"keyup":return LM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var $s=!1;function IM(t,e){switch(t){case"compositionend":return zv(e);case"keypress":return e.which!==32?null:(Om=!0,Fm);case"textInput":return t=e.data,t===Fm&&Om?null:t;default:return null}}function DM(t,e){if($s)return t==="compositionend"||!$d&&Bv(t,e)?(t=Ov(),fu=Xd=Rr=null,$s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return kv&&e.locale!=="ko"?null:e.data;default:return null}}var UM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function km(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!UM[t.type]:e==="textarea"}function Hv(t,e,n,i){_v(i),e=Uu(e,"onChange"),0<e.length&&(n=new Yd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var da=null,Ca=null;function FM(t){Qv(t,0)}function cc(t){var e=Js(t);if(hv(e))return t}function OM(t,e){if(t==="change")return e}var Gv=!1;if(ar){var Bc;if(ar){var zc="oninput"in document;if(!zc){var Bm=document.createElement("div");Bm.setAttribute("oninput","return;"),zc=typeof Bm.oninput=="function"}Bc=zc}else Bc=!1;Gv=Bc&&(!document.documentMode||9<document.documentMode)}function zm(){da&&(da.detachEvent("onpropertychange",Vv),Ca=da=null)}function Vv(t){if(t.propertyName==="value"&&cc(Ca)){var e=[];Hv(e,Ca,t,zd(t)),Sv(FM,e)}}function kM(t,e,n){t==="focusin"?(zm(),da=e,Ca=n,da.attachEvent("onpropertychange",Vv)):t==="focusout"&&zm()}function BM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return cc(Ca)}function zM(t,e){if(t==="click")return cc(e)}function HM(t,e){if(t==="input"||t==="change")return cc(e)}function GM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ni=typeof Object.is=="function"?Object.is:GM;function Pa(t,e){if(Ni(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Xh.call(e,r)||!Ni(t[r],e[r]))return!1}return!0}function Hm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Gm(t,e){var n=Hm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Hm(n)}}function Wv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Wv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Xv(){for(var t=window,e=Ru();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ru(t.document)}return e}function Kd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function VM(t){var e=Xv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Wv(n.ownerDocument.documentElement,n)){if(i!==null&&Kd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Gm(n,s);var o=Gm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var WM=ar&&"documentMode"in document&&11>=document.documentMode,Ks=null,hf=null,pa=null,ff=!1;function Vm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ff||Ks==null||Ks!==Ru(i)||(i=Ks,"selectionStart"in i&&Kd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),pa&&Pa(pa,i)||(pa=i,i=Uu(hf,"onSelect"),0<i.length&&(e=new Yd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ks)))}function pl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Zs={animationend:pl("Animation","AnimationEnd"),animationiteration:pl("Animation","AnimationIteration"),animationstart:pl("Animation","AnimationStart"),transitionend:pl("Transition","TransitionEnd")},Hc={},Yv={};ar&&(Yv=document.createElement("div").style,"AnimationEvent"in window||(delete Zs.animationend.animation,delete Zs.animationiteration.animation,delete Zs.animationstart.animation),"TransitionEvent"in window||delete Zs.transitionend.transition);function hc(t){if(Hc[t])return Hc[t];if(!Zs[t])return t;var e=Zs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Yv)return Hc[t]=e[n];return t}var qv=hc("animationend"),$v=hc("animationiteration"),Kv=hc("animationstart"),Zv=hc("transitionend"),Jv=new Map,Wm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Yr(t,e){Jv.set(t,e),Es(e,[t])}for(var Gc=0;Gc<Wm.length;Gc++){var Vc=Wm[Gc],XM=Vc.toLowerCase(),YM=Vc[0].toUpperCase()+Vc.slice(1);Yr(XM,"on"+YM)}Yr(qv,"onAnimationEnd");Yr($v,"onAnimationIteration");Yr(Kv,"onAnimationStart");Yr("dblclick","onDoubleClick");Yr("focusin","onFocus");Yr("focusout","onBlur");Yr(Zv,"onTransitionEnd");po("onMouseEnter",["mouseout","mouseover"]);po("onMouseLeave",["mouseout","mouseover"]);po("onPointerEnter",["pointerout","pointerover"]);po("onPointerLeave",["pointerout","pointerover"]);Es("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Es("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Es("onBeforeInput",["compositionend","keypress","textInput","paste"]);Es("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qM=new Set("cancel close invalid load scroll toggle".split(" ").concat(sa));function Xm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Xy(i,e,void 0,t),t.currentTarget=null}function Qv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Xm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Xm(r,a,u),s=l}}}if(Pu)throw t=af,Pu=!1,af=null,t}function bt(t,e){var n=e[vf];n===void 0&&(n=e[vf]=new Set);var i=t+"__bubble";n.has(i)||(jv(e,t,2,!1),n.add(i))}function Wc(t,e,n){var i=0;e&&(i|=4),jv(n,t,i,e)}var ml="_reactListening"+Math.random().toString(36).slice(2);function La(t){if(!t[ml]){t[ml]=!0,ov.forEach(function(n){n!=="selectionchange"&&(qM.has(n)||Wc(n,!1,t),Wc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ml]||(e[ml]=!0,Wc("selectionchange",!1,e))}}function jv(t,e,n,i){switch(Fv(e)){case 1:var r=aM;break;case 4:r=lM;break;default:r=Wd}n=r.bind(null,e,n,t),r=void 0,!of||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Xc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=us(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Sv(function(){var u=s,c=zd(n),f=[];e:{var h=Jv.get(t);if(h!==void 0){var p=Yd,m=t;switch(t){case"keypress":if(du(n)===0)break e;case"keydown":case"keyup":p=wM;break;case"focusin":m="focus",p=kc;break;case"focusout":m="blur",p=kc;break;case"beforeblur":case"afterblur":p=kc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Im;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=hM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=AM;break;case qv:case $v:case Kv:p=pM;break;case Zv:p=RM;break;case"scroll":p=uM;break;case"wheel":p=PM;break;case"copy":case"cut":case"paste":p=gM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Um}var y=(e&4)!==0,v=!y&&t==="scroll",d=y?h!==null?h+"Capture":null:h;y=[];for(var g=u,M;g!==null;){M=g;var x=M.stateNode;if(M.tag===5&&x!==null&&(M=x,d!==null&&(x=Ta(g,d),x!=null&&y.push(Na(g,x,M)))),v)break;g=g.return}0<y.length&&(h=new p(h,m,null,n,c),f.push({event:h,listeners:y}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",h&&n!==rf&&(m=n.relatedTarget||n.fromElement)&&(us(m)||m[lr]))break e;if((p||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=u,m=m?us(m):null,m!==null&&(v=Ts(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(y=Im,x="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=Um,x="onPointerLeave",d="onPointerEnter",g="pointer"),v=p==null?h:Js(p),M=m==null?h:Js(m),h=new y(x,g+"leave",p,n,c),h.target=v,h.relatedTarget=M,x=null,us(c)===u&&(y=new y(d,g+"enter",m,n,c),y.target=M,y.relatedTarget=v,x=y),v=x,p&&m)t:{for(y=p,d=m,g=0,M=y;M;M=bs(M))g++;for(M=0,x=d;x;x=bs(x))M++;for(;0<g-M;)y=bs(y),g--;for(;0<M-g;)d=bs(d),M--;for(;g--;){if(y===d||d!==null&&y===d.alternate)break t;y=bs(y),d=bs(d)}y=null}else y=null;p!==null&&Ym(f,h,p,y,!1),m!==null&&v!==null&&Ym(f,v,m,y,!0)}}e:{if(h=u?Js(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var w=OM;else if(km(h))if(Gv)w=HM;else{w=BM;var E=kM}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=zM);if(w&&(w=w(t,u))){Hv(f,w,n,c);break e}E&&E(t,h,u),t==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&Qh(h,"number",h.value)}switch(E=u?Js(u):window,t){case"focusin":(km(E)||E.contentEditable==="true")&&(Ks=E,hf=u,pa=null);break;case"focusout":pa=hf=Ks=null;break;case"mousedown":ff=!0;break;case"contextmenu":case"mouseup":case"dragend":ff=!1,Vm(f,n,c);break;case"selectionchange":if(WM)break;case"keydown":case"keyup":Vm(f,n,c)}var _;if($d)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else $s?Bv(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(kv&&n.locale!=="ko"&&($s||S!=="onCompositionStart"?S==="onCompositionEnd"&&$s&&(_=Ov()):(Rr=c,Xd="value"in Rr?Rr.value:Rr.textContent,$s=!0)),E=Uu(u,S),0<E.length&&(S=new Dm(S,t,null,n,c),f.push({event:S,listeners:E}),_?S.data=_:(_=zv(n),_!==null&&(S.data=_)))),(_=NM?IM(t,n):DM(t,n))&&(u=Uu(u,"onBeforeInput"),0<u.length&&(c=new Dm("onBeforeInput","beforeinput",null,n,c),f.push({event:c,listeners:u}),c.data=_))}Qv(f,e)})}function Na(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Uu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ta(t,n),s!=null&&i.unshift(Na(t,s,r)),s=Ta(t,e),s!=null&&i.push(Na(t,s,r))),t=t.return}return i}function bs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ym(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ta(n,s),l!=null&&o.unshift(Na(n,l,a))):r||(l=Ta(n,s),l!=null&&o.push(Na(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var $M=/\r\n?/g,KM=/\u0000|\uFFFD/g;function qm(t){return(typeof t=="string"?t:""+t).replace($M,`
`).replace(KM,"")}function gl(t,e,n){if(e=qm(e),qm(t)!==e&&n)throw Error(ve(425))}function Fu(){}var df=null,pf=null;function mf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var gf=typeof setTimeout=="function"?setTimeout:void 0,ZM=typeof clearTimeout=="function"?clearTimeout:void 0,$m=typeof Promise=="function"?Promise:void 0,JM=typeof queueMicrotask=="function"?queueMicrotask:typeof $m<"u"?function(t){return $m.resolve(null).then(t).catch(QM)}:gf;function QM(t){setTimeout(function(){throw t})}function Yc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ra(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ra(e)}function Fr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Km(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Po=Math.random().toString(36).slice(2),zi="__reactFiber$"+Po,Ia="__reactProps$"+Po,lr="__reactContainer$"+Po,vf="__reactEvents$"+Po,jM="__reactListeners$"+Po,eS="__reactHandles$"+Po;function us(t){var e=t[zi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[lr]||n[zi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Km(t);t!==null;){if(n=t[zi])return n;t=Km(t)}return e}t=n,n=t.parentNode}return null}function el(t){return t=t[zi]||t[lr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Js(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ve(33))}function fc(t){return t[Ia]||null}var _f=[],Qs=-1;function qr(t){return{current:t}}function Rt(t){0>Qs||(t.current=_f[Qs],_f[Qs]=null,Qs--)}function At(t,e){Qs++,_f[Qs]=t.current,t.current=e}var Vr={},Rn=qr(Vr),Wn=qr(!1),ms=Vr;function mo(t,e){var n=t.type.contextTypes;if(!n)return Vr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Xn(t){return t=t.childContextTypes,t!=null}function Ou(){Rt(Wn),Rt(Rn)}function Zm(t,e,n){if(Rn.current!==Vr)throw Error(ve(168));At(Rn,e),At(Wn,n)}function e_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ve(108,ky(t)||"Unknown",r));return kt({},n,i)}function ku(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Vr,ms=Rn.current,At(Rn,t),At(Wn,Wn.current),!0}function Jm(t,e,n){var i=t.stateNode;if(!i)throw Error(ve(169));n?(t=e_(t,e,ms),i.__reactInternalMemoizedMergedChildContext=t,Rt(Wn),Rt(Rn),At(Rn,t)):Rt(Wn),At(Wn,n)}var ji=null,dc=!1,qc=!1;function t_(t){ji===null?ji=[t]:ji.push(t)}function tS(t){dc=!0,t_(t)}function $r(){if(!qc&&ji!==null){qc=!0;var t=0,e=xt;try{var n=ji;for(xt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ji=null,dc=!1}catch(r){throw ji!==null&&(ji=ji.slice(t+1)),Av(Hd,$r),r}finally{xt=e,qc=!1}}return null}var js=[],eo=0,Bu=null,zu=0,li=[],ui=0,gs=null,er=1,tr="";function as(t,e){js[eo++]=zu,js[eo++]=Bu,Bu=t,zu=e}function n_(t,e,n){li[ui++]=er,li[ui++]=tr,li[ui++]=gs,gs=t;var i=er;t=tr;var r=32-Pi(i)-1;i&=~(1<<r),n+=1;var s=32-Pi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,er=1<<32-Pi(e)+r|n<<r|i,tr=s+t}else er=1<<s|n<<r|i,tr=t}function Zd(t){t.return!==null&&(as(t,1),n_(t,1,0))}function Jd(t){for(;t===Bu;)Bu=js[--eo],js[eo]=null,zu=js[--eo],js[eo]=null;for(;t===gs;)gs=li[--ui],li[ui]=null,tr=li[--ui],li[ui]=null,er=li[--ui],li[ui]=null}var ti=null,ei=null,Nt=!1,Ti=null;function i_(t,e){var n=fi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Qm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ti=t,ei=Fr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ti=t,ei=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=gs!==null?{id:er,overflow:tr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=fi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ti=t,ei=null,!0):!1;default:return!1}}function xf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function yf(t){if(Nt){var e=ei;if(e){var n=e;if(!Qm(t,e)){if(xf(t))throw Error(ve(418));e=Fr(n.nextSibling);var i=ti;e&&Qm(t,e)?i_(i,n):(t.flags=t.flags&-4097|2,Nt=!1,ti=t)}}else{if(xf(t))throw Error(ve(418));t.flags=t.flags&-4097|2,Nt=!1,ti=t}}}function jm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ti=t}function vl(t){if(t!==ti)return!1;if(!Nt)return jm(t),Nt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!mf(t.type,t.memoizedProps)),e&&(e=ei)){if(xf(t))throw r_(),Error(ve(418));for(;e;)i_(t,e),e=Fr(e.nextSibling)}if(jm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ve(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ei=Fr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ei=null}}else ei=ti?Fr(t.stateNode.nextSibling):null;return!0}function r_(){for(var t=ei;t;)t=Fr(t.nextSibling)}function go(){ei=ti=null,Nt=!1}function Qd(t){Ti===null?Ti=[t]:Ti.push(t)}var nS=hr.ReactCurrentBatchConfig;function Go(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ve(309));var i=n.stateNode}if(!i)throw Error(ve(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ve(284));if(!n._owner)throw Error(ve(290,t))}return t}function _l(t,e){throw t=Object.prototype.toString.call(e),Error(ve(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function e0(t){var e=t._init;return e(t._payload)}function s_(t){function e(d,g){if(t){var M=d.deletions;M===null?(d.deletions=[g],d.flags|=16):M.push(g)}}function n(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=zr(d,g),d.index=0,d.sibling=null,d}function s(d,g,M){return d.index=M,t?(M=d.alternate,M!==null?(M=M.index,M<g?(d.flags|=2,g):M):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,g,M,x){return g===null||g.tag!==6?(g=eh(M,d.mode,x),g.return=d,g):(g=r(g,M),g.return=d,g)}function l(d,g,M,x){var w=M.type;return w===qs?c(d,g,M.props.children,x,M.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Mr&&e0(w)===g.type)?(x=r(g,M.props),x.ref=Go(d,g,M),x.return=d,x):(x=yu(M.type,M.key,M.props,null,d.mode,x),x.ref=Go(d,g,M),x.return=d,x)}function u(d,g,M,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=th(M,d.mode,x),g.return=d,g):(g=r(g,M.children||[]),g.return=d,g)}function c(d,g,M,x,w){return g===null||g.tag!==7?(g=ds(M,d.mode,x,w),g.return=d,g):(g=r(g,M),g.return=d,g)}function f(d,g,M){if(typeof g=="string"&&g!==""||typeof g=="number")return g=eh(""+g,d.mode,M),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case al:return M=yu(g.type,g.key,g.props,null,d.mode,M),M.ref=Go(d,null,g),M.return=d,M;case Ys:return g=th(g,d.mode,M),g.return=d,g;case Mr:var x=g._init;return f(d,x(g._payload),M)}if(ia(g)||Oo(g))return g=ds(g,d.mode,M,null),g.return=d,g;_l(d,g)}return null}function h(d,g,M,x){var w=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return w!==null?null:a(d,g,""+M,x);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case al:return M.key===w?l(d,g,M,x):null;case Ys:return M.key===w?u(d,g,M,x):null;case Mr:return w=M._init,h(d,g,w(M._payload),x)}if(ia(M)||Oo(M))return w!==null?null:c(d,g,M,x,null);_l(d,M)}return null}function p(d,g,M,x,w){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(M)||null,a(g,d,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case al:return d=d.get(x.key===null?M:x.key)||null,l(g,d,x,w);case Ys:return d=d.get(x.key===null?M:x.key)||null,u(g,d,x,w);case Mr:var E=x._init;return p(d,g,M,E(x._payload),w)}if(ia(x)||Oo(x))return d=d.get(M)||null,c(g,d,x,w,null);_l(g,x)}return null}function m(d,g,M,x){for(var w=null,E=null,_=g,S=g=0,C=null;_!==null&&S<M.length;S++){_.index>S?(C=_,_=null):C=_.sibling;var R=h(d,_,M[S],x);if(R===null){_===null&&(_=C);break}t&&_&&R.alternate===null&&e(d,_),g=s(R,g,S),E===null?w=R:E.sibling=R,E=R,_=C}if(S===M.length)return n(d,_),Nt&&as(d,S),w;if(_===null){for(;S<M.length;S++)_=f(d,M[S],x),_!==null&&(g=s(_,g,S),E===null?w=_:E.sibling=_,E=_);return Nt&&as(d,S),w}for(_=i(d,_);S<M.length;S++)C=p(_,d,S,M[S],x),C!==null&&(t&&C.alternate!==null&&_.delete(C.key===null?S:C.key),g=s(C,g,S),E===null?w=C:E.sibling=C,E=C);return t&&_.forEach(function(N){return e(d,N)}),Nt&&as(d,S),w}function y(d,g,M,x){var w=Oo(M);if(typeof w!="function")throw Error(ve(150));if(M=w.call(M),M==null)throw Error(ve(151));for(var E=w=null,_=g,S=g=0,C=null,R=M.next();_!==null&&!R.done;S++,R=M.next()){_.index>S?(C=_,_=null):C=_.sibling;var N=h(d,_,R.value,x);if(N===null){_===null&&(_=C);break}t&&_&&N.alternate===null&&e(d,_),g=s(N,g,S),E===null?w=N:E.sibling=N,E=N,_=C}if(R.done)return n(d,_),Nt&&as(d,S),w;if(_===null){for(;!R.done;S++,R=M.next())R=f(d,R.value,x),R!==null&&(g=s(R,g,S),E===null?w=R:E.sibling=R,E=R);return Nt&&as(d,S),w}for(_=i(d,_);!R.done;S++,R=M.next())R=p(_,d,S,R.value,x),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?S:R.key),g=s(R,g,S),E===null?w=R:E.sibling=R,E=R);return t&&_.forEach(function(U){return e(d,U)}),Nt&&as(d,S),w}function v(d,g,M,x){if(typeof M=="object"&&M!==null&&M.type===qs&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case al:e:{for(var w=M.key,E=g;E!==null;){if(E.key===w){if(w=M.type,w===qs){if(E.tag===7){n(d,E.sibling),g=r(E,M.props.children),g.return=d,d=g;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Mr&&e0(w)===E.type){n(d,E.sibling),g=r(E,M.props),g.ref=Go(d,E,M),g.return=d,d=g;break e}n(d,E);break}else e(d,E);E=E.sibling}M.type===qs?(g=ds(M.props.children,d.mode,x,M.key),g.return=d,d=g):(x=yu(M.type,M.key,M.props,null,d.mode,x),x.ref=Go(d,g,M),x.return=d,d=x)}return o(d);case Ys:e:{for(E=M.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(d,g.sibling),g=r(g,M.children||[]),g.return=d,d=g;break e}else{n(d,g);break}else e(d,g);g=g.sibling}g=th(M,d.mode,x),g.return=d,d=g}return o(d);case Mr:return E=M._init,v(d,g,E(M._payload),x)}if(ia(M))return m(d,g,M,x);if(Oo(M))return y(d,g,M,x);_l(d,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,g!==null&&g.tag===6?(n(d,g.sibling),g=r(g,M),g.return=d,d=g):(n(d,g),g=eh(M,d.mode,x),g.return=d,d=g),o(d)):n(d,g)}return v}var vo=s_(!0),o_=s_(!1),Hu=qr(null),Gu=null,to=null,jd=null;function ep(){jd=to=Gu=null}function tp(t){var e=Hu.current;Rt(Hu),t._currentValue=e}function Mf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function lo(t,e){Gu=t,jd=to=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Gn=!0),t.firstContext=null)}function pi(t){var e=t._currentValue;if(jd!==t)if(t={context:t,memoizedValue:e,next:null},to===null){if(Gu===null)throw Error(ve(308));to=t,Gu.dependencies={lanes:0,firstContext:t}}else to=to.next=t;return e}var cs=null;function np(t){cs===null?cs=[t]:cs.push(t)}function a_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,np(e)):(n.next=r.next,r.next=n),e.interleaved=n,ur(t,i)}function ur(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Sr=!1;function ip(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function l_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function rr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Or(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ht&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ur(t,n)}return r=i.interleaved,r===null?(e.next=e,np(i)):(e.next=r.next,r.next=e),i.interleaved=e,ur(t,n)}function pu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Gd(t,n)}}function t0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Vu(t,e,n,i){var r=t.updateQueue;Sr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=t.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=t,y=a;switch(h=e,p=n,y.tag){case 1:if(m=y.payload,typeof m=="function"){f=m.call(p,f,h);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,h=typeof m=="function"?m.call(p,f,h):m,h==null)break e;f=kt({},f,h);break e;case 2:Sr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=f):c=c.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,t.lanes=o,t.memoizedState=f}}function n0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ve(191,r));r.call(i)}}}var tl={},Gi=qr(tl),Da=qr(tl),Ua=qr(tl);function hs(t){if(t===tl)throw Error(ve(174));return t}function rp(t,e){switch(At(Ua,e),At(Da,t),At(Gi,tl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ef(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=ef(e,t)}Rt(Gi),At(Gi,e)}function _o(){Rt(Gi),Rt(Da),Rt(Ua)}function u_(t){hs(Ua.current);var e=hs(Gi.current),n=ef(e,t.type);e!==n&&(At(Da,t),At(Gi,n))}function sp(t){Da.current===t&&(Rt(Gi),Rt(Da))}var Dt=qr(0);function Wu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var $c=[];function op(){for(var t=0;t<$c.length;t++)$c[t]._workInProgressVersionPrimary=null;$c.length=0}var mu=hr.ReactCurrentDispatcher,Kc=hr.ReactCurrentBatchConfig,vs=0,Ot=null,Kt=null,nn=null,Xu=!1,ma=!1,Fa=0,iS=0;function xn(){throw Error(ve(321))}function ap(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ni(t[n],e[n]))return!1;return!0}function lp(t,e,n,i,r,s){if(vs=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,mu.current=t===null||t.memoizedState===null?aS:lS,t=n(i,r),ma){s=0;do{if(ma=!1,Fa=0,25<=s)throw Error(ve(301));s+=1,nn=Kt=null,e.updateQueue=null,mu.current=uS,t=n(i,r)}while(ma)}if(mu.current=Yu,e=Kt!==null&&Kt.next!==null,vs=0,nn=Kt=Ot=null,Xu=!1,e)throw Error(ve(300));return t}function up(){var t=Fa!==0;return Fa=0,t}function ki(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Ot.memoizedState=nn=t:nn=nn.next=t,nn}function mi(){if(Kt===null){var t=Ot.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var e=nn===null?Ot.memoizedState:nn.next;if(e!==null)nn=e,Kt=t;else{if(t===null)throw Error(ve(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},nn===null?Ot.memoizedState=nn=t:nn=nn.next=t}return nn}function Oa(t,e){return typeof e=="function"?e(t):e}function Zc(t){var e=mi(),n=e.queue;if(n===null)throw Error(ve(311));n.lastRenderedReducer=t;var i=Kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((vs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Ot.lanes|=c,_s|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ni(i,e.memoizedState)||(Gn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ot.lanes|=s,_s|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Jc(t){var e=mi(),n=e.queue;if(n===null)throw Error(ve(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Ni(s,e.memoizedState)||(Gn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function c_(){}function h_(t,e){var n=Ot,i=mi(),r=e(),s=!Ni(i.memoizedState,r);if(s&&(i.memoizedState=r,Gn=!0),i=i.queue,cp(p_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||nn!==null&&nn.memoizedState.tag&1){if(n.flags|=2048,ka(9,d_.bind(null,n,i,r,e),void 0,null),sn===null)throw Error(ve(349));vs&30||f_(n,e,r)}return r}function f_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function d_(t,e,n,i){e.value=n,e.getSnapshot=i,m_(e)&&g_(t)}function p_(t,e,n){return n(function(){m_(e)&&g_(t)})}function m_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ni(t,n)}catch{return!0}}function g_(t){var e=ur(t,1);e!==null&&Li(e,t,1,-1)}function i0(t){var e=ki();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:t},e.queue=t,t=t.dispatch=oS.bind(null,Ot,t),[e.memoizedState,t]}function ka(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function v_(){return mi().memoizedState}function gu(t,e,n,i){var r=ki();Ot.flags|=t,r.memoizedState=ka(1|e,n,void 0,i===void 0?null:i)}function pc(t,e,n,i){var r=mi();i=i===void 0?null:i;var s=void 0;if(Kt!==null){var o=Kt.memoizedState;if(s=o.destroy,i!==null&&ap(i,o.deps)){r.memoizedState=ka(e,n,s,i);return}}Ot.flags|=t,r.memoizedState=ka(1|e,n,s,i)}function r0(t,e){return gu(8390656,8,t,e)}function cp(t,e){return pc(2048,8,t,e)}function __(t,e){return pc(4,2,t,e)}function x_(t,e){return pc(4,4,t,e)}function y_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function M_(t,e,n){return n=n!=null?n.concat([t]):null,pc(4,4,y_.bind(null,e,t),n)}function hp(){}function S_(t,e){var n=mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&ap(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function w_(t,e){var n=mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&ap(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function E_(t,e,n){return vs&21?(Ni(n,e)||(n=Cv(),Ot.lanes|=n,_s|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Gn=!0),t.memoizedState=n)}function rS(t,e){var n=xt;xt=n!==0&&4>n?n:4,t(!0);var i=Kc.transition;Kc.transition={};try{t(!1),e()}finally{xt=n,Kc.transition=i}}function T_(){return mi().memoizedState}function sS(t,e,n){var i=Br(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},A_(t))b_(e,n);else if(n=a_(t,e,n,i),n!==null){var r=Dn();Li(n,t,i,r),R_(n,e,i)}}function oS(t,e,n){var i=Br(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(A_(t))b_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Ni(a,o)){var l=e.interleaved;l===null?(r.next=r,np(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=a_(t,e,r,i),n!==null&&(r=Dn(),Li(n,t,i,r),R_(n,e,i))}}function A_(t){var e=t.alternate;return t===Ot||e!==null&&e===Ot}function b_(t,e){ma=Xu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function R_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Gd(t,n)}}var Yu={readContext:pi,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},aS={readContext:pi,useCallback:function(t,e){return ki().memoizedState=[t,e===void 0?null:e],t},useContext:pi,useEffect:r0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,gu(4194308,4,y_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return gu(4194308,4,t,e)},useInsertionEffect:function(t,e){return gu(4,2,t,e)},useMemo:function(t,e){var n=ki();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ki();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=sS.bind(null,Ot,t),[i.memoizedState,t]},useRef:function(t){var e=ki();return t={current:t},e.memoizedState=t},useState:i0,useDebugValue:hp,useDeferredValue:function(t){return ki().memoizedState=t},useTransition:function(){var t=i0(!1),e=t[0];return t=rS.bind(null,t[1]),ki().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ot,r=ki();if(Nt){if(n===void 0)throw Error(ve(407));n=n()}else{if(n=e(),sn===null)throw Error(ve(349));vs&30||f_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,r0(p_.bind(null,i,s,t),[t]),i.flags|=2048,ka(9,d_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ki(),e=sn.identifierPrefix;if(Nt){var n=tr,i=er;n=(i&~(1<<32-Pi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Fa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=iS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},lS={readContext:pi,useCallback:S_,useContext:pi,useEffect:cp,useImperativeHandle:M_,useInsertionEffect:__,useLayoutEffect:x_,useMemo:w_,useReducer:Zc,useRef:v_,useState:function(){return Zc(Oa)},useDebugValue:hp,useDeferredValue:function(t){var e=mi();return E_(e,Kt.memoizedState,t)},useTransition:function(){var t=Zc(Oa)[0],e=mi().memoizedState;return[t,e]},useMutableSource:c_,useSyncExternalStore:h_,useId:T_,unstable_isNewReconciler:!1},uS={readContext:pi,useCallback:S_,useContext:pi,useEffect:cp,useImperativeHandle:M_,useInsertionEffect:__,useLayoutEffect:x_,useMemo:w_,useReducer:Jc,useRef:v_,useState:function(){return Jc(Oa)},useDebugValue:hp,useDeferredValue:function(t){var e=mi();return Kt===null?e.memoizedState=t:E_(e,Kt.memoizedState,t)},useTransition:function(){var t=Jc(Oa)[0],e=mi().memoizedState;return[t,e]},useMutableSource:c_,useSyncExternalStore:h_,useId:T_,unstable_isNewReconciler:!1};function wi(t,e){if(t&&t.defaultProps){e=kt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Sf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:kt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var mc={isMounted:function(t){return(t=t._reactInternals)?Ts(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Dn(),r=Br(t),s=rr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Or(t,s,r),e!==null&&(Li(e,t,r,i),pu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Dn(),r=Br(t),s=rr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Or(t,s,r),e!==null&&(Li(e,t,r,i),pu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Dn(),i=Br(t),r=rr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Or(t,r,i),e!==null&&(Li(e,t,i,n),pu(e,t,i))}};function s0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Pa(n,i)||!Pa(r,s):!0}function C_(t,e,n){var i=!1,r=Vr,s=e.contextType;return typeof s=="object"&&s!==null?s=pi(s):(r=Xn(e)?ms:Rn.current,i=e.contextTypes,s=(i=i!=null)?mo(t,r):Vr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=mc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function o0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&mc.enqueueReplaceState(e,e.state,null)}function wf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},ip(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=pi(s):(s=Xn(e)?ms:Rn.current,r.context=mo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Sf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&mc.enqueueReplaceState(r,r.state,null),Vu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function xo(t,e){try{var n="",i=e;do n+=Oy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Qc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ef(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var cS=typeof WeakMap=="function"?WeakMap:Map;function P_(t,e,n){n=rr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){$u||($u=!0,Df=i),Ef(t,e)},n}function L_(t,e,n){n=rr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ef(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ef(t,e),typeof i!="function"&&(kr===null?kr=new Set([this]):kr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function a0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new cS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ES.bind(null,t,e,n),e.then(t,t))}function l0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function u0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=rr(-1,1),e.tag=2,Or(n,e,1))),n.lanes|=1),t)}var hS=hr.ReactCurrentOwner,Gn=!1;function In(t,e,n,i){e.child=t===null?o_(e,null,n,i):vo(e,t.child,n,i)}function c0(t,e,n,i,r){n=n.render;var s=e.ref;return lo(e,r),i=lp(t,e,n,i,s,r),n=up(),t!==null&&!Gn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(Nt&&n&&Zd(e),e.flags|=1,In(t,e,i,r),e.child)}function h0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!xp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,N_(t,e,s,i,r)):(t=yu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Pa,n(o,i)&&t.ref===e.ref)return cr(t,e,r)}return e.flags|=1,t=zr(s,i),t.ref=e.ref,t.return=e,e.child=t}function N_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Pa(s,i)&&t.ref===e.ref)if(Gn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Gn=!0);else return e.lanes=t.lanes,cr(t,e,r)}return Tf(t,e,n,i,r)}function I_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},At(io,Qn),Qn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,At(io,Qn),Qn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,At(io,Qn),Qn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,At(io,Qn),Qn|=i;return In(t,e,r,n),e.child}function D_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Tf(t,e,n,i,r){var s=Xn(n)?ms:Rn.current;return s=mo(e,s),lo(e,r),n=lp(t,e,n,i,s,r),i=up(),t!==null&&!Gn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(Nt&&i&&Zd(e),e.flags|=1,In(t,e,n,r),e.child)}function f0(t,e,n,i,r){if(Xn(n)){var s=!0;ku(e)}else s=!1;if(lo(e,r),e.stateNode===null)vu(t,e),C_(e,n,i),wf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=pi(u):(u=Xn(n)?ms:Rn.current,u=mo(e,u));var c=n.getDerivedStateFromProps,f=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&o0(e,o,i,u),Sr=!1;var h=e.memoizedState;o.state=h,Vu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Wn.current||Sr?(typeof c=="function"&&(Sf(e,n,c,i),l=e.memoizedState),(a=Sr||s0(e,n,a,i,h,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,l_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:wi(e.type,a),o.props=u,f=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=pi(l):(l=Xn(n)?ms:Rn.current,l=mo(e,l));var p=n.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&o0(e,o,i,l),Sr=!1,h=e.memoizedState,o.state=h,Vu(e,i,o,r);var m=e.memoizedState;a!==f||h!==m||Wn.current||Sr?(typeof p=="function"&&(Sf(e,n,p,i),m=e.memoizedState),(u=Sr||s0(e,n,u,i,h,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Af(t,e,n,i,s,r)}function Af(t,e,n,i,r,s){D_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Jm(e,n,!1),cr(t,e,s);i=e.stateNode,hS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=vo(e,t.child,null,s),e.child=vo(e,null,a,s)):In(t,e,a,s),e.memoizedState=i.state,r&&Jm(e,n,!0),e.child}function U_(t){var e=t.stateNode;e.pendingContext?Zm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Zm(t,e.context,!1),rp(t,e.containerInfo)}function d0(t,e,n,i,r){return go(),Qd(r),e.flags|=256,In(t,e,n,i),e.child}var bf={dehydrated:null,treeContext:null,retryLane:0};function Rf(t){return{baseLanes:t,cachePool:null,transitions:null}}function F_(t,e,n){var i=e.pendingProps,r=Dt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),At(Dt,r&1),t===null)return yf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=_c(o,i,0,null),t=ds(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Rf(n),e.memoizedState=bf,t):fp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return fS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=zr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=zr(a,s):(s=ds(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Rf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=bf,i}return s=t.child,t=s.sibling,i=zr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function fp(t,e){return e=_c({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function xl(t,e,n,i){return i!==null&&Qd(i),vo(e,t.child,null,n),t=fp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function fS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Qc(Error(ve(422))),xl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=_c({mode:"visible",children:i.children},r,0,null),s=ds(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&vo(e,t.child,null,o),e.child.memoizedState=Rf(o),e.memoizedState=bf,s);if(!(e.mode&1))return xl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ve(419)),i=Qc(s,i,void 0),xl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Gn||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ur(t,r),Li(i,t,r,-1))}return _p(),i=Qc(Error(ve(421))),xl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=TS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ei=Fr(r.nextSibling),ti=e,Nt=!0,Ti=null,t!==null&&(li[ui++]=er,li[ui++]=tr,li[ui++]=gs,er=t.id,tr=t.overflow,gs=e),e=fp(e,i.children),e.flags|=4096,e)}function p0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Mf(t.return,e,n)}function jc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function O_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(In(t,e,i.children,n),i=Dt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&p0(t,n,e);else if(t.tag===19)p0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(At(Dt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Wu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),jc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Wu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}jc(e,!0,n,null,s);break;case"together":jc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function vu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function cr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),_s|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ve(153));if(e.child!==null){for(t=e.child,n=zr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=zr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function dS(t,e,n){switch(e.tag){case 3:U_(e),go();break;case 5:u_(e);break;case 1:Xn(e.type)&&ku(e);break;case 4:rp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;At(Hu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(At(Dt,Dt.current&1),e.flags|=128,null):n&e.child.childLanes?F_(t,e,n):(At(Dt,Dt.current&1),t=cr(t,e,n),t!==null?t.sibling:null);At(Dt,Dt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return O_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),At(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,I_(t,e,n)}return cr(t,e,n)}var k_,Cf,B_,z_;k_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Cf=function(){};B_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,hs(Gi.current);var s=null;switch(n){case"input":r=Zh(t,r),i=Zh(t,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=jh(t,r),i=jh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Fu)}tf(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(wa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(wa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};z_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Vo(t,e){if(!Nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function yn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function pS(t,e,n){var i=e.pendingProps;switch(Jd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Xn(e.type)&&Ou(),yn(e),null;case 3:return i=e.stateNode,_o(),Rt(Wn),Rt(Rn),op(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(vl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ti!==null&&(Of(Ti),Ti=null))),Cf(t,e),yn(e),null;case 5:sp(e);var r=hs(Ua.current);if(n=e.type,t!==null&&e.stateNode!=null)B_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ve(166));return yn(e),null}if(t=hs(Gi.current),vl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[zi]=e,i[Ia]=s,t=(e.mode&1)!==0,n){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<sa.length;r++)bt(sa[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":wm(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":Tm(i,s),bt("invalid",i)}tf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&gl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&gl(i.textContent,a,t),r=["children",""+a]):wa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&bt("scroll",i)}switch(n){case"input":ll(i),Em(i,s,!0);break;case"textarea":ll(i),Am(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Fu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=pv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[zi]=e,t[Ia]=i,k_(t,e,!1,!1),e.stateNode=t;e:{switch(o=nf(n,i),n){case"dialog":bt("cancel",t),bt("close",t),r=i;break;case"iframe":case"object":case"embed":bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<sa.length;r++)bt(sa[r],t);r=i;break;case"source":bt("error",t),r=i;break;case"img":case"image":case"link":bt("error",t),bt("load",t),r=i;break;case"details":bt("toggle",t),r=i;break;case"input":wm(t,i),r=Zh(t,i),bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),bt("invalid",t);break;case"textarea":Tm(t,i),r=jh(t,i),bt("invalid",t);break;default:r=i}tf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?vv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&mv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ea(t,l):typeof l=="number"&&Ea(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(wa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",t):l!=null&&Fd(t,s,l,o))}switch(n){case"input":ll(t),Em(t,i,!1);break;case"textarea":ll(t),Am(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Gr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ro(t,!!i.multiple,s,!1):i.defaultValue!=null&&ro(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Fu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(t&&e.stateNode!=null)z_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ve(166));if(n=hs(Ua.current),hs(Gi.current),vl(e)){if(i=e.stateNode,n=e.memoizedProps,i[zi]=e,(s=i.nodeValue!==n)&&(t=ti,t!==null))switch(t.tag){case 3:gl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&gl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[zi]=e,e.stateNode=i}return yn(e),null;case 13:if(Rt(Dt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Nt&&ei!==null&&e.mode&1&&!(e.flags&128))r_(),go(),e.flags|=98560,s=!1;else if(s=vl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ve(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ve(317));s[zi]=e}else go(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),s=!1}else Ti!==null&&(Of(Ti),Ti=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Dt.current&1?Jt===0&&(Jt=3):_p())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return _o(),Cf(t,e),t===null&&La(e.stateNode.containerInfo),yn(e),null;case 10:return tp(e.type._context),yn(e),null;case 17:return Xn(e.type)&&Ou(),yn(e),null;case 19:if(Rt(Dt),s=e.memoizedState,s===null)return yn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Vo(s,!1);else{if(Jt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Wu(t),o!==null){for(e.flags|=128,Vo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return At(Dt,Dt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Gt()>yo&&(e.flags|=128,i=!0,Vo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Wu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Vo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Nt)return yn(e),null}else 2*Gt()-s.renderingStartTime>yo&&n!==1073741824&&(e.flags|=128,i=!0,Vo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,n=Dt.current,At(Dt,i?n&1|2:n&1),e):(yn(e),null);case 22:case 23:return vp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Qn&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(ve(156,e.tag))}function mS(t,e){switch(Jd(e),e.tag){case 1:return Xn(e.type)&&Ou(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return _o(),Rt(Wn),Rt(Rn),op(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return sp(e),null;case 13:if(Rt(Dt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ve(340));go()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Rt(Dt),null;case 4:return _o(),null;case 10:return tp(e.type._context),null;case 22:case 23:return vp(),null;case 24:return null;default:return null}}var yl=!1,En=!1,gS=typeof WeakSet=="function"?WeakSet:Set,De=null;function no(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){zt(t,e,i)}else n.current=null}function Pf(t,e,n){try{n()}catch(i){zt(t,e,i)}}var m0=!1;function vS(t,e){if(df=Iu,t=Xv(),Kd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,c=0,f=t,h=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===t)break t;if(h===n&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(pf={focusedElem:t,selectionRange:n},Iu=!1,De=e;De!==null;)if(e=De,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,De=t;else for(;De!==null;){e=De;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,v=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:wi(e.type,y),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ve(163))}}catch(x){zt(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,De=t;break}De=e.return}return m=m0,m0=!1,m}function ga(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Pf(e,n,s)}r=r.next}while(r!==i)}}function gc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Lf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function H_(t){var e=t.alternate;e!==null&&(t.alternate=null,H_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[zi],delete e[Ia],delete e[vf],delete e[jM],delete e[eS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function G_(t){return t.tag===5||t.tag===3||t.tag===4}function g0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||G_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Nf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Fu));else if(i!==4&&(t=t.child,t!==null))for(Nf(t,e,n),t=t.sibling;t!==null;)Nf(t,e,n),t=t.sibling}function If(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(If(t,e,n),t=t.sibling;t!==null;)If(t,e,n),t=t.sibling}var un=null,Ei=!1;function mr(t,e,n){for(n=n.child;n!==null;)V_(t,e,n),n=n.sibling}function V_(t,e,n){if(Hi&&typeof Hi.onCommitFiberUnmount=="function")try{Hi.onCommitFiberUnmount(lc,n)}catch{}switch(n.tag){case 5:En||no(n,e);case 6:var i=un,r=Ei;un=null,mr(t,e,n),un=i,Ei=r,un!==null&&(Ei?(t=un,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):un.removeChild(n.stateNode));break;case 18:un!==null&&(Ei?(t=un,n=n.stateNode,t.nodeType===8?Yc(t.parentNode,n):t.nodeType===1&&Yc(t,n),Ra(t)):Yc(un,n.stateNode));break;case 4:i=un,r=Ei,un=n.stateNode.containerInfo,Ei=!0,mr(t,e,n),un=i,Ei=r;break;case 0:case 11:case 14:case 15:if(!En&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Pf(n,e,o),r=r.next}while(r!==i)}mr(t,e,n);break;case 1:if(!En&&(no(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){zt(n,e,a)}mr(t,e,n);break;case 21:mr(t,e,n);break;case 22:n.mode&1?(En=(i=En)||n.memoizedState!==null,mr(t,e,n),En=i):mr(t,e,n);break;default:mr(t,e,n)}}function v0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new gS),e.forEach(function(i){var r=AS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function xi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:un=a.stateNode,Ei=!1;break e;case 3:un=a.stateNode.containerInfo,Ei=!0;break e;case 4:un=a.stateNode.containerInfo,Ei=!0;break e}a=a.return}if(un===null)throw Error(ve(160));V_(s,o,r),un=null,Ei=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)W_(e,t),e=e.sibling}function W_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(xi(e,t),Ui(t),i&4){try{ga(3,t,t.return),gc(3,t)}catch(y){zt(t,t.return,y)}try{ga(5,t,t.return)}catch(y){zt(t,t.return,y)}}break;case 1:xi(e,t),Ui(t),i&512&&n!==null&&no(n,n.return);break;case 5:if(xi(e,t),Ui(t),i&512&&n!==null&&no(n,n.return),t.flags&32){var r=t.stateNode;try{Ea(r,"")}catch(y){zt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&fv(r,s),nf(a,o);var u=nf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],f=l[o+1];c==="style"?vv(r,f):c==="dangerouslySetInnerHTML"?mv(r,f):c==="children"?Ea(r,f):Fd(r,c,f,u)}switch(a){case"input":Jh(r,s);break;case"textarea":dv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ro(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?ro(r,!!s.multiple,s.defaultValue,!0):ro(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ia]=s}catch(y){zt(t,t.return,y)}}break;case 6:if(xi(e,t),Ui(t),i&4){if(t.stateNode===null)throw Error(ve(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){zt(t,t.return,y)}}break;case 3:if(xi(e,t),Ui(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ra(e.containerInfo)}catch(y){zt(t,t.return,y)}break;case 4:xi(e,t),Ui(t);break;case 13:xi(e,t),Ui(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(mp=Gt())),i&4&&v0(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(En=(u=En)||c,xi(e,t),En=u):xi(e,t),Ui(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(De=t,c=t.child;c!==null;){for(f=De=c;De!==null;){switch(h=De,p=h.child,h.tag){case 0:case 11:case 14:case 15:ga(4,h,h.return);break;case 1:no(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){zt(i,n,y)}}break;case 5:no(h,h.return);break;case 22:if(h.memoizedState!==null){x0(f);continue}}p!==null?(p.return=h,De=p):x0(f)}c=c.sibling}e:for(c=null,f=t;;){if(f.tag===5){if(c===null){c=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=gv("display",o))}catch(y){zt(t,t.return,y)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(y){zt(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:xi(e,t),Ui(t),i&4&&v0(t);break;case 21:break;default:xi(e,t),Ui(t)}}function Ui(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(G_(n)){var i=n;break e}n=n.return}throw Error(ve(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ea(r,""),i.flags&=-33);var s=g0(t);If(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=g0(t);Nf(t,a,o);break;default:throw Error(ve(161))}}catch(l){zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function _S(t,e,n){De=t,X_(t)}function X_(t,e,n){for(var i=(t.mode&1)!==0;De!==null;){var r=De,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||yl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||En;a=yl;var u=En;if(yl=o,(En=l)&&!u)for(De=r;De!==null;)o=De,l=o.child,o.tag===22&&o.memoizedState!==null?y0(r):l!==null?(l.return=o,De=l):y0(r);for(;s!==null;)De=s,X_(s),s=s.sibling;De=r,yl=a,En=u}_0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,De=s):_0(t)}}function _0(t){for(;De!==null;){var e=De;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:En||gc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!En)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:wi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&n0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}n0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&Ra(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ve(163))}En||e.flags&512&&Lf(e)}catch(h){zt(e,e.return,h)}}if(e===t){De=null;break}if(n=e.sibling,n!==null){n.return=e.return,De=n;break}De=e.return}}function x0(t){for(;De!==null;){var e=De;if(e===t){De=null;break}var n=e.sibling;if(n!==null){n.return=e.return,De=n;break}De=e.return}}function y0(t){for(;De!==null;){var e=De;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{gc(4,e)}catch(l){zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{Lf(e)}catch(l){zt(e,s,l)}break;case 5:var o=e.return;try{Lf(e)}catch(l){zt(e,o,l)}}}catch(l){zt(e,e.return,l)}if(e===t){De=null;break}var a=e.sibling;if(a!==null){a.return=e.return,De=a;break}De=e.return}}var xS=Math.ceil,qu=hr.ReactCurrentDispatcher,dp=hr.ReactCurrentOwner,di=hr.ReactCurrentBatchConfig,ht=0,sn=null,qt=null,dn=0,Qn=0,io=qr(0),Jt=0,Ba=null,_s=0,vc=0,pp=0,va=null,zn=null,mp=0,yo=1/0,Qi=null,$u=!1,Df=null,kr=null,Ml=!1,Cr=null,Ku=0,_a=0,Uf=null,_u=-1,xu=0;function Dn(){return ht&6?Gt():_u!==-1?_u:_u=Gt()}function Br(t){return t.mode&1?ht&2&&dn!==0?dn&-dn:nS.transition!==null?(xu===0&&(xu=Cv()),xu):(t=xt,t!==0||(t=window.event,t=t===void 0?16:Fv(t.type)),t):1}function Li(t,e,n,i){if(50<_a)throw _a=0,Uf=null,Error(ve(185));Qa(t,n,i),(!(ht&2)||t!==sn)&&(t===sn&&(!(ht&2)&&(vc|=n),Jt===4&&Tr(t,dn)),Yn(t,i),n===1&&ht===0&&!(e.mode&1)&&(yo=Gt()+500,dc&&$r()))}function Yn(t,e){var n=t.callbackNode;nM(t,e);var i=Nu(t,t===sn?dn:0);if(i===0)n!==null&&Cm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Cm(n),e===1)t.tag===0?tS(M0.bind(null,t)):t_(M0.bind(null,t)),JM(function(){!(ht&6)&&$r()}),n=null;else{switch(Pv(i)){case 1:n=Hd;break;case 4:n=bv;break;case 16:n=Lu;break;case 536870912:n=Rv;break;default:n=Lu}n=j_(n,Y_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Y_(t,e){if(_u=-1,xu=0,ht&6)throw Error(ve(327));var n=t.callbackNode;if(uo()&&t.callbackNode!==n)return null;var i=Nu(t,t===sn?dn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Zu(t,i);else{e=i;var r=ht;ht|=2;var s=$_();(sn!==t||dn!==e)&&(Qi=null,yo=Gt()+500,fs(t,e));do try{SS();break}catch(a){q_(t,a)}while(!0);ep(),qu.current=s,ht=r,qt!==null?e=0:(sn=null,dn=0,e=Jt)}if(e!==0){if(e===2&&(r=lf(t),r!==0&&(i=r,e=Ff(t,r))),e===1)throw n=Ba,fs(t,0),Tr(t,i),Yn(t,Gt()),n;if(e===6)Tr(t,i);else{if(r=t.current.alternate,!(i&30)&&!yS(r)&&(e=Zu(t,i),e===2&&(s=lf(t),s!==0&&(i=s,e=Ff(t,s))),e===1))throw n=Ba,fs(t,0),Tr(t,i),Yn(t,Gt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ve(345));case 2:ls(t,zn,Qi);break;case 3:if(Tr(t,i),(i&130023424)===i&&(e=mp+500-Gt(),10<e)){if(Nu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Dn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=gf(ls.bind(null,t,zn,Qi),e);break}ls(t,zn,Qi);break;case 4:if(Tr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Pi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*xS(i/1960))-i,10<i){t.timeoutHandle=gf(ls.bind(null,t,zn,Qi),i);break}ls(t,zn,Qi);break;case 5:ls(t,zn,Qi);break;default:throw Error(ve(329))}}}return Yn(t,Gt()),t.callbackNode===n?Y_.bind(null,t):null}function Ff(t,e){var n=va;return t.current.memoizedState.isDehydrated&&(fs(t,e).flags|=256),t=Zu(t,e),t!==2&&(e=zn,zn=n,e!==null&&Of(e)),t}function Of(t){zn===null?zn=t:zn.push.apply(zn,t)}function yS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ni(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tr(t,e){for(e&=~pp,e&=~vc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Pi(e),i=1<<n;t[n]=-1,e&=~i}}function M0(t){if(ht&6)throw Error(ve(327));uo();var e=Nu(t,0);if(!(e&1))return Yn(t,Gt()),null;var n=Zu(t,e);if(t.tag!==0&&n===2){var i=lf(t);i!==0&&(e=i,n=Ff(t,i))}if(n===1)throw n=Ba,fs(t,0),Tr(t,e),Yn(t,Gt()),n;if(n===6)throw Error(ve(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ls(t,zn,Qi),Yn(t,Gt()),null}function gp(t,e){var n=ht;ht|=1;try{return t(e)}finally{ht=n,ht===0&&(yo=Gt()+500,dc&&$r())}}function xs(t){Cr!==null&&Cr.tag===0&&!(ht&6)&&uo();var e=ht;ht|=1;var n=di.transition,i=xt;try{if(di.transition=null,xt=1,t)return t()}finally{xt=i,di.transition=n,ht=e,!(ht&6)&&$r()}}function vp(){Qn=io.current,Rt(io)}function fs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,ZM(n)),qt!==null)for(n=qt.return;n!==null;){var i=n;switch(Jd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ou();break;case 3:_o(),Rt(Wn),Rt(Rn),op();break;case 5:sp(i);break;case 4:_o();break;case 13:Rt(Dt);break;case 19:Rt(Dt);break;case 10:tp(i.type._context);break;case 22:case 23:vp()}n=n.return}if(sn=t,qt=t=zr(t.current,null),dn=Qn=e,Jt=0,Ba=null,pp=vc=_s=0,zn=va=null,cs!==null){for(e=0;e<cs.length;e++)if(n=cs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}cs=null}return t}function q_(t,e){do{var n=qt;try{if(ep(),mu.current=Yu,Xu){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Xu=!1}if(vs=0,nn=Kt=Ot=null,ma=!1,Fa=0,dp.current=null,n===null||n.return===null){Jt=1,Ba=e,qt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=dn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,f=c.tag;if(!(c.mode&1)&&(f===0||f===11||f===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=l0(o);if(p!==null){p.flags&=-257,u0(p,o,a,s,e),p.mode&1&&a0(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){a0(s,u,e),_p();break e}l=Error(ve(426))}}else if(Nt&&a.mode&1){var v=l0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),u0(v,o,a,s,e),Qd(xo(l,a));break e}}s=l=xo(l,a),Jt!==4&&(Jt=2),va===null?va=[s]:va.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=P_(s,l,e);t0(s,d);break e;case 1:a=l;var g=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(kr===null||!kr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=L_(s,a,e);t0(s,x);break e}}s=s.return}while(s!==null)}Z_(n)}catch(w){e=w,qt===n&&n!==null&&(qt=n=n.return);continue}break}while(!0)}function $_(){var t=qu.current;return qu.current=Yu,t===null?Yu:t}function _p(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),sn===null||!(_s&268435455)&&!(vc&268435455)||Tr(sn,dn)}function Zu(t,e){var n=ht;ht|=2;var i=$_();(sn!==t||dn!==e)&&(Qi=null,fs(t,e));do try{MS();break}catch(r){q_(t,r)}while(!0);if(ep(),ht=n,qu.current=i,qt!==null)throw Error(ve(261));return sn=null,dn=0,Jt}function MS(){for(;qt!==null;)K_(qt)}function SS(){for(;qt!==null&&!qy();)K_(qt)}function K_(t){var e=Q_(t.alternate,t,Qn);t.memoizedProps=t.pendingProps,e===null?Z_(t):qt=e,dp.current=null}function Z_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=mS(n,e),n!==null){n.flags&=32767,qt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Jt=6,qt=null;return}}else if(n=pS(n,e,Qn),n!==null){qt=n;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=t}while(e!==null);Jt===0&&(Jt=5)}function ls(t,e,n){var i=xt,r=di.transition;try{di.transition=null,xt=1,wS(t,e,n,i)}finally{di.transition=r,xt=i}return null}function wS(t,e,n,i){do uo();while(Cr!==null);if(ht&6)throw Error(ve(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ve(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(iM(t,s),t===sn&&(qt=sn=null,dn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ml||(Ml=!0,j_(Lu,function(){return uo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=di.transition,di.transition=null;var o=xt;xt=1;var a=ht;ht|=4,dp.current=null,vS(t,n),W_(n,t),VM(pf),Iu=!!df,pf=df=null,t.current=n,_S(n),$y(),ht=a,xt=o,di.transition=s}else t.current=n;if(Ml&&(Ml=!1,Cr=t,Ku=r),s=t.pendingLanes,s===0&&(kr=null),Jy(n.stateNode),Yn(t,Gt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if($u)throw $u=!1,t=Df,Df=null,t;return Ku&1&&t.tag!==0&&uo(),s=t.pendingLanes,s&1?t===Uf?_a++:(_a=0,Uf=t):_a=0,$r(),null}function uo(){if(Cr!==null){var t=Pv(Ku),e=di.transition,n=xt;try{if(di.transition=null,xt=16>t?16:t,Cr===null)var i=!1;else{if(t=Cr,Cr=null,Ku=0,ht&6)throw Error(ve(331));var r=ht;for(ht|=4,De=t.current;De!==null;){var s=De,o=s.child;if(De.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(De=u;De!==null;){var c=De;switch(c.tag){case 0:case 11:case 15:ga(8,c,s)}var f=c.child;if(f!==null)f.return=c,De=f;else for(;De!==null;){c=De;var h=c.sibling,p=c.return;if(H_(c),c===u){De=null;break}if(h!==null){h.return=p,De=h;break}De=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}De=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,De=o;else e:for(;De!==null;){if(s=De,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ga(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,De=d;break e}De=s.return}}var g=t.current;for(De=g;De!==null;){o=De;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,De=M;else e:for(o=g;De!==null;){if(a=De,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:gc(9,a)}}catch(w){zt(a,a.return,w)}if(a===o){De=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,De=x;break e}De=a.return}}if(ht=r,$r(),Hi&&typeof Hi.onPostCommitFiberRoot=="function")try{Hi.onPostCommitFiberRoot(lc,t)}catch{}i=!0}return i}finally{xt=n,di.transition=e}}return!1}function S0(t,e,n){e=xo(n,e),e=P_(t,e,1),t=Or(t,e,1),e=Dn(),t!==null&&(Qa(t,1,e),Yn(t,e))}function zt(t,e,n){if(t.tag===3)S0(t,t,n);else for(;e!==null;){if(e.tag===3){S0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(kr===null||!kr.has(i))){t=xo(n,t),t=L_(e,t,1),e=Or(e,t,1),t=Dn(),e!==null&&(Qa(e,1,t),Yn(e,t));break}}e=e.return}}function ES(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Dn(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(dn&n)===n&&(Jt===4||Jt===3&&(dn&130023424)===dn&&500>Gt()-mp?fs(t,0):pp|=n),Yn(t,e)}function J_(t,e){e===0&&(t.mode&1?(e=hl,hl<<=1,!(hl&130023424)&&(hl=4194304)):e=1);var n=Dn();t=ur(t,e),t!==null&&(Qa(t,e,n),Yn(t,n))}function TS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),J_(t,n)}function AS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ve(314))}i!==null&&i.delete(e),J_(t,n)}var Q_;Q_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Wn.current)Gn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Gn=!1,dS(t,e,n);Gn=!!(t.flags&131072)}else Gn=!1,Nt&&e.flags&1048576&&n_(e,zu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;vu(t,e),t=e.pendingProps;var r=mo(e,Rn.current);lo(e,n),r=lp(null,e,i,t,r,n);var s=up();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xn(i)?(s=!0,ku(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,ip(e),r.updater=mc,e.stateNode=r,r._reactInternals=e,wf(e,i,t,n),e=Af(null,e,i,!0,s,n)):(e.tag=0,Nt&&s&&Zd(e),In(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(vu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=RS(i),t=wi(i,t),r){case 0:e=Tf(null,e,i,t,n);break e;case 1:e=f0(null,e,i,t,n);break e;case 11:e=c0(null,e,i,t,n);break e;case 14:e=h0(null,e,i,wi(i.type,t),n);break e}throw Error(ve(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),Tf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),f0(t,e,i,r,n);case 3:e:{if(U_(e),t===null)throw Error(ve(387));i=e.pendingProps,s=e.memoizedState,r=s.element,l_(t,e),Vu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=xo(Error(ve(423)),e),e=d0(t,e,i,n,r);break e}else if(i!==r){r=xo(Error(ve(424)),e),e=d0(t,e,i,n,r);break e}else for(ei=Fr(e.stateNode.containerInfo.firstChild),ti=e,Nt=!0,Ti=null,n=o_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(go(),i===r){e=cr(t,e,n);break e}In(t,e,i,n)}e=e.child}return e;case 5:return u_(e),t===null&&yf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,mf(i,r)?o=null:s!==null&&mf(i,s)&&(e.flags|=32),D_(t,e),In(t,e,o,n),e.child;case 6:return t===null&&yf(e),null;case 13:return F_(t,e,n);case 4:return rp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=vo(e,null,i,n):In(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),c0(t,e,i,r,n);case 7:return In(t,e,e.pendingProps,n),e.child;case 8:return In(t,e,e.pendingProps.children,n),e.child;case 12:return In(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,At(Hu,i._currentValue),i._currentValue=o,s!==null)if(Ni(s.value,o)){if(s.children===r.children&&!Wn.current){e=cr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=rr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Mf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ve(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Mf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}In(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,lo(e,n),r=pi(r),i=i(r),e.flags|=1,In(t,e,i,n),e.child;case 14:return i=e.type,r=wi(i,e.pendingProps),r=wi(i.type,r),h0(t,e,i,r,n);case 15:return N_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),vu(t,e),e.tag=1,Xn(i)?(t=!0,ku(e)):t=!1,lo(e,n),C_(e,i,r),wf(e,i,r,n),Af(null,e,i,!0,t,n);case 19:return O_(t,e,n);case 22:return I_(t,e,n)}throw Error(ve(156,e.tag))};function j_(t,e){return Av(t,e)}function bS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(t,e,n,i){return new bS(t,e,n,i)}function xp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function RS(t){if(typeof t=="function")return xp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===kd)return 11;if(t===Bd)return 14}return 2}function zr(t,e){var n=t.alternate;return n===null?(n=fi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function yu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")xp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case qs:return ds(n.children,r,s,e);case Od:o=8,r|=8;break;case Yh:return t=fi(12,n,e,r|2),t.elementType=Yh,t.lanes=s,t;case qh:return t=fi(13,n,e,r),t.elementType=qh,t.lanes=s,t;case $h:return t=fi(19,n,e,r),t.elementType=$h,t.lanes=s,t;case uv:return _c(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case av:o=10;break e;case lv:o=9;break e;case kd:o=11;break e;case Bd:o=14;break e;case Mr:o=16,i=null;break e}throw Error(ve(130,t==null?t:typeof t,""))}return e=fi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ds(t,e,n,i){return t=fi(7,t,i,e),t.lanes=n,t}function _c(t,e,n,i){return t=fi(22,t,i,e),t.elementType=uv,t.lanes=n,t.stateNode={isHidden:!1},t}function eh(t,e,n){return t=fi(6,t,null,e),t.lanes=n,t}function th(t,e,n){return e=fi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function CS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Uc(0),this.expirationTimes=Uc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Uc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function yp(t,e,n,i,r,s,o,a,l){return t=new CS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=fi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ip(s),t}function PS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ys,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function ex(t){if(!t)return Vr;t=t._reactInternals;e:{if(Ts(t)!==t||t.tag!==1)throw Error(ve(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ve(171))}if(t.tag===1){var n=t.type;if(Xn(n))return e_(t,n,e)}return e}function tx(t,e,n,i,r,s,o,a,l){return t=yp(n,i,!0,t,r,s,o,a,l),t.context=ex(null),n=t.current,i=Dn(),r=Br(n),s=rr(i,r),s.callback=e??null,Or(n,s,r),t.current.lanes=r,Qa(t,r,i),Yn(t,i),t}function xc(t,e,n,i){var r=e.current,s=Dn(),o=Br(r);return n=ex(n),e.context===null?e.context=n:e.pendingContext=n,e=rr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Or(r,e,o),t!==null&&(Li(t,r,o,s),pu(t,r,o)),o}function Ju(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function w0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Mp(t,e){w0(t,e),(t=t.alternate)&&w0(t,e)}function LS(){return null}var nx=typeof reportError=="function"?reportError:function(t){console.error(t)};function Sp(t){this._internalRoot=t}yc.prototype.render=Sp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ve(409));xc(t,e,null,null)};yc.prototype.unmount=Sp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;xs(function(){xc(null,t,null,null)}),e[lr]=null}};function yc(t){this._internalRoot=t}yc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Iv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Er.length&&e!==0&&e<Er[n].priority;n++);Er.splice(n,0,t),n===0&&Uv(t)}};function wp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Mc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function E0(){}function NS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ju(o);s.call(u)}}var o=tx(e,i,t,0,null,!1,!1,"",E0);return t._reactRootContainer=o,t[lr]=o.current,La(t.nodeType===8?t.parentNode:t),xs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Ju(l);a.call(u)}}var l=yp(t,0,!1,null,null,!1,!1,"",E0);return t._reactRootContainer=l,t[lr]=l.current,La(t.nodeType===8?t.parentNode:t),xs(function(){xc(e,l,n,i)}),l}function Sc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ju(o);a.call(l)}}xc(e,o,t,r)}else o=NS(n,e,t,r,i);return Ju(o)}Lv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ra(e.pendingLanes);n!==0&&(Gd(e,n|1),Yn(e,Gt()),!(ht&6)&&(yo=Gt()+500,$r()))}break;case 13:xs(function(){var i=ur(t,1);if(i!==null){var r=Dn();Li(i,t,1,r)}}),Mp(t,1)}};Vd=function(t){if(t.tag===13){var e=ur(t,134217728);if(e!==null){var n=Dn();Li(e,t,134217728,n)}Mp(t,134217728)}};Nv=function(t){if(t.tag===13){var e=Br(t),n=ur(t,e);if(n!==null){var i=Dn();Li(n,t,e,i)}Mp(t,e)}};Iv=function(){return xt};Dv=function(t,e){var n=xt;try{return xt=t,e()}finally{xt=n}};sf=function(t,e,n){switch(e){case"input":if(Jh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=fc(i);if(!r)throw Error(ve(90));hv(i),Jh(i,r)}}}break;case"textarea":dv(t,n);break;case"select":e=n.value,e!=null&&ro(t,!!n.multiple,e,!1)}};yv=gp;Mv=xs;var IS={usingClientEntryPoint:!1,Events:[el,Js,fc,_v,xv,gp]},Wo={findFiberByHostInstance:us,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},DS={bundleType:Wo.bundleType,version:Wo.version,rendererPackageName:Wo.rendererPackageName,rendererConfig:Wo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:hr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Ev(t),t===null?null:t.stateNode},findFiberByHostInstance:Wo.findFiberByHostInstance||LS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sl.isDisabled&&Sl.supportsFiber)try{lc=Sl.inject(DS),Hi=Sl}catch{}}ri.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=IS;ri.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!wp(e))throw Error(ve(200));return PS(t,e,null,n)};ri.createRoot=function(t,e){if(!wp(t))throw Error(ve(299));var n=!1,i="",r=nx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=yp(t,1,!1,null,null,n,!1,i,r),t[lr]=e.current,La(t.nodeType===8?t.parentNode:t),new Sp(e)};ri.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ve(188)):(t=Object.keys(t).join(","),Error(ve(268,t)));return t=Ev(e),t=t===null?null:t.stateNode,t};ri.flushSync=function(t){return xs(t)};ri.hydrate=function(t,e,n){if(!Mc(e))throw Error(ve(200));return Sc(null,t,e,!0,n)};ri.hydrateRoot=function(t,e,n){if(!wp(t))throw Error(ve(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=nx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=tx(e,null,t,1,n??null,r,!1,s,o),t[lr]=e.current,La(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new yc(e)};ri.render=function(t,e,n){if(!Mc(e))throw Error(ve(200));return Sc(null,t,e,!1,n)};ri.unmountComponentAtNode=function(t){if(!Mc(t))throw Error(ve(40));return t._reactRootContainer?(xs(function(){Sc(null,null,t,!1,function(){t._reactRootContainer=null,t[lr]=null})}),!0):!1};ri.unstable_batchedUpdates=gp;ri.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Mc(n))throw Error(ve(200));if(t==null||t._reactInternals===void 0)throw Error(ve(38));return Sc(t,e,n,!1,i)};ri.version="18.3.1-next-f1338f8080-20240426";function ix(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ix)}catch(t){console.error(t)}}ix(),iv.exports=ri;var US=iv.exports,rx,T0=US;rx=T0.createRoot,T0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ep="187",FS=0,A0=1,OS=2,Mu=1,sx=2,oa=3,ys=0,An=1,rn=2,ps=0,xa=1,Qu=2,b0=3,R0=4,kS=5,Xs=100,BS=101,zS=102,HS=103,GS=104,VS=200,WS=201,XS=202,YS=203,ox=204,ax=205,qS=206,$S=207,KS=208,ZS=209,JS=210,QS=211,jS=212,e1=213,t1=214,kf=0,Bf=1,zf=2,za=3,Hf=4,Gf=5,Vf=6,Wf=7,wc=0,n1=1,i1=2,sr=0,Tp=1,Ap=2,bp=3,Ec=4,Rp=5,Cp=6,Pp=7,lx=300,Mo=301,Ha=302,nh=303,ih=304,Ga=1e3,nr=1001,Xf=1002,cn=1003,r1=1004,wl=1005,Tn=1006,rh=1007,Pr=1008,Hn=1009,ux=1010,cx=1011,Va=1012,Lp=1013,Vi=1014,bi=1015,Un=1016,Np=1017,Ip=1018,So=1020,hx=35902,fx=35899,dx=1021,px=1022,Ri=1023,Wr=1026,Lr=1027,Dp=1028,Up=1029,Ms=1030,Fp=1031,Op=1033,Su=33776,wu=33777,Eu=33778,Tu=33779,Yf=35840,qf=35841,$f=35842,Kf=35843,Zf=36196,Jf=37492,Qf=37496,jf=37488,ed=37489,ju=37490,td=37491,nd=37808,id=37809,rd=37810,sd=37811,od=37812,ad=37813,ld=37814,ud=37815,cd=37816,hd=37817,fd=37818,dd=37819,pd=37820,md=37821,gd=36492,vd=36494,_d=36495,xd=36283,yd=36284,ec=36285,Md=36286,s1=3200,wo=0,o1=1,Ar="",Bn="srgb",tc="srgb-linear",nc="linear",vt="srgb",sh=7680,a1=519,l1=512,u1=513,c1=514,mx=515,h1=516,f1=517,gx=518,vx=519,d1=35044,p1=35048,C0="300 es",Ci=2e3,Wa=2001;function m1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ic(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function g1(){const t=ic("canvas");return t.style.display="block",t}const P0={};function L0(...t){const e="THREE."+t.shift();console.log(e,...t)}function _x(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Xe(...t){t=_x(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function pt(...t){t=_x(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function co(...t){const e=t.join(" ");e in P0||(P0[e]=!0,Xe(...t))}function v1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const _1={[kf]:kf,[zf]:Vf,[Hf]:Hf,[za]:Gf,[Bf]:Bf,[Vf]:zf,[Wf]:Wf,[Gf]:za};class As{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=Math.PI/180,Sd=180/Math.PI;function nl(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[t&255]+Mn[t>>8&255]+Mn[t>>16&255]+Mn[t>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[n&63|128]+Mn[n>>8&255]+"-"+Mn[n>>16&255]+Mn[n>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function et(t,e,n){return Math.max(e,Math.min(n,t))}function x1(t,e){return(t%e+e)%e}function ah(t,e,n){return(1-n)*t+n*e}function y1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function kp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function M1(t,e){if(e.constructor===Float32Array)return t;const n=kp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function S1(t,e){if(e.constructor===Float32Array)return t;const n=kp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const om=class om{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};om.prototype.isVector2=!0;let Te=om;class Cn{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(f!==y||l!==h||u!==p||c!==m){let v=l*h+u*p+c*m+f*y;v<0&&(h=-h,p=-p,m=-m,y=-y,v=-v);let d=1-a;if(v<.9995){const g=Math.acos(v),M=Math.sin(g);d=Math.sin(d*g)/M,a=Math.sin(a*g)/M,l=l*d+h*a,u=u*d+p*a,c=c*d+m*a,f=f*d+y*a}else{l=l*d+h*a,u=u*d+p*a,c=c*d+m*a,f=f*d+y*a;const g=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=g,u*=g,c*=g,f*=g}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=s[o],h=s[o+1],p=s[o+2],m=s[o+3];return e[n]=a*m+c*f+l*p-u*h,e[n+1]=l*m+c*h+u*f-a*p,e[n+2]=u*m+c*p+a*h-l*f,e[n+3]=c*m-a*f-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*c*f+u*p*m,this._y=u*p*f-h*c*m,this._z=u*c*m+h*p*f,this._w=u*c*f-h*p*m;break;case"YXZ":this._x=h*c*f+u*p*m,this._y=u*p*f-h*c*m,this._z=u*c*m-h*p*f,this._w=u*c*f+h*p*m;break;case"ZXY":this._x=h*c*f-u*p*m,this._y=u*p*f+h*c*m,this._z=u*c*m+h*p*f,this._w=u*c*f-h*p*m;break;case"ZYX":this._x=h*c*f-u*p*m,this._y=u*p*f+h*c*m,this._z=u*c*m-h*p*f,this._w=u*c*f+h*p*m;break;case"YZX":this._x=h*c*f+u*p*m,this._y=u*p*f+h*c*m,this._z=u*c*m-h*p*f,this._w=u*c*f-h*p*m;break;case"XZY":this._x=h*c*f-u*p*m,this._y=u*p*f-h*c*m,this._z=u*c*m+h*p*f,this._w=u*c*f+h*p*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],f=n[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const am=class am{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(N0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(N0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*u+o*f-a*c,this.y=i+l*c+a*u-s*f,this.z=r+l*f+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};am.prototype.isVector3=!0;let D=am;const lh=new D,N0=new Cn,lm=class lm{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],h=i[2],p=i[5],m=i[8],y=r[0],v=r[3],d=r[6],g=r[1],M=r[4],x=r[7],w=r[2],E=r[5],_=r[8];return s[0]=o*y+a*g+l*w,s[3]=o*v+a*M+l*E,s[6]=o*d+a*x+l*_,s[1]=u*y+c*g+f*w,s[4]=u*v+c*M+f*E,s[7]=u*d+c*x+f*_,s[2]=h*y+p*g+m*w,s[5]=h*v+p*M+m*E,s[8]=h*d+p*x+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return n*o*c-n*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*o-a*u,h=a*l-c*s,p=u*s-o*l,m=n*f+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=f*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=h*y,e[4]=(c*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-u*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(e,n)),this}rotate(e){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-e)),this}translate(e,n){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lm.prototype.isMatrix3=!0;let qe=lm;const uh=new qe,I0=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),D0=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w1(){const t={enabled:!0,workingColorSpace:tc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=ho(r.r),r.g=ho(r.g),r.b=ho(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ar?nc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[tc]:{primaries:e,whitePoint:i,transfer:nc,toXYZ:I0,fromXYZ:D0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:I0,fromXYZ:D0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),t}const at=w1();function or(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ho(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Rs;class E1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=ic("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ic("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=or(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(or(n[i]/255)*255):n[i]=or(n[i]);return{data:n,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let T1=0;class Bp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=nl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ch(r[o].image)):s.push(ch(r[o]))}else s=ch(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function ch(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?E1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let A1=0;const hh=new D;class bn extends As{constructor(e=bn.DEFAULT_IMAGE,n=bn.DEFAULT_MAPPING,i=nr,r=nr,s=Tn,o=Pr,a=Ri,l=Hn,u=bn.DEFAULT_ANISOTROPY,c=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=nl(),this.name="",this.source=new Bp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Xe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ga:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case Xf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ga:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case Xf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=lx;bn.DEFAULT_ANISOTROPY=1;const um=class um{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],f=l[8],h=l[1],p=l[5],m=l[9],y=l[2],v=l[6],d=l[10];if(Math.abs(c-h)<.01&&Math.abs(f-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+y)<.1&&Math.abs(m+v)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(u+1)/2,x=(p+1)/2,w=(d+1)/2,E=(c+h)/4,_=(f+y)/4,S=(m+v)/4;return M>x&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=_/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-m)*(v-m)+(f-y)*(f-y)+(h-c)*(h-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-y)/g,this.z=(h-c)/g,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this.w=et(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this.w=et(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};um.prototype.isVector4=!0;let Ft=um;class b1 extends As{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new bn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Bp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends b1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class xx extends bn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class R1 extends bn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const oc=class oc{constructor(e,n,i,r,s,o,a,l,u,c,f,h,p,m,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,c,f,h,p,m,y,v)}set(e,n,i,r,s,o,a,l,u,c,f,h,p,m,y,v){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=f,d[14]=h,d[3]=p,d[7]=m,d[11]=y,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*c,p=o*f,m=a*c,y=a*f;n[0]=l*c,n[4]=-l*f,n[8]=u,n[1]=p+m*u,n[5]=h-y*u,n[9]=-a*l,n[2]=y-h*u,n[6]=m+p*u,n[10]=o*l}else if(e.order==="YXZ"){const h=l*c,p=l*f,m=u*c,y=u*f;n[0]=h+y*a,n[4]=m*a-p,n[8]=o*u,n[1]=o*f,n[5]=o*c,n[9]=-a,n[2]=p*a-m,n[6]=y+h*a,n[10]=o*l}else if(e.order==="ZXY"){const h=l*c,p=l*f,m=u*c,y=u*f;n[0]=h-y*a,n[4]=-o*f,n[8]=m+p*a,n[1]=p+m*a,n[5]=o*c,n[9]=y-h*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const h=o*c,p=o*f,m=a*c,y=a*f;n[0]=l*c,n[4]=m*u-p,n[8]=h*u+y,n[1]=l*f,n[5]=y*u+h,n[9]=p*u-m,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*u,m=a*l,y=a*u;n[0]=l*c,n[4]=y-h*f,n[8]=m*f+p,n[1]=f,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=p*f+m,n[10]=h-y*f}else if(e.order==="XZY"){const h=o*l,p=o*u,m=a*l,y=a*u;n[0]=l*c,n[4]=-f,n[8]=u*c,n[1]=h*f+y,n[5]=o*c,n[9]=p*f-m,n[2]=m*f-p,n[6]=a*c,n[10]=y*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C1,e,P1)}lookAt(e,n,i){const r=this.elements;return Kn.subVectors(e,n),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),gr.crossVectors(i,Kn),gr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),gr.crossVectors(i,Kn)),gr.normalize(),El.crossVectors(Kn,gr),r[0]=gr.x,r[4]=El.x,r[8]=Kn.x,r[1]=gr.y,r[5]=El.y,r[9]=Kn.y,r[2]=gr.z,r[6]=El.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],h=i[9],p=i[13],m=i[2],y=i[6],v=i[10],d=i[14],g=i[3],M=i[7],x=i[11],w=i[15],E=r[0],_=r[4],S=r[8],C=r[12],R=r[1],N=r[5],U=r[9],W=r[13],b=r[2],I=r[6],k=r[10],P=r[14],F=r[3],O=r[7],G=r[11],q=r[15];return s[0]=o*E+a*R+l*b+u*F,s[4]=o*_+a*N+l*I+u*O,s[8]=o*S+a*U+l*k+u*G,s[12]=o*C+a*W+l*P+u*q,s[1]=c*E+f*R+h*b+p*F,s[5]=c*_+f*N+h*I+p*O,s[9]=c*S+f*U+h*k+p*G,s[13]=c*C+f*W+h*P+p*q,s[2]=m*E+y*R+v*b+d*F,s[6]=m*_+y*N+v*I+d*O,s[10]=m*S+y*U+v*k+d*G,s[14]=m*C+y*W+v*P+d*q,s[3]=g*E+M*R+x*b+w*F,s[7]=g*_+M*N+x*I+w*O,s[11]=g*S+M*U+x*k+w*G,s[15]=g*C+M*W+x*P+w*q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],h=e[10],p=e[14],m=e[3],y=e[7],v=e[11],d=e[15],g=l*p-u*h,M=a*p-u*f,x=a*h-l*f,w=o*p-u*c,E=o*h-l*c,_=o*f-a*c;return n*(y*g-v*M+d*x)-i*(m*g-v*w+d*E)+r*(m*M-y*w+d*_)-s*(m*x-y*E+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return n*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],h=e[10],p=e[11],m=e[12],y=e[13],v=e[14],d=e[15],g=n*a-i*o,M=n*l-r*o,x=n*u-s*o,w=i*l-r*a,E=i*u-s*a,_=r*u-s*l,S=c*y-f*m,C=c*v-h*m,R=c*d-p*m,N=f*v-h*y,U=f*d-p*y,W=h*d-p*v,b=g*W-M*U+x*N+w*R-E*C+_*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/b;return e[0]=(a*W-l*U+u*N)*I,e[1]=(r*U-i*W-s*N)*I,e[2]=(y*_-v*E+d*w)*I,e[3]=(h*E-f*_-p*w)*I,e[4]=(l*R-o*W-u*C)*I,e[5]=(n*W-r*R+s*C)*I,e[6]=(v*x-m*_-d*M)*I,e[7]=(c*_-h*x+p*M)*I,e[8]=(o*U-a*R+u*S)*I,e[9]=(i*R-n*U-s*S)*I,e[10]=(m*E-y*x+d*g)*I,e[11]=(f*x-c*E-p*g)*I,e[12]=(a*C-o*N-l*S)*I,e[13]=(n*N-i*C+r*S)*I,e[14]=(y*M-m*w-v*g)*I,e[15]=(c*w-f*M+h*g)*I,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,c=o+o,f=a+a,h=s*u,p=s*c,m=s*f,y=o*c,v=o*f,d=a*f,g=l*u,M=l*c,x=l*f,w=i.x,E=i.y,_=i.z;return r[0]=(1-(y+d))*w,r[1]=(p+x)*w,r[2]=(m-M)*w,r[3]=0,r[4]=(p-x)*E,r[5]=(1-(h+d))*E,r[6]=(v+g)*E,r[7]=0,r[8]=(m+M)*_,r[9]=(v-g)*_,r[10]=(1-(h+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Cs.set(r[0],r[1],r[2]).length();const a=Cs.set(r[4],r[5],r[6]).length(),l=Cs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),yi.copy(this);const u=1/o,c=1/a,f=1/l;return yi.elements[0]*=u,yi.elements[1]*=u,yi.elements[2]*=u,yi.elements[4]*=c,yi.elements[5]*=c,yi.elements[6]*=c,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,n.setFromRotationMatrix(yi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ci,l=!1){const u=this.elements,c=2*s/(n-e),f=2*s/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r);let m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===Ci)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Wa)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=f,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ci,l=!1){const u=this.elements,c=2/(n-e),f=2/(i-r),h=-(n+e)/(n-e),p=-(i+r)/(i-r);let m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===Ci)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===Wa)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=f,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};oc.prototype.isMatrix4=!0;let nt=oc;const Cs=new D,yi=new nt,C1=new D(0,0,0),P1=new D(1,1,1),gr=new D,El=new D,Kn=new D,U0=new nt,F0=new Cn;class Wi{constructor(e=0,n=0,i=0,r=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],f=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return F0.setFromEuler(this),this.setFromQuaternion(F0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class yx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let L1=0;const O0=new D,Ps=new Cn,qi=new nt,Tl=new D,Xo=new D,N1=new D,I1=new Cn,k0=new D(1,0,0),B0=new D(0,1,0),z0=new D(0,0,1),H0={type:"added"},D1={type:"removed"},Ls={type:"childadded",child:null},fh={type:"childremoved",child:null};class on extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=nl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new D,n=new Wi,i=new Cn,r=new D(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new qe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(k0,e)}rotateY(e){return this.rotateOnAxis(B0,e)}rotateZ(e){return this.rotateOnAxis(z0,e)}translateOnAxis(e,n){return O0.copy(e).applyQuaternion(this.quaternion),this.position.add(O0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(k0,e)}translateY(e){return this.translateOnAxis(B0,e)}translateZ(e){return this.translateOnAxis(z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Tl.copy(e):Tl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Xo,Tl,this.up):qi.lookAt(Tl,Xo,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Ps.setFromRotationMatrix(qi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H0),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(D1),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H0),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,N1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,I1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new D(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ht extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const U1={type:"move"};class dh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,i),d=this._getHandJoint(u,y);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],h=c.position.distanceTo(f.position),p=.02,m=.005;u.inputState.pinching&&h>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Mx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Al={h:0,s:0,l:0};function ph(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ne{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=at.workingColorSpace){return this.r=e,this.g=n,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=at.workingColorSpace){if(e=x1(e,1),n=et(n,0,1),i=et(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=ph(o,s,e+1/3),this.g=ph(o,s,e),this.b=ph(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,n=Bn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Bn){const i=Mx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return at.workingToColorSpace(Sn.copy(this),e),Math.round(et(Sn.r*255,0,255))*65536+Math.round(et(Sn.g*255,0,255))*256+Math.round(et(Sn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=at.workingColorSpace){at.workingToColorSpace(Sn.copy(this),n);const i=Sn.r,r=Sn.g,s=Sn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=at.workingColorSpace){return at.workingToColorSpace(Sn.copy(this),n),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Bn){at.workingToColorSpace(Sn.copy(this),e);const n=Sn.r,i=Sn.g,r=Sn.b;return e!==Bn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+n,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(vr),e.getHSL(Al);const i=ah(vr.h,Al.h,n),r=ah(vr.s,Al.s,n),s=ah(vr.l,Al.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Ne;Ne.NAMES=Mx;class zp{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=n}clone(){return new zp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hp extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Mi=new D,$i=new D,mh=new D,Ki=new D,Ns=new D,Is=new D,G0=new D,gh=new D,vh=new D,_h=new D,xh=new Ft,yh=new Ft,Mh=new Ft;class Ai{constructor(e=new D,n=new D,i=new D){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Mi.subVectors(e,n),r.cross(Mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Mi.subVectors(r,n),$i.subVectors(i,n),mh.subVectors(e,n);const o=Mi.dot(Mi),a=Mi.dot($i),l=Mi.dot(mh),u=$i.dot($i),c=$i.dot(mh),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(u*l-a*c)*h,m=(o*c-a*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return xh.setScalar(0),yh.setScalar(0),Mh.setScalar(0),xh.fromBufferAttribute(e,n),yh.fromBufferAttribute(e,i),Mh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xh,s.x),o.addScaledVector(yh,s.y),o.addScaledVector(Mh,s.z),o}static isFrontFacing(e,n,i,r){return Mi.subVectors(i,n),$i.subVectors(e,n),Mi.cross($i).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Mi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ai.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ai.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ns.subVectors(r,i),Is.subVectors(s,i),gh.subVectors(e,i);const l=Ns.dot(gh),u=Is.dot(gh);if(l<=0&&u<=0)return n.copy(i);vh.subVectors(e,r);const c=Ns.dot(vh),f=Is.dot(vh);if(c>=0&&f<=c)return n.copy(r);const h=l*f-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),n.copy(i).addScaledVector(Ns,o);_h.subVectors(e,s);const p=Ns.dot(_h),m=Is.dot(_h);if(m>=0&&p<=m)return n.copy(s);const y=p*u-l*m;if(y<=0&&u>=0&&m<=0)return a=u/(u-m),n.copy(i).addScaledVector(Is,a);const v=c*m-p*f;if(v<=0&&f-c>=0&&p-m>=0)return G0.subVectors(s,r),a=(f-c)/(f-c+(p-m)),n.copy(r).addScaledVector(G0,a);const d=1/(v+y+h);return o=y*d,a=h*d,n.copy(i).addScaledVector(Ns,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Kr{constructor(e=new D(1/0,1/0,1/0),n=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bl.copy(i.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),Rl.subVectors(this.max,Yo),Ds.subVectors(e.a,Yo),Us.subVectors(e.b,Yo),Fs.subVectors(e.c,Yo),_r.subVectors(Us,Ds),xr.subVectors(Fs,Us),Qr.subVectors(Ds,Fs);let n=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-Qr.z,Qr.y,_r.z,0,-_r.x,xr.z,0,-xr.x,Qr.z,0,-Qr.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-Qr.y,Qr.x,0];return!Sh(n,Ds,Us,Fs,Rl)||(n=[1,0,0,0,1,0,0,0,1],!Sh(n,Ds,Us,Fs,Rl))?!1:(Cl.crossVectors(_r,xr),n=[Cl.x,Cl.y,Cl.z],Sh(n,Ds,Us,Fs,Rl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new D,new D,new D,new D,new D,new D,new D,new D],Si=new D,bl=new Kr,Ds=new D,Us=new D,Fs=new D,_r=new D,xr=new D,Qr=new D,Yo=new D,Rl=new D,Cl=new D,jr=new D;function Sh(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){jr.fromArray(t,s);const a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),u=n.dot(jr),c=i.dot(jr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Xt=new D,Pl=new Te;let F1=0;class hn extends As{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=d1,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?kp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Pl.fromBufferAttribute(this,n),Pl.applyMatrix3(e),this.setXY(n,Pl.x,Pl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):M1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):S1(e,this.array)}}class Sx extends hn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class wx extends hn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class He extends hn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const O1=new Kr,qo=new D,wh=new D;class Lo{constructor(e=new D,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):O1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);const n=qo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(qo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(wh)),this.expandByPoint(qo.copy(e.center).sub(wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let k1=0;const ai=new nt,Eh=new on,Os=new D,Zn=new Kr,$o=new Kr,tn=new D;class wt extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=nl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m1(e)?wx:Sx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,n,i){return ai.makeTranslation(e,n,i),this.applyMatrix4(ai),this}scale(e,n,i){return ai.makeScale(e,n,i),this.applyMatrix4(ai),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Zn.min,$o.min),Zn.expandByPoint(tn),tn.addVectors(Zn.max,$o.max),Zn.expandByPoint(tn)):(Zn.expandByPoint($o.min),Zn.expandByPoint($o.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)tn.fromBufferAttribute(a,u),l&&(Os.fromBufferAttribute(e,u),tn.add(Os)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new D,l[C]=new D;const c=new D,f=new D,h=new D,p=new Te,m=new Te,y=new Te,v=new D,d=new D;function g(C,R,N){u[C]=u[R]=u[N]=1,c.fromBufferAttribute(i,C),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,R),y.fromBufferAttribute(s,N),f.sub(c),h.sub(c),m.sub(p),y.sub(p);const U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(v.copy(f).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(U),d.copy(h).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(U),a[C].add(v),a[R].add(v),a[N].add(v),l[C].add(d),l[R].add(d),l[N].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,R=M.length;C<R;++C){const N=M[C],U=N.start,W=N.count;for(let b=U,I=U+W;b<I;b+=3)g(e.getX(b+0),e.getX(b+1),e.getX(b+2))}const x=new D,w=new D,E=new D,_=new D;function S(C){E.fromBufferAttribute(r,C),_.copy(E);const R=a[C];x.copy(R),x.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(_,R);const U=w.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,U)}for(let C=0,R=i.count;C<R;++C)u[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new hn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,u=new D,c=new D,f=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),y=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,v),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,h=new u.constructor(l.length*c);let p=0,m=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let d=0;d<c;d++)h[m++]=u[p++]}return new hn(h,c,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new wt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,f=u.length;c<f;c++){const h=u[c],p=e(h,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,h=u.length;f<h;f++){const p=u[f];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],f=s[u];for(let h=0,p=f.length;h<p;h++)c.push(f[h].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Th=new D,B1=new D,z1=new qe;class wr{constructor(e=new D(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Th.subVectors(i,n).cross(B1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Th),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||z1.getNormalMatrix(e),r=this.coplanarPoint(Th).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let H1=0;class fr extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=nl(),this.name="",this.type="Material",this.blending=xa,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ox,this.blendDst=ax,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sh,this.stencilZFail=sh,this.stencilZPass=sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Xe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ji=new D,Ah=new D,Ll=new D,Nl=new D;class Ex{constructor(e=new D,n=new D(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Ah.copy(e).add(n).multiplyScalar(.5),Ll.copy(n).sub(e).normalize(),Nl.copy(this.origin).sub(Ah);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ll),a=Nl.dot(this.direction),l=-Nl.dot(Ll),u=Nl.lengthSq(),c=Math.abs(1-o*o);let f,h,p,m;if(c>0)if(f=o*l-a,h=o*a-l,m=s*c,f>=0)if(h>=-m)if(h<=m){const y=1/c;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+u}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+u;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+u;else h<=-m?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+u):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+u):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+u);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ah).addScaledVector(Ll,h),p}intersectSphere(e,n){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,m=n.x-o.x,y=n.y-o.y,v=n.z-o.z,d=i.x-o.x,g=i.y-o.y,M=i.z-o.z,x=Math.abs(l),w=Math.abs(u),E=Math.abs(c);let _,S,C,R,N,U,W,b,I,k,P,F;if(x>=w&&x>=E?(C=l,U=f,I=m,F=d,l>=0?(_=u,S=c,R=h,N=p,W=y,b=v,k=g,P=M):(_=c,S=u,R=p,N=h,W=v,b=y,k=M,P=g)):w>=E?(C=u,U=h,I=y,F=g,u>=0?(_=c,S=l,R=p,N=f,W=v,b=m,k=M,P=d):(_=l,S=c,R=f,N=p,W=m,b=v,k=d,P=M)):(C=c,U=p,I=v,F=M,c>=0?(_=l,S=u,R=f,N=h,W=m,b=y,k=d,P=g):(_=u,S=l,R=h,N=f,W=y,b=m,k=g,P=d)),C===0)return null;const O=_/C,G=S/C,q=1/C,le=R-O*U,ie=N-G*U,V=W-O*I,ne=b-G*I,se=k-O*F,oe=P-G*F,fe=se*ne-oe*V,Se=le*oe-ie*se,Ye=V*ie-ne*le;if(r){if(fe<0||Se<0||Ye<0)return null}else if((fe<0||Se<0||Ye<0)&&(fe>0||Se>0||Ye>0))return null;const we=fe+Se+Ye;if(we===0)return null;const We=q*(fe*U+Se*I+Ye*F);return(we>0?We<0:We>0)?null:this.at(We/we,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Eo extends fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const V0=new nt,es=new Ex,Il=new Lo,W0=new D,Dl=new D,Ul=new D,Fl=new D,bh=new D,Ol=new D,X0=new D,kl=new D;class Mt extends on{constructor(e=new wt,n=new Eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ol.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],f=s[l];c!==0&&(bh.fromBufferAttribute(f,e),o?Ol.addScaledVector(bh,c):Ol.addScaledVector(bh.sub(n),c))}n.add(Ol)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Il.containsPoint(es.origin)===!1&&(es.intersectSphere(Il,W0)===null||es.origin.distanceToSquared(W0)>(e.far-e.near)**2))&&(V0.copy(s).invert(),es.copy(e.ray).applyMatrix4(V0),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,es)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){const v=h[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),M=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let x=g,w=M;x<w;x+=3){const E=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);r=Bl(this,d,e,i,u,c,f,E,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=m,d=y;v<d;v+=3){const g=a.getX(v),M=a.getX(v+1),x=a.getX(v+2);r=Bl(this,o,e,i,u,c,f,g,M,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){const v=h[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let x=g,w=M;x<w;x+=3){const E=x,_=x+1,S=x+2;r=Bl(this,d,e,i,u,c,f,E,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=m,d=y;v<d;v+=3){const g=v,M=v+1,x=v+2;r=Bl(this,o,e,i,u,c,f,g,M,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function G1(t,e,n,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ys,a),l===null)return null;kl.copy(a),kl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(kl);return u<n.near||u>n.far?null:{distance:u,point:kl.clone(),object:t}}function Bl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,Dl),t.getVertexPosition(l,Ul),t.getVertexPosition(u,Fl);const c=G1(t,e,n,i,Dl,Ul,Fl,X0);if(c){const f=new D;Ai.getBarycoord(X0,Dl,Ul,Fl,f),r&&(c.uv=Ai.getInterpolatedAttribute(r,a,l,u,f,new Te)),s&&(c.uv1=Ai.getInterpolatedAttribute(s,a,l,u,f,new Te)),o&&(c.normal=Ai.getInterpolatedAttribute(o,a,l,u,f,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new D,materialIndex:0};Ai.getNormal(Dl,Ul,Fl,h.normal),c.face=h,c.barycoord=f}return c}class Gp extends bn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=cn,c=cn,f,h){super(null,o,a,l,u,c,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hr extends hn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ks=new nt,Y0=new nt,zl=[],q0=new Kr,V1=new nt,Ko=new Mt,Zo=new Lo;class Xr extends Mt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,V1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Kr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ks),q0.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(q0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ks),Zo.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Zo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),e.ray.intersectsSphere(Zo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),Y0.multiplyMatrices(i,ks),Ko.matrixWorld=Y0,Ko.raycast(e,zl);for(let o=0,a=zl.length;o<a;o++){const l=zl[o];l.instanceId=s,l.object=this,n.push(l)}zl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gp(new Float32Array(r*this.count),r,this.count,Dp,bi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ts=new Lo,W1=new Te(.5,.5),Hl=new D;class Xa{constructor(e=new wr,n=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ci,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],f=s[5],h=s[6],p=s[7],m=s[8],y=s[9],v=s[10],d=s[11],g=s[12],M=s[13],x=s[14],w=s[15];if(r[0].setComponents(u-o,p-c,d-m,w-g).normalize(),r[1].setComponents(u+o,p+c,d+m,w+g).normalize(),r[2].setComponents(u+a,p+f,d+y,w+M).normalize(),r[3].setComponents(u-a,p-f,d-y,w-M).normalize(),i)r[4].setComponents(l,h,v,x).normalize(),r[5].setComponents(u-l,p-h,d-v,w-x).normalize();else if(r[4].setComponents(u-l,p-h,d-v,w-x).normalize(),n===Ci)r[5].setComponents(u+l,p+h,d+v,w+x).normalize();else if(n===Wa)r[5].setComponents(l,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const n=W1.distanceTo(e.center);return ts.radius=.7071067811865476+n,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Hl.x=r.normal.x>0?e.max.x:e.min.x,Hl.y=r.normal.y>0?e.max.y:e.min.y,Hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $0=new nt;class Vp{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];$0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Xa),i[r].setFromProjectionMatrix($0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Xa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Vp().copy(this)}}class X1 extends fr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const K0=new nt,wd=new Ex,Gl=new Lo,Vl=new D;class Y1 extends on{constructor(e=new wt,n=new X1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),Gl.radius+=s,e.ray.intersectsSphere(Gl)===!1)return;K0.copy(r).invert(),wd.copy(e.ray).applyMatrix4(K0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=h,y=p;m<y;m++){const v=u.getX(m);Vl.fromBufferAttribute(f,v),Z0(Vl,v,l,r,e,n,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=h,y=p;m<y;m++)Vl.fromBufferAttribute(f,m),Z0(Vl,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Z0(t,e,n,i,r,s,o){const a=wd.distanceSqToPoint(t);if(a<n){const l=new D;wd.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Tx extends bn{constructor(e=[],n=Mo,i,r,s,o,a,l,u,c){super(e,n,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ax extends bn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class To extends bn{constructor(e,n,i=Vi,r,s,o,a=cn,l=cn,u,c=Wr,f=1){if(c!==Wr&&c!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:f};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class bx extends To{constructor(e,n=Vi,i=Mo,r,s,o=cn,a=cn,l,u=Wr){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,n,i,r,s,o,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Rx extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class No extends wt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],f=[];let h=0,p=0;m("z","y","x",-1,-1,i,n,e,o,s,0),m("z","y","x",1,-1,i,n,-e,o,s,1),m("x","z","y",1,1,e,i,n,r,o,2),m("x","z","y",1,-1,e,i,-n,r,o,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(f,2));function m(y,v,d,g,M,x,w,E,_,S,C){const R=x/_,N=w/S,U=x/2,W=w/2,b=E/2,I=_+1,k=S+1;let P=0,F=0;const O=new D;for(let G=0;G<k;G++){const q=G*N-W;for(let le=0;le<I;le++){const ie=le*R-U;O[y]=ie*g,O[v]=q*M,O[d]=b,u.push(O.x,O.y,O.z),O[y]=0,O[v]=0,O[d]=E>0?1:-1,c.push(O.x,O.y,O.z),f.push(le/_),f.push(1-G/S),P+=1}}for(let G=0;G<S;G++)for(let q=0;q<_;q++){const le=h+q+I*G,ie=h+q+I*(G+1),V=h+(q+1)+I*(G+1),ne=h+(q+1)+I*G;l.push(le,ie,ne),l.push(ie,V,ne),F+=6}a.addGroup(p,F,C),p+=F,h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Tc extends wt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new D,c=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=n;f++,h+=3){const p=i+f/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ss extends wt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],f=[],h=[],p=[];let m=0;const y=[],v=i/2;let d=0;g(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(p,2));function g(){const x=new D,w=new D;let E=0;const _=(n-e)/i;for(let S=0;S<=s;S++){const C=[],R=S/s,N=R*(n-e)+e;for(let U=0;U<=r;U++){const W=U/r,b=W*l+a,I=Math.sin(b),k=Math.cos(b);w.x=N*I,w.y=-R*i+v,w.z=N*k,f.push(w.x,w.y,w.z),x.set(I,_,k).normalize(),h.push(x.x,x.y,x.z),p.push(W,1-R),C.push(m++)}y.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const R=y[C][S],N=y[C+1][S],U=y[C+1][S+1],W=y[C][S+1];(e>0||C!==0)&&(c.push(R,N,W),E+=3),(n>0||C!==s-1)&&(c.push(N,U,W),E+=3)}u.addGroup(d,E,0),d+=E}function M(x){const w=m,E=new Te,_=new D;let S=0;const C=x===!0?e:n,R=x===!0?1:-1;for(let U=1;U<=r;U++)f.push(0,v*R,0),h.push(0,R,0),p.push(.5,.5),m++;const N=m;for(let U=0;U<=r;U++){const b=U/r*l+a,I=Math.cos(b),k=Math.sin(b);_.x=C*k,_.y=v*R,_.z=C*I,f.push(_.x,_.y,_.z),h.push(0,R,0),E.x=I*.5+.5,E.y=k*.5*R+.5,p.push(E.x,E.y),m++}for(let U=0;U<r;U++){const W=w+U,b=N+U;x===!0?c.push(b,b+1,W):c.push(b+1,b,W),S+=3}u.addGroup(d,S,x===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wp extends wt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(s.slice(),3)),this.setAttribute("uv",new He(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const M=new D,x=new D,w=new D;for(let E=0;E<n.length;E+=3)p(n[E+0],M),p(n[E+1],x),p(n[E+2],w),l(M,x,w,g)}function l(g,M,x,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const C=g.clone().lerp(x,S/E),R=M.clone().lerp(x,S/E),N=E-S;for(let U=0;U<=N;U++)U===0&&S===E?_[S][U]=C:_[S][U]=C.clone().lerp(R,U/N)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){const R=Math.floor(C/2);C%2===0?(h(_[S][R+1]),h(_[S+1][R]),h(_[S][R])):(h(_[S][R+1]),h(_[S+1][R+1]),h(_[S+1][R]))}}function u(g){const M=new D;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(g),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function c(){const g=new D;for(let M=0;M<s.length;M+=3){g.x=s[M+0],g.y=s[M+1],g.z=s[M+2];const x=v(g)/2/Math.PI+.5,w=d(g)/Math.PI+.5;o.push(x,1-w)}m(),f()}function f(){for(let g=0;g<o.length;g+=6){const M=o[g+0],x=o[g+2],w=o[g+4],E=Math.max(M,x,w),_=Math.min(M,x,w);E>.9&&_<.1&&(M<.2&&(o[g+0]+=1),x<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function h(g){s.push(g.x,g.y,g.z)}function p(g,M){const x=g*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function m(){const g=new D,M=new D,x=new D,w=new D,E=new Te,_=new Te,S=new Te;for(let C=0,R=0;C<s.length;C+=9,R+=6){g.set(s[C+0],s[C+1],s[C+2]),M.set(s[C+3],s[C+4],s[C+5]),x.set(s[C+6],s[C+7],s[C+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(g).add(M).add(x).divideScalar(3);const N=v(w);y(E,R+0,g,N),y(_,R+2,M,N),y(S,R+4,x,N)}}function y(g,M,x,w){w<0&&g.x===1&&(o[M]=g.x-1),x.x===0&&x.z===0&&(o[M]=w/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wp(e.vertices,e.indices,e.radius,e.detail)}}class dr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,p=(o-c)/h;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new Te:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new nt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(et(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(et(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Cx extends dr{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new Te){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=u-this.aY;l=h*c-p*f+this.aX,u=h*f+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class q1 extends Cx{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xp(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,f){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+f)+(l-a)/f;h*=c,p*=c,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const J0=new D,Q0=new D,Rh=new Xp,Ch=new Xp,Ph=new Xp;class Px extends dr{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new D){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Q0.subVectors(r[0],r[1]).add(r[0]),u=Q0);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(J0.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=J0),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(c),p);y<1e-4&&(y=1),m<1e-4&&(m=y),v<1e-4&&(v=y),Rh.initNonuniformCatmullRom(u.x,f.x,h.x,c.x,m,y,v),Ch.initNonuniformCatmullRom(u.y,f.y,h.y,c.y,m,y,v),Ph.initNonuniformCatmullRom(u.z,f.z,h.z,c.z,m,y,v)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(u.x,f.x,h.x,c.x,this.tension),Ch.initCatmullRom(u.y,f.y,h.y,c.y,this.tension),Ph.initCatmullRom(u.z,f.z,h.z,c.z,this.tension));return i.set(Rh.calc(l),Ch.calc(l),Ph.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function j0(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function $1(t,e){const n=1-t;return n*n*e}function K1(t,e){return 2*(1-t)*t*e}function Z1(t,e){return t*t*e}function ya(t,e,n,i){return $1(t,e)+K1(t,n)+Z1(t,i)}function J1(t,e){const n=1-t;return n*n*n*e}function Q1(t,e){const n=1-t;return 3*n*n*t*e}function j1(t,e){return 3*(1-t)*t*t*e}function ew(t,e){return t*t*t*e}function Ma(t,e,n,i,r){return J1(t,e)+Q1(t,n)+j1(t,i)+ew(t,r)}class tw extends dr{constructor(e=new Te,n=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Te){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,r.x,s.x,o.x,a.x),Ma(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nw extends dr{constructor(e=new D,n=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new D){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,r.x,s.x,o.x,a.x),Ma(e,r.y,s.y,o.y,a.y),Ma(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class iw extends dr{constructor(e=new Te,n=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Te){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Te){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rw extends dr{constructor(e=new D,n=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new D){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new D){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sw extends dr{constructor(e=new Te,n=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Te){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(ya(e,r.x,s.x,o.x),ya(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lx extends dr{constructor(e=new D,n=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new D){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(ya(e,r.x,s.x,o.x),ya(e,r.y,s.y,o.y),ya(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ow extends dr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Te){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(j0(a,l.x,u.x,c.x,f.x),j0(a,l.y,u.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Te().fromArray(r))}return this}}var aw=Object.freeze({__proto__:null,ArcCurve:q1,CatmullRomCurve3:Px,CubicBezierCurve:tw,CubicBezierCurve3:nw,EllipseCurve:Cx,LineCurve:iw,LineCurve3:rw,QuadraticBezierCurve:sw,QuadraticBezierCurve3:Lx,SplineCurve:ow});class il extends Wp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new il(e.radius,e.detail)}}class Ac extends wt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=et(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/n,f=new D,h=new Te,p=new D,m=new D,y=new D;let v=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let g=0;g<=n;g++){const M=i+g*c*r,x=Math.sin(M),w=Math.cos(M);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*x,f.y=e[E].y,f.z=e[E].x*w,o.push(f.x,f.y,f.z),h.x=g/n,h.y=E/(e.length-1),a.push(h.x,h.y);const _=l[3*E+0]*x,S=l[3*E+1],C=l[3*E+0]*w;u.push(_,S,C)}}for(let g=0;g<n;g++)for(let M=0;M<e.length-1;M++){const x=M+g*e.length,w=x,E=x+e.length,_=x+e.length+1,S=x+1;s.push(w,E,S),s.push(_,S,E)}this.setIndex(s),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.points,e.segments,e.phiStart,e.phiLength)}}class Io extends wt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,f=e/a,h=n/l,p=[],m=[],y=[],v=[];for(let d=0;d<c;d++){const g=d*h-o;for(let M=0;M<u;M++){const x=M*f-s;m.push(x,-g,0),y.push(0,0,1),v.push(M/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const M=g+u*d,x=g+u*(d+1),w=g+1+u*(d+1),E=g+1+u*d;p.push(M,x,E),p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yp extends wt{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let f=e;const h=(n-e)/r,p=new D,m=new Te;for(let y=0;y<=r;y++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,c.push(m.x,m.y)}f+=h}for(let y=0;y<r;y++){const v=y*(i+1);for(let d=0;d<i;d++){const g=d+v,M=g,x=g+i+1,w=g+i+2,E=g+1;a.push(M,x,E),a.push(x,w,E)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ii extends wt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],f=new D,h=new D,p=[],m=[],y=[],v=[];for(let d=0;d<=i;d++){const g=[],M=d/i,x=o+M*a,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w);let _=0;d===0&&o===0?_=.5/n:d===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){const C=S/n,R=r+C*s;f.x=-E*Math.cos(R),f.y=w,f.z=E*Math.sin(R),m.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),v.push(C+_,1-M),g.push(u++)}c.push(g)}for(let d=0;d<i;d++)for(let g=0;g<n;g++){const M=c[d][g+1],x=c[d][g],w=c[d+1][g],E=c[d+1][g+1];(d!==0||o>0)&&p.push(M,x,E),(d!==i-1||l<Math.PI)&&p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class qp extends wt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],f=[],h=new D,p=new D,m=new D;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let d=0;d<=r;d++){const g=d/r*s;p.x=(e+n*Math.cos(v))*Math.cos(g),p.y=(e+n*Math.cos(v))*Math.sin(g),p.z=n*Math.sin(v),u.push(p.x,p.y,p.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(p,h).normalize(),c.push(m.x,m.y,m.z),f.push(d/r),f.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const d=(r+1)*y+v-1,g=(r+1)*(y-1)+v-1,M=(r+1)*(y-1)+v,x=(r+1)*y+v;l.push(d,g,x),l.push(g,M,x)}this.setIndex(l),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class $p extends wt{constructor(e=new Lx(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,u=new Te;let c=new D;const f=[],h=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(p,2));function y(){for(let M=0;M<n;M++)v(M);v(s===!1?n:0),g(),d()}function v(M){c=e.getPointAt(M/n,c);const x=o.normals[M],w=o.binormals[M];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,S=Math.sin(_),C=-Math.cos(_);l.x=C*x.x+S*w.x,l.y=C*x.y+S*w.y,l.z=C*x.z+S*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=n;M++)for(let x=1;x<=r;x++){const w=(r+1)*(M-1)+(x-1),E=(r+1)*M+(x-1),_=(r+1)*M+x,S=(r+1)*(M-1)+x;m.push(w,E,S),m.push(E,_,S)}}function g(){for(let M=0;M<=n;M++)for(let x=0;x<=r;x++)u.x=M/n,u.y=x/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new $p(new aw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ao(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(eg(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(eg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Nn(t){const e={};for(let n=0;n<t.length;n++){const i=Ao(t[n]);for(const r in i)e[r]=i[r]}return e}function eg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function lw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Nx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Ya={clone:Ao,merge:Nn};var uw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends fr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uw,this.fragmentShader=cw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=lw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(r.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ix extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vn extends fr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qa extends Vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return co('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){co('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hw extends fr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tg extends fr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ne(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ws extends fr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fw extends fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dw extends fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Kp extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Dx extends Kp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Lh=new nt,ng=new D,ig=new D;class pw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;ng.setFromMatrixPosition(e.matrixWorld),n.position.copy(ng),ig.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ig),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Lh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Wa||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wl=new D,Xl=new Cn,Fi=new D;class Ux extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wl,Xl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Wl,Xl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yr=new D,rg=new Te,sg=new Te;class ci extends Ux{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Sd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sd*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,n){return this.getViewBounds(e,rg,sg),n.subVectors(sg,rg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(oh*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Zp extends Ux{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class mw extends pw{constructor(){super(new Zp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ed extends Kp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new mw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class gw extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Bs=-90,zs=1;class Td extends on{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ci(Bs,zs,e,n);r.layers=this.layers,this.add(r);const s=new ci(Bs,zs,e,n);s.layers=this.layers,this.add(s);const o=new ci(Bs,zs,e,n);o.layers=this.layers,this.add(o);const a=new ci(Bs,zs,e,n);a.layers=this.layers,this.add(a);const l=new ci(Bs,zs,e,n);l.layers=this.layers,this.add(l);const u=new ci(Bs,zs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(f,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class vw extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class _w{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function xw(){this._document.hidden===!1&&this.reset()}function og(t,e,n,i){const r=yw(i);switch(n){case dx:return t*e;case Dp:return t*e/r.components*r.byteLength;case Up:return t*e/r.components*r.byteLength;case Ms:return t*e*2/r.components*r.byteLength;case Fp:return t*e*2/r.components*r.byteLength;case px:return t*e*3/r.components*r.byteLength;case Ri:return t*e*4/r.components*r.byteLength;case Op:return t*e*4/r.components*r.byteLength;case Su:case wu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Tu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case qf:case Kf:return Math.max(t,16)*Math.max(e,8)/4;case Yf:case $f:return Math.max(t,8)*Math.max(e,8)/2;case Zf:case Jf:case jf:case ed:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Qf:case ju:case td:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case nd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case id:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case rd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case sd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case od:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case ad:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case ld:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case ud:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case cd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case hd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case fd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case dd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case pd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case md:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case gd:case vd:case _d:return Math.ceil(t/4)*Math.ceil(e/4)*16;case xd:case yd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ec:case Md:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function yw(t){switch(t){case Hn:case ux:return{byteLength:1,components:1};case Va:case cx:case Un:return{byteLength:2,components:1};case Np:case Ip:return{byteLength:2,components:4};case Vi:case Lp:case bi:return{byteLength:4,components:1};case hx:case fx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ep}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ep);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Mw(t){const e=new WeakMap;function n(a,l){const u=a.array,c=a.usage,f=u.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(t.bindBuffer(u,a),f.length===0)t.bufferSubData(u,0,c);else{f.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<f.length;p++){const m=f[h],y=f[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,m=f.length;p<m;p++){const y=f[p];t.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var Sw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ww=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ew=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Aw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pw=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Uw=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ow=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,kw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,qw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$w=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,eE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,dE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_E=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ME=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,SE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,EE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,LE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,FE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,HE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,XE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$E=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,JE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,oT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,aT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ST=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ET=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,RT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,PT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,LT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,DT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,FT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,GT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,YT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$T=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ZT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Sw,alphahash_pars_fragment:ww,alphamap_fragment:Ew,alphamap_pars_fragment:Tw,alphatest_fragment:Aw,alphatest_pars_fragment:bw,aomap_fragment:Rw,aomap_pars_fragment:Cw,batching_pars_vertex:Pw,batching_vertex:Lw,begin_vertex:Nw,beginnormal_vertex:Iw,bsdfs:Dw,iridescence_fragment:Uw,bumpmap_pars_fragment:Fw,clipping_planes_fragment:Ow,clipping_planes_pars_fragment:kw,clipping_planes_pars_vertex:Bw,clipping_planes_vertex:zw,color_fragment:Hw,color_pars_fragment:Gw,color_pars_vertex:Vw,color_vertex:Ww,common:Xw,defaultnormal_vertex:Yw,displacementmap_pars_vertex:qw,displacementmap_vertex:$w,emissivemap_fragment:Kw,emissivemap_pars_fragment:Zw,colorspace_fragment:Jw,colorspace_pars_fragment:Qw,envmap_fragment:jw,envmap_common_pars_fragment:eE,envmap_pars_fragment:tE,envmap_pars_vertex:nE,envmap_physical_pars_fragment:dE,envmap_vertex:iE,fog_vertex:rE,fog_pars_vertex:sE,fog_fragment:oE,fog_pars_fragment:aE,gradientmap_pars_fragment:lE,lightmap_pars_fragment:uE,lights_lambert_fragment:cE,lights_lambert_pars_fragment:hE,lights_pars_begin:fE,lights_toon_fragment:pE,lights_toon_pars_fragment:mE,lights_phong_fragment:gE,lights_phong_pars_fragment:vE,lights_physical_fragment:_E,lights_physical_pars_fragment:xE,lights_fragment_begin:yE,lights_fragment_maps:ME,lights_fragment_end:SE,lightprobes_pars_fragment:wE,logdepthbuf_fragment:EE,logdepthbuf_pars_fragment:TE,logdepthbuf_pars_vertex:AE,logdepthbuf_vertex:bE,map_fragment:RE,map_pars_fragment:CE,map_particle_fragment:PE,map_particle_pars_fragment:LE,metalnessmap_fragment:NE,metalnessmap_pars_fragment:IE,morphinstance_vertex:DE,morphcolor_vertex:UE,morphnormal_vertex:FE,morphtarget_pars_vertex:OE,morphtarget_vertex:kE,normal_fragment_begin:BE,normal_fragment_maps:zE,normal_pars_fragment:HE,normal_pars_vertex:GE,normal_vertex:VE,normalmap_pars_fragment:WE,clearcoat_normal_fragment_begin:XE,clearcoat_normal_fragment_maps:YE,clearcoat_pars_fragment:qE,iridescence_pars_fragment:$E,opaque_fragment:KE,packing:ZE,premultiplied_alpha_fragment:JE,project_vertex:QE,dithering_fragment:jE,dithering_pars_fragment:eT,roughnessmap_fragment:tT,roughnessmap_pars_fragment:nT,shadowmap_pars_fragment:iT,shadowmap_pars_vertex:rT,shadowmap_vertex:sT,shadowmask_pars_fragment:oT,skinbase_vertex:aT,skinning_pars_vertex:lT,skinning_vertex:uT,skinnormal_vertex:cT,specularmap_fragment:hT,specularmap_pars_fragment:fT,tonemapping_fragment:dT,tonemapping_pars_fragment:pT,transmission_fragment:mT,transmission_pars_fragment:gT,uv_pars_fragment:vT,uv_pars_vertex:_T,uv_vertex:xT,worldpos_vertex:yT,background_vert:MT,background_frag:ST,backgroundCube_vert:wT,backgroundCube_frag:ET,cube_vert:TT,cube_frag:AT,depth_vert:bT,depth_frag:RT,distance_vert:CT,distance_frag:PT,equirect_vert:LT,equirect_frag:NT,linedashed_vert:IT,linedashed_frag:DT,meshbasic_vert:UT,meshbasic_frag:FT,meshlambert_vert:OT,meshlambert_frag:kT,meshmatcap_vert:BT,meshmatcap_frag:zT,meshnormal_vert:HT,meshnormal_frag:GT,meshphong_vert:VT,meshphong_frag:WT,meshphysical_vert:XT,meshphysical_frag:YT,meshtoon_vert:qT,meshtoon_frag:$T,points_vert:KT,points_frag:ZT,shadow_vert:JT,shadow_frag:QT,sprite_vert:jT,sprite_frag:eA},Re={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Bi={basic:{uniforms:Nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Nn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Nn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Nn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Nn([Re.points,Re.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Nn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Nn([Re.common,Re.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Nn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Nn([Re.sprite,Re.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Nn([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Nn([Re.lights,Re.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Bi.physical={uniforms:Nn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Yl={r:0,b:0,g:0},tA=new nt,Ox=new qe;Ox.set(-1,0,0,0,1,0,0,0,1);function nA(t,e,n,i,r,s){const o=new Ne(0);let a=r===!0?0:1,l,u,c=null,f=0,h=null;function p(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const x=g.backgroundBlurriness>0;M=e.get(M,x)}return M}function m(g){let M=!1;const x=p(g);x===null?v(o,a):x&&x.isColor&&(v(x,1),M=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(g,M){const x=p(M);x&&x.isCubeTexture?(u===void 0&&(u=new Mt(new No(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Ao(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tA.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ox),u.material.toneMapped=at.getTransfer(x.colorSpace)!==vt,(c!==x||f!==x.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,c=x,f=x.version,h=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Mt(new Io(2,2),new fn({name:"BackgroundMaterial",uniforms:Ao(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=at.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||f!==x.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,c=x,f=x.version,h=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,M){g.getRGB(Yl,Nx(t)),n.buffers.color.setClear(Yl.r,Yl.g,Yl.b,M,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:y,dispose:d}}function iA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(N,U,W,b,I){let k=!1;const P=f(N,b,W,U);s!==P&&(s=P,u(s.object)),k=p(N,b,W,I),k&&m(N,b,W,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(N,U,W,b),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function u(N){return t.bindVertexArray(N)}function c(N){return t.deleteVertexArray(N)}function f(N,U,W,b){const I=b.wireframe===!0;let k=i[U.id];k===void 0&&(k={},i[U.id]=k);const P=N.isInstancedMesh===!0?N.id:0;let F=k[P];F===void 0&&(F={},k[P]=F);let O=F[W.id];O===void 0&&(O={},F[W.id]=O);let G=O[I];return G===void 0&&(G=h(l()),O[I]=G),G}function h(N){const U=[],W=[],b=[];for(let I=0;I<n;I++)U[I]=0,W[I]=0,b[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:b,object:N,attributes:{},index:null}}function p(N,U,W,b){const I=s.attributes,k=U.attributes;let P=0;const F=W.getAttributes();for(const O in F)if(F[O].location>=0){const q=I[O];let le=k[O];if(le===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(le=N.instanceColor)),q===void 0||q.attribute!==le||le&&q.data!==le.data)return!0;P++}return s.attributesNum!==P||s.index!==b}function m(N,U,W,b){const I={},k=U.attributes;let P=0;const F=W.getAttributes();for(const O in F)if(F[O].location>=0){let q=k[O];q===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));const le={};le.attribute=q,q&&q.data&&(le.data=q.data),I[O]=le,P++}s.attributes=I,s.attributesNum=P,s.index=b}function y(){const N=s.newAttributes;for(let U=0,W=N.length;U<W;U++)N[U]=0}function v(N){d(N,0)}function d(N,U){const W=s.newAttributes,b=s.enabledAttributes,I=s.attributeDivisors;W[N]=1,b[N]===0&&(t.enableVertexAttribArray(N),b[N]=1),I[N]!==U&&(t.vertexAttribDivisor(N,U),I[N]=U)}function g(){const N=s.newAttributes,U=s.enabledAttributes;for(let W=0,b=U.length;W<b;W++)U[W]!==N[W]&&(t.disableVertexAttribArray(W),U[W]=0)}function M(N,U,W,b,I,k,P){P===!0?t.vertexAttribIPointer(N,U,W,I,k):t.vertexAttribPointer(N,U,W,b,I,k)}function x(N,U,W,b){y();const I=b.attributes,k=W.getAttributes(),P=U.defaultAttributeValues;for(const F in k){const O=k[F];if(O.location>=0){let G=I[F];if(G===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){const q=G.normalized,le=G.itemSize,ie=e.get(G);if(ie===void 0)continue;const V=ie.buffer,ne=ie.type,se=ie.bytesPerElement,oe=ne===t.INT||ne===t.UNSIGNED_INT||G.gpuType===Lp;if(G.isInterleavedBufferAttribute){const fe=G.data,Se=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ye=G.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let we=0;we<O.locationSize;we++)d(O.location+we,fe.meshPerAttribute);N.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let we=0;we<O.locationSize;we++)v(O.location+we);t.bindBuffer(t.ARRAY_BUFFER,V);for(let we=0;we<O.locationSize;we++)M(O.location+we,le/O.locationSize,ne,q,Se*se,(Ye+le/O.locationSize*we)*se,oe)}else{if(G.isInstancedBufferAttribute){for(let fe=0;fe<O.locationSize;fe++)d(O.location+fe,G.meshPerAttribute);N.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let fe=0;fe<O.locationSize;fe++)v(O.location+fe);t.bindBuffer(t.ARRAY_BUFFER,V);for(let fe=0;fe<O.locationSize;fe++)M(O.location+fe,le/O.locationSize,ne,q,le*se,le/O.locationSize*fe*se,oe)}}else if(P!==void 0){const q=P[F];if(q!==void 0)switch(q.length){case 2:t.vertexAttrib2fv(O.location,q);break;case 3:t.vertexAttrib3fv(O.location,q);break;case 4:t.vertexAttrib4fv(O.location,q);break;default:t.vertexAttrib1fv(O.location,q)}}}}g()}function w(){C();for(const N in i){const U=i[N];for(const W in U){const b=U[W];for(const I in b){const k=b[I];for(const P in k)c(k[P].object),delete k[P];delete b[I]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const W in U){const b=U[W];for(const I in b){const k=b[I];for(const P in k)c(k[P].object),delete k[P];delete b[I]}}delete i[N.id]}function _(N){for(const U in i){const W=i[U];for(const b in W){const I=W[b];if(I[N.id]===void 0)continue;const k=I[N.id];for(const P in k)c(k[P].object),delete k[P];delete I[N.id]}}}function S(N){for(const U in i){const W=i[U],b=N.isInstancedMesh===!0?N.id:0,I=W[b];if(I!==void 0){for(const k in I){const P=I[k];for(const F in P)c(P[F].object),delete P[F];delete I[k]}delete W[b],Object.keys(W).length===0&&delete i[U]}}}function C(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:g}}function rA(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=u[p];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function sA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Ri&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Hn&&_!==bi&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(Xe("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:x,maxSamples:w,samples:E}}function oA(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new wr,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=c(f,h,0)},this.setState=function(f,h,p){const m=f.clippingPlanes,y=f.clipIntersection,v=f.clipShadows,d=t.get(f);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,M=g*4;let x=d.clippingState||null;l.value=x,x=c(m,h,M,p);for(let w=0;w!==M;++w)x[w]=n[w];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,h,p,m){const y=f!==null?f.length:0;let v=null;if(y!==0){if(v=l.value,m!==!0||v===null){const d=p+y*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let M=0,x=p;M!==y;++M,x+=4)o.copy(f[M]).applyMatrix4(g,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class Jp extends Fn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Tx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new No(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:ps});s.uniforms.tEquirect.value=n;const o=new Mt(r,s),a=n.minFilter;return n.minFilter===Pr&&(n.minFilter=Tn),new Td(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const ag=256,aA=3,lA=20,kx=256,Bx=16,uA=3,cA=new D,hA=new Ne;class $a{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Td(1,10,null),this._boxMesh=new Mt(new No(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=cA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(hA));const v=new Td(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ug(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(ag,y1(e))}_fromTexture(e,n){e.mapping===Mo||e.mapping===Ha?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=lg(e,!1,!1),i=Math.log2(e)-aA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Mo||e.mapping===Ha?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ug()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fA(),this._integrationMaterial=dA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Bx);for(let o=0;o<=i;o++){const a=$a.lodToRoughness(o,i);if(o>i-uA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(kx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=pA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function lg(t,e,n){return new Jp(t,{minFilter:Pr,generateMipmaps:e,type:Un,colorSpace:tc,depthBuffer:n})}function rl(t,e,n){return new fn({name:t,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:n,side:An,blending:ps,depthTest:!1,depthWrite:!1})}function fA(){return rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dA(){return rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pA(){return rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ug(){return rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cg(){return rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===nh||p===ih)if(e.has(h)){const m=e.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const y=new Jp(m.height);return y.fromEquirectangularTexture(t,h),e.set(h,y),h.addEventListener("dispose",u),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,m=p===nh||p===ih,y=p===Mo||p===Ha;if(m||y){let v=n.get(h);const d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new $a(t)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,n.set(h,v),v.texture;if(v!==void 0)return v.texture;{const g=h.image;return m&&g&&g.height>0||y&&g&&l(g)?(i===null&&(i=new $a(t)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,n.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function a(h,p){return p===nh?h.mapping=Mo:p===ih&&(h.mapping=Ha),h}function l(h){let p=0;const m=6;for(let y=0;y<m;y++)h[y]!==void 0&&p++;return p===m}function u(h){const p=h.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function gA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&co("WebGLRenderer: "+i+" extension not supported."),r}}}function vA(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function u(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),n.memory.geometries++),y}function c(m){const y=m.attributes;for(const v in y)e.update(y[v],t.ARRAY_BUFFER)}function f(m){const y=m.index,v=m.attributes.position;let d=0;if(v===void 0)return;const g=y!==null?y.array.length:v.array.length/3-1,M=v.count>=65535?wx:Sx,x=new M(Math.ceil(g/3)*6,1),w=x.array;if(y!==null){const _=y.array;d=y.version;for(let S=0,C=0;S<g;S+=3){const R=_[S+0],N=_[S+1],U=_[S+2];w[C++]=R,w[C++]=N,w[C++]=N,w[C++]=U,w[C++]=U,w[C++]=R}}else{d=v.version;for(let _=0,S=0;_<g;_+=3){const C=_+0,R=_+1,N=_+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=N,w[S++]=N,w[S++]=C}}x.version=d;const E=s.get(m);E&&e.remove(E),s.set(m,x)}function h(m){const y=s.get(m);if(y){const v=m.index;v!==null&&y.version<v.version&&f(m)}else f(m);return s.get(m)}function p(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:h,dispose:p}}function _A(t,e,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){t.drawElements(i,h,s,f*o),n.update(h,i,1)}function u(f,h,p){p!==0&&(t.drawElementsInstanced(i,h,s,f*o,p),n.update(h,i,p))}function c(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,p);let y=0;for(let v=0;v<p;v++)y+=h[v];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function xA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function yA(t,e,n){const i=new WeakMap,r=new Ft;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),y===!0&&(x=2),v===!0&&(x=3);let w=a.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*f),S=new xx(_,w,E,f);S.type=bi,S.needsUpdate=!0;const C=x*4;for(let N=0;N<f;N++){const U=d[N],W=g[N],b=M[N],I=w*E*4*N;for(let k=0;k<U.count;k++){const P=k*C;m===!0&&(r.fromBufferAttribute(U,k),_[I+P+0]=r.x,_[I+P+1]=r.y,_[I+P+2]=r.z,_[I+P+3]=0),y===!0&&(r.fromBufferAttribute(W,k),_[I+P+4]=r.x,_[I+P+5]=r.y,_[I+P+6]=r.z,_[I+P+7]=0),v===!0&&(r.fromBufferAttribute(b,k),_[I+P+8]=r.x,_[I+P+9]=r.y,_[I+P+10]=r.z,_[I+P+11]=b.itemSize===4?r.w:1)}}h={count:f,texture:S,size:new Te(w,E)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function MA(t,e,n,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,f=u.geometry,h=e.get(u,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const SA={[Tp]:"LINEAR_TONE_MAPPING",[Ap]:"REINHARD_TONE_MAPPING",[bp]:"CINEON_TONE_MAPPING",[Ec]:"ACES_FILMIC_TONE_MAPPING",[Cp]:"AGX_TONE_MAPPING",[Pp]:"NEUTRAL_TONE_MAPPING",[Rp]:"CUSTOM_TONE_MAPPING"};function wA(t,e,n,i,r,s){const o=new Fn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new wt;c.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new He([0,2,0,0,2,0],2));const f=new Ix({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Mt(c,f),p=new Zp(-1,1,1,-1,0,1);let m=null,y=null,v=!1,d,g=null,M=[],x=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<M.length;_++){const S=M[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){M=w,x=M.length>0&&M[0].isRenderPass===!0;const E=o.width,_=o.height;M.length>0&&a===null&&(a=new Fn(E,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(E,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new To(E,_),s===!0&&(u.format=Lr,u.type=So)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<M.length;C++){const R=M[C];R.setSize&&R.setSize(E,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(w,E){if(v||w.toneMapping===sr&&M.length===0)return!1;if(g=E,E!==null){const _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return x===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=sr,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=d,v=!0;let _=o,S=a;for(let C=0;C<M.length;C++){const R=M[C];R.enabled!==!1&&(R.render(w,S,_,E),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,f.defines={},at.getTransfer(m)===vt&&(f.defines.SRGB_TRANSFER="");const C=SA[y];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(g),w.render(h,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const zx=new bn,Hx=new To(1,1),Gx=new bx(1),Vx=new xx,Wx=new R1,Xx=new Tx,hg=[],fg=[],dg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);function Do(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=hg[r];if(s===void 0&&(s=new Float32Array(r),hg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function bc(t,e){let n=fg[e];n===void 0&&(n=new Int32Array(e),fg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function EA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function TA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),jt(n,e)}}function AA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),jt(n,e)}}function bA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),jt(n,e)}}function RA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;mg.set(i),t.uniformMatrix2fv(this.addr,!1,mg),jt(n,i)}}function CA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;pg.set(i),t.uniformMatrix3fv(this.addr,!1,pg),jt(n,i)}}function PA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;dg.set(i),t.uniformMatrix4fv(this.addr,!1,dg),jt(n,i)}}function LA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function NA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),jt(n,e)}}function IA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),jt(n,e)}}function DA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),jt(n,e)}}function UA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function FA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),jt(n,e)}}function OA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),jt(n,e)}}function kA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),jt(n,e)}}function Rc(t){return t.version===0&&(t.compareFunction=vx,t.needsUpdate=!0),t}function BA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Rc(Hx):s=zx,n.setTexture2D(e||s,r)}function zA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Wx,r)}function HA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Rc(Gx):s=Xx,n.setTextureCube(e||s,r)}function GA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Vx,r)}function VA(t){switch(t){case 5126:return EA;case 35664:return TA;case 35665:return AA;case 35666:return bA;case 35674:return RA;case 35675:return CA;case 35676:return PA;case 5124:case 35670:return LA;case 35667:case 35671:return NA;case 35668:case 35672:return IA;case 35669:case 35673:return DA;case 5125:return UA;case 36294:return FA;case 36295:return OA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return BA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return HA;case 36289:case 36303:case 36311:case 36292:return GA}}function WA(t,e){t.uniform1fv(this.addr,e)}function XA(t,e){const n=Do(e,this.size,2);t.uniform2fv(this.addr,n)}function YA(t,e){const n=Do(e,this.size,3);t.uniform3fv(this.addr,n)}function qA(t,e){const n=Do(e,this.size,4);t.uniform4fv(this.addr,n)}function $A(t,e){const n=Do(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function KA(t,e){const n=Do(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ZA(t,e){const n=Do(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function JA(t,e){t.uniform1iv(this.addr,e)}function QA(t,e){t.uniform2iv(this.addr,e)}function jA(t,e){t.uniform3iv(this.addr,e)}function e2(t,e){t.uniform4iv(this.addr,e)}function t2(t,e){t.uniform1uiv(this.addr,e)}function n2(t,e){t.uniform2uiv(this.addr,e)}function i2(t,e){t.uniform3uiv(this.addr,e)}function r2(t,e){t.uniform4uiv(this.addr,e)}function s2(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Rc(Hx):o=zx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function o2(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Wx,s[o])}function a2(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Rc(Gx):o=Xx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function l2(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Vx,s[o])}function u2(t){switch(t){case 5126:return WA;case 35664:return XA;case 35665:return YA;case 35666:return qA;case 35674:return $A;case 35675:return KA;case 35676:return ZA;case 5124:case 35670:return JA;case 35667:case 35671:return QA;case 35668:case 35672:return jA;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return i2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return l2}}class c2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=VA(n.type)}}class h2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=u2(n.type)}}class f2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Nh=/(\w+)(\])?(\[|\.)?/g;function gg(t,e){t.seq.push(e),t.map[e.id]=e}function d2(t,e,n){const i=t.name,r=i.length;for(Nh.lastIndex=0;;){const s=Nh.exec(i),o=Nh.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){gg(n,u===void 0?new c2(a,t,e):new h2(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new f2(a),gg(n,f)),n=f}}}class Au{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);d2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function vg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const p2=37297;let m2=0;function g2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const _g=new qe;function v2(t){at._getMatrix(_g,at.workingColorSpace,t);const e=`mat3( ${_g.elements.map(n=>n.toFixed(4))} )`;switch(at.getTransfer(t)){case nc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function xg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+g2(t.getShaderSource(e),a)}else return s}function _2(t,e){const n=v2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const x2={[Tp]:"Linear",[Ap]:"Reinhard",[bp]:"Cineon",[Ec]:"ACESFilmic",[Cp]:"AgX",[Pp]:"Neutral",[Rp]:"Custom"};function y2(t,e){const n=x2[e];return n===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ql=new D;function M2(){at.getLuminanceCoefficients(ql);const t=ql.x.toFixed(4),e=ql.y.toFixed(4),n=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function w2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function E2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function aa(t){return t!==""}function yg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const T2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(t){return t.replace(T2,A2)}function A2(t,e){const n=Qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ad(n)}const b2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(t){return t.replace(b2,R2)}function R2(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const C2={[Mu]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function P2(t){return C2[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const L2={[Ha]:"ENVMAP_MODE_REFRACTION"};function N2(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":L2[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const I2={[wc]:"ENVMAP_BLENDING_MULTIPLY",[n1]:"ENVMAP_BLENDING_MIX",[i1]:"ENVMAP_BLENDING_ADD"};function D2(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":I2[t.combine]||"ENVMAP_BLENDING_NONE"}function U2(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=P2(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=N2(n),f=D2(n),h=S2(n),p=w2(s),m=r.createProgram();let y,v,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(aa).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(aa).join(`
`),v.length>0&&(v+=`
`)):(y=[wg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),v=[wg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==sr?"#define TONE_MAPPING":"",n.toneMapping!==sr?Qe.tonemapping_pars_fragment:"",n.toneMapping!==sr?y2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,_2("linearToOutputTexel",n.outputColorSpace),M2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(aa).join(`
`)),o=Ad(o),o=yg(o,n),o=Mg(o,n),a=Ad(a),a=yg(a,n),a=Mg(a,n),o=Sg(o),a=Sg(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",n.glslVersion===C0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===C0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+y+o,M=d+v+a,x=vg(r,r.VERTEX_SHADER,g),w=vg(r,r.FRAGMENT_SHADER,M);r.attachShader(m,x),r.attachShader(m,w),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(R){if(t.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",U=r.getShaderInfoLog(x)||"",W=r.getShaderInfoLog(w)||"",b=N.trim(),I=U.trim(),k=W.trim();let P=!0,F=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(P=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,x,w);else{const O=xg(r,x,"vertex"),G=xg(r,w,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+b+`
`+O+`
`+G)}else b!==""?Xe("WebGLProgram: Program Info Log:",b):(I===""||k==="")&&(F=!1);F&&(R.diagnostics={runnable:P,programLog:b,vertexShader:{log:I,prefix:y},fragmentShader:{log:k,prefix:v}})}r.deleteShader(x),r.deleteShader(w),_=new Au(r,m),S=E2(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,p2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}let F2=0;class O2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new k2(e),n.set(e,i)),i}}class k2{constructor(e){this.id=F2++,this.code=e,this.usedTimes=0}}function B2(t){return t===Ms||t===ju||t===ec}function z2(t,e,n,i,r,s){const o=new yx,a=new O2,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,C,R,N,U){const W=R.fog,b=N.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=e.get(_.envMap||I,k),F=h[_.type];let O=i.precision;_.precision!==null&&(O=i.getMaxPrecision(_.precision),O!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));const G=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,q=G!==void 0?G.length:0;let le=0;b.morphAttributes.position!==void 0&&(le=1),b.morphAttributes.normal!==void 0&&(le=2),b.morphAttributes.color!==void 0&&(le=3);let ie,V,ne,se;if(F){const ge=Bi[F];ie=ge.vertexShader,V=ge.fragmentShader}else{ie=_.vertexShader,V=_.fragmentShader;const ge=a.getVertexShaderStage(_),$e=a.getFragmentShaderStage(_);a.update(_,ge,$e),ne=ge.id,se=$e.id}const oe=t.getRenderTarget(),fe=t.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,Ye=N.isBatchedMesh===!0,we=!!_.map,We=!!_.matcap,Ie=!!P,Ge=Ie&&P.isPMREMTexture===!0,mt=!!_.aoMap,yt=!!_.lightMap,ze=!!_.bumpMap&&_.wireframe===!1,rt=!!_.normalMap,Ct=!!_.displacementMap,gt=!!_.emissiveMap,Pt=!!_.metalnessMap,Et=!!_.roughnessMap,Lt=_.anisotropy>0,Y=_.clearcoat>0,ut=_.diffuseRoughness>0,Ze=_.dispersion>0,je=_.retroreflectivity>0,xe=_.iridescence>0,ft=_.sheen>0,Le=_.transmission>0,Be=Lt&&!!_.anisotropyMap,L=Y&&!!_.clearcoatMap,T=Y&&!!_.clearcoatNormalMap,Z=Y&&!!_.clearcoatRoughnessMap,he=ut&&!!_.diffuseRoughnessMap,ae=xe&&!!_.iridescenceMap,_e=xe&&!!_.iridescenceThicknessMap,ye=ft&&!!_.sheenColorMap,z=ft&&!!_.sheenRoughnessMap,K=!!_.specularMap,ce=!!_.specularColorMap,B=!!_.specularIntensityMap,re=Le&&!!_.transmissionMap,ee=Le&&!!_.thicknessMap,me=!!_.gradientMap,pe=!!_.alphaMap,H=_.alphaTest>0,Q=!!_.alphaHash,ue=!!_.extensions;let $=sr;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&($=t.toneMapping);const de=Ge?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ce={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:V,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:Ye,batchingColor:Ye&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:we,matcap:We,envMap:Ie,envMapMode:Ie&&P.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?de.length-1:null,envMapSize:Ge?de[0].width:null,aoMap:mt,lightMap:yt,bumpMap:ze,normalMap:rt,displacementMap:Ct,emissiveMap:gt,normalMapObjectSpace:rt&&_.normalMapType===o1,normalMapTangentSpace:rt&&_.normalMapType===wo,packedNormalMap:rt&&_.normalMapType===wo&&B2(_.normalMap.format),metalnessMap:Pt,roughnessMap:Et,anisotropy:Lt,anisotropyMap:Be,clearcoat:Y,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:ut,diffuseRoughnessMap:he,dispersion:Ze,retroreflection:je,iridescence:xe,iridescenceMap:ae,iridescenceThicknessMap:_e,sheen:ft,sheenColorMap:ye,sheenRoughnessMap:z,specularMap:K,specularColorMap:ce,specularIntensityMap:B,transmission:Le,transmissionMap:re,thicknessMap:ee,gradientMap:me,opaque:_.transparent===!1&&_.blending===xa&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:H,alphaHash:Q,combine:_.combine,mapUv:we&&p(_.map.channel),aoMapUv:mt&&p(_.aoMap.channel),lightMapUv:yt&&p(_.lightMap.channel),bumpMapUv:ze&&p(_.bumpMap.channel),normalMapUv:rt&&p(_.normalMap.channel),displacementMapUv:Ct&&p(_.displacementMap.channel),emissiveMapUv:gt&&p(_.emissiveMap.channel),metalnessMapUv:Pt&&p(_.metalnessMap.channel),roughnessMapUv:Et&&p(_.roughnessMap.channel),anisotropyMapUv:Be&&p(_.anisotropyMap.channel),clearcoatMapUv:L&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(_.sheenRoughnessMap.channel),specularMapUv:K&&p(_.specularMap.channel),specularColorMapUv:ce&&p(_.specularColorMap.channel),specularIntensityMapUv:B&&p(_.specularIntensityMap.channel),transmissionMapUv:re&&p(_.transmissionMap.channel),thicknessMapUv:ee&&p(_.thicknessMap.channel),alphaMapUv:pe&&p(_.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(rt||Lt),vertexNormals:!!b.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!b.attributes.uv&&(we||pe),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||b.attributes.normal===void 0&&rt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:$,decodeVideoTexture:we&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function y(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(v(S,_),d(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const S=h[_.type];let C;if(S){const R=Bi[S];C=Ya.clone(R.uniforms)}else C=_.uniforms;return C}function M(_,S){let C=c.get(S);return C!==void 0?++C.usedTimes:(C=new U2(t,S,_,r),u.push(C),c.set(S,C)),C}function x(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:g,acquireProgram:M,releaseProgram:x,releaseShaderCache:w,programs:u,dispose:E}}function H2(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function G2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Eg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Tg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,m,y,v,d){let g=t[e];return g===void 0?(g={id:h.id,object:h,geometry:p,material:m,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:v,group:d},t[e]=g):(g.id=h.id,g.object=h,g.geometry=p,g.material=m,g.materialVariant=o(h),g.groupOrder=y,g.renderOrder=h.renderOrder,g.z=v,g.group=d),e++,g}function l(h,p,m,y,v,d,g){g.reversedDepth===!0&&(v=-v);const M=a(h,p,m,y,v,d);m.transmission>0?i.push(M):m.transparent===!0?r.push(M):n.push(M)}function u(h,p,m,y,v,d){const g=a(h,p,m,y,v,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):n.unshift(g)}function c(h,p){n.length>1&&n.sort(h||G2),i.length>1&&i.sort(p||Eg),r.length>1&&r.sort(p||Eg)}function f(){for(let h=e,p=t.length;h<p;h++){const m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:f,sort:c}}function V2(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Tg,t.set(i,[o])):r>=s.length?(o=new Tg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function W2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new Ne};break;case"SpotLight":n={position:new D,direction:new D,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":n={color:new Ne,position:new D,halfWidth:new D,halfHeight:new D};break}return t[e.id]=n,n}}}function X2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Y2=0;function q2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function $2(t){const e=new W2,n=X2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);const r=new D,s=new nt,o=new nt;function a(u){let c=0,f=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,m=0,y=0,v=0,d=0,g=0,M=0,x=0,w=0,E=0,_=0,S=0,C=0,R=0;u.sort(q2);for(let U=0,W=u.length;U<W;U++){const b=u[U],I=b.color,k=b.intensity,P=b.distance;let F=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Ms?F=b.shadow.map.texture:F=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)c+=I.r*k,f+=I.g*k,h+=I.b*k;else if(b.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(b.sh.coefficients[O],k);R++}else if(b.isSunLight){const O=e.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const G=b.shadow,q=n.get(b);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=F;const le=G.getViewportCount();for(let ie=0;ie<le;ie++)i.sunShadowMatrix[y+ie]=G.getMatrix(ie),i.sunShadowCascade[y+ie]=G._cascadeData[ie];y+=le,m++}i.sun[p]=O,p++}else if(b.isDirectionalLight){const O=e.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const G=b.shadow,q=n.get(b);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[v]=q,i.directionalShadowMap[v]=F,i.directionalShadowMatrix[v]=b.shadow.matrix,w++}i.directional[v]=O,v++}else if(b.isSpotLight){const O=e.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(I).multiplyScalar(k),O.distance=P,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,i.spot[g]=O;const G=b.shadow;if(b.map&&(i.spotLightMap[S]=b.map,S++,G.updateMatrices(b),b.castShadow&&C++),i.spotLightMatrix[g]=G.matrix,b.castShadow){const q=n.get(b);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=F,_++}g++}else if(b.isRectAreaLight){const O=e.get(b);O.color.copy(I).multiplyScalar(k),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),i.rectArea[M]=O,M++}else if(b.isPointLight){const O=e.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const G=b.shadow,q=n.get(b);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=F,i.pointShadowMatrix[d]=b.shadow.matrix,E++}i.point[d]=O,d++}else if(b.isHemisphereLight){const O=e.get(b);O.skyColor.copy(b.color).multiplyScalar(k),O.groundColor.copy(b.groundColor).multiplyScalar(k),i.hemi[x]=O,x++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=h;const N=i.hash;(N.sunLength!==p||N.directionalLength!==v||N.pointLength!==d||N.spotLength!==g||N.rectAreaLength!==M||N.hemiLength!==x||N.numSunShadows!==m||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==_||N.numSpotMaps!==S||N.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=M,i.point.length=d,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,N.sunLength=p,N.directionalLength=v,N.pointLength=d,N.spotLength=g,N.rectAreaLength=M,N.hemiLength=x,N.numSunShadows=m,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=_,N.numSpotMaps=S,N.numLightProbes=R,i.version=Y2++)}function l(u,c){let f=0,h=0,p=0,m=0,y=0,v=0;const d=c.matrixWorldInverse;for(let g=0,M=u.length;g<M;g++){const x=u[g];if(x.isSunLight){const w=i.sun[f];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(d),f++}else if(x.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),h++}else if(x.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),m++}else if(x.isRectAreaLight){const w=i.rectArea[y];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Ag(t){const e=new $2(t),n=[],i=[],r=[];function s(f){c.camera=f,n.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):n.push(f)}function a(f){i.push(f)}function l(){e.setup(n),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function u(f){e.setupView(n,f)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function K2(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Ag(t),e.set(r,[a])):s>=o.length?(a=new Ag(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Q2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],j2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],bg=new nt,Jo=new D,Ih=new D;function eb(t,e,n){let i=new Xa;const r=new Te,s=new Te,o=new Ft,a=new fw,l=new dw,u={},c=n.maxTextureSize,f={[ys]:An,[An]:ys,[rn]:rn},h=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Z2,fragmentShader:J2}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new wt;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Mt(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let d=this.type;this.render=function(E,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===sx&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mu);const C=t.getRenderTarget(),R=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),U=t.state;U.setBlending(ps),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const W=d!==this.type;W&&_.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(I=>I.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,I=E.length;b<I;b++){const k=E[b],P=k.shadow;if(P===void 0){Xe("WebGLShadowMap:",k,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);const F=P.getFrameExtents();r.multiply(F),s.copy(P.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/F.x),r.x=s.x*F.x,P.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/F.y),r.y=s.y*F.y,P.mapSize.y=s.y));const O=t.state.buffers.depth.getReversed();if(P.camera._reversedDepth=O,P.map===null||W===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===oa){if(k.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Fn(r.x,r.y,{format:Ms,type:Un,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),P.map.texture.name=k.name+".shadowMap",P.map.depthTexture=new To(r.x,r.y,bi),P.map.depthTexture.name=k.name+".shadowMapDepth",P.map.depthTexture.format=Wr,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=cn,P.map.depthTexture.magFilter=cn}else k.isPointLight?(P.map=new Jp(r.x),P.map.depthTexture=new bx(r.x,Vi)):(P.map=new Fn(r.x,r.y),P.map.depthTexture=new To(r.x,r.y,Vi)),P.map.depthTexture.name=k.name+".shadowMap",P.map.depthTexture.format=Wr,this.type===Mu?(P.map.depthTexture.compareFunction=O?gx:mx,P.map.depthTexture.minFilter=Tn,P.map.depthTexture.magFilter=Tn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=cn,P.map.depthTexture.magFilter=cn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==r.x||P.map.height!==r.y)&&P.map.setSize(r.x,r.y);const G=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();k.isPointLight!==!0&&P.updateMatrices(k,S);const q=P.camera.layers.mask&4294967294?P.camera.layers:S.layers;for(let le=0;le<G;le++){const ie=P.getCamera(le);if(k.isPointLight){const V=P.camera,ne=P.matrix,se=k.distance||V.far;se!==V.far&&(V.far=se,V.updateProjectionMatrix()),Jo.setFromMatrixPosition(k.matrixWorld),V.position.copy(Jo),Ih.copy(V.position),Ih.add(Q2[le]),V.up.copy(j2[le]),V.lookAt(Ih),V.updateMatrixWorld(),ne.makeTranslation(-Jo.x,-Jo.y,-Jo.z),bg.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),P._frustum.setFromProjectionMatrix(bg,V.coordinateSystem,V.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)t.setRenderTarget(P.map,le),t.clear();else{le===0&&(t.setRenderTarget(P.map),t.clear());const V=P.getViewport(le);o.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),U.viewport(o)}i=P.getFrustum(le),x(_,S,ie,k,q,this.type)}P.isPointLightShadow!==!0&&this.type===oa&&g(P,S),P.needsUpdate=!1}d=this.type,v.needsUpdate=!1,t.setRenderTarget(C,R,N)};function g(E,_){const S=e.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Fn(r.x,r.y,{format:Ms,type:Un}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,S,h,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,S,p,y,null)}function M(E,_,S,C){let R=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:a,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=R.uuid,W=_.uuid;let b=u[U];b===void 0&&(b={},u[U]=b);let I=b[W];I===void 0&&(I=R.clone(),b[W]=I,_.addEventListener("dispose",w)),R=I}if(R.visible=_.visible,R.wireframe=_.wireframe,C===oa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=t.properties.get(R);U.light=S}return R}function x(E,_,S,C,R,N){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===oa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const b=e.update(E),I=E.material;if(Array.isArray(I)){const k=b.groups;for(let P=0,F=k.length;P<F;P++){const O=k[P],G=I[O.materialIndex];if(G&&G.visible){const q=M(E,G,C,N);E.onBeforeShadow(t,E,_,S,b,q,O),t.renderBufferDirect(S,null,b,q,E,O),E.onAfterShadow(t,E,_,S,b,q,O)}}}else if(I.visible){const k=M(E,I,C,N);E.onBeforeShadow(t,E,_,S,b,k,null),t.renderBufferDirect(S,null,b,k,E,null),E.onAfterShadow(t,E,_,S,b,k,null)}}const W=E.children;for(let b=0,I=W.length;b<I;b++)x(W[b],_,S,C,R,N)}function w(E){E.target.removeEventListener("dispose",w);for(const S in u){const C=u[S],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function tb(t,e){function n(){let B=!1;const re=new Ft;let ee=null;const me=new Ft(0,0,0,0);return{setMask:function(pe){ee!==pe&&!B&&(t.colorMask(pe,pe,pe,pe),ee=pe)},setLocked:function(pe){B=pe},setClear:function(pe,H,Q,ue,$){$===!0&&(pe*=ue,H*=ue,Q*=ue),re.set(pe,H,Q,ue),me.equals(re)===!1&&(t.clearColor(pe,H,Q,ue),me.copy(re))},reset:function(){B=!1,ee=null,me.set(-1,0,0,0)}}}function i(){let B=!1,re=!1,ee=null,me=null,pe=null;return{setReversed:function(H){if(re!==H){const Q=e.get("EXT_clip_control");H?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),re=H;const ue=pe;pe=null,this.setClear(ue)}},getReversed:function(){return re},setTest:function(H){H?fe(t.DEPTH_TEST):Se(t.DEPTH_TEST)},setMask:function(H){ee!==H&&!B&&(t.depthMask(H),ee=H)},setFunc:function(H){if(re&&(H=_1[H]),me!==H){switch(H){case kf:t.depthFunc(t.NEVER);break;case Bf:t.depthFunc(t.ALWAYS);break;case zf:t.depthFunc(t.LESS);break;case za:t.depthFunc(t.LEQUAL);break;case Hf:t.depthFunc(t.EQUAL);break;case Gf:t.depthFunc(t.GEQUAL);break;case Vf:t.depthFunc(t.GREATER);break;case Wf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}me=H}},setLocked:function(H){B=H},setClear:function(H){pe!==H&&(pe=H,re&&(H=1-H),t.clearDepth(H))},reset:function(){B=!1,ee=null,me=null,pe=null,re=!1}}}function r(){let B=!1,re=null,ee=null,me=null,pe=null,H=null,Q=null,ue=null,$=null;return{setTest:function(de){B||(de?fe(t.STENCIL_TEST):Se(t.STENCIL_TEST))},setMask:function(de){re!==de&&!B&&(t.stencilMask(de),re=de)},setFunc:function(de,Ce,ge){(ee!==de||me!==Ce||pe!==ge)&&(t.stencilFunc(de,Ce,ge),ee=de,me=Ce,pe=ge)},setOp:function(de,Ce,ge){(H!==de||Q!==Ce||ue!==ge)&&(t.stencilOp(de,Ce,ge),H=de,Q=Ce,ue=ge)},setLocked:function(de){B=de},setClear:function(de){$!==de&&(t.clearStencil(de),$=de)},reset:function(){B=!1,re=null,ee=null,me=null,pe=null,H=null,Q=null,ue=null,$=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let c={},f={},h={},p=new WeakMap,m=[],y=null,v=!1,d=null,g=null,M=null,x=null,w=null,E=null,_=null,S=new Ne(0,0,0),C=0,R=!1,N=null,U=null,W=null,b=null,I=null;const k=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,F=0;const O=t.getParameter(t.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=F>=2);let G=null,q={};const le=t.getParameter(t.SCISSOR_BOX),ie=t.getParameter(t.VIEWPORT),V=new Ft().fromArray(le),ne=new Ft().fromArray(ie);function se(B,re,ee,me){const pe=new Uint8Array(4),H=t.createTexture();t.bindTexture(B,H),t.texParameteri(B,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(B,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Q=0;Q<ee;Q++)B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,me,0,t.RGBA,t.UNSIGNED_BYTE,pe):t.texImage2D(re+Q,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,pe);return H}const oe={};oe[t.TEXTURE_2D]=se(t.TEXTURE_2D,t.TEXTURE_2D,1),oe[t.TEXTURE_CUBE_MAP]=se(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[t.TEXTURE_2D_ARRAY]=se(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),oe[t.TEXTURE_3D]=se(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(t.DEPTH_TEST),o.setFunc(za),ze(!1),rt(A0),fe(t.CULL_FACE),mt(ps);function fe(B){c[B]!==!0&&(t.enable(B),c[B]=!0)}function Se(B){c[B]!==!1&&(t.disable(B),c[B]=!1)}function Ye(B,re){return h[B]!==re?(t.bindFramebuffer(B,re),h[B]=re,B===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=re),B===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=re),!0):!1}function we(B,re){let ee=m,me=!1;if(B){ee=p.get(re),ee===void 0&&(ee=[],p.set(re,ee));const pe=B.textures;if(ee.length!==pe.length||ee[0]!==t.COLOR_ATTACHMENT0){for(let H=0,Q=pe.length;H<Q;H++)ee[H]=t.COLOR_ATTACHMENT0+H;ee.length=pe.length,me=!0}}else ee[0]!==t.BACK&&(ee[0]=t.BACK,me=!0);me&&t.drawBuffers(ee)}function We(B){return y!==B?(t.useProgram(B),y=B,!0):!1}const Ie={[Xs]:t.FUNC_ADD,[BS]:t.FUNC_SUBTRACT,[zS]:t.FUNC_REVERSE_SUBTRACT};Ie[HS]=t.MIN,Ie[GS]=t.MAX;const Ge={[VS]:t.ZERO,[WS]:t.ONE,[XS]:t.SRC_COLOR,[ox]:t.SRC_ALPHA,[JS]:t.SRC_ALPHA_SATURATE,[KS]:t.DST_COLOR,[qS]:t.DST_ALPHA,[YS]:t.ONE_MINUS_SRC_COLOR,[ax]:t.ONE_MINUS_SRC_ALPHA,[ZS]:t.ONE_MINUS_DST_COLOR,[$S]:t.ONE_MINUS_DST_ALPHA,[QS]:t.CONSTANT_COLOR,[jS]:t.ONE_MINUS_CONSTANT_COLOR,[e1]:t.CONSTANT_ALPHA,[t1]:t.ONE_MINUS_CONSTANT_ALPHA};function mt(B,re,ee,me,pe,H,Q,ue,$,de){if(B===ps){v===!0&&(Se(t.BLEND),v=!1);return}if(v===!1&&(fe(t.BLEND),v=!0),B!==kS){if(B!==d||de!==R){if((g!==Xs||w!==Xs)&&(t.blendEquation(t.FUNC_ADD),g=Xs,w=Xs),de)switch(B){case xa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qu:t.blendFunc(t.ONE,t.ONE);break;case b0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case R0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:pt("WebGLState: Invalid blending: ",B);break}else switch(B){case xa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case b0:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case R0:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",B);break}M=null,x=null,E=null,_=null,S.set(0,0,0),C=0,d=B,R=de}return}pe=pe||re,H=H||ee,Q=Q||me,(re!==g||pe!==w)&&(t.blendEquationSeparate(Ie[re],Ie[pe]),g=re,w=pe),(ee!==M||me!==x||H!==E||Q!==_)&&(t.blendFuncSeparate(Ge[ee],Ge[me],Ge[H],Ge[Q]),M=ee,x=me,E=H,_=Q),(ue.equals(S)===!1||$!==C)&&(t.blendColor(ue.r,ue.g,ue.b,$),S.copy(ue),C=$),d=B,R=!1}function yt(B,re){B.side===rn?Se(t.CULL_FACE):fe(t.CULL_FACE);let ee=B.side===An;re&&(ee=!ee),ze(ee),B.blending===xa&&B.transparent===!1?mt(ps):mt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const me=B.stencilWrite;a.setTest(me),me&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),gt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?fe(t.SAMPLE_ALPHA_TO_COVERAGE):Se(t.SAMPLE_ALPHA_TO_COVERAGE)}function ze(B){N!==B&&(B?t.frontFace(t.CW):t.frontFace(t.CCW),N=B)}function rt(B){B!==FS?(fe(t.CULL_FACE),B!==U&&(B===A0?t.cullFace(t.BACK):B===OS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Se(t.CULL_FACE),U=B}function Ct(B){B!==W&&(P&&t.lineWidth(B),W=B)}function gt(B,re,ee){B?(fe(t.POLYGON_OFFSET_FILL),(b!==re||I!==ee)&&(b=re,I=ee,o.getReversed()&&(re=-re,ee=-ee),t.polygonOffset(re,ee))):Se(t.POLYGON_OFFSET_FILL)}function Pt(B){B?fe(t.SCISSOR_TEST):Se(t.SCISSOR_TEST)}function Et(B){B===void 0&&(B=t.TEXTURE0+k-1),G!==B&&(t.activeTexture(B),G=B)}function Lt(B,re,ee){ee===void 0&&(G===null?ee=t.TEXTURE0+k-1:ee=G);let me=q[ee];me===void 0&&(me={type:void 0,texture:void 0},q[ee]=me),(me.type!==B||me.texture!==re)&&(G!==ee&&(t.activeTexture(ee),G=ee),t.bindTexture(B,re||oe[B]),me.type=B,me.texture=re)}function Y(){const B=q[G];B!==void 0&&B.type!==void 0&&(t.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ut(){try{t.compressedTexImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function Ze(){try{t.compressedTexImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function je(){try{t.texSubImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function xe(){try{t.texSubImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function ft(){try{t.compressedTexSubImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function Le(){try{t.compressedTexSubImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function Be(){try{t.texStorage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function L(){try{t.texStorage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function T(){try{t.texImage2D(...arguments)}catch(B){pt("WebGLState:",B)}}function Z(){try{t.texImage3D(...arguments)}catch(B){pt("WebGLState:",B)}}function he(B){return f[B]!==void 0?f[B]:t.getParameter(B)}function ae(B,re){f[B]!==re&&(t.pixelStorei(B,re),f[B]=re)}function _e(B){V.equals(B)===!1&&(t.scissor(B.x,B.y,B.z,B.w),V.copy(B))}function ye(B){ne.equals(B)===!1&&(t.viewport(B.x,B.y,B.z,B.w),ne.copy(B))}function z(B,re){let ee=u.get(re);ee===void 0&&(ee=new WeakMap,u.set(re,ee));let me=ee.get(B);me===void 0&&(me=t.getUniformBlockIndex(re,B.name),t.uniformBlockBinding(re,me,me),ee.set(B,me))}function K(B,re,ee){const pe=u.get(re).get(B);l[pe]!==ee&&(t.bindBufferBase(t.UNIFORM_BUFFER,pe,ee),l[pe]=ee)}function ce(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},f={},G=null,q={},h={},l={},p=new WeakMap,m=[],y=null,v=!1,d=null,g=null,M=null,x=null,w=null,E=null,_=null,S=new Ne(0,0,0),C=0,R=!1,N=null,U=null,W=null,b=null,I=null,V.set(0,0,t.canvas.width,t.canvas.height),ne.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:Se,bindFramebuffer:Ye,drawBuffers:we,useProgram:We,setBlending:mt,setMaterial:yt,setFlipSided:ze,setCullFace:rt,setLineWidth:Ct,setPolygonOffset:gt,setScissorTest:Pt,activeTexture:Et,bindTexture:Lt,unbindTexture:Y,compressedTexImage2D:ut,compressedTexImage3D:Ze,texImage2D:T,texImage3D:Z,pixelStorei:ae,getParameter:he,updateUBOMapping:z,uniformBlockBinding:K,texStorage2D:Be,texStorage3D:L,texSubImage2D:je,texSubImage3D:xe,compressedTexSubImage2D:ft,compressedTexSubImage3D:Le,scissor:_e,viewport:ye,reset:ce}}function nb(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Te,c=new WeakMap,f=new Set;let h;const p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,T){return v?new OffscreenCanvas(L,T):ic("canvas")}function g(L,T,Z){let he=1;const ae=Be(L);if((ae.width>Z||ae.height>Z)&&(he=Z/Math.max(ae.width,ae.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const _e=Math.floor(he*ae.width),ye=Math.floor(he*ae.height);h===void 0&&(h=d(_e,ye));const z=T?d(_e,ye):h;return z.width=_e,z.height=ye,z.getContext("2d").drawImage(L,0,0,_e,ye),Xe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+_e+"x"+ye+")."),z}else return"data"in L&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function M(L){return L.generateMipmaps}function x(L){t.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(L,T,Z,he,ae,_e=!1){if(L!==null){if(t[L]!==void 0)return t[L];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ye;he&&(ye=e.get("EXT_texture_norm16"),ye||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=T;if(T===t.RED&&(Z===t.FLOAT&&(z=t.R32F),Z===t.HALF_FLOAT&&(z=t.R16F),Z===t.UNSIGNED_BYTE&&(z=t.R8),Z===t.UNSIGNED_SHORT&&ye&&(z=ye.R16_EXT),Z===t.SHORT&&ye&&(z=ye.R16_SNORM_EXT)),T===t.RED_INTEGER&&(Z===t.UNSIGNED_BYTE&&(z=t.R8UI),Z===t.UNSIGNED_SHORT&&(z=t.R16UI),Z===t.UNSIGNED_INT&&(z=t.R32UI),Z===t.BYTE&&(z=t.R8I),Z===t.SHORT&&(z=t.R16I),Z===t.INT&&(z=t.R32I)),T===t.RG&&(Z===t.FLOAT&&(z=t.RG32F),Z===t.HALF_FLOAT&&(z=t.RG16F),Z===t.UNSIGNED_BYTE&&(z=t.RG8),Z===t.UNSIGNED_SHORT&&ye&&(z=ye.RG16_EXT),Z===t.SHORT&&ye&&(z=ye.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(Z===t.UNSIGNED_BYTE&&(z=t.RG8UI),Z===t.UNSIGNED_SHORT&&(z=t.RG16UI),Z===t.UNSIGNED_INT&&(z=t.RG32UI),Z===t.BYTE&&(z=t.RG8I),Z===t.SHORT&&(z=t.RG16I),Z===t.INT&&(z=t.RG32I)),T===t.RGB_INTEGER&&(Z===t.UNSIGNED_BYTE&&(z=t.RGB8UI),Z===t.UNSIGNED_SHORT&&(z=t.RGB16UI),Z===t.UNSIGNED_INT&&(z=t.RGB32UI),Z===t.BYTE&&(z=t.RGB8I),Z===t.SHORT&&(z=t.RGB16I),Z===t.INT&&(z=t.RGB32I)),T===t.RGBA_INTEGER&&(Z===t.UNSIGNED_BYTE&&(z=t.RGBA8UI),Z===t.UNSIGNED_SHORT&&(z=t.RGBA16UI),Z===t.UNSIGNED_INT&&(z=t.RGBA32UI),Z===t.BYTE&&(z=t.RGBA8I),Z===t.SHORT&&(z=t.RGBA16I),Z===t.INT&&(z=t.RGBA32I)),T===t.RGB&&(Z===t.UNSIGNED_SHORT&&ye&&(z=ye.RGB16_EXT),Z===t.SHORT&&ye&&(z=ye.RGB16_SNORM_EXT),Z===t.UNSIGNED_INT_5_9_9_9_REV&&(z=t.RGB9_E5),Z===t.UNSIGNED_INT_10F_11F_11F_REV&&(z=t.R11F_G11F_B10F)),T===t.RGBA){const K=_e?nc:at.getTransfer(ae);Z===t.FLOAT&&(z=t.RGBA32F),Z===t.HALF_FLOAT&&(z=t.RGBA16F),Z===t.UNSIGNED_BYTE&&(z=K===vt?t.SRGB8_ALPHA8:t.RGBA8),Z===t.UNSIGNED_SHORT&&ye&&(z=ye.RGBA16_EXT),Z===t.SHORT&&ye&&(z=ye.RGBA16_SNORM_EXT),Z===t.UNSIGNED_SHORT_4_4_4_4&&(z=t.RGBA4),Z===t.UNSIGNED_SHORT_5_5_5_1&&(z=t.RGB5_A1)}return(z===t.R16F||z===t.R32F||z===t.RG16F||z===t.RG32F||z===t.RGBA16F||z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function _(L,T){let Z;return L?T===null||T===Vi||T===So?Z=t.DEPTH24_STENCIL8:T===bi?Z=t.DEPTH32F_STENCIL8:T===Va&&(Z=t.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===So?Z=t.DEPTH_COMPONENT24:T===bi?Z=t.DEPTH_COMPONENT32F:T===Va&&(Z=t.DEPTH_COMPONENT16),Z}function S(L,T){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==cn&&L.minFilter!==Tn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){const T=new WeakRef(L);i.get(L).__ref=T,m.add(T),y.register(L,T,T)}function R(L){const T=i.get(L).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function N(L){W(L.target)}function U(L){b(L.target)}function W(L){L.removeEventListener("dispose",N),R(L),k(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&f.delete(L)}function b(L){L.removeEventListener("dispose",U),R(L),F(L)}function I(){for(const L of m){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?b(T):W(T))}m.clear(),f.clear()}function k(L){const T=i.get(L);if(T.__webglInit===void 0)return;const Z=L.source,he=p.get(Z);if(he){const ae=he[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&P(L),Object.keys(he).length===0&&p.delete(Z)}i.remove(L)}function P(L){const T=i.get(L);t.deleteTexture(T.__webglTexture);const Z=L.source,he=p.get(Z);delete he[T.__cacheKey],o.memory.textures--}function F(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=L.depthTexture;if(Z&&Z.renderTarget===L&&W(Z),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let _e=0;_e<T.__webglFramebuffer[ae].length;_e++)t.deleteFramebuffer(T.__webglFramebuffer[ae][_e]);else t.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)t.deleteFramebuffer(T.__webglFramebuffer[ae]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const he=L.textures;for(let ae=0,_e=he.length;ae<_e;ae++){const ye=i.get(he[ae]);ye.__webglTexture&&(t.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(he[ae])}i.remove(L)}let O=0;function G(){O=0}function q(){return O}function le(L){O=L}function ie(){const L=O;return L>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,L}function V(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ne(L,T){const Z=i.get(L);if(L.isVideoTexture&&ft(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){const he=L.image;if(he===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(Z,L,T);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+T)}function se(L,T){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){yt(Z,L,T);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+T)}function oe(L,T){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){yt(Z,L,T);return}n.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+T)}function fe(L,T){const Z=i.get(L);if(L.version>0&&Z.__version!==L.version){ze(Z,L,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+T)}const Se={[Ga]:t.REPEAT,[nr]:t.CLAMP_TO_EDGE,[Xf]:t.MIRRORED_REPEAT},Ye={[cn]:t.NEAREST,[r1]:t.NEAREST_MIPMAP_NEAREST,[wl]:t.NEAREST_MIPMAP_LINEAR,[Tn]:t.LINEAR,[rh]:t.LINEAR_MIPMAP_NEAREST,[Pr]:t.LINEAR_MIPMAP_LINEAR},we={[l1]:t.NEVER,[vx]:t.ALWAYS,[u1]:t.LESS,[mx]:t.LEQUAL,[c1]:t.EQUAL,[gx]:t.GEQUAL,[h1]:t.GREATER,[f1]:t.NOTEQUAL};function We(L,T){if(T.type===bi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Tn||T.magFilter===rh||T.magFilter===wl||T.magFilter===Pr||T.minFilter===Tn||T.minFilter===rh||T.minFilter===wl||T.minFilter===Pr)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,Se[T.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Se[T.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Se[T.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,Ye[T.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,Ye[T.minFilter]),T.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,we[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==wl&&T.minFilter!==Pr||T.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ie(L,T){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",N),C(T));const he=T.source;let ae=p.get(he);ae===void 0&&(ae={},p.set(he,ae));const _e=V(T);if(_e!==L.__cacheKey){ae[_e]===void 0&&(ae[_e]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ae[_e].usedTimes++;const ye=ae[L.__cacheKey];ye!==void 0&&(ae[L.__cacheKey].usedTimes--,ye.usedTimes===0&&P(T)),L.__cacheKey=_e,L.__webglTexture=ae[_e].texture}return Z}function Ge(L,T,Z){return Math.floor(Math.floor(L/Z)/T)}function mt(L,T,Z,he){const _e=L.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,Z,he,T.data);else{_e.sort((B,re)=>B.start-re.start);let ye=0;for(let B=1;B<_e.length;B++){const re=_e[ye],ee=_e[B],me=re.start+re.count,pe=Ge(ee.start,T.width,4),H=Ge(re.start,T.width,4);ee.start<=me+1&&pe===H&&Ge(ee.start+ee.count-1,T.width,4)===pe?re.count=Math.max(re.count,ee.start+ee.count-re.start):(++ye,_e[ye]=ee)}_e.length=ye+1;const z=n.getParameter(t.UNPACK_ROW_LENGTH),K=n.getParameter(t.UNPACK_SKIP_PIXELS),ce=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let B=0,re=_e.length;B<re;B++){const ee=_e[B],me=Math.floor(ee.start/4),pe=Math.ceil(ee.count/4),H=me%T.width,Q=Math.floor(me/T.width),ue=pe,$=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,H),n.pixelStorei(t.UNPACK_SKIP_ROWS,Q),n.texSubImage2D(t.TEXTURE_2D,0,H,Q,ue,$,Z,he,T.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,K),n.pixelStorei(t.UNPACK_SKIP_ROWS,ce)}}function yt(L,T,Z){let he=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=t.TEXTURE_3D);const ae=Ie(L,T),_e=T.source;n.bindTexture(he,L.__webglTexture,t.TEXTURE0+Z);const ye=i.get(_e);if(_e.version!==ye.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const $=at.getPrimaries(at.workingColorSpace),de=T.colorSpace===Ar?null:at.getPrimaries(T.colorSpace),Ce=T.colorSpace===Ar||$===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let K=g(T.image,!1,r.maxTextureSize);K=Le(T,K);const ce=s.convert(T.format,T.colorSpace),B=s.convert(T.type);let re=E(T.internalFormat,ce,B,T.normalized,T.colorSpace,T.isVideoTexture);We(he,T);let ee;const me=T.mipmaps,pe=T.isVideoTexture!==!0,H=ye.__version===void 0||ae===!0,Q=_e.dataReady,ue=S(T,K);if(T.isDepthTexture)re=_(T.format===Lr,T.type),H&&(pe?n.texStorage2D(t.TEXTURE_2D,1,re,K.width,K.height):n.texImage2D(t.TEXTURE_2D,0,re,K.width,K.height,0,ce,B,null));else if(T.isDataTexture)if(me.length>0){pe&&H&&n.texStorage2D(t.TEXTURE_2D,ue,re,me[0].width,me[0].height);for(let $=0,de=me.length;$<de;$++)ee=me[$],pe?Q&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ee.width,ee.height,ce,B,ee.data):n.texImage2D(t.TEXTURE_2D,$,re,ee.width,ee.height,0,ce,B,ee.data);T.generateMipmaps=!1}else pe?(H&&n.texStorage2D(t.TEXTURE_2D,ue,re,K.width,K.height),Q&&mt(T,K,ce,B)):n.texImage2D(t.TEXTURE_2D,0,re,K.width,K.height,0,ce,B,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pe&&H&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,re,me[0].width,me[0].height,K.depth);for(let $=0,de=me.length;$<de;$++)if(ee=me[$],T.format!==Ri)if(ce!==null)if(pe){if(Q)if(T.layerUpdates.size>0){const Ce=og(ee.width,ee.height,T.format,T.type);for(const ge of T.layerUpdates){const $e=ee.data.subarray(ge*Ce/ee.data.BYTES_PER_ELEMENT,(ge+1)*Ce/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,ge,ee.width,ee.height,1,ce,$e)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,ee.width,ee.height,K.depth,ce,ee.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,$,re,ee.width,ee.height,K.depth,0,ee.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Q&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,ee.width,ee.height,K.depth,ce,B,ee.data):n.texImage3D(t.TEXTURE_2D_ARRAY,$,re,ee.width,ee.height,K.depth,0,ce,B,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pe&&H&&n.texStorage2D(t.TEXTURE_2D,ue,re,me[0].width,me[0].height);for(let $=0,de=me.length;$<de;$++)ee=me[$],T.format!==Ri?ce!==null?pe?Q&&n.compressedTexSubImage2D(t.TEXTURE_2D,$,0,0,ee.width,ee.height,ce,ee.data):n.compressedTexImage2D(t.TEXTURE_2D,$,re,ee.width,ee.height,0,ee.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Q&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ee.width,ee.height,ce,B,ee.data):n.texImage2D(t.TEXTURE_2D,$,re,ee.width,ee.height,0,ce,B,ee.data)}else if(T.isDataArrayTexture)if(pe){if(H&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,re,K.width,K.height,K.depth),Q)if(T.layerUpdates.size>0){const $=og(K.width,K.height,T.format,T.type);for(const de of T.layerUpdates){const Ce=K.data.subarray(de*$/K.data.BYTES_PER_ELEMENT,(de+1)*$/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,de,K.width,K.height,1,ce,B,Ce)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ce,B,K.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,re,K.width,K.height,K.depth,0,ce,B,K.data);else if(T.isData3DTexture)pe?(H&&n.texStorage3D(t.TEXTURE_3D,ue,re,K.width,K.height,K.depth),Q&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ce,B,K.data)):n.texImage3D(t.TEXTURE_3D,0,re,K.width,K.height,K.depth,0,ce,B,K.data);else if(T.isFramebufferTexture){if(H)if(pe)n.texStorage2D(t.TEXTURE_2D,ue,re,K.width,K.height);else{let $=K.width,de=K.height;for(let Ce=0;Ce<ue;Ce++)n.texImage2D(t.TEXTURE_2D,Ce,re,$,de,0,ce,B,null),$>>=1,de>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const $=t.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),K.parentNode!==$){$.appendChild(K),f.add(T),$.onpaint=de=>{const Ce=de.changedElements;for(const ge of f)Ce.includes(ge.image)&&(ge.needsUpdate=!0)},$.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,K);else{const Ce=t.RGBA,ge=t.RGBA,$e=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ce,ge,$e,K)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(me.length>0){if(pe&&H){const $=Be(me[0]);n.texStorage2D(t.TEXTURE_2D,ue,re,$.width,$.height)}for(let $=0,de=me.length;$<de;$++)ee=me[$],pe?Q&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ce,B,ee):n.texImage2D(t.TEXTURE_2D,$,re,ce,B,ee);T.generateMipmaps=!1}else if(pe){if(H){const $=Be(K);n.texStorage2D(t.TEXTURE_2D,ue,re,$.width,$.height)}Q&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ce,B,K)}else n.texImage2D(t.TEXTURE_2D,0,re,ce,B,K);M(T)&&T.mipmapsAutoUpdate===!0&&x(he),ye.__version=_e.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ze(L,T,Z){if(T.image.length!==6)return;const he=Ie(L,T),ae=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+Z);const _e=i.get(ae);if(ae.version!==_e.__version||he===!0){n.activeTexture(t.TEXTURE0+Z);const ye=at.getPrimaries(at.workingColorSpace),z=T.colorSpace===Ar?null:at.getPrimaries(T.colorSpace),K=T.colorSpace===Ar||ye===z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ce=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,re=[];for(let ge=0;ge<6;ge++)!ce&&!B?re[ge]=g(T.image[ge],!0,r.maxCubemapSize):re[ge]=B?T.image[ge].image:T.image[ge],re[ge]=Le(T,re[ge]);const ee=re[0],me=s.convert(T.format,T.colorSpace),pe=s.convert(T.type);let H=E(T.internalFormat,me,pe,T.normalized,T.colorSpace);const Q=T.isVideoTexture!==!0,ue=_e.__version===void 0||he===!0,$=ae.dataReady;let de=S(T,ee);We(t.TEXTURE_CUBE_MAP,T);let Ce;if(T.isDepthTexture){if(H=_(T.format===Lr,T.type),ue)if(Q)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,H,ee.width,ee.height);else for(let ge=0;ge<6;ge++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,H,ee.width,ee.height,0,me,pe,null)}else if(ce){Q&&ue&&n.texStorage2D(t.TEXTURE_CUBE_MAP,de,H,ee.width,ee.height);for(let ge=0;ge<6;ge++){Ce=re[ge].mipmaps;for(let $e=0;$e<Ce.length;$e++){const _t=Ce[$e];T.format!==Ri?me!==null?Q?$&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,0,0,_t.width,_t.height,me,_t.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,H,_t.width,_t.height,0,_t.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,0,0,_t.width,_t.height,me,pe,_t.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,H,_t.width,_t.height,0,me,pe,_t.data)}}}else{if(Ce=T.mipmaps,Q&&ue){Ce.length>0&&de++;const ge=Be(re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,de,H,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(B){Q?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,re[ge].width,re[ge].height,me,pe,re[ge].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,H,re[ge].width,re[ge].height,0,me,pe,re[ge].data);for(let $e=0;$e<Ce.length;$e++){const Me=Ce[$e].image[ge].image;Q?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,0,0,Me.width,Me.height,me,pe,Me.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,H,Me.width,Me.height,0,me,pe,Me.data)}}else{Q?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,me,pe,re[ge]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,H,me,pe,re[ge]);for(let $e=0;$e<Ce.length;$e++){const _t=Ce[$e];Q?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,0,0,me,pe,_t.image[ge]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,H,me,pe,_t.image[ge])}}}M(T)&&T.mipmapsAutoUpdate===!0&&x(t.TEXTURE_CUBE_MAP),_e.__version=ae.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function rt(L,T,Z,he,ae,_e){const ye=s.convert(Z.format,Z.colorSpace),z=s.convert(Z.type),K=E(Z.internalFormat,ye,z,Z.normalized,Z.colorSpace),ce=i.get(T),B=i.get(Z);if(B.__renderTarget=T,!ce.__hasExternalTextures){const re=Math.max(1,T.width>>_e),ee=Math.max(1,T.height>>_e);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,_e,K,re,ee,T.depth,0,ye,z,null):n.texImage2D(ae,_e,K,re,ee,0,ye,z,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,ae,B.__webglTexture,0,je(T)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,he,ae,B.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ct(L,T,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,L),T.depthBuffer){const he=T.depthTexture,ae=he&&he.isDepthTexture?he.type:null,_e=_(T.stencilBuffer,ae),ye=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,je(T),_e,T.width,T.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,je(T),_e,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,_e,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,L)}else{const he=T.textures;for(let ae=0;ae<he.length;ae++){const _e=he[ae],ye=s.convert(_e.format,_e.colorSpace),z=s.convert(_e.type),K=E(_e.internalFormat,ye,z,_e.normalized,_e.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,je(T),K,T.width,T.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,je(T),K,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,K,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function gt(L,T,Z){const he=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(T.depthTexture);ae.__renderTarget=T;const _e=he?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),he?fe(T.depthTexture,0):ne(T.depthTexture,0);const ye=ae.__webglTexture,z=je(T),K=he?t.TEXTURE_CUBE_MAP_POSITIVE_X+Z:t.TEXTURE_2D,ce=T.depthTexture.format===Lr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Wr)xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,K,ye,0,z):t.framebufferTexture2D(t.FRAMEBUFFER,ce,K,ye,0);else if(T.depthTexture.format===Lr)xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,K,ye,0,z):t.framebufferTexture2D(t.FRAMEBUFFER,ce,K,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(L){const T=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const he=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=he}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let he=0;he<6;he++)gt(T.__webglFramebuffer[he],L,he);else L.texture.mipmaps.length>0?gt(T.__webglFramebuffer[0],L,0):gt(T.__webglFramebuffer,L,0);else if(Z){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=t.createRenderbuffer(),Ct(T.__webglDepthbuffer[he],L,!1);else{const ae=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[he];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,_e)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Ct(T.__webglDepthbuffer,L,!1);else{const ae=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Et(L,T,Z){const he=i.get(L);T!==void 0&&rt(he.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Z!==void 0&&Pt(L)}function Lt(L){const T=L.texture,Z=i.get(L),he=i.get(T);L.addEventListener("dispose",U),C(L);const ae=L.textures,_e=L.isWebGLCubeRenderTarget===!0,ye=ae.length>1;if(ye||(he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture()),he.__version=T.version,o.memory.textures++),_e){Z.__webglFramebuffer=[];for(let z=0;z<6;z++)if(T.mipmaps.length>0){Z.__webglFramebuffer[z]=[];for(let K=0;K<T.mipmaps.length;K++)Z.__webglFramebuffer[z][K]=t.createFramebuffer()}else Z.__webglFramebuffer[z]=t.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let z=0;z<T.mipmaps.length;z++)Z.__webglFramebuffer[z]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(ye)for(let z=0,K=ae.length;z<K;z++){const ce=i.get(ae[z]);ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture(),o.memory.textures++)}if(L.samples>0&&xe(L)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let z=0;z<ae.length;z++){const K=ae[z];Z.__webglColorRenderbuffer[z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[z]);const ce=s.convert(K.format,K.colorSpace),B=s.convert(K.type),re=E(K.internalFormat,ce,B,K.normalized,K.colorSpace,L.isXRRenderTarget===!0),ee=je(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,ee,re,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+z,t.RENDERBUFFER,Z.__webglColorRenderbuffer[z])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=t.createRenderbuffer(),Ct(Z.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,he.__webglTexture),We(t.TEXTURE_CUBE_MAP,T);for(let z=0;z<6;z++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)rt(Z.__webglFramebuffer[z][K],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+z,K);else rt(Z.__webglFramebuffer[z],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);M(T)?x(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(ye){for(let z=0,K=ae.length;z<K;z++){const ce=ae[z],B=i.get(ce);let re=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,B.__webglTexture),We(re,ce),rt(Z.__webglFramebuffer,L,ce,t.COLOR_ATTACHMENT0+z,re,0),M(ce)&&x(re)}n.unbindTexture()}else{let z=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(z,he.__webglTexture),We(z,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)rt(Z.__webglFramebuffer[K],L,T,t.COLOR_ATTACHMENT0,z,K);else rt(Z.__webglFramebuffer,L,T,t.COLOR_ATTACHMENT0,z,0);M(T)?x(z):T.mipmaps.length>0&&t.texParameteri(z,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&Pt(L)}function Y(L){const T=L.textures;for(let Z=0,he=T.length;Z<he;Z++){const ae=T[Z];if(M(ae)&&ae.mipmapsAutoUpdate===!0){const _e=w(L),ye=i.get(ae).__webglTexture;n.bindTexture(_e,ye),x(_e),n.unbindTexture()}}}const ut=[];function Ze(L){if(L.samples>0){if(xe(L)===!1){const T=L.textures,Z=L.width,he=L.height;let ae=t.COLOR_BUFFER_BIT;const _e=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=i.get(L),z=T.length>1;if(z)for(let ce=0;ce<T.length;ce++)n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ye.__webglColorRenderbuffer[ce]);const B=i.get(T[ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,B,0)}t.blitFramebuffer(0,0,Z,he,0,0,Z,he,ae,t.NEAREST),l===!0&&(ut.length=0,ut.push(t.COLOR_ATTACHMENT0+ce),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ut.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ut))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),z)for(let ce=0;ce<T.length;ce++){n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,ye.__webglColorRenderbuffer[ce]);const B=i.get(T[ce]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,B,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function je(L){return Math.min(r.maxSamples,L.samples)}function xe(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(L){const T=o.render.frame;c.get(L)!==T&&(c.set(L,T),L.update())}function Le(L,T){const Z=L.colorSpace,he=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==tc&&Z!==Ar&&(at.getTransfer(Z)===vt?(he!==Ri||ae!==Hn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",Z)),T}function Be(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=ie,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=le,this.setTexture2D=ne,this.setTexture2DArray=se,this.setTexture3D=oe,this.setTextureCube=fe,this.rebindTextures=Et,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=xe,this.dispose=I}function ib(t,e){function n(i,r=Ar){let s;const o=at.getTransfer(r);if(i===Hn)return t.UNSIGNED_BYTE;if(i===Np)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ip)return t.UNSIGNED_SHORT_5_5_5_1;if(i===hx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===fx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===ux)return t.BYTE;if(i===cx)return t.SHORT;if(i===Va)return t.UNSIGNED_SHORT;if(i===Lp)return t.INT;if(i===Vi)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===Un)return t.HALF_FLOAT;if(i===dx)return t.ALPHA;if(i===px)return t.RGB;if(i===Ri)return t.RGBA;if(i===Wr)return t.DEPTH_COMPONENT;if(i===Lr)return t.DEPTH_STENCIL;if(i===Dp)return t.RED;if(i===Up)return t.RED_INTEGER;if(i===Ms)return t.RG;if(i===Fp)return t.RG_INTEGER;if(i===Op)return t.RGBA_INTEGER;if(i===Su||i===wu||i===Eu||i===Tu)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Su)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Su)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yf||i===qf||i===$f||i===Kf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Yf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$f)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zf||i===Jf||i===Qf||i===jf||i===ed||i===ju||i===td)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zf||i===Jf)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qf)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===jf)return s.COMPRESSED_R11_EAC;if(i===ed)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ju)return s.COMPRESSED_RG11_EAC;if(i===td)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nd||i===id||i===rd||i===sd||i===od||i===ad||i===ld||i===ud||i===cd||i===hd||i===fd||i===dd||i===pd||i===md)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===nd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===id)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===od)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ad)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ld)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ud)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===md)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gd||i===vd||i===_d)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===gd)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_d)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xd||i===yd||i===ec||i===Md)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===xd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Md)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ob{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Rx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new fn({vertexShader:rb,fragmentShader:sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mt(new Io(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ab extends As{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,f=null,h=null,p=null,m=null;const y=typeof XRWebGLBinding<"u",v=new ob,d={},g=n.getContextAttributes();let M=null,x=null;const w=[],E=[],_=new Te;let S=null,C=null;const R=new ci;R.viewport=new Ft;const N=new ci;N.viewport=new Ft;const U=[R,N],W=new vw;let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ne=w[V];return ne===void 0&&(ne=new dh,w[V]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(V){let ne=w[V];return ne===void 0&&(ne=new dh,w[V]=ne),ne.getGripSpace()},this.getHand=function(V){let ne=w[V];return ne===void 0&&(ne=new dh,w[V]=ne),ne.getHandSpace()};function k(V){const ne=E.indexOf(V.inputSource);if(ne===-1)return;const se=w[ne];se!==void 0&&(se.update(V.inputSource,V.frame,u||o),se.dispatchEvent({type:V.type,data:V.inputSource}))}function P(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",F);for(let V=0;V<w.length;V++){const ne=E[V];ne!==null&&(E[V]=null,w[V].disconnect(ne))}b=null,I=null,v.reset();for(const V in d)delete d[V];if(e.setRenderTarget(M),p=null,h=null,f=null,r=null,x=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){const V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(V){u=V},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",P),r.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,oe=null,fe=null;g.depth&&(fe=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,se=g.stencil?Lr:Wr,oe=g.stencil?So:Vi);const Se={colorFormat:n.RGBA8,depthFormat:fe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Se),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Fn(h.textureWidth,h.textureHeight,{format:Ri,type:Hn,depthTexture:new To(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(V){for(let ne=0;ne<V.removed.length;ne++){const se=V.removed[ne],oe=E.indexOf(se);oe>=0&&(E[oe]=null,w[oe].disconnect(se))}for(let ne=0;ne<V.added.length;ne++){const se=V.added[ne];let oe=E.indexOf(se);if(oe===-1){for(let Se=0;Se<w.length;Se++)if(Se>=E.length){E.push(se),oe=Se;break}else if(E[Se]===null){E[Se]=se,oe=Se;break}if(oe===-1)break}const fe=w[oe];fe&&fe.connect(se)}}function O(V,ne){ne===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ne.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let ne=V.near,se=V.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(se=v.depthFar)),W.near=N.near=R.near=ne,W.far=N.far=R.far=se,(b!==W.near||I!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),b=W.near,I=W.far),W.layers.mask=V.layers.mask|6,R.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;const oe=V.parent,fe=W.cameras;O(W,oe);for(let Se=0;Se<fe.length;Se++)O(fe[Se],oe);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),G(V,W,oe)};function G(V,ne,se){se===null?V.matrix.copy(ne.matrixWorld):(V.matrix.copy(se.matrixWorld),V.matrix.invert(),V.matrix.multiply(ne.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ne.projectionMatrix),V.projectionMatrixInverse.copy(ne.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Sd*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)},this.getCameraTexture=function(V){return d[V]};let q=null;function le(V,ne){if(c=ne.getViewerPose(u||o),m=ne,c!==null){const se=c.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let oe=!1;se.length!==W.cameras.length&&(W.cameras.length=0,oe=!0);for(let we=0;we<se.length;we++){const We=se[we];let Ie=null;if(p!==null)Ie=p.getViewport(We);else{const mt=f.getViewSubImage(h,We);Ie=mt.viewport,we===0&&(e.setRenderTargetTextures(x,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(x))}let Ge=U[we];Ge===void 0&&(Ge=new ci,Ge.layers.enable(we),Ge.viewport=new Ft,U[we]=Ge),Ge.matrix.fromArray(We.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(We.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),we===0&&(W.matrix.copy(Ge.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),oe===!0&&W.cameras.push(Ge)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();const we=f.getDepthInformation(se[0]);we&&we.isValid&&we.texture&&v.init(we,r.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let we=0;we<se.length;we++){const We=se[we].camera;if(We){let Ie=d[We];Ie||(Ie=new Rx,d[We]=Ie);const Ge=f.getCameraImage(We);Ie.sourceTexture=Ge}}}}for(let se=0;se<w.length;se++){const oe=E[se],fe=w[se];oe!==null&&fe!==void 0&&fe.update(oe,ne,u||o)}q&&q(V,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const ie=new Fx;ie.setAnimationLoop(le),this.setAnimationLoop=function(V){q=V},this.dispose=function(){}}}const lb=new nt,Yx=new qe;Yx.set(-1,0,0,0,1,0,0,0,1);function ub(t,e){function n(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Nx(t)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,M,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),c(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),h(v,d),d.isMeshPhysicalMaterial&&p(v,d,x)):d.isMeshMatcapMaterial?(s(v,d),m(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),y(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,M):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,n(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===An&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,n(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===An&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,n(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,n(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),M=g.envMap,x=g.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Yx),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,M){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=M*.5,d.map&&(v.map.value=d.map,n(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===An&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function y(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cb(t,e,n,i){let r={},s={};function o(g,M){const x=M.program;i.uniformBlockBinding(g,x,r[g.id])}function a(g,M){let x=r[g.id];x===void 0&&(m(g),x=l(g),r[g.id]=x,g.addEventListener("dispose",v));const w=M.program;i.updateUBOMapping(g,w);const E=e.render.frame;s[g.id]!==E&&(u(g),s[g.id]=E)}function l(g){const M=t.createBuffer(),x=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,x,w),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function u(g){const M=r[g.id],x=g.uniforms,w=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let E=0,_=x.length;E<_;E++){const S=x[E];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)c(S[C],E,C,w);else c(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(g,M,x,w){if(h(g,M,x,w)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){const R=_[C],N=y(R,!0);f(R,g.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,g.__data)}}function f(g,M,x){typeof g=="number"||typeof g=="boolean"?M[x]=g:g.isMatrix3?(M[x]=g.elements[0],M[x+1]=g.elements[1],M[x+2]=g.elements[2],M[x+3]=0,M[x+4]=g.elements[3],M[x+5]=g.elements[4],M[x+6]=g.elements[5],M[x+7]=0,M[x+8]=g.elements[6],M[x+9]=g.elements[7],M[x+10]=g.elements[8],M[x+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-x),x):g.toArray(M,x)}function h(g,M,x,w){const E=g.value,_=M+"_"+x;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let C=!1;for(let R=0;R<E.length;R++)p(E[R],S,R)===!0&&(C=!0);return C}return p(E,w,_)}function p(g,M,x){if(M[x]===void 0)return typeof g=="number"||typeof g=="boolean"?M[x]=g:ArrayBuffer.isView(g)?M[x]=g.slice():M[x]=g.clone(),!0;{const w=M[x];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return M[x]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function m(g){const M=g.uniforms;let x=0;const w=16;for(let _=0,S=M.length;_<S;_++){const C=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,N=C.length;R<N;R++){const U=C[R],W=Array.isArray(U.value)?U.value:[U.value],b=Array.isArray(M[_])||Array.isArray(U.value);let I=x;for(let P=0,F=W.length;P<F;P++){const O=W[P],G=y(O,b),q=x%w,le=q%G.boundary,ie=q+le;x+=le,ie!==0&&w-ie<G.storage&&(x+=w-ie),P===0&&(I=x),x+=G.storage}const k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((x-I)/Float32Array.BYTES_PER_ELEMENT),U.__offset=I}}const E=x%w;return E>0&&(x+=w-E),g.__size=x,g.__cache={},this}function y(g,M){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=16,x.storage=48):g.isMatrix4?(x.boundary=16,x.storage=64):g.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(g){const M=g.target;M.removeEventListener("dispose",v),t.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function fb(){return Oi===null&&(Oi=new Gp(hb,16,16,Ms,Un),Oi.name="DFG_LUT",Oi.minFilter=Tn,Oi.magFilter=Tn,Oi.wrapS=nr,Oi.wrapT=nr,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class db{constructor(e={}){const{canvas:n=g1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Hn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const y=p,v=new Set([Op,Fp,Up]),d=new Set([Hn,Vi,Va,So,Np,Ip]),g=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,U=null,W=null,b=null,I=null;this._outputColorSpace=Bn;let k=0,P=0,F=null,O=-1,G=null;const q=new Ft,le=new Ft;let ie=null;const V=new Ne(0);let ne=0,se=n.width,oe=n.height,fe=1,Se=null,Ye=null;const we=new Ft(0,0,se,oe),We=new Ft(0,0,se,oe);let Ie=!1;const Ge=new Xa,mt=new Vp;let yt=!1,ze=!1;const rt=new nt,Ct=new D,gt=new Ft,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Lt(){return F===null?fe:1}let Y=i;function ut(A,X){return n.getContext(A,X)}let Ze,je,xe,ft,Le,Be,L,T,Z,he,ae,_e,ye,z,K,ce,B,re,ee,me,pe,H,Q;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Ep}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",Ce,!1),n.addEventListener("webglcontextcreationerror",ge,!1),Y===null){const X="webgl2";if(Y=ut(X,A),Y===null)throw ut(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(A){throw n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Ce,!1),n.removeEventListener("webglcontextcreationerror",ge,!1),pt("WebGLRenderer: "+A.message),A}function ue(){Ze=new gA(Y),Ze.init(),pe=new ib(Y,Ze),je=new sA(Y,Ze,e,pe),xe=new tb(Y,Ze),je.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),W=Y.createFramebuffer(),b=Y.createFramebuffer(),I=Y.createFramebuffer(),ft=new xA(Y),Le=new H2,Be=new nb(Y,Ze,xe,Le,je,pe,ft),L=new mA(R),T=new Mw(Y),H=new iA(Y,T),Z=new vA(Y,T,ft,H),he=new MA(Y,Z,T,H,ft),re=new yA(Y,je,Be),K=new oA(Le),ae=new z2(R,L,Ze,je,H,K),_e=new ub(R,Le),ye=new V2,z=new K2(Ze),B=new nA(R,L,xe,he,m,l),ce=new eb(R,he,je),Q=new cb(Y,ft,je,xe),ee=new rA(Y,Ze,ft),me=new _A(Y,Ze,ft),ft.programs=ae.programs,R.capabilities=je,R.extensions=Ze,R.properties=Le,R.renderLists=ye,R.shadowMap=ce,R.state=xe,R.info=ft}y!==Hn&&(C=new wA(y,n.width,n.height,a,r,s));const $=new ab(R,Y);this.xr=$,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const A=Ze.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ze.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(se,oe,!1))},this.getSize=function(A){return A.set(se,oe)},this.setSize=function(A,X,te=!0){if($.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}se=A,oe=X,n.width=Math.floor(A*fe),n.height=Math.floor(X*fe),te===!0&&(n.style.width=A+"px",n.style.height=X+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(se*fe,oe*fe).floor()},this.setDrawingBufferSize=function(A,X,te){se=A,oe=X,fe=te,n.width=Math.floor(A*te),n.height=Math.floor(X*te),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(y===Hn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,X,te,J){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,X,te,J),xe.viewport(q.copy(we).multiplyScalar(Lt()).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,X,te,J){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,X,te,J),xe.scissor(le.copy(We).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){xe.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){Se=A},this.setTransparentSort=function(A){Ye=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,te=!0){let J=0;if(A){let j=!1;if(F!==null){const Ae=F.texture.format;j=v.has(Ae)}if(j){const Ae=F.texture.type,Ue=d.has(Ae),Ee=B.getClearColor(),Pe=B.getClearAlpha(),ke=Ee.r,Ke=Ee.g,st=Ee.b;Ue?(g[0]=ke,g[1]=Ke,g[2]=st,g[3]=Pe,Y.clearBufferuiv(Y.COLOR,0,g)):(M[0]=ke,M[1]=Ke,M[2]=st,M[3]=Pe,Y.clearBufferiv(Y.COLOR,0,M))}else J|=Y.COLOR_BUFFER_BIT}X&&(J|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&Y.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Ce,!1),n.removeEventListener("webglcontextcreationerror",ge,!1),B.dispose(),ye.dispose(),z.dispose(),Be.dispose(),Le.dispose(),L.dispose(),he.dispose(),Z.dispose(),H.dispose(),Q.dispose(),ae.dispose(),$.dispose(),$.removeEventListener("sessionstart",Xi),$.removeEventListener("sessionend",Di),Vt.stop()};function de(A){A.preventDefault(),L0("WebGLRenderer: Context Lost."),N=!0}function Ce(){L0("WebGLRenderer: Context Restored."),N=!1;const A=ft.autoReset,X=ce.enabled,te=ce.autoUpdate,J=ce.needsUpdate,j=ce.type;ue(),ft.autoReset=A,ce.enabled=X,ce.autoUpdate=te,ce.needsUpdate=J,ce.type=j}function ge(A){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $e(A){const X=A.target;X.removeEventListener("dispose",$e),_t(X)}function _t(A){Me(A),Le.remove(A)}function Me(A){const X=Le.get(A).programs;X!==void 0&&(X.forEach(function(te){ae.releaseProgram(te)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,te,J,j,Ae){X===null&&(X=Pt);const Ue=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ee=ry(A,X,te,J,j);xe.setMaterial(J,Ue);let Pe=te.index,ke=1;if(J.wireframe===!0){if(Pe=Z.getWireframeAttribute(te),Pe===void 0)return;ke=2}const Ke=te.drawRange,st=te.attributes.position;let Fe=Ke.start*ke,ot=(Ke.start+Ke.count)*ke;Ae!==null&&(Fe=Math.max(Fe,Ae.start*ke),ot=Math.min(ot,(Ae.start+Ae.count)*ke)),Pe!==null?(Fe=Math.max(Fe,0),ot=Math.min(ot,Pe.count)):st!=null&&(Fe=Math.max(Fe,0),ot=Math.min(ot,st.count));const Wt=ot-Fe;if(Wt<0||Wt===1/0)return;H.setup(j,J,Ee,te,Pe);let Tt,St=ee;if(Pe!==null&&(Tt=T.get(Pe),St=me,St.setIndex(Tt)),j.isMesh)J.wireframe===!0?(xe.setLineWidth(J.wireframeLinewidth*Lt()),St.setMode(Y.LINES)):St.setMode(Y.TRIANGLES);else if(j.isLine){let gn=J.linewidth;gn===void 0&&(gn=1),xe.setLineWidth(gn*Lt()),j.isLineSegments?St.setMode(Y.LINES):j.isLineLoop?St.setMode(Y.LINE_LOOP):St.setMode(Y.LINE_STRIP)}else j.isPoints?St.setMode(Y.POINTS):j.isSprite&&St.setMode(Y.TRIANGLES);if(j.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))St.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const gn=j._multiDrawStarts,Oe=j._multiDrawCounts,Pn=j._multiDrawCount,dt=Pe?T.get(Pe).bytesPerElement:1,Zr=Le.get(J).currentProgram.getUniforms();for(let vn=0;vn<Pn;vn++)Zr.setValue(Y,"_gl_DrawID",vn),St.render(gn[vn]/dt,Oe[vn])}else if(j.isInstancedMesh)St.renderInstances(Fe,Wt,j.count);else if(te.isInstancedBufferGeometry){const gn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Oe=Math.min(te.instanceCount,gn);St.renderInstances(Fe,Wt,Oe)}else St.render(Fe,Wt)};function tt(A,X,te,J){U!==null&&A.isNodeMaterial&&U.setObject(J,A),yt===!0&&K.setState(A,te,!1),A.transparent===!0&&A.side===rn&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Fo(A,X,J),A.side=ys,A.needsUpdate=!0,Fo(A,X,J),A.side=rn):Fo(A,X,J)}this.compile=function(A,X,te=null){te===null&&(te=A),U!==null&&U.renderStart(A,X,te),E=z.get(te),E.init(X),S.push(E),te.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),A!==te&&A.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ze=this.localClippingEnabled,yt=K.init(this.clippingPlanes,ze),yt===!0&&K.setGlobalState(this.clippingPlanes,X),U!==null&&ce.render(E.state.shadowsArray,te,X);const J=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){const Ee=Ae[Ue];tt(Ee,te,X,j),J.add(Ee)}else tt(Ae,te,X,j),J.add(Ae)}),E=S.pop(),U!==null&&U.renderEnd(),J},this.compileAsync=function(A,X,te=null){const J=this.compile(A,X,te);return new Promise(j=>{function Ae(){if(J.forEach(function(Ue){const Pe=Le.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&J.delete(Ue)}),J.size===0){j(A);return}setTimeout(Ae,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let an=null;function mn(A){an&&an(A)}function Xi(){Vt.stop()}function Di(){Vt.start()}const Vt=new Fx;Vt.setAnimationLoop(mn),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(A){an=A,$.setAnimationLoop(A),A===null?Vt.stop():Vt.start()},$.addEventListener("sessionstart",Xi),$.addEventListener("sessionend",Di),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(A,X);const te=$.enabled===!0&&$.isPresenting===!0,J=C!==null&&(F===null||te)&&C.begin(R,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(X),X=$.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,X,F),E=z.get(A,S.length),E.init(X),E.state.textureUnits=Be.getTextureUnits(),S.push(E),rt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?mt.setFromArrayCamera(X):Ge.setFromProjectionMatrix(rt,Ci,X.reversedDepth),ze=this.localClippingEnabled,yt=K.init(this.clippingPlanes,ze),w=ye.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Ue=R.xr.getDepthSensingMesh();Ue!==null&&$n(Ue,X,-1/0,R.sortObjects)}$n(A,X,0,R.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Se,Ye),Et=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Et&&B.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),yt===!0&&K.beginShadows();const j=E.state.shadowsArray;if(ce.render(j,A,X),yt===!0&&K.endShadows(),(J&&C.hasRenderPass())===!1){const Ue=w.opaque,Ee=w.transmissive;if(E.setupLights(),X.isArrayCamera){const Pe=X.cameras;if(Ee.length>0)for(let ke=0,Ke=Pe.length;ke<Ke;ke++){const st=Pe[ke];oi(Ue,Ee,A,st)}Et&&B.render(A);for(let ke=0,Ke=Pe.length;ke<Ke;ke++){const st=Pe[ke];gi(w,A,st,st.viewport)}}else Ee.length>0&&oi(Ue,Ee,A,X),Et&&B.render(A),gi(w,A,X)}F!==null&&P===0&&(Be.updateMultisampleRenderTarget(F),Be.updateRenderTargetMipmap(F)),J&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,X),H.resetDefaultState(),O=-1,G=null,S.pop(),S.length>0?(E=S[S.length-1],Be.setTextureUnits(E.state.textureUnits),yt===!0&&K.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function $n(A,X,te,J){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Ue=X.isArrayCamera?mt:Ge;if(!A.frustumCulled||A.intersectsFrustum(Ue)){J&&gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);const Ee=he.update(A),Pe=A.material;Pe.visible&&w.push(A,Ee,Pe,te,gt.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const Ue=X.isArrayCamera?mt:Ge;if(!A.frustumCulled||A.intersectsFrustum(Ue)){const Ee=he.update(A),Pe=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),gt.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),gt.copy(Ee.boundingSphere.center)),gt.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(Pe)){const ke=Ee.groups;for(let Ke=0,st=ke.length;Ke<st;Ke++){const Fe=ke[Ke],ot=Pe[Fe.materialIndex];ot&&ot.visible&&w.push(A,Ee,ot,te,gt.z,Fe,X)}}else Pe.visible&&w.push(A,Ee,Pe,te,gt.z,null,X)}}}const Ae=A.children;for(let Ue=0,Ee=Ae.length;Ue<Ee;Ue++)$n(Ae[Ue],X,te,J)}function gi(A,X,te,J){const{opaque:j,transmissive:Ae,transparent:Ue}=A;E.setupLightsView(te),yt===!0&&K.setGlobalState(R.clippingPlanes,te),J&&xe.viewport(q.copy(J)),j.length>0&&vi(j,X,te),Ae.length>0&&vi(Ae,X,te),Ue.length>0&&vi(Ue,X,te),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function oi(A,X,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){const Fe=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new Fn(1,1,{generateMipmaps:!0,type:Fe?Un:Hn,minFilter:Pr,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const Ae=E.state.transmissionRenderTarget[J.id],Ue=J.viewport||q;Ae.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);const Ee=R.getRenderTarget(),Pe=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(V),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),Et&&B.render(te);const Ke=R.toneMapping;R.toneMapping=sr;const st=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),yt===!0&&K.setGlobalState(R.clippingPlanes,J),vi(A,te,J),Be.updateMultisampleRenderTarget(Ae),Be.updateRenderTargetMipmap(Ae),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ot=0,Wt=X.length;ot<Wt;ot++){const Tt=X[ot],{object:St,geometry:gn,material:Oe,group:Pn}=Tt;if(Oe.side===rn&&St.layers.test(J.layers)){const dt=Oe.side;Oe.side=An,Oe.needsUpdate=!0,cm(St,te,J,gn,Oe,Pn),Oe.side=dt,Oe.needsUpdate=!0,Fe=!0}}Fe===!0&&(Be.updateMultisampleRenderTarget(Ae),Be.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Ee,Pe,ke),R.setClearColor(V,ne),st!==void 0&&(J.viewport=st),R.toneMapping=Ke}function vi(A,X,te){const J=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Ae=A.length;j<Ae;j++){const Ue=A[j],{object:Ee,geometry:Pe,group:ke}=Ue;let Ke=Ue.material;Ke.allowOverride===!0&&J!==null&&(Ke=J),Ee.layers.test(te.layers)&&cm(Ee,X,te,Pe,Ke,ke)}}function cm(A,X,te,J,j,Ae){U!==null&&j.isNodeMaterial&&U.setObject(A,j),A.onBeforeRender(R,X,te,J,j,Ae),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(R,X,te,J,A,Ae),j.transparent===!0&&j.side===rn&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,R.renderBufferDirect(te,X,J,j,A,Ae),j.side=ys,j.needsUpdate=!0,R.renderBufferDirect(te,X,J,j,A,Ae),j.side=rn):R.renderBufferDirect(te,X,J,j,A,Ae),A.onAfterRender(R,X,te,J,j,Ae)}function hm(A){let X=0;for(const te of A)te.texture!==null&&X++;return X}function Fo(A,X,te){X.isScene!==!0&&(X=Pt);const J=Le.get(A),j=E.state.lights,Ae=E.state.shadowsArray,Ue=j.state.version,Ee=ae.getParameters(A,j.state,Ae,X,te,E.state.lightProbeGridArray),Pe=ae.getProgramCacheKey(Ee);let ke=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;const Ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=L.get(A.envMap||J.environment,Ke),J.envMapRotation=J.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",$e),ke=new Map,J.programs=ke,J.programVariants=new Map);let st=ke.get(Pe);if(st!==void 0){if(J.currentProgram===st&&J.lightsStateVersion===Ue)return dm(A,Ee),st}else Ee.uniforms=ae.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,te,Ee),A.onBeforeCompile(Ee,R),st=ae.acquireProgram(Ee,Pe),ke.set(Pe,st),J.uniforms=Ee.uniforms;const Fe=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=K.uniform),dm(A,Ee),J.needsLights=oy(A),J.lightsStateVersion=Ue,J.needsLights&&(Fe.ambientLightColor.value=j.state.ambient,Fe.lightProbe.value=j.state.probe,Fe.sunLights.value=j.state.sun,Fe.sunLightShadows.value=j.state.sunShadow,Fe.directionalLights.value=j.state.directional,Fe.directionalLightShadows.value=j.state.directionalShadow,Fe.spotLights.value=j.state.spot,Fe.spotLightShadows.value=j.state.spotShadow,Fe.rectAreaLights.value=j.state.rectArea,Fe.ltc_1.value=j.state.rectAreaLTC1,Fe.ltc_2.value=j.state.rectAreaLTC2,Fe.pointLights.value=j.state.point,Fe.pointLightShadows.value=j.state.pointShadow,Fe.hemisphereLights.value=j.state.hemi,Fe.sunShadowMatrix.value=j.state.sunShadowMatrix,Fe.sunShadowCascade.value=j.state.sunShadowCascade,Fe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Fe.spotLightMatrix.value=j.state.spotLightMatrix,Fe.spotLightMap.value=j.state.spotLightMap,Fe.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=hm(E.state.lightProbeGridArray),J.currentProgram=st,J.uniformsList=null,st}function iy(A,X,te,J,j){const Ae=Le.get(A),Ue=Ae.currentProgram.id+","+J+","+j;let Ee=Ae.programVariants.get(Ue);return Ee===void 0?(Ee=Fo(A,X,te),Ae.programVariants.set(Ue,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=J,Ae.toneMapping=j),Ee}function fm(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Au.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function dm(A,X){const te=Le.get(A);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function ry(A,X,te,J,j){X.isScene!==!0&&(X=Pt),Be.resetTextureUnits();const Ae=X.fog,Ue=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,Ee=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:at.workingColorSpace,Pe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ke=L.get(J.envMap||Ue,Pe),Ke=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,st=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Fe=!!te.morphAttributes.position,ot=!!te.morphAttributes.normal,Wt=!!te.morphAttributes.color;let Tt=sr;J.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Tt=R.toneMapping);const St=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,gn=St!==void 0?St.length:0,Oe=Le.get(J),Pn=E.state.lights;if(yt===!0&&(ze===!0||A!==G)){const It=A===G&&J.id===O;K.setState(J,A,It)}let dt=!1,Zr=!1;J.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Pn.state.version||j.isBatchedMesh&&Oe.batching===!1||!j.isBatchedMesh&&Oe.batching===!0||j.isBatchedMesh&&Oe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Oe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Oe.instancing===!1||!j.isInstancedMesh&&Oe.instancing===!0||j.isSkinnedMesh&&Oe.skinning===!1||!j.isSkinnedMesh&&Oe.skinning===!0||j.isInstancedMesh&&Oe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Oe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Oe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Oe.instancingMorph===!1&&j.morphTexture!==null||Oe.envMap!==ke||J.fog===!0&&Oe.fog!==Ae||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==K.numPlanes||Oe.numIntersection!==K.numIntersection)||Oe.vertexAlphas!==Ke||Oe.vertexTangents!==st||Oe.morphTargets!==Fe||Oe.morphNormals!==ot||Oe.morphColors!==Wt||Oe.morphTargetsCount!==gn||Oe.numLightProbeGrids!==hm(E.state.lightProbeGridArray)?dt=!0:(Oe.outputColorSpace!==Ee||Oe.toneMapping!==Tt)&&(Zr=!0):(dt=!0,Oe.__version=J.version);let vn=Oe.currentProgram;(dt===!0||Zr===!0)&&(vn=Zr===!0?iy(J,X,j,Ee,Tt):Fo(J,X,j),U&&J.isNodeMaterial&&U.onUpdateProgram(J,vn,Oe));let sl=!1,pr=!1,Jr=!1;const ct=vn.getUniforms(),ln=Oe.uniforms;if(xe.useProgram(vn.program)&&(sl=!0,pr=!0,Jr=!0),J.id!==O&&(O=J.id,pr=!0),sl||G!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ct.setValue(Y,"projectionMatrix",A.projectionMatrix),ct.setValue(Y,"viewMatrix",A.matrixWorldInverse);const en=ct.map.cameraPosition;en!==void 0&&en.setValue(Y,Ct.setFromMatrixPosition(A.matrixWorld)),je.logarithmicDepthBuffer&&ct.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ct.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,pr=!0,Jr=!0)}if(Oe.needsLights&&(Pn.state.sunShadowMap.length>0&&ct.setValue(Y,"sunShadowMap",Pn.state.sunShadowMap,Be),Pn.state.directionalShadowMap.length>0&&ct.setValue(Y,"directionalShadowMap",Pn.state.directionalShadowMap,Be),Pn.state.spotShadowMap.length>0&&ct.setValue(Y,"spotShadowMap",Pn.state.spotShadowMap,Be),Pn.state.pointShadowMap.length>0&&ct.setValue(Y,"pointShadowMap",Pn.state.pointShadowMap,Be)),j.isSkinnedMesh){ct.setOptional(Y,j,"bindMatrix"),ct.setOptional(Y,j,"bindMatrixInverse");const It=j.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ct.setValue(Y,"boneTexture",It.boneTexture,Be))}j.isBatchedMesh&&(ct.setOptional(Y,j,"batchingTexture"),ct.setValue(Y,"batchingTexture",j._matricesTexture,Be),ct.setOptional(Y,j,"batchingIdTexture"),ct.setValue(Y,"batchingIdTexture",j._indirectTexture,Be),ct.setOptional(Y,j,"batchingColorTexture"),j._colorsTexture!==null&&ct.setValue(Y,"batchingColorTexture",j._colorsTexture,Be));const _i=te.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&re.update(j,te,vn),(pr||Oe.receiveShadow!==j.receiveShadow)&&(Oe.receiveShadow=j.receiveShadow,ct.setValue(Y,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(ln.envMapIntensity.value=X.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=fb()),pr){if(ct.setValue(Y,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&sy(ln,Jr),Ae&&J.fog===!0&&_e.refreshFogUniforms(ln,Ae),_e.refreshMaterialUniforms(ln,J,fe,oe,E.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){const It=x;let en=0;for(const Yi of E.state.lightProbeGridArray)Yi.texture!==null&&(It.textures[en]=Yi.texture,It.min[en]=Yi.boundingBox.min,It.max[en]=Yi.boundingBox.max,It.resolution[en]=Yi.resolution,en++);for(const Yi in It)It[Yi].length=en;ln.probesSH.value=It.textures,ln.probesMin.value=It.min,ln.probesMax.value=It.max,ln.probesResolution.value=It.resolution}Au.upload(Y,fm(Oe),ln,Be)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Au.upload(Y,fm(Oe),ln,Be),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ct.setValue(Y,"center",j.center),ct.setValue(Y,"modelViewMatrix",j.modelViewMatrix),ct.setValue(Y,"normalMatrix",j.normalMatrix),ct.setValue(Y,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){const It=J.uniformsGroups;for(let en=0,Yi=It.length;en<Yi;en++){const mm=It[en];Q.update(mm,vn),Q.bind(mm,vn)}}return vn}function sy(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function oy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,X,te){const J=Le.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Le.get(A.texture).__webglTexture=X,Le.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const te=Le.get(A);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,te=0){F=A,k=X,P=te;let J=null,j=!1,Ae=!1;if(A){const Ee=Le.get(A);if(Ee.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(Y.FRAMEBUFFER,Ee.__webglFramebuffer),q.copy(A.viewport),le.copy(A.scissor),ie=A.scissorTest,xe.viewport(q),xe.scissor(le),xe.setScissorTest(ie),O=-1;return}else if(Ee.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Be.rebindTextures(A,Le.get(A.texture).__webglTexture,Le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ke=A.depthTexture;if(Ee.__boundDepthTexture!==Ke){if(Ke!==null&&Le.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}const Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ae=!0);const ke=Le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[X])?J=ke[X][te]:J=ke[X],j=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?J=Le.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?J=ke[te]:J=ke,q.copy(A.viewport),le.copy(A.scissor),ie=A.scissorTest}else q.copy(we).multiplyScalar(fe).floor(),le.copy(We).multiplyScalar(fe).floor(),ie=Ie;if(te!==0&&(J=W),xe.bindFramebuffer(Y.FRAMEBUFFER,J)&&xe.drawBuffers(A,J),xe.viewport(q),xe.scissor(le),xe.setScissorTest(ie),j){const Ee=Le.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ee.__webglTexture,te)}else if(Ae){const Ee=X;for(let Pe=0;Pe<A.textures.length;Pe++){const ke=Le.get(A.textures[Pe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Pe,ke.__webglTexture,te,Ee)}}else if(A!==null&&te!==0){const Ee=Le.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ee.__webglTexture,te)}O=-1};function pm(A){const X=Le.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=je.textureFormatReadable(A.format),X.__typeReadable=je.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,te,J,j,Ae,Ue,Ee=0){if(!(A&&A.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){xe.bindFramebuffer(Y.FRAMEBUFFER,Pe);try{const ke=A.textures[Ee],Ke=ke.format,st=ke.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ee);const Fe=pm(ke);if(Fe.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-J&&te>=0&&te<=A.height-j&&Y.readPixels(X,te,J,j,pe.convert(Ke),pe.convert(st),Ae)}finally{const ke=F!==null?Le.get(F).__webglFramebuffer:null;xe.bindFramebuffer(Y.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,X,te,J,j,Ae,Ue,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(X>=0&&X<=A.width-J&&te>=0&&te<=A.height-j){xe.bindFramebuffer(Y.FRAMEBUFFER,Pe);const ke=A.textures[Ee],Ke=ke.format,st=ke.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ee);const Fe=pm(ke);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ot),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ae.byteLength,Y.STREAM_READ),Y.readPixels(X,te,J,j,pe.convert(Ke),pe.convert(st),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const Wt=F!==null?Le.get(F).__webglFramebuffer:null;xe.bindFramebuffer(Y.FRAMEBUFFER,Wt);const Tt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await v1(Y,Tt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ot),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ae),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(ot),Y.deleteSync(Tt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,te=0){const J=Math.pow(2,-te),j=Math.floor(A.image.width*J),Ae=Math.floor(A.image.height*J),Ue=X!==null?X.x:0,Ee=X!==null?X.y:0;Be.setTexture2D(A,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,te,0,0,Ue,Ee,j,Ae),xe.unbindTexture()},this.copyTextureToTexture=function(A,X,te=null,J=null,j=0,Ae=0){let Ue,Ee,Pe,ke,Ke,st,Fe,ot,Wt;const Tt=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(te!==null)Ue=te.max.x-te.min.x,Ee=te.max.y-te.min.y,Pe=te.isBox3?te.max.z-te.min.z:1,ke=te.min.x,Ke=te.min.y,st=te.isBox3?te.min.z:0;else{const ct=Math.pow(2,-j);Ue=Math.floor(Tt.width*ct),Ee=Math.floor(Tt.height*ct),A.isDataArrayTexture?Pe=Tt.depth:A.isData3DTexture?Pe=Math.floor(Tt.depth*ct):Pe=1,ke=0,Ke=0,st=0}J!==null?(Fe=J.x,ot=J.y,Wt=J.z):(Fe=0,ot=0,Wt=0);const St=pe.convert(X.format),gn=pe.convert(X.type);let Oe;X.isData3DTexture?(Be.setTexture3D(X,0),Oe=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Be.setTexture2DArray(X,0),Oe=Y.TEXTURE_2D_ARRAY):(Be.setTexture2D(X,0),Oe=Y.TEXTURE_2D),xe.activeTexture(Y.TEXTURE0),xe.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),xe.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),xe.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);const Pn=xe.getParameter(Y.UNPACK_ROW_LENGTH),dt=xe.getParameter(Y.UNPACK_IMAGE_HEIGHT),Zr=xe.getParameter(Y.UNPACK_SKIP_PIXELS),vn=xe.getParameter(Y.UNPACK_SKIP_ROWS),sl=xe.getParameter(Y.UNPACK_SKIP_IMAGES);xe.pixelStorei(Y.UNPACK_ROW_LENGTH,Tt.width),xe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Tt.height),xe.pixelStorei(Y.UNPACK_SKIP_PIXELS,ke),xe.pixelStorei(Y.UNPACK_SKIP_ROWS,Ke),xe.pixelStorei(Y.UNPACK_SKIP_IMAGES,st);const pr=A.isDataArrayTexture||A.isData3DTexture,Jr=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const ct=Le.get(A),ln=Le.get(X),_i=Le.get(ct.__renderTarget),It=Le.get(ln.__renderTarget);xe.bindFramebuffer(Y.READ_FRAMEBUFFER,_i.__webglFramebuffer),xe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let en=0;en<Pe;en++)pr&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Le.get(A).__webglTexture,j,st+en),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Le.get(X).__webglTexture,Ae,Wt+en)),Y.blitFramebuffer(ke,Ke,ke+Ue,Ke+Ee,Fe,ot,Fe+Ue,ot+Ee,Y.DEPTH_BUFFER_BIT,Y.NEAREST);xe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),xe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Le.has(A)){const ct=Le.get(A),ln=Le.get(X);xe.bindFramebuffer(Y.READ_FRAMEBUFFER,b),xe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,I);for(let _i=0;_i<Pe;_i++)pr?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ct.__webglTexture,j,st+_i):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ct.__webglTexture,j),Jr?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ln.__webglTexture,Ae,Wt+_i):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ln.__webglTexture,Ae),j!==0?Y.blitFramebuffer(ke,Ke,ke+Ue,Ke+Ee,Fe,ot,Fe+Ue,ot+Ee,Y.COLOR_BUFFER_BIT,Y.NEAREST):Jr?Y.copyTexSubImage3D(Oe,Ae,Fe,ot,Wt+_i,ke,Ke,Ue,Ee):Y.copyTexSubImage2D(Oe,Ae,Fe,ot,ke,Ke,Ue,Ee);xe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),xe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Jr?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Oe,Ae,Fe,ot,Wt,Ue,Ee,Pe,St,gn,Tt.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(Oe,Ae,Fe,ot,Wt,Ue,Ee,Pe,St,Tt.data):Y.texSubImage3D(Oe,Ae,Fe,ot,Wt,Ue,Ee,Pe,St,gn,Tt):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ae,Fe,ot,Ue,Ee,St,gn,Tt.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ae,Fe,ot,Tt.width,Tt.height,St,Tt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ae,Fe,ot,Ue,Ee,St,gn,Tt);xe.pixelStorei(Y.UNPACK_ROW_LENGTH,Pn),xe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,dt),xe.pixelStorei(Y.UNPACK_SKIP_PIXELS,Zr),xe.pixelStorei(Y.UNPACK_SKIP_ROWS,vn),xe.pixelStorei(Y.UNPACK_SKIP_IMAGES,sl),Ae===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(Oe),xe.unbindTexture()},this.initRenderTarget=function(A){Le.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){k=0,P=0,F=null,xe.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),n.unpackColorSpace=at._getUnpackColorSpace()}}function Ii(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Ve=(t,e,n)=>Math.max(e,Math.min(n,t)),Je=(t,e,n)=>t+(e-t)*n,lt=(t,e,n)=>{const i=Ve((n-t)/(e-t),0,1);return i*i*(3-2*i)},Zt=(t,e)=>1-Math.exp(-t*e);function $l(t,e,n){let i=Math.imul(t,374761393)^Math.imul(e,668265263)^Math.imul(n,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function qn(t,e,n){const i=Math.floor(t),r=Math.floor(e);let s=t-i,o=e-r;s=s*s*(3-2*s),o=o*o*(3-2*o);const a=Je($l(i,r,n),$l(i+1,r,n),s),l=Je($l(i,r+1,n),$l(i+1,r+1,n),s);return Je(a,l,o)}function Nr(t,e,n,i){let r=0,s=.5,o=0;for(let a=0;a<n;a+=1)r+=s*qn(t,e,i+a*17),o+=s,s*=.5,t*=2,e*=2;return r/o}function ir(t,e,n,i){const r=new Float32Array(t*t),s=Ii(i);let o=.5,a=0,l=e;for(let u=0;u<n;u+=1){const c=new Float32Array(l*l);for(let h=0;h<c.length;h+=1)c[h]=s();const f=t/l;for(let h=0;h<t;h+=1){const p=h/f,m=Math.floor(p)%l,y=(m+1)%l;let v=p-Math.floor(p);v=v*v*(3-2*v);for(let d=0;d<t;d+=1){const g=d/f,M=Math.floor(g)%l,x=(M+1)%l;let w=g-Math.floor(g);w=w*w*(3-2*w);const E=c[m*l+M],_=c[m*l+x],S=c[y*l+M],C=c[y*l+x];r[h*t+d]+=o*(E+(_-E)*w+(S-E)*v+(E-_-S+C)*w*v)}}a+=o,o*=.5,l*=2}for(let u=0;u<r.length;u+=1)r[u]/=a;return r}const jn=-21,qx=21,br=12,Sa=qx-jn,hi=16.8,ns=608,is=174,rs=480,$x=(t,e,n)=>Math.exp(-(((t-e)/n)**2)),Kx=t=>1.35*lt(-12.6,-11.5,t)*(1-lt(-7.6,-6.4,t))+.6*$x(t,12.5,2.2),Qp=t=>3.05+.28*Math.sin(t*.31+1),rc=t=>Qp(t)+.8+.35*qn(t*.4,3,5)+Kx(t),sc=t=>rc(t)+3+.45*Math.sin(t*.22+.6)-1.55*$x(t,5.6,2.8),Zx=t=>sc(t)+2.55,Qo=t=>1.5*Math.sin(t*.17)+.8*Math.sin(t*.071+2),Ut={lowerTop:Qp,ledgeBack:rc,crest:sc,farEdge:Zx},pb=[[5,-3.4],[1,9.6],[5,14.5],[1,-15.6]],Yt={u:-3.4,v:0},Rg=[11840924,12563613,10855323,13220767,11317163,12166792,10197650,13616299];function mb(){const t=Ii(4107),e=[];for(let n=0;n<12;n+=1){const i=n===3||n>=7,r={joints:[],push:[],tiltU:[],tiltV:[],tone:[],hollow:[]};let s=jn-t()*1.5;for(;s<qx+.1;){r.joints.push(s);const o=i?1.5+t()*1.6:.85+t()*t()*2.4+t()*.4,a=s+o/2;r.hollow.push(pb.some(([l,u])=>l===n&&u>=s&&u<s+o)),r.push.push((t()-.42)*(i?.16:.3)),r.tiltU.push((t()-.5)*.18),r.tiltV.push((t()-.5)*.2),r.tone.push(new Ne(Rg[Math.floor(t()*Rg.length)]).multiplyScalar(.82+t()*.32+.04*Math.sin(a))),s+=o}r.joints.push(s),e.push(r)}return e}function gb(){const t=mb(),e=ns+1,n=is+1,i=new Float32Array(e*n*3),r=new Float32Array(e*n*3),s=new Float32Array(e*n*3),o=new Float32Array(e*n),a=t[5].joints.findIndex((x,w)=>x<=Yt.u&&t[5].joints[w+1]>Yt.u);Yt.u=(t[5].joints[a]+t[5].joints[a+1])/2,Yt.v=Je(rc(Yt.u),sc(Yt.u),.5);const l=new Ne,u=new Float32Array(rs+1),c=new Float32Array(rs+1),f=new Float32Array(rs+1);for(let x=0;x<e;x+=1){const w=jn+Sa*x/ns,E=Qp(w),_=rc(w),S=sc(w),C=Zx(w),R=(Qo(w+.05)-Qo(w-.05))/.1,N=Math.hypot(1,R),U=-R/N,W=1/N;let b=-.45,I=Kx(w);const k=br/rs;for(let P=0;P<=rs;P+=1){const F=P*k,O=.2,G=lt(E-O,E+O,F)*(1-lt(_-O,_+O,F)),q=lt(S-O*1.6,S+O*1.6,F),le=lt(C-.35,C+.35,F);let ie=Je(1.44,.08,G);ie=Je(ie,.05,q),ie=Je(ie,-1.45,le),u[P]=b,c[P]=I,f[P]=ie,b+=Math.sin(ie)*k,I-=Math.cos(ie)*k}for(let P=0;P<n;P+=1){const F=br*P/is,O=F/br*rs,G=Math.min(rs-1,Math.floor(O)),q=O-G,le=Je(f[G],f[G+1],q),ie=Je(u[G],u[G+1],q),V=Je(c[G],c[G+1],q),ne=P*e+x;let se,oe;F<E?(se=F/E*3,oe=E/3):F<_?(se=3+(F-E)/(_-E),oe=_-E):F<S?(se=4+(F-_)/(S-_)*3,oe=(S-_)/3):F<C?(se=7+(F-S)/(C-S)*2,oe=(C-S)/2):(se=9+(F-C)/.9,oe=.9);const fe=se<3?Math.sin(se/3*Math.PI):se>4&&se<7?Math.sin((se-4)/3*Math.PI):0;se+=(qn(w*.55,1.5,31)-.5)*.75*fe;const Se=Ve(Math.floor(se),0,t.length-1),Ye=se-Se,we=t[Se],We=w+(qn(F*1.7,Se*3.1,77)-.5)*.3;let Ie=0;for(;Ie<we.push.length-1&&we.joints[Ie+1]<=We;)Ie+=1;const Ge=We-we.joints[Ie],mt=we.joints[Ie+1]-We,yt=Ge+mt,ze=Math.min(Ge,mt),rt=Math.min(Ye,1-Ye)*oe,Ct=.24,gt=(Nr(w*2.6,F*2.6,2,9)-.5)*.12,Pt=Ct-Math.hypot(Math.max(Ct-ze,0),Math.max(Ct-rt,0))+gt,Et=Ve(Pt/.19,0,1),Lt=1-(1-Et)*(1-Et),Y=Nr(w*1.3+Se*7,F*1.3,4,21)-.5;let ut=we.push[Ie]+we.tiltU[Ie]*(Ge/yt-.5)+we.tiltV[Ie]*(Ye-.5)+Y*.24;we.hollow[Ie]&&(ut=-.85+Y*.2);const Ze=Je(we.hollow[Ie]?-.3:-.24,ut,Lt),je=Math.cos(le),xe=Math.sin(le),ft=Qo(w),Le=w+U*V,Be=ft+W*V;r[ne*3]=U*xe,r[ne*3+1]=je,r[ne*3+2]=W*xe,o[ne]=le,i[ne*3]=Le+r[ne*3]*Ze,i[ne*3+1]=ie+je*Ze,i[ne*3+2]=Be+r[ne*3+2]*Ze;const L=Je(.34,1,Lt)*(we.hollow[Ie]?.42:1)*(.86+Y*.5);l.copy(we.tone[Ie]).multiplyScalar(L*Je(.7,1,lt(0,1.3,F))),s[ne*3]=l.r,s[ne*3+1]=l.g,s[ne*3+2]=l.b}}const h=new Float32Array(e*n*3),p=new D,m=new D;for(let x=0;x<n;x+=1)for(let w=0;w<e;w+=1){const E=x*e+Math.max(0,w-1),_=x*e+Math.min(e-1,w+1),S=Math.max(0,x-1)*e+w,C=Math.min(n-1,x+1)*e+w;p.set(i[_*3]-i[E*3],i[_*3+1]-i[E*3+1],i[_*3+2]-i[E*3+2]),m.set(i[C*3]-i[S*3],i[C*3+1]-i[S*3+1],i[C*3+2]-i[S*3+2]),p.cross(m).normalize();const R=x*e+w;h[R*3]=p.x,h[R*3+1]=p.y,h[R*3+2]=p.z}const y=[],v=8,d=ns/v;for(let x=0;x<v;x+=1){const w=d+1,E=new Float32Array(w*n*3),_=new Float32Array(w*n*3),S=new Float32Array(w*n*3),C=new Float32Array(w*n*2);for(let U=0;U<n;U+=1){const W=U*e+x*d;E.set(i.subarray(W*3,(W+w)*3),U*w*3),_.set(h.subarray(W*3,(W+w)*3),U*w*3),S.set(s.subarray(W*3,(W+w)*3),U*w*3);for(let b=0;b<w;b+=1)C[(U*w+b)*2]=(x*d+b)/ns,C[(U*w+b)*2+1]=U/is}const R=[];for(let U=0;U<is;U+=1)for(let W=0;W<d;W+=1){const b=U*w+W;R.push(b,b+1,b+w,b+1,b+w+1,b+w)}const N=new wt;N.setAttribute("position",new hn(E,3)),N.setAttribute("normal",new hn(_,3)),N.setAttribute("color",new hn(S,3)),N.setAttribute("uv",new hn(C,2)),N.setIndex(R),y.push(N)}const g=(x,w,E,_)=>{const S=Ve((w-jn)/Sa,0,1)*ns,C=Ve(E/br,0,1)*is,R=Math.min(ns-1,Math.floor(S)),N=Math.min(is-1,Math.floor(C)),U=S-R,W=C-N,b=(N*e+R)*3,I=b+e*3;_.set(Je(Je(x[b],x[b+3],U),Je(x[I],x[I+3],U),W),Je(Je(x[b+1],x[b+4],U),Je(x[I+1],x[I+4],U),W),Je(Je(x[b+2],x[b+5],U),Je(x[I+2],x[I+5],U),W))},M=x=>Math.atan2(-(Qo(x+.05)-Qo(x-.05))/.1,1);return{at(x,w,E){g(i,x,w,E.position),g(r,x,w,E.normal),E.normal.normalize()},up(x,w,E){const _=Math.round(Ve((x-jn)/Sa,0,1)*ns),S=Math.round(Ve(w/br,0,1)*is),C=o[S*e+_],R=M(x);E.set(-Math.sin(R)*Math.cos(C),Math.sin(C),-Math.cos(R)*Math.cos(C))},along(x,w){const E=M(x);w.set(Math.cos(E),0,-Math.sin(E))},facing:M,geometry:y}}function Ka(t,e,n){const i=new Ax(t);return e&&(i.wrapS=Ga,i.wrapT=Ga),n&&(i.colorSpace=Bn),i.anisotropy=8,i}function Za(t){return t.getContext("2d")}function Cc(t,e,n){const i=t.canvas2d(e,e),r=t.canvas2d(e,e),s=Za(i),o=Za(r),a=s.createImageData(e,e),l=o.createImageData(e,e),u=[0,0,0,0];for(let c=0;c<e;c+=1)for(let f=0;f<e;f+=1){const h=c*e+f;n(h,f,c,u),a.data[h*4]=Ve(u[0],0,1)*255,a.data[h*4+1]=Ve(u[1],0,1)*255,a.data[h*4+2]=Ve(u[2],0,1)*255,a.data[h*4+3]=255;const p=Ve(u[3],0,1)*255;l.data[h*4]=p,l.data[h*4+1]=p,l.data[h*4+2]=p,l.data[h*4+3]=255}return s.putImageData(a,0,0),o.putImageData(l,0,0),{map:Ka(i,!0,!0),bump:Ka(r,!0,!1)}}function jp(t){const n=ir(512,5,6,12),i=ir(512,64,3,29),r=ir(512,9,4,44),s=ir(512,40,2,71);return Cc(t,512,(o,a,l,u)=>{const c=.62+(n[o]-.5)*.9+(i[o]-.5)*.55,f=Math.max(0,s[o]-.66)*3,h=Ve((r[o]-.6)*9,0,1)*(.55+i[o]*.7),p=Ve((r[o]-.68)*14,0,1)*Ve((n[o]-.45)*8,0,1),m=c-f*.5;u[0]=m+h*.24+p*.2,u[1]=m*.985+h*.27+p*.08,u[2]=m*.94+h*.18-p*.16,u[3]=.35+(n[o]-.5)*.8+(i[o]-.5)*.5-f*.6+h*.16})}function vb(t){const n=ir(256,5,5,91),i=ir(256,48,2,93);return Cc(t,256,(r,s,o,a)=>{const l=.5+(n[r]-.5)*.9+(i[r]-.5)*.8,u=Ve((.42-n[r])*6,0,1);a[0]=.26*l+u*.1,a[1]=.36*l+u*.02,a[2]=.13*l+u*.02,a[3]=l})}function _b(t){const n=ir(256,6,5,131),i=ir(256,3,3,137);return Cc(t,256,(r,s,o,a)=>{const u=.25+Math.abs(Math.sin(s/256*Math.PI*14+(i[r]-.5)*9))*.45+(n[r]-.5)*.6;a[0]=.5*u,a[1]=.42*u,a[2]=.33*u,a[3]=u})}function em(t){const n=t.canvas2d(256,256),i=t.canvas2d(256,256),r=Za(n),s=Za(i);r.fillStyle="#1c2c14",r.fillRect(0,0,256,256),s.fillStyle="#000",s.fillRect(0,0,256,256);const o=Ii(5);for(let a=0;a<1500;a+=1){const l=o()*256,u=o()*256,c=6+o()*9,f=o()*Math.PI*2,h=a/1500,p=24+h*26+o()*9;for(const m of[-256,0,256])for(const y of[-256,0,256])if(!(l+m<-16||l+m>272||u+y<-16||u+y>272))for(const[v,d]of[[r,`hsl(${82+o()*26}, ${34+o()*16}%, ${p}%)`],[s,`rgb(${60+h*190}, ${60+h*190}, ${60+h*190})`]])v.fillStyle=d,v.beginPath(),v.ellipse(l+m,u+y,c,c*.42,f,0,Math.PI*2),v.fill()}return{map:Ka(n,!0,!0),bump:Ka(i,!0,!1)}}function xb(t){const n=ir(256,8,4,210);return Cc(t,256,(i,r,s,o)=>{const a=s/256,l=Math.exp(-(((a-.3)/.05)**2))+.8*Math.exp(-(((a-.62)/.035)**2)),u=.5+.5*Math.sin(r/256*Math.PI*60+n[i]*5),c=.82+(n[i]-.5)*.4+u*.12,f=Ve(l,0,1)*.72;o[0]=.86*c*(1-f*.72),o[1]=.62*c*(1-f*.86),o[2]=.36*c*(1-f*.9),o[3]=.35+u*.4+n[i]*.2})}function yb(t){const e=t.canvas2d(128,128),n=Za(e),i=n.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.35,"rgba(255, 255, 255, 0.45)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),Ka(e,!1,!0)}const Mb=new D(26,16,22),Sb=`
  attribute vec4 aDrop;
  uniform vec3 uCentre;
  uniform vec3 uBox;
  uniform float uTime;
  uniform float uRain;
  varying float vAlpha;
  void main() {
    vec3 fall = vec3(aDrop.x * uBox.x + uTime * 0.9, aDrop.y * uBox.y - uTime * (12.0 + aDrop.w * 5.0), aDrop.z * uBox.z);
    vec3 at = uCentre + mod(fall - uCentre, uBox) - uBox * 0.5;
    at += vec3(-0.03, 0.42 + aDrop.w * 0.25, 0.0) * position.y;
    vAlpha = step(aDrop.w * 0.98, uRain) * (0.2 + 0.42 * position.y);
    vec4 view = viewMatrix * vec4(at, 1.0);
    vAlpha *= smoothstep(1.5, 5.0, -view.z);
    view.x += position.x * 0.0062;
    gl_Position = projectionMatrix * view;
  }`,wb=`
  uniform vec3 uTint;
  varying float vAlpha;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(uTint, vAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Eb=`
  attribute vec4 aLook;
  attribute float aSize;
  uniform float uScale;
  varying vec4 vLook;
  void main() {
    vLook = aLook;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = min(aSize * uScale / max(0.1, -view.z), uScale * 0.075);
    vLook.a *= smoothstep(0.8, 2.6, -view.z);
    gl_Position = projectionMatrix * view;
  }`,Tb=`
  uniform sampler2D uMap;
  varying vec4 vLook;
  void main() {
    float soft = texture2D(uMap, gl_PointCoord).a;
    float a = soft * soft * vLook.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vLook.rgb, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;class Ab{constructor(e,n){this.kit=e,this.wall=n,this.group=new Ht,this.rain={uCentre:{value:new D},uBox:{value:Mb},uTime:{value:0},uRain:{value:0},uTint:{value:new Ne(.75,.82,.88)}},this.motes=[],this.scale={value:600},this.ringAge=[],this.ringAt=[],this.nextRing=0,this.point={position:new D,normal:new D},this.size=new Te;const i=e.quality==="low"?700:e.quality==="medium"?2600:5200,r=new gw;r.setAttribute("position",new He([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const s=new Float32Array(i*4);for(let l=0;l<s.length;l+=1)s[l]=Math.random();r.setAttribute("aDrop",new Hr(s,4)),r.instanceCount=i,this.rainMesh=new Mt(r,new fn({uniforms:this.rain,vertexShader:Sb,fragmentShader:wb,transparent:!0,depthWrite:!1})),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,this.most=e.quality==="low"?240:620,this.places=new Float32Array(this.most*3),this.looks=new Float32Array(this.most*4),this.sizes=new Float32Array(this.most);const o=new wt;o.setAttribute("position",new hn(this.places,3)),o.setAttribute("aLook",new hn(this.looks,4)),o.setAttribute("aSize",new hn(this.sizes,1)),this.points=new Y1(o,new fn({uniforms:{uMap:{value:yb(e)},uScale:this.scale},vertexShader:Eb,fragmentShader:Tb,transparent:!0,depthWrite:!1,blending:Qu})),this.points.frustumCulled=!1,this.rings=new Xr(new Yp(.78,1,18).rotateX(-Math.PI/2),new Eo({color:13623526,transparent:!0,opacity:.34,depthWrite:!1}),90),this.rings.frustumCulled=!1;const a=new nt().makeScale(0,0,0);for(let l=0;l<90;l+=1)this.ringAge.push(9),this.ringAt.push(new nt),this.rings.setMatrixAt(l,a);this.group.add(this.rainMesh,this.points,this.rings)}mote(e){if(this.motes.length>=this.most)return;const n=e.span??1;this.motes.push({x:e.x,y:e.y,z:e.z,vx:e.vx??0,vy:e.vy??0,vz:e.vz??0,life:n,span:n,size:e.size??.08,r:e.r??1,g:e.g??1,b:e.b??1,lift:e.lift??0})}puff(e,n,i,r,s){for(let o=0;o<i;o+=1)this.mote({x:e.x+(Math.random()-.5)*.7,y:e.y+(Math.random()-.5)*.7,z:e.z+(Math.random()-.5)*.7,vx:n.x*r+(Math.random()-.5)*r,vy:n.y*r+(Math.random()-.3)*r,vz:n.z*r+(Math.random()-.5)*r,span:.9+Math.random()*1.3,size:.05+Math.random()*.07,r:s.r*1.5,g:s.g*1.5,b:s.b*1.5,lift:.12})}update(e,n,i,r,s,o){if(this.rain.uTime.value=(this.rain.uTime.value+e)%600,this.rain.uRain.value=r,this.rain.uCentre.value.copy(n),this.rainMesh.visible=r>.01,r>.05&&Math.random()<r*e*70){const c=Math.max(-hi,Math.min(hi,i+(Math.random()-.5)*12)),f=Math.random()<.45,h=f?Ut.lowerTop(c):Ut.crest(c),p=f?Ut.ledgeBack(c):Ut.farEdge(c);this.wall.at(c,h+.15+Math.random()*(p-h-.3),this.point);const m=this.nextRing;this.nextRing=(m+1)%this.ringAge.length,this.ringAge[m]=0,this.ringAt[m].makeTranslation(this.point.position.x,this.point.position.y+.09,this.point.position.z)}const a=new nt;for(let c=0;c<this.ringAge.length;c+=1){this.ringAge[c]+=e;const f=this.ringAge[c]/.45,h=f<1?.03+f*.14:0;a.copy(this.ringAt[c]).scale(new D(h,h,h)),this.rings.setMatrixAt(c,a)}this.rings.instanceMatrix.needsUpdate=!0,Math.random()<e*9*s*(1-r)&&this.mote({x:n.x+(Math.random()-.5)*11,y:n.y+(Math.random()-.4)*6,z:n.z+Math.random()*4,vx:.12+Math.random()*.2,vy:.04,vz:(Math.random()-.5)*.15,span:4+Math.random()*3,size:.02,r:1.3,g:1.1,b:.7}),Math.random()<e*7*o*(1-r)&&this.mote({x:n.x+(Math.random()-.5)*18,y:Math.max(.6,n.y+(Math.random()-.6)*7),z:n.z+(Math.random()-.3)*8,vx:(Math.random()-.5)*.5,vy:.12+Math.random()*.2,vz:(Math.random()-.5)*.5,span:3.5+Math.random()*3,size:.085,r:2.4,g:2.6,b:.7}),this.kit.renderer.getDrawingBufferSize(this.size),this.scale.value=this.size.y*1.15;let l=0;for(let c=this.motes.length-1;c>=0;c-=1){const f=this.motes[c];f.life-=e,f.life<=0&&(this.motes[c]=this.motes[this.motes.length-1],this.motes.pop())}for(const c of this.motes){const f=1-Math.min(1,e*.8);c.vy+=c.lift*e,c.span<3&&(c.vx*=f,c.vy*=f,c.vz*=f),c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e;const h=c.life/c.span;this.places.set([c.x,c.y,c.z],l*3),this.looks.set([c.r,c.g,c.b,Math.min(1,(1-h)*6)*Math.min(1,h*2.5)*.75],l*4),this.sizes[l]=c.size*2,l+=1}const u=this.points.geometry;u.setDrawRange(0,l),u.getAttribute("position").needsUpdate=!0,u.getAttribute("aLook").needsUpdate=!0,u.getAttribute("aSize").needsUpdate=!0}clear(){this.motes.length=0}}const bd=196,bb=[0,2,4,7,9],Jn=t=>{const e=Math.floor(t/5);return bd*Math.pow(2,e+bb[(t%5+5)%5]/12)},Dh=[[-12,7,11,14],[-15,4,9,12],[-8,4,7,14],[-7,5,9,12]];function Rb(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=Math.floor(e.sampleRate*2.4),s=e.createBuffer(2,r,e.sampleRate);for(let b=0;b<2;b+=1){const I=s.getChannelData(b);for(let k=0;k<r;k+=1)I[k]=(Math.random()*2-1)*Math.pow(1-k/r,3.4)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.42,a.connect(o),o.connect(n);const l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),u=l.getChannelData(0);for(let b=0;b<u.length;b+=1)u[b]=Math.random()*2-1;const c=(b,I,k)=>{const P=e.createBufferSource();P.buffer=l,P.loop=!0,P.playbackRate.value=.8+Math.random()*.4;const F=e.createBiquadFilter();F.type=b,F.frequency.value=I,F.Q.value=k;const O=e.createGain();return O.gain.value=0,P.connect(F),F.connect(O),O.connect(i),P.start(),{gain:O,filter:F}},f=c("lowpass",380,.4),h=c("bandpass",2600,.5),p=c("highpass",2400,.3),m=c("bandpass",620,.6),y=c("bandpass",1500,1.1),v=e.createGain();v.gain.value=0,v.connect(i);for(const[b,I]of[[4300,17],[4720,21]]){const k=e.createOscillator();k.frequency.value=b;const P=e.createGain();P.gain.value=.5;const F=e.createOscillator();F.type="square",F.frequency.value=I;const O=e.createGain();O.gain.value=.5,F.connect(O),O.connect(P.gain),k.connect(P),P.connect(v),k.start(),F.start()}const d=e.createGain();d.gain.value=0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=620,d.connect(g),g.connect(i),g.connect(a);const M=Dh[0].map((b,I)=>{const k=e.createOscillator();k.type=I===0?"sine":"triangle",k.frequency.value=bd*Math.pow(2,b/12),k.detune.value=(I-1.5)*5;const P=e.createGain();return P.gain.value=I===0?.42:.2,k.connect(P),P.connect(d),k.start(),k}),x=(b,I,k,P,F={})=>{const O=e.createOscillator();O.type=F.type??"sine",O.frequency.setValueAtTime(b,I),F.to&&O.frequency.exponentialRampToValueAtTime(F.to,I+(F.glide??k));const G=e.createGain();G.gain.setValueAtTime(1e-4,I),G.gain.exponentialRampToValueAtTime(Math.max(2e-4,P),I+(F.attack??.006)),G.gain.exponentialRampToValueAtTime(1e-4,I+k);const q=e.createStereoPanner();q.pan.value=Math.max(-1,Math.min(1,F.side??0)),O.connect(G),G.connect(q),q.connect(i);const le=e.createGain();le.gain.value=F.echo??.6,q.connect(le),le.connect(a),O.start(I),O.stop(I+k+.05)},w=(b,I,k,P=0)=>{x(b,I,1.5,k,{side:P,echo:.9}),x(b*2.76,I,.28,k*.22,{side:P,echo:.5})},E=(b,I,k,P,F)=>{const O=e.createBufferSource();O.buffer=l;const G=e.createBiquadFilter();G.type="bandpass",G.Q.value=1.1,G.frequency.setValueAtTime(k,b),G.frequency.exponentialRampToValueAtTime(P,b+I);const q=e.createGain();q.gain.setValueAtTime(1e-4,b),q.gain.exponentialRampToValueAtTime(F,b+I*.3),q.gain.exponentialRampToValueAtTime(1e-4,b+I),O.connect(G),G.connect(q),q.connect(i),q.connect(a),O.start(b,Math.random()*2,I+.1)},_=b=>{const I=Math.random()*1.8-.9,k=2300+Math.random()*1900,P=Math.floor(Math.random()*3),F=P===0?2:3+Math.floor(Math.random()*5),O=.008+Math.random()*.018;for(let G=0;G<F;G+=1){const q=b+G*(P===1?.09:.2)+Math.random()*.02,le=k*(P===2?1+.13*(G%3):1-G*.03);x(le,q,P===0?.24:.09,O,{to:le*(P===0?.76:1.22),side:I,echo:1.3,attack:.012})}};let S=0,C=1.5,R=4,N=0,U=0,W=6;return{update(b,I){if(e.state!=="running")return;const k=e.currentTime;S+=b;const P=.5+.3*Math.sin(S*.31)+.2*Math.sin(S*.83+1),F=(O,G,q=.4)=>O.gain.setTargetAtTime(G,k,q);F(f.gain,.05+.07*P*(.5+I.wind)),f.filter.frequency.setTargetAtTime(260+260*P,k,.6),F(h.gain,.006+.012*P*(.4+I.wind)),F(p.gain,I.rain*.052),F(m.gain,I.rain*.14),F(y.gain,Math.min(1,I.speed)*.014,.12),F(v,Math.max(0,I.night-.15)*.0065,1.5),F(d,.03+I.green*.025,2),g.frequency.setTargetAtTime(420+520*(1-I.night)*(1-I.rain*.5),k,2),C-=b*(1-I.rain*.92)*(1-Math.min(1,I.night*1.3)),C<=0&&(_(k+.02),C=.7+Math.random()*4.5),N-=b,N<=0&&(N=15,U=(U+1)%Dh.length,M.forEach((O,G)=>O.frequency.setTargetAtTime(bd*Math.pow(2,Dh[U][G]/12),k,1.6))),R-=b,R<=0&&(W=Math.max(3,Math.min(12,W+Math.round((Math.random()-.5)*4))),w(Jn(W),k+.02,.028,Math.random()*.8-.4),Math.random()<.4&&w(Jn(W+2),k+.42,.018,Math.random()*.8-.4),R=2.6+Math.random()*5*(1.2-Math.min(.7,I.green*1.4)))},play(b){const I=e.currentTime+.01;b==="grow"?(E(I,.95,500,2600,.07),x(98,I,1,.1,{to:147,attack:.12,echo:.3}),[5,7,9].forEach((k,P)=>w(Jn(k),I+.08+P*.09,.034))):b==="dry"?(E(I,.5,700,1500,.035),w(Jn(4),I+.04,.03)):b==="bud"?x(Jn(9),I,.22,.028,{to:Jn(10),glide:.1}):b==="join"?(x(420,I,.28,.12,{to:980,glide:.14}),[2,5,7,9,12].forEach((k,P)=>w(Jn(k),I+.16+P*.13,.055,(P-2)*.2)),E(I+.2,1.6,700,3200,.03)):b==="find"?[10,12,14].forEach((k,P)=>{w(Jn(k),I+P*.11,.04),x(Jn(k)*3,I+P*.11,.7,.005,{echo:1.4})}):b==="wake"?(x(300,I,.34,.05,{to:470,glide:.25,attack:.05}),x(360,I+.38,.4,.045,{to:620,glide:.2,attack:.05})):b==="tuck"?([7,5,4,2].forEach((k,P)=>w(Jn(k),I+P*.17,.045)),E(I,1.1,1400,500,.03)):b==="dusk"?[0,4,7,9].forEach((k,P)=>w(Jn(k),I+P*.42,.055)):[5,7,10].forEach((k,P)=>w(Jn(k),I+P*.3,.045))},bloom(b){if(e.state!=="running")return;const I=8+[0,2,4,1,3,6,5][b%7];w(Jn(I),e.currentTime+.01,.026,Math.sin(b*1.7)*.6)},drip(b,I){if(e.state!=="running")return;const k=.13/(1+b*b*.09);if(k<.003)return;const P=760+Math.random()*520;x(P,e.currentTime+.01,.16,k,{to:P*1.75,glide:.07,side:I,echo:1.2,attack:.003})}}}const Hs={position:new D,normal:new D},Cg=new D,Pg=new D,Kl=new D,Uh=new D,Lg=new nt,Fh=new Cn;function fo(t,e,n,i,r,s,o=1){e.at(n,i,Hs),e.along(n,Cg),e.up(n,i,Pg),Kl.copy(Cg).multiplyScalar(Math.cos(r)).addScaledVector(Pg,Math.sin(r)),Uh.crossVectors(Hs.normal,Kl).normalize(),Kl.crossVectors(Uh,Hs.normal).normalize(),Lg.makeBasis(Uh,Hs.normal,Kl),Fh.setFromRotationMatrix(Lg),t.position.copy(Hs.position).addScaledVector(Hs.normal,s),o>=1?t.quaternion.copy(Fh):t.quaternion.slerp(Fh,o)}const Cb=2.6;function Jx(t){const i=[],r=[],s=[];for(let a=0;a<=92;a+=1){const l=a/92,u=l*Cb*Math.PI*2,c=Math.exp((l-1)*2.15),f=.2*c,h=.155*c;for(let p=0;p<=16;p+=1){const m=p/16*Math.PI*2,y=f+Math.cos(m)*h;if(i.push(Math.sin(m)*h*1.12+(1-c)*t,Math.cos(u)*y,Math.sin(u)*y),r.push(l*6,p/16),a<92&&p<16){const v=a*17+p;s.push(v,v+1,v+16+1,v+1,v+16+2,v+16+1)}}}const o=new wt;return o.setAttribute("position",new He(i,3)),o.setAttribute("uv",new He(r,2)),o.setIndex(s),o.computeVertexNormals(),o}class Pb{constructor(e,n){this.wall=n,this.group=new Ht,this.u=0,this.v=0,this.mood="asleep",this.shelter=0,this.out=0,this.heading=0,this.speed=0,this.stretch=0,this.ride=0,this.stalks=[],this.head=new Ht;const i=jp(e);i.map.repeat.set(2,2),i.bump.repeat.set(2,2);const r=new qa({map:i.map,bumpMap:i.bump,bumpScale:1.6,color:14268812,roughness:.38,clearcoat:.5,clearcoatRoughness:.35}),s=new ii(1,28,16),o=s.getAttribute("position");for(let c=0;c<o.count;c+=1){const f=o.getZ(c),h=o.getY(c),p=f<0?1-.62*f*f:1-.32*f*f,m=Math.max(0,f-.35);o.setXYZ(c,o.getX(c)*.115*p*(h<-.2?1.25:1),Math.max(-.02,h*.09*p+.05)+m*m*.22,f*.44)}s.computeVertexNormals(),this.foot=new Mt(s,r),this.foot.castShadow=!0,this.footRest=new Float32Array(o.array),this.group.add(this.foot);const a=new Vn({map:i.map,color:2760987,roughness:.15});for(const[c,f,h,p]of[[-.045,.2,.0085,-.28],[.045,.2,.0085,.28],[-.035,.07,.006,-.5],[.035,.07,.006,.5]]){const m=new Ht,y=new Mt(new Ss(h*.75,h*1.7,f,8).translate(0,f/2,0),r);y.castShadow=!0,m.add(y);const v=new Mt(new ii(f>.1?.018:.009,10,8),f>.1?a:r);v.position.y=f,m.add(v),m.position.set(c,f>.1?.03:-.02,f>.1?0:.05),m.rotation.set(f>.1?.42:1.35,0,-p),this.stalks.push(m),this.head.add(m)}this.group.add(this.head);const l=xb(e),u=new Mt(Jx(.19),new qa({map:l.map,bumpMap:l.bump,bumpScale:1.4,roughness:.34,clearcoat:.7,clearcoatRoughness:.25,side:rn}));u.castShadow=!0,u.receiveShadow=!0,u.rotation.set(2.5,0,.16),this.shell=new Ht,this.shell.add(u),this.shell.position.set(-.045,.31,-.07),this.group.add(this.shell),this.group.scale.setScalar(1.35)}reset(e,n){this.u=e,this.v=n,this.mood="asleep",this.heading=.4,this.speed=0,this.out=0,this.shelter=0,this.pose(0,1)}settle(e,n){this.ride+=(e.heightAt(this.u,this.v)*.85-this.ride)*Zt(4,n)}distance(e,n){return Math.hypot(this.u-e,this.v-n)}update(e){const{dt:n}=e,i=this.distance(e.playerU,e.playerV),r=Math.hypot(Yt.u-this.u,Yt.v-this.v);let s=this.u,o=this.v,a=.1,l=0,u=1;this.mood==="asleep"?u=0:this.mood==="abed"?u=.08:e.sheltering&&i<2.4?(this.mood="tucked",s=e.playerU,o=e.playerV,a=.62,l=1.3,u=.62):e.need==="night"||e.evening?(this.mood="roaming",s=Yt.u,o=Yt.v,a=.12,l=1.15,r<.2&&(this.mood="abed")):e.need!==null?(this.mood="hiding",u=.06):(this.mood="roaming",e.lead&&i<5?(s=e.lead.u,o=e.lead.v,a=.7,l=.8):i>1.25&&(s=e.playerU,o=e.playerV,a=1.2,l=i<9?1:.6));const c=s-this.u,f=o-this.v,h=Math.hypot(c,f),p=Je(.42,1,Ve(e.field.coverAt(this.u,this.v)*1.3,0,1)),m=h>a&&this.out>.5?l*p:0;if(this.speed+=(m-this.speed)*Zt(2.2,n),h>a){let v=Math.atan2(f,c)+(qn(e.time*.4,0,3)-.5)*.7-this.heading;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;this.heading+=v*Zt(1.8,n)}const y=h>a*.8?this.speed:this.speed*.2;this.u=Ve(this.u+Math.cos(this.heading)*y*n,-hi,hi),this.v=Ve(this.v+Math.sin(this.heading)*y*n,.7,Ut.farEdge(this.u)-.3),this.out+=(u-this.out)*Zt(u>this.out?1.5:3,n),this.settle(e.field,n),this.stretch=(this.stretch+this.speed*n*5)%(Math.PI*200),this.pose(e.time,Zt(6,n))}rest(e,n){const i=this.mood==="asleep"||this.mood==="abed"?.06:.85;this.out+=(i-this.out)*Zt(1,e),this.speed=0,this.pose(n,1)}pose(e,n){fo(this.group,this.wall,this.u,this.v,this.heading,.07+this.ride,n);const i=this.foot.geometry.getAttribute("position"),r=Je(.42,1,this.out),s=.03*Math.min(1,this.speed*2);for(let o=0;o<i.count;o+=1){const a=this.footRest[o*3+2],l=1+Math.sin(a*26-this.stretch)*s;i.setXYZ(o,this.footRest[o*3]*Je(.8,1,this.out),this.footRest[o*3+1]*l*Je(.7,1,this.out),a*r*(1+Math.sin(this.stretch*.5)*s*1.4))}i.needsUpdate=!0,this.head.position.set(0,.125*Je(.6,1,this.out),.4*r),this.head.scale.setScalar(Math.max(.001,Ve((this.out-.12)*1.6,0,1)));for(let o=0;o<this.stalks.length;o+=1){const a=o<2;this.stalks[o].rotation.x=(a?.42:1.35)+Math.sin(e*1.3+o*2)*.14,this.stalks[o].scale.y=1+Math.sin(e*.9+o*1.7)*.08}this.shell.position.y=Je(.24,.31,this.out)+Math.sin(this.stretch)*.006,this.shell.rotation.z=Math.sin(this.stretch*.5)*.05,this.shell.rotation.x=Math.sin(e*.8)*.02}}const Zl=(t,e=28)=>new Ac(t.map(([n,i])=>new Te(n,i)),e);class Lb{constructor(e,n){this.wall=n,this.group=new Ht,this.all=[],this.stock=[];const i=jp(e),r=em(e),s=(_,S,C=0)=>new Vn({map:i.map,bumpMap:i.bump,bumpScale:1,color:_,roughness:S,metalness:C,side:rn}),o=(_,S)=>{const C=new Mt(_,S);return C.castShadow=!0,C.receiveShadow=!0,C},a=(_,S,C,R,N,...U)=>{const W=new Ht;W.add(...U),W.scale.setScalar(N),W.visible=!1,this.group.add(W),this.stock.push({name:_,line:S,u:C,v:R,found:!1,age:0,object:W})},l=o(Jx(0).scale(.45,1,1).rotateZ(Math.PI/2),s(13285268,.8));a("Ammonite","An ammonite. This stone was sea floor once.",-11.8,Ut.crest(-11.8)-1.1,1.25,l);const u=o(Zl([[0,0],[.09,.03],[.12,.12],[.1,.24],[.03,.31],[0,.34]]),s(12880453,.4)),c=o(Zl([[.02,0],[.11,.02],[.145,.08],[.12,.13],[.1,.13]]),new Vn({map:r.map,bumpMap:r.bump,bumpScale:4,color:13674616,roughness:.9,side:rn}));c.position.y=-.03;const f=new Ht;f.add(u,c),f.rotation.set(1.35,.3,.2),f.position.y=.13,a("Acorn","An acorn a jay hid and forgot.",-14.4,Ut.crest(-14.4)+1.5,1.2,f);const h=new Io(.22,1,10,24).rotateX(-Math.PI/2),p=h.getAttribute("position");for(let _=0;_<p.count;_+=1){const S=p.getZ(_)+.5,C=p.getX(_),R=Math.sin(Math.min(1,S*1.15+.06)*Math.PI)**.6;p.setXYZ(_,C*R+.09*S*S,.03+.22*(S-.45)**2+Math.abs(C)*.5,p.getZ(_)+Math.abs(C)*.5)}h.computeVertexNormals();const m=o(h,s(8366560,.55)),y=o(new Ss(.006,.012,1.15,6).rotateX(Math.PI/2).translate(.02,.05,0),s(16051416,.5));a("Feather","A jay's feather, blue at the edge.",.9,Ut.crest(.9)+1.3,.95,m,y);const v=o(new ii(.2,28,14,0,Math.PI*2,0,Math.PI*.52),s(10476768,.45));v.rotation.x=2.5,v.scale.set(1,1.2,1),v.position.y=.17,a("Eggshell","Half a thrush's egg. Whoever was in it has flown.",6.1,Ut.lowerTop(6.1)+.55,1.15,v);const d=o(Zl([[0,.03],[.07,.03],[.17,.035],[.2,.07],[.23,.06],[.235,.02],[.2,0],[0,0]]),s(15777378,.32,.85)),g=[[-.05,-.05],[.05,-.05],[-.05,.05],[.05,.05]].map(([_,S])=>{const C=o(new Ss(.02,.02,.012,10),s(2760724,1));return C.position.set(_,.036,S),C});a("Brass button","A brass button from somebody's good coat.",-8.7,Ut.lowerTop(-8.7)+.9,1.15,d,...g);const M=o(Zl([[.15,0],[.165,.02],[.145,.04],[.13,.2],[.1,.29],[.04,.32],[0,.325]]),s(14673646,.28,.9));M.rotation.z=.5,M.position.y=.05,a("Thimble","A thimble. A wren has been using it as a bath.",13.2,Ut.lowerTop(13.2)+.7,1.2,M);const x=o(new ii(.17,28,20),new qa({map:r.map,color:10481880,roughness:.04,clearcoat:1,envMapIntensity:3,emissive:3116920,emissiveIntensity:.4}));x.position.y=.16,a("Marble","A green glass marble, warm from the sun.",9.7,1.55,1.1,x);const w=[[0,.24,0],[0,.24,Math.PI/3],[0,.24,-Math.PI/3]].map(([,_,S])=>{const C=o(new No(.03,.02,_*2),s(3814443,1));return C.rotation.y=S,C}),E=o(new qp(.27,.014,6,40).rotateX(Math.PI/2),s(3814443,1));a("Mason's mark","A mason's mark. Somebody was proud of this stone.",14.6,Ut.crest(14.6)-1,.8,...w,E)}lay(e,n){const i=this.stock.map(r=>({find:r,key:e()})).sort((r,s)=>r.key-s.key);this.all=[],i.forEach(({find:r},s)=>{r.found=!1,r.age=0,r.object.visible=s<n,!(s>=n)&&(Math.hypot(r.u-Yt.u,r.v-Yt.v)<1&&(r.u+=1.4),fo(r.object,this.wall,r.u,r.v,e()*1.2+.4,.05),this.all.push(r))})}nearest(e,n){let i=null,r=1/0;for(const s of this.all){const o=Math.hypot(s.u-e,s.v-n);!s.found&&o<r&&(r=o,i=s)}return i}update(e){for(const n of this.all)n.found&&(n.age+=e,fo(n.object,this.wall,n.u,n.v,.8+.5*Math.exp(-n.age*1.5)*Math.sin(n.age*5),.05+.27*(1-Math.exp(-n.age*1.8))))}}const Jl=560,Ng=[16777215,16767466,16773288,14275327,16759241,13626111];function Nb(){const t=[],e=[],n=[],i=[],r=(l,u,c,f)=>{for(let h=0;h<3;h+=1)t.push(...l[h]),i.push(l[h][0]*2,.9,l[h][2]*2),e.push(...f>0?[u[h],u[h],u[h]]:[.36,.5,.16]),n.push(c[h],f)};for(const l of[0,2.1,4.2]){const u=Math.cos(l)*.03,c=Math.sin(l)*.03;r([[u,0,c],[-u,0,-c],[0,1,0]],[1,1,1],[0,0,0],0)}for(const l of[.4,3.4])r([[0,.3,0],[Math.cos(l)*.2,.5,Math.sin(l)*.2],[Math.cos(l+.5)*.12,.44,Math.sin(l+.5)*.12]],[1,1,1],[0,0,0],0);for(let l=0;l<6;l+=1){const u=l/6*Math.PI*2,c=(y,v,d)=>[Math.cos(u+y)*v,1+d,Math.sin(u+y)*v],f=c(0,.03,0),h=c(-.42,.3,.05),p=c(.42,.3,.05),m=c(0,.5,0);r([f,p,h],[.72,.95,.95],[0,.3,.3],1),r([h,p,m],[.95,.95,1.05],[.3,.3,.5],1)}const s=new wt,a=new il(.085,1).scale(1,.7,1).translate(0,1.03,0).getAttribute("position");for(let l=0;l<a.count;l+=1)t.push(a.getX(l),a.getY(l),a.getZ(l)),i.push(0,1,0),e.push(1,.72,.16),n.push(0,0);return s.setAttribute("position",new He(t,3)),s.setAttribute("normal",new He(i,3)),s.setAttribute("color",new He(e,3)),s.setAttribute("aFold",new He(n,2)),s}class Ib{constructor(e,n){this.wall=e,this.all=[],this.rand=Ii(17),this.point={position:new D,normal:new D},this.onOpen=()=>{};const i=Nb();this.state=new Hr(new Float32Array(Jl*2),2),this.state.setUsage(p1),this.hue=new Hr(new Float32Array(Jl*3),3),i.setAttribute("aState",this.state),i.setAttribute("aHue",this.hue);const r=new ws({vertexColors:!0,side:rn,emissive:16777215,emissiveIntensity:0});r.onBeforeCompile=s=>{s.uniforms.uTime=n.time,s.uniforms.uWind=n.wind,s.vertexShader=`attribute vec2 aFold;
attribute vec2 aState;
attribute vec3 aHue;
uniform float uTime;
uniform float uWind;
varying vec3 vHue;
${s.vertexShader}`.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float open = aState.y;
        vHue = mix(vec3(1.0), mix(aHue * vec3(0.62, 0.78, 0.5), aHue, open), aFold.y);
        transformed.xz *= mix(1.0, mix(0.2, 1.0, open), step(0.01, aFold.x));
        transformed.y += (1.0 - open) * aFold.x * 0.85 - open * open * aFold.x * 0.1;
        transformed *= aState.x;
        transformed.x += sin(uTime * 1.9 + instanceMatrix[3].x * 5.0 + instanceMatrix[3].y * 3.0) * (0.04 + uWind * 0.14) * position.y * aState.x;`),s.fragmentShader=`varying vec3 vHue;
${s.fragmentShader}`.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vHue;`)},this.mesh=new Xr(i,r,Jl),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}clear(){this.all.length=0,this.mesh.count=0}get opened(){let e=0;for(const n of this.all)n.opening&&(e+=1);return e}clearOf(e,n,i){for(const r of this.all)if(Math.abs(r.u-e)<i&&Math.hypot(r.u-e,r.v-n)<i)return!1;return this.all.length<Jl}plant(e,n,i){if(!this.clearOf(e,n,.2))return!1;const r=this.all.length;this.wall.at(e,n,this.point);const s=this.point.normal.clone();s.y+=.55,s.x+=(this.rand()-.5)*.5,s.z+=(this.rand()-.5)*.3,s.normalize();const o=new Cn().setFromUnitVectors(new D(0,1,0),s).multiply(new Cn().setFromAxisAngle(new D(0,1,0),this.rand()*6.3)),a=.24+this.rand()*.12;this.mesh.setMatrixAt(r,new nt().compose(this.point.position.clone().addScaledVector(this.point.normal,.16),o,new D(a,a,a))),this.mesh.instanceMatrix.needsUpdate=!0;const l=new Ne(Ng[(i+Math.floor(this.rand()*2.6))%Ng.length]);return this.hue.setXYZ(r,l.r,l.g,l.b),this.hue.needsUpdate=!0,this.all.push({u:e,v:n,grown:0,open:0,wait:0,opening:!1}),this.mesh.count=this.all.length,!0}update(e,n,i,r){const s=n>.25;for(let o=0;o<this.all.length;o+=1){const a=this.all[o];a.grown+=(1-a.grown)*Db(e),!a.opening&&s&&(a.wait<=0&&(a.wait=.25+Math.min(9,Math.hypot(a.u-i,a.v-r)*.45)+this.rand()*.7),a.wait-=e,a.wait<=0&&a.grown>.5&&(a.opening=!0,this.wall.at(a.u,a.v,this.point),this.onOpen(o,this.point.position))),a.opening&&(a.open=Math.min(1,a.open+e*.9));const l=a.open,u=l*l*(3-2*l)+Math.sin(l*Math.PI)*.22;this.state.setXY(o,a.grown,u)}this.all.length&&(this.state.needsUpdate=!0)}}const Db=t=>1-Math.exp(-3*t);function Ub(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<t.length;++c){const f=t[c];let h=0,p=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==t[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(n)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(n){let c=0;const f=[];for(let h=0;h<t.length;++h){const p=t[h].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+c);c+=t[h].attributes.position.count}l.setIndex(f)}for(const c in s){const f=Ig(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in o){const f=o[c][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<f;++h){const p=[];for(let y=0;y<o[c].length;++y)p.push(o[c][y][h]);const m=Ig(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Ig(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*n}const o=new e(s),a=new hn(o,n,i);let l=0;for(let u=0;u<t.length;++u){const c=t[u];if(c.isInterleavedBufferAttribute){const f=l/n;for(let h=0,p=c.count;h<p;h++)for(let m=0;m<n;m++){const y=c.getComponent(h,m);a.setComponent(h+f,m,y)}}else o.set(c.array,l);l+=c.count*n}return r!==void 0&&(a.gpuType=r),a}const Fb=`
  vec4 threeSides(sampler2D from, vec3 at) {
    vec3 share = pow(abs(normalize(vSide)), vec3(5.0));
    share /= share.x + share.y + share.z;
    return texture2D(from, at.xy) * share.z + texture2D(from, at.zy + 0.37) * share.x + texture2D(from, at.xz + 0.61) * share.y;
  }`,Ob=`
  uniform sampler2D bumpMap;
  uniform float bumpScale;
  vec2 dHdxy_fwd() {
    float here = threeSides(bumpMap, vSolid).x;
    float fade = 1.0 - mossy * 0.6;
    return bumpScale * fade * vec2(threeSides(bumpMap, vSolid + dFdx(vSolid)).x - here, threeSides(bumpMap, vSolid + dFdy(vSolid)).x - here);
  }
  vec3 perturbNormalArb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection) {
    vec3 vSigmaX = normalize(dFdx(surf_pos.xyz));
    vec3 vSigmaY = normalize(dFdy(surf_pos.xyz));
    vec3 vN = surf_norm;
    vec3 R1 = cross(vSigmaY, vN);
    vec3 R2 = cross(vN, vSigmaX);
    float fDet = dot(vSigmaX, R1) * faceDirection;
    vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
    return normalize(abs(fDet) * surf_norm - vGrad);
  }`;function kb(t,e,n){const i=jp(t),r=new Vn({map:i.map,bumpMap:i.bump,bumpScale:2.6,roughness:.94,metalness:0,vertexColors:!0});r.onBeforeCompile=o=>{o.uniforms.uField=n.field,o.uniforms.uWet=n.wet,o.vertexShader=`uniform sampler2D uField;
varying vec2 vPlace;
varying vec3 vSolid;
varying vec3 vSide;
${o.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vPlace = uv;
      vSolid = position * 0.238;
      vSide = normal;
      vec4 growth = texture2D(uField, uv);
      transformed += objectNormal * smoothstep(0.25, 0.9, growth.r) * (0.05 + 0.13 * growth.g);`),o.fragmentShader=`uniform sampler2D uField;
uniform float uWet;
varying vec2 vPlace;
varying vec3 vSolid;
varying vec3 vSide;
float mossy;
float damp;
${Fb}
${o.fragmentShader}`.replace("#include <map_fragment>","diffuseColor.rgb *= threeSides(map, vSolid).rgb * 1.25;").replace("#include <bumpmap_pars_fragment>",Ob).replace("#include <color_fragment>",`
      float grain = diffuseColor.r;
      #include <color_fragment>
      vec4 growth = texture2D(uField, vPlace);
      mossy = smoothstep(0.42, 0.74, growth.r + (grain - 0.6) * 0.5);
      float fine = threeSides(map, vSolid * 3.1).g;
      damp = clamp(max(growth.b, uWet * 0.75), 0.0, 1.0);
      diffuseColor.rgb *= mix(1.0, 0.5, damp);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.8, 1.0, 0.72), growth.b * 0.6);
      vec3 cushion = mix(vec3(0.02, 0.04, 0.008), vec3(0.13, 0.23, 0.04), fine * fine * 1.3);
      cushion = mix(cushion, vec3(0.24, 0.36, 0.05), growth.a * 0.6);
      diffuseColor.rgb = mix(diffuseColor.rgb, cushion, mossy);`).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor = mix(mix(roughnessFactor, 0.2, damp), 0.95, mossy);`)};const s=new Ht;for(const o of e.geometry){const a=new Mt(o,r);a.castShadow=!0,a.receiveShadow=!0,s.add(a)}return s}function Qx(t,e){const n=[],i=[],r=[],s=(a,l,u,c,f,h,p,m)=>{n.push(a,l,u);const y=Math.hypot(c*.55,1,f*.55);i.push(c*.55/y,1/y,f*.55/y),r.push(h,p,m)};for(let a=0;a<t;a+=1){const l=a%2===0,u=a/t*Math.PI*2,c=Math.cos(u),f=Math.sin(u),h=l?.42:.95,p=l?e:e*.62,m=.125,y=c*h*.5,v=f*h*.5,d=[0,-.1,0],g=[y-f*m,p*.62,v+c*m],M=[y+f*m,p*.62,v-c*m],x=[c*h,p,f*h];s(...d,c,f,.1,.17,.05),s(...M,c,f,.42,.56,.17),s(...g,c,f,.42,.56,.17),s(...g,c,f,.42,.56,.17),s(...M,c,f,.42,.56,.17),s(...x,c,f,.95,1.05,.42)}const o=new wt;return o.setAttribute("position",new He(n,3)),o.setAttribute("normal",new He(i,3)),o.setAttribute("color",new He(r,3)),o}const tm=`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`,Dg=16,Gs=[.42,2.9,5.2,7.6,br-.4];function Bb(t,e,n){const i=new Ht,r=[],s=t.quality==="low"?24:t.quality==="medium"?48:76,o=1/Math.sqrt(s),a=Ii(808),l=new ws({vertexColors:!0,side:rn});l.onBeforeCompile=w=>{w.uniforms.uField=n.field,w.uniforms.uTime=n.time,w.uniforms.uWind=n.wind,w.uniforms.uWet=n.wet,w.vertexShader=`uniform sampler2D uField;
uniform float uTime;
uniform float uWind;
attribute vec3 aPlace;
varying float vFresh;
${w.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 growth = texture2D(uField, aPlace.xy);
      // The sprigs go first and the cushion closes in under them.
      float risen = smoothstep(0.1 + aPlace.z * 0.26, 0.34 + aPlace.z * 0.26, growth.r);
      vFresh = growth.a;
      transformed *= risen * (0.85 + 0.62 * growth.g);
      // Stand on the cushion, however deep it has grown under this sprig.
      transformed.y += smoothstep(0.25, 0.9, growth.r) * (0.035 + 0.13 * growth.g) / length(instanceMatrix[1].xyz);
      transformed.xz += vec2(sin(uTime * 1.7 + aPlace.x * 190.0), cos(uTime * 1.3 + aPlace.y * 60.0)) * uWind * 0.16 * position.y;`),w.fragmentShader=`uniform float uWet;
varying float vFresh;
${w.fragmentShader}`.replace("#include <normal_fragment_begin>",tm).replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.35, 0.9), vFresh * 0.7);
      diffuseColor.rgb *= mix(1.0, 0.8, uWet);`)};const u=Qx(t.quality==="low"?6:8,1),c={position:new D,normal:new D},f=new D,h=new D,p=new D,m=new D(0,1,0),y=new Cn,v=new Cn,d=new D,g=new nt,M=new Ne,x=(hi*2+1.4)/Dg;for(let w=0;w<Dg*(Gs.length-1);w+=1){const E=-hi-.7+Math.floor(w/(Gs.length-1))*x,_=Gs[w%(Gs.length-1)],S=Gs[w%(Gs.length-1)+1],C=[],R=[],N=[];for(let I=_;I<S;I+=o)for(let k=E;k<E+x;k+=o){const P=k+(a()-.5)*o*1.5,F=I+(a()-.5)*o*1.5;if(F>Ut.farEdge(P)+.1)continue;e.at(P,F,c),e.along(P,f),e.up(P,F,h),p.copy(c.normal);const O=c.position.clone();e.at(P+.12,F,c);const G=c.position.clone().sub(O).dot(p);e.at(P,F+.12,c);const q=c.position.clone().sub(O).dot(p);p.addScaledVector(f,-G*5).addScaledVector(h,-q*5),p.y+=.25,p.normalize(),y.setFromUnitVectors(m,p),v.setFromAxisAngle(m,a()*Math.PI*2);const le=o*(.78+a()*.5);d.set(le,le*(.8+a()*.6),le),g.compose(O,y.multiply(v),d);for(const ne of g.elements)C.push(ne);R.push((P-jn)/Sa,F/br,a());const ie=qn(P*.55,F*.55,15),V=qn(P*1.9,F*1.9,19);M.setHSL(.2+ie*.085,.52+V*.14,.27+V*.1+a()*.06),N.push(M.r,M.g,M.b)}const U=R.length/3,W=new wt;W.setAttribute("position",u.getAttribute("position")),W.setAttribute("normal",u.getAttribute("normal")),W.setAttribute("color",u.getAttribute("color")),W.setAttribute("aPlace",new Hr(new Float32Array(R),3));const b=new Xr(W,l,U);b.instanceMatrix=new Hr(new Float32Array(C),16),b.instanceColor=new Hr(new Float32Array(N),3),b.receiveShadow=!0,b.computeBoundingSphere(),i.add(b),r.push({mesh:b,u0:E,u1:E+x,v0:_,v1:S})}return{group:i,sort(w){for(const E of r)E.mesh.visible=w.any(E.u0,E.u1,E.v0,E.v1)}}}const Vs=new D(0,1,0);function ss(t,e){const n=Math.max(0,Math.abs(e)-6);return(Nr(t*.12,e*.12,3,51)-.5)*(.5+Math.min(5,n*.08))+Math.min(9,n*n*.0016)}function Rd(t,e,n){t.onBeforeCompile=i=>{i.uniforms.uTime=e.time,i.uniforms.uWind=e.wind,i.vertexShader=`uniform float uTime;
uniform float uWind;
${i.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz;
      float gust = sin(uTime * 1.1 + root.x * 0.35 + root.z * 0.2) + 0.4 * sin(uTime * 2.7 + root.x * 1.3);
      transformed.x += gust * (0.25 + uWind) * ${n.toFixed(3)} * position.y * position.y;
      transformed.z += gust * 0.5 * uWind * ${n.toFixed(3)} * position.y * position.y;`),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",tm)}}function Ws(t,e,n,i){const r=new Xr(t,e,n),s=new nt,o=new Ne;let a=0;for(let l=0;l<n;l+=1)o.set(1,1,1),i(l,s,o)&&(r.setMatrixAt(a,s),r.setColorAt(a,o),a+=1);return r.count=a,r.computeBoundingSphere(),r}function zb(){const t=Ii(77),e=[],n=[],i=[];for(let s=0;s<6;s+=1){const o=t()*Math.PI*2,a=.1+t()*.42,l=.65+t()*.5,u=(t()-.5)*.4,c=(t()-.5)*.4,f=.035,h=-Math.sin(o)*f,p=Math.cos(o)*f,m=(y,v)=>{const d=v*(1-y*.9);e.push(u+Math.cos(o)*a*y*y+h*d,l*y,c+Math.sin(o)*a*y*y+p*d),n.push(Math.cos(o)*.3,.9,Math.sin(o)*.3),i.push(.22+y*.75,.3+y*.75,.16+y*.4)};for(const[y,v]of[[0,.5],[.5,1]])m(y,-1),m(y,1),m(v,-1),m(v,-1),m(y,1),m(v,1)}const r=new wt;return r.setAttribute("position",new He(e,3)),r.setAttribute("normal",new He(n,3)),r.setAttribute("color",new He(i,3)),r}function nm(){const t=[],e=[],n=[],i=a=>[Math.sin(a*1.75)*.62,a*.86],r=(a,l,u,c)=>{t.push(...a,...l,...u);for(let f=0;f<3;f+=1)e.push(0,.94,.34),n.push(.5*c,.72*c,.28*c)};for(let a=0;a<15;a+=1){const l=.1+a/15*.9,[u,c]=i(l),[f,h]=i(Math.min(1,l+.055)),p=.27*Math.sin(Math.min(1,(1.06-l)*1.25)*Math.PI*.5)*(.55+.45*lt(0,.3,l));for(const m of[-1,1])r([0,u,c],[m*p,u-p*.22,c+p*.42],[0,f,h],.75+l*.6)}for(let a=0;a<6;a+=1){const[l,u]=i(a/6),[c,f]=i((a+1)/6);r([-.012,l,u],[.012,l,u],[0,c,f],.5)}const o=new wt;return o.setAttribute("position",new He(t,3)),o.setAttribute("normal",new He(e,3)),o.setAttribute("color",new He(n,3)),o}function im(t){const e=new ws({vertexColors:!0,side:rn});return Rd(e,t,.07),e}function Hb(t,e){const n=new il(1,e),i=n.getAttribute("position"),r=n.getAttribute("uv"),s=new D;for(let o=0;o<i.count;o+=1){s.fromBufferAttribute(i,o).normalize();const a=.74+.5*qn(s.x*2.4+9,s.y*2.4+s.z*2.1,t)+.2*qn(s.x*7,s.y*7+s.z*6,t+3);i.setXYZ(o,s.x*a,s.y*a*.82,s.z*a),r.setXY(o,r.getX(o)*4,r.getY(o)*2.4)}return n.computeVertexNormals(),n}function Gb(t,e,n){const i=new Ht,r=t.quality==="low"?.35:t.quality==="medium"?.65:1,s=Ii(3003),o=vb(t);o.map.repeat.set(46,46),o.bump.repeat.set(46,46);const a=new Io(260,260,90,90).rotateX(-Math.PI/2),l=a.getAttribute("position");for(let ie=0;ie<l.count;ie+=1)l.setY(ie,ss(l.getX(ie),l.getZ(ie)));a.computeVertexNormals();const u=new Mt(a,new Vn({map:o.map,bumpMap:o.bump,bumpScale:4,roughness:1}));u.receiveShadow=!0,i.add(u);const c=zb(),f=new ws({vertexColors:!0,side:rn});Rd(f,n,.09);const h=new Cn,p=new D,m=new D,y={position:new D,normal:new D},v=(ie,V,ne,se,oe)=>Ws(c,f,Math.floor(ie*r),(fe,Se,Ye)=>{const we=(s()-.5)*oe;e.at(Math.max(-21,Math.min(21,we)),.45,y);const We=y.position.z+V+(ne-V)*Math.pow(s(),1.35);if(Nr(we*.3,We*.3,2,66)<.36)return!1;const Ie=se*(.6+s()*.8);m.set(we,ss(we,We)-.05,We),h.setFromAxisAngle(Vs,s()*Math.PI*2),Se.compose(m,h,p.set(Ie*1.1,Ie,Ie*1.1));const Ge=qn(we*.2,We*.2,4);return Ye.setHSL(.17+Ge*.08,.42+s()*.12,.27+s()*.1),!0}),d=v(3800,.1,5.6,.42,50);d.receiveShadow=!0,i.add(d,v(2600,7.5,24,1,90),v(5200,-4.6,-34,2.7,110));const g=new Ss(.008,.014,1,4,1,!0).translate(0,.5,0).toNonIndexed(),M=new il(.03,0).scale(1,.7,1).translate(0,1.02,0),x=Array.from({length:9},(ie,V)=>new Tc(.055,6).scale(.55,1,1).translate(0,.075,0).rotateX(-Math.PI/2+.35).rotateY(V/9*Math.PI*2).translate(0,1,0).toNonIndexed()),w=Ub([g,M,...x]),E=new Float32Array(w.getAttribute("position").count*3);for(let ie=0;ie<E.length/3;ie+=1){const V=ie>=g.getAttribute("position").count+M.getAttribute("position").count,ne=!V&&ie>=g.getAttribute("position").count;E[ie*3]=V?1:ne?.95:.2,E[ie*3+1]=V?1:ne?.6:.32,E[ie*3+2]=V?1:ne?.12:.1}w.setAttribute("color",new hn(E,3));const _=new ws({vertexColors:!0,side:rn});Rd(_,n,.09);const S=[16052194,15321162,13073328,14708826,9408470];i.add(Ws(w,_,Math.floor(1100*r),(ie,V,ne)=>{const se=(s()-.5)*90,oe=-6-s()*32,fe=qn(se*.09,oe*.12,90);m.set(se,ss(se,oe),oe);const Se=1.9+s()*1.6;return h.setFromAxisAngle(Vs,s()*6),V.compose(m,h,p.set(Se,Se,Se)),ne.setHex(S[Math.floor(fe*S.length*.999)]),!0}));const C=Ws(nm(),im(n),22*9,(ie,V,ne)=>{const se=Math.floor(ie/9),oe=Ii(700+se),fe=se%3===0?1:-1,Se=-20+oe()*40;if(fe>0&&Math.abs(Se)<13)return!1;const Ye=fe>0?3.4+oe()*2:-4.6-oe()*4,we=(fe>0?2.1:3.2)*(.8+oe()*.5);return m.set(Se,ss(Se,Ye),Ye),h.setFromAxisAngle(Vs,ie%9*.698+oe()),V.compose(m,h,p.set(we,we*(.8+.3*qn(ie,1,2)),we)),ne.setHSL(.24,.5,.42),!0});C.castShadow=!0,i.add(C);const R=_b(t);R.map.repeat.set(3,7),R.bump.repeat.set(3,7);const N=new Vn({map:R.map,bumpMap:R.bump,bumpScale:6,roughness:.95}),U=em(t),W=new Vn({map:U.map,bumpMap:U.bump,bumpScale:5,roughness:.8}),b=new Ss(.62,1,1,18,14,!0).translate(0,.5,0),I=b.getAttribute("position");for(let ie=0;ie<I.count;ie+=1){const V=I.getY(ie),ne=Math.atan2(I.getZ(ie),I.getX(ie)),se=1+.9*Math.exp(-V*13)*(.6+.4*Math.sin(ne*5))+.05*Math.sin(ne*7+V*5);I.setXYZ(ie,I.getX(ie)*se+.25*Math.sin(V*2.4),V,I.getZ(ie)*se)}b.computeVertexNormals();const k=Hb(12,5),P=[[-24.6,-1.6,2.5,34],[24.4,-2.6,2.1,30]];for(let ie=0;ie<17;ie+=1){const V=Math.PI*(1.02+ie/16*.96),ne=48+s()*34;P.push([Math.cos(V)*ne*1.25,Math.sin(V)*ne,1+s()*1.1,17+s()*13])}for(let ie=0;ie<9;ie+=1)P.push([-60+ie*15+s()*6,52+s()*24,1.2+s(),18+s()*12]);const F=Ws(b,N,P.length,(ie,V)=>{const[ne,se,oe,fe]=P[ie];return m.set(ne,ss(ne,se)-.6,se),h.setFromAxisAngle(Vs,ie*1.7),V.compose(m,h,p.set(oe,fe,oe)),!0});F.castShadow=!0,F.receiveShadow=!0;const O=Ws(k,W,P.length*7,(ie,V,ne)=>{const[se,oe,fe,Se]=P[Math.floor(ie/7)],Ye=ie%7,we=Ye*2.4+ie,We=Ye===0?0:Se*.25;m.set(se+Math.cos(we)*We,ss(se,oe)+Se*(.82+Ye%3*.12),oe+Math.sin(we)*We),Math.abs(se)<26&&Math.abs(oe)<4&&(m.y+=3);const Ie=Se*(.2+.09*s())+fe;return h.setFromAxisAngle(Vs,s()*6),V.compose(m,h,p.set(Ie,Ie*.85,Ie)),ne.setHSL(.2+s()*.07,.35,.62+s()*.2),!0});O.castShadow=!0,i.add(F,O);const G=[[-20.6,1.2,1.4,2.2],[-21.8,3.7,.2,2.8],[-20.9,6.2,-1.6,2.2],[-22.6,1.4,3,2.6],[-22,7.6,-2.8,2.4],[20.9,1.1,1.6,2.3],[21.9,3.9,0,2.7],[21.2,6.4,-1.9,2.2],[22.8,1.3,3.2,2.7],[22,7.8,-3,2.5]];for(let ie=0;ie<16;ie+=1){const V=-52+s()*104,ne=-20-s()*26;G.push([V,ss(V,ne)+.5,ne,1.7+s()*2.2])}const q=Ws(k,W,G.length,(ie,V,ne)=>{const[se,oe,fe,Se]=G[ie];return e.at(Math.max(-21,Math.min(21,se)),.45,y),m.set(se,oe,ie<10?fe+y.position.z-.6:fe),h.setFromAxisAngle(Vs,ie*1.3),V.compose(m,h,p.set(Se,Se,Se)),ne.setHSL(.24,.3,.5+s()*.16),!0});q.castShadow=!0,q.receiveShadow=!0,i.add(q);const le=new Vn({map:o.map,color:11124114,roughness:1});for(let ie=0;ie<9;ie+=1){const V=new Mt(new ii(1,32,12,0,Math.PI*2,0,Math.PI/2),le),ne=105+ie%3*26,se=Math.PI*(1.05+ie/8*.9);V.position.set(Math.cos(se)*ne*1.2,-3,Math.sin(se)*ne),V.scale.set(46+ie%4*10,15+ie*7%5*5,30),V.rotation.y=ie,i.add(V)}return i}const $t=8,Bt=Sa*$t,wn=br*$t;class Vb{constructor(){this.cover=new Float32Array(Bt*wn),this.depth=new Float32Array(Bt*wn),this.damp=new Float32Array(Bt*wn),this.soak=new Float32Array(Bt*wn),this.fresh=new Float32Array(Bt*wn),this.open=new Uint8Array(Bt*wn),this.bytes=new Uint8Array(Bt*wn*4),this.room=0,this.covered=0,this.line=0,this.due=0,this.texture=new Gp(this.bytes,Bt,wn,Ri,Hn),this.texture.magFilter=Tn,this.texture.minFilter=Tn;for(let e=0;e<wn;e+=1)for(let n=0;n<Bt;n+=1){const i=jn+(n+.5)/$t,r=(e+.5)/$t,s=Math.abs(i)<hi+.6&&r>.45&&r<Ut.farEdge(i);this.open[e*Bt+n]=s?1:0,s&&(this.room+=1)}}clear(){this.cover.fill(0),this.depth.fill(0),this.fresh.fill(0),this.damp.fill(0),this.covered=0;for(let e=0;e<wn;e+=1)for(let n=0;n<Bt;n+=1){const i=(e+.5)/$t;this.soak[e*Bt+n]=.5*(1-lt(.2,1.7,i+Nr(n*.12,0,2,3)-.5))}}soakNow(){this.damp.set(this.soak)}seep(e,n,i,r){const s=Math.ceil((r+.8)*$t),o=(e-jn)*$t;for(let a=Math.max(0,Math.floor((n-i)*$t));a<Math.min(wn,(n+.7)*$t);a+=1){const l=(a+.5)/$t,u=(n-l)/i,c=(Nr(l*.8,e,2,41)-.5)*1.3*Ve(u*3,0,1);for(let f=Math.max(0,Math.floor(o-s-8));f<Math.min(Bt,o+s+8);f+=1){const h=jn+(f+.5)/$t,p=Math.abs(h-e-c)/(r*(.55+.7*Ve(u,0,1))),m=lt(-.7/i,.02,u)*(1-lt(.65,1,u)),y=(1-lt(.45,1.25,p+(Nr(h*3,l*3,2,8)-.5)*.5))*m,v=a*Bt+f;this.soak[v]=Math.max(this.soak[v],y)}}}index(e,n){const i=Ve(Math.floor((e-jn)*$t),0,Bt-1);return Ve(Math.floor(n*$t),0,wn-1)*Bt+i}coverAt(e,n){return this.cover[this.index(e,n)]}heightAt(e,n){const i=this.index(e,n);return lt(.3,.9,this.cover[i])*(.1+.17*this.depth[i])}any(e,n,i,r){for(let s=i-.1;s<=r+.1;s+=.12)for(let o=e-.1;o<=n+.1;o+=.12)if(this.cover[this.index(o,s)]>.2)return!0;return!1}dampAt(e,n){return this.damp[this.index(e,n)]}raise(e,n,i,r){const s=this.cover[e];n>s&&(this.cover[e]=n,this.fresh[e]=Math.min(1,this.fresh[e]+(n-s)*1.6*r),s<.5&&n>=.5&&(this.covered+=1)),i>this.depth[e]&&(this.depth[e]=i)}grow(e,n,i,r,s){const o=Math.max(0,Math.floor((e-i-jn)*$t)),a=Math.min(Bt-1,Math.ceil((e+i-jn)*$t)),l=Math.max(0,Math.floor((n-i)*$t)),u=Math.min(wn-1,Math.ceil((n+i)*$t));for(let c=l;c<=u;c+=1)for(let f=o;f<=a;f+=1){const h=c*Bt+f;if(!this.open[h])continue;const p=jn+(f+.5)/$t,m=(c+.5)/$t,y=(Nr(p*1.7,m*1.7,3,61)-.5)*.7,v=Math.hypot(p-e,m-n)/i+y;if(v>=1)continue;const d=1-lt(.35,1,v);this.raise(h,Math.min(1,this.cover[h]+r*d),Math.min(1,this.depth[h]+s*d),1)}}update(e,n){for(this.due+=e*40;this.due>=1;){this.due-=1,this.line=(this.line+1)%wn;const i=this.line,r=wn/40;for(let s=1;s<Bt-1;s+=1){const o=i*Bt+s,a=this.cover[o];if(this.fresh[o]=Math.max(0,this.fresh[o]-r*.13),this.damp[o]+=(this.soak[o]-this.damp[o])*Math.min(1,r*.22),!this.open[o]||a>=1){a>=1&&this.depth[o]<1&&(this.depth[o]=Math.min(1,this.depth[o]+r*(.002+.02*this.damp[o]+n*.006)));continue}if(Math.max(this.cover[o-1],this.cover[o+1],i>0?this.cover[o-Bt]:0,i<wn-1?this.cover[o+Bt]:0)<.62)continue;const u=Ve(this.damp[o]+n*.45,0,1);this.raise(o,Math.min(1,a+r*(.003+u*.075)),this.depth[o],.5)}}for(let i=0;i<this.cover.length;i+=1){const r=i*4;this.bytes[r]=this.cover[i]*255,this.bytes[r+1]=this.depth[i]*255,this.bytes[r+2]=this.damp[i]*255,this.bytes[r+3]=this.fresh[i]*255}this.texture.needsUpdate=!0}get share(){return this.covered/this.room}}const jo=new D,Wb="rgba(247, 243, 230, 0.96)",jx="rgba(17, 22, 14, 0.62)",ey="rgba(190, 228, 250, 0.98)";function Xb(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function ty(t,e,n,i){t.beginPath(),t.moveTo(e,n-i*1.5),t.bezierCurveTo(e+i*.4,n-i*.7,e+i,n-i*.2,e+i,n+i*.35),t.arc(e,n+i*.35,i,0,Math.PI),t.bezierCurveTo(e-i,n-i*.2,e-i*.4,n-i*.7,e,n-i*1.5)}function Yb(t,e,n,i,r){const s=r/2;t.beginPath(),t.arc(e+s,n+s,s,Math.PI/2,Math.PI*1.5),t.arc(e+i-s,n+s,s,-Math.PI/2,Math.PI/2),t.closePath()}function qb(t,e,n,i){const{free:r,inset:s,width:o,height:a}=e,l=e.shape!=="wide",u=l?128:172,c=l?36:44;let f=o-s.right;for(const S of[e.pause,e.counters])S&&S.top+S.bottom<a&&(f=Math.min(f,S.left));const h=e.objective?e.objective.right:s.left,p=f-h>=u+28,m=p?Ve(o/2-u/2,h+14,f-14-u):(r.left+r.right)/2-u/2,y=p?s.top+12:r.top+8;t.fillStyle=jx,Yb(t,m,y,u,c),t.fill();const v=m+c*.5,d=m+u-c*.5,g=y+c-11,M=c-24,x=S=>[v+(d-v)*S,g-Math.sin(S*Math.PI)*M],w=(S,C)=>{t.beginPath();for(let R=0;R<=24;R+=1){const[N,U]=x(S+(C-S)*R/24);R===0?t.moveTo(N,U):t.lineTo(N,U)}t.stroke()};t.lineCap="round",t.lineWidth=2,t.strokeStyle="rgba(247, 243, 230, 0.34)",w(0,1),t.strokeStyle="rgba(247, 222, 150, 0.95)",w(0,Math.max(.004,n));for(const S of i){const[C,R]=x((S.from+S.to)/2);t.fillStyle=n>S.to?"rgba(190, 222, 240, 0.4)":ey,ty(t,C,R+8,3),t.fill()}const[E,_]=x(n);return t.fillStyle="rgba(17, 22, 14, 0.6)",t.beginPath(),t.arc(E,_,7.5,0,Math.PI*2),t.fill(),t.fillStyle="#ffd873",t.beginPath(),t.arc(E,_,5.5,0,Math.PI*2),t.fill(),y+c}function $b(t,e,n,i,r,s){if(t.fillStyle=jx,t.beginPath(),t.arc(n,i,r,0,Math.PI*2),t.fill(),s!==null&&(t.save(),t.translate(n,i),t.rotate(s),t.beginPath(),t.moveTo(r+7,0),t.lineTo(r+.5,-5),t.lineTo(r+.5,5),t.closePath(),t.fillStyle=Wb,t.fill(),t.restore()),t.lineWidth=1.8,t.lineCap="round",e==="water")t.fillStyle=ey,ty(t,n,i+r*.08,r*.4),t.fill();else if(e==="snail"){t.strokeStyle="rgba(255, 205, 140, 0.98)",t.beginPath();for(let o=0;o<=40;o+=1){const a=o/40,l=a*Math.PI*4.2+1.2,u=r*.62*a;o===0?t.moveTo(n,i):t.lineTo(n+Math.cos(l)*u,i+Math.sin(l)*u)}t.stroke()}else t.strokeStyle="rgba(206, 228, 140, 0.98)",t.beginPath(),t.arc(n,i+r*.3,r*.52,Math.PI,0),t.lineTo(n-r*.52,i+r*.3),t.stroke()}function Kb(t,e,n){const i=t.getContext("2d");if(!i||(i.clearRect(0,0,t.width,t.height),n.shown<.02))return;i.globalAlpha=n.shown;const r=qb(i,e,n.day,n.showers),{camera:s}=n,{free:o,width:a,height:l}=e,u=13,c=u+12,f=o.left+c,h=o.right-c,p=Math.max(o.top,r)+c,m=o.bottom-c;if(h-f<60||m-p<24){i.globalAlpha=1;return}const y=Math.tan(s.fov*Math.PI/360),v=[];for(const d of n.signs){jo.copy(d.at).applyMatrix4(s.matrixWorldInverse);const g=-jo.z;let M=g>.1?a/2+jo.x/(g*y*s.aspect)*(a/2):jo.x>=0?a*2:-a,x=g>.1?l/2-jo.y/(g*y)*(l/2)-30:l*.5,w=null;if(M<f||M>h||x<p||x>m){const S=Ve(a/2,f,h),C=Ve(l/2,p,m),R=M-S,N=x-C,U=R>0?(h-S)/R:R<0?(f-S)/R:1,W=N>0?(m-C)/N:N<0?(p-C)/N:1,b=Math.min(U,W,1);M=S+R*b,x=C+N*b,w=Math.atan2(N,R)}const E=u*2+11;for(let S=0;S<6;S+=1){const C=v.find(([R,N])=>Math.hypot(R-M,N-x)<E-1);if(!C)break;x=C[1]+(x>=C[1]&&C[1]+E<m?E:-E)}if(x<p||x>m)continue;v.push([M,x]);const _=d.urgent?n.still?1.1:1+.12*Math.sin(n.time*4):1;i.globalAlpha=n.shown*(d.urgent?1:Ve(1.15-d.distance/42,.5,.95)),$b(i,d.kind,M,x,u*_,w)}i.globalAlpha=1}const Ql=9,Ug=9,jl=11;function Zb(t,e){const n=new Ht,i=new Ht;n.add(i);const r=Ii(99),s=em(t),o=new ii(1,40,18,0,Math.PI*2,0,Math.PI*.56),a=o.getAttribute("position");for(let k=0;k<a.count;k+=1){const P=a.getX(k),F=a.getZ(k),O=.86+.34*qn(P*1.9+4,F*1.9+4,6);a.setXYZ(k,P*.6*O,a.getY(k)*.33*O-.02,F*.6*O)}o.computeVertexNormals();const l=new Mt(o,new Vn({map:s.map,bumpMap:s.bump,bumpScale:3,color:10138962,roughness:.95}));l.castShadow=!0,l.receiveShadow=!0,i.add(l);const u=t.quality==="low"?170:340,c=new ws({vertexColors:!0,side:rn,emissive:3955216,emissiveIntensity:.35});c.onBeforeCompile=k=>{k.uniforms.uTime=e.time,k.vertexShader=`uniform float uTime;
${k.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.xz += vec2(sin(uTime * 2.1 + instanceMatrix[3].x * 9.0), cos(uTime * 1.7 + instanceMatrix[3].z * 9.0)) * 0.09 * position.y;`),k.fragmentShader=k.fragmentShader.replace("#include <normal_fragment_begin>",tm)};const f=new Xr(Qx(8,1),c,u),h=new nt,p=new Cn,m=new Cn,y=new D(0,1,0),v=new D,d=new D,g=new D,M=new Ne;for(let k=0;k<u;k+=1){const P=1-(k+.5)/u*.98,F=k*2.39996,O=Math.sqrt(1-P*P),G=Math.cos(F)*O,q=Math.sin(F)*O,le=.86+.34*qn(G*1.9+4,q*1.9+4,6);d.set(G*.6*le,P*.33*le-.01,q*.6*le),v.set(G*.9,P*1.1+.15,q*.9).normalize(),p.setFromUnitVectors(y,v),m.setFromAxisAngle(y,r()*6.3);const ie=.078+r()*.035;h.compose(d,p.multiply(m),g.set(ie,ie*1.15,ie)),f.setMatrixAt(k,h),M.setHSL(.205+r()*.045,.62,.43+r()*.12),f.setColorAt(k,M)}f.receiveShadow=!0,i.add(f);const x=new Px([new D(0,0,0),new D(.012,.3,.01),new D(.035,.56,.02),new D(.095,.66,.03)]),w=new $p(x,12,.0085,5,!1),E=new Ac([[0,0],[.026,.012],[.036,.05],[.031,.095],[.035,.1],[.014,.128],[0,.136]].map(([k,P])=>new Te(k,P)),10);E.rotateZ(-1.9).translate(.095,.655,.03);const _=new Vn({map:s.map,color:14182458,roughness:.6}),S=new Vn({map:s.map,bumpMap:s.bump,color:15773776,roughness:.5,emissive:8014352,emissiveIntensity:.35}),C=[];for(let k=0;k<Ug;k+=1){const P=new Ht,F=k*2.39996+.7,O=.09+.27*Math.sqrt(k/Ug);P.position.set(Math.cos(F)*O,.24-O*.24,Math.sin(F)*O);const G=new Ht;G.rotation.y=r()*6.3,G.scale.setScalar(.72+r()*.55);const q=new Mt(w,_),le=new Mt(E,S);q.castShadow=!0,le.castShadow=!0,G.add(q,le),P.add(G),i.add(P),C.push({pivot:P,x:0,z:0,vx:0,vz:0,loose:.8+r()*.5,restX:Math.cos(F)*O*.9,restZ:Math.sin(F)*O*.9})}const R=new qa({color:12573924,roughness:.03,metalness:0,transparent:!0,opacity:.45,envMapIntensity:4,clearcoat:1,emissive:8368317,emissiveIntensity:.06}),N=new ii(1,16,12),U=[];for(let k=0;k<Ql;k+=1){const P=new Mt(N,R),F=k*2.39996+2,O=.14+.36*Math.sqrt((k+.4)/Ql);P.position.set(Math.cos(F)*O,.37-O*O*.72,Math.sin(F)*O),U.push(P),i.add(P)}const W=new Xr(nm(),im(e),jl);W.castShadow=!0,W.frustumCulled=!1;for(let k=0;k<jl;k+=1)W.setColorAt(k,M.setHSL(.22,.6,.62));i.add(W);let b=0,I=0;return{group:n,update(k,P){const F=P.time;b+=(P.shelter-b)*Zt(5,k);const O=Math.hypot(P.side,P.front);I+=(Math.min(1,O/3)-I)*Zt(6,k);const G=Math.sin(F*7)*.05*I,q=Math.sin(F*1.4)*.018,le=1+P.surge*.28,ie=(1+q*2+b*.25-I*.14)*(1+P.surge*.5);l.scale.set((1-I*.06+q)*le,ie,(1+I*.16+G)*le),f.scale.copy(l.scale);for(const V of C){const ne=34*V.loose;V.vx+=(-(V.x-V.restX*(1+b))*ne-V.vx*3.6-P.side*5.2+Math.sin(F*1.3+V.loose*9)*(.6+e.wind.value*3))*k,V.vz+=(-(V.z-V.restZ*(1+b))*ne-V.vz*3.6-P.front*5.2+Math.cos(F*1.1+V.loose*7)*(.6+e.wind.value*3))*k,V.x=Ve(V.x+V.vx*k,-1,1),V.z=Ve(V.z+V.vz*k,-1,1),V.pivot.rotation.set(V.z,0,-V.x),V.pivot.scale.setScalar(1+P.surge*.25)}for(let V=0;V<Ql;V+=1){const se=Ve(P.dew*Ql-V,0,1)*(.05+.022*Math.sin(V*2.3))*(1+.05*Math.sin(F*3+V));U[V].visible=se>.004,U[V].scale.set(se,se*.82,se)}if(W.visible=b>.02,W.visible){for(let V=0;V<jl;V+=1){const ne=V/jl*Math.PI*2+.2;m.setFromAxisAngle(y,ne),v.set(1,0,0),p.setFromAxisAngle(v,Je(-1.1,.12,b)),d.set(Math.sin(ne)*.16,.12,Math.cos(ne)*.16);const se=b*(1.12+.16*Math.sin(V*2.7));h.compose(d,m.multiply(p),g.set(se,se,se)),W.setMatrixAt(V,h)}W.instanceMatrix.needsUpdate=!0}}}}const eu=[{at:0,sun:16754027,sunPower:1.5,high:5535647,low:15906188,hemi:11124696,ground:5919040,fill:.95,stars:.12},{at:.09,sun:16761994,sunPower:2.7,high:6263750,low:16045740,hemi:12177638,ground:7037256,fill:1,stars:0},{at:.28,sun:16771528,sunPower:3.2,high:5017552,low:13624042,hemi:12901616,ground:7301708,fill:1.05,stars:0},{at:.48,sun:16774108,sunPower:3.3,high:4163279,low:13230056,hemi:13230322,ground:7827535,fill:1.05,stars:0},{at:.72,sun:16768166,sunPower:3.3,high:5080765,low:15522224,hemi:12571362,ground:7825992,fill:1,stars:0},{at:.86,sun:16754014,sunPower:2.9,high:5008283,low:16168056,hemi:11121871,ground:7034432,fill:.95,stars:0},{at:.94,sun:16742984,sunPower:1.5,high:3359343,low:14845022,hemi:8688314,ground:4866104,fill:1.1,stars:.35},{at:1,sun:10991336,sunPower:.8,high:1844808,low:8020086,hemi:7307438,ground:3421242,fill:1.15,stars:1}],Jb=`
  varying vec3 vWay;
  void main() {
    vWay = normalize(position);
    vec4 at = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
    gl_Position = at.xyww;
  }`,Qb=`
  varying vec3 vWay;
  uniform vec3 uHigh;
  uniform vec3 uLow;
  uniform vec3 uSunColor;
  uniform vec3 uSun;
  uniform float uCloud;
  uniform float uStars;
  uniform float uRainbow;
  uniform float uTime;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; }
    return s;
  }
  void main() {
    vec3 way = normalize(vWay);
    float h = max(way.y, 0.0);
    vec3 color = mix(uLow, uHigh, pow(smoothstep(0.0, 0.75, h), 0.62));
    float toSun = max(dot(way, uSun), 0.0);
    color += uSunColor * (pow(toSun, 7.0) * 0.28 + pow(toSun, 60.0) * 0.5) * (1.0 - uCloud * 0.75);
    color += uSunColor * smoothstep(0.9988, 0.9994, toSun) * 7.0 * (1.0 - uCloud);
    vec2 drift = way.xz / (h + 0.22) * 1.15 + vec2(uTime * 0.006, uTime * 0.002);
    float field = fbm(drift);
    float cover = smoothstep(mix(0.56, 0.12, uCloud), mix(0.82, 0.62, uCloud), field) * smoothstep(0.0, 0.12, h);
    vec3 lit = mix(uLow, uSunColor, 0.35) * 1.05 + 0.1;
    vec3 under = mix(uLow, uHigh, 0.55) * 0.72;
    vec3 cloud = mix(lit, under, smoothstep(0.35, 0.95, field + uCloud * 0.2));
    cloud = mix(cloud, vec3(dot(cloud, vec3(0.33))) * vec3(0.8, 0.86, 0.94), uCloud * 0.8);
    color = mix(color, cloud, cover * 0.88);
    vec2 cell = floor(way.xy * 240.0 / (abs(way.z) + 0.5));
    float star = step(0.9962, hash(cell)) * (0.6 + 0.4 * sin(uTime * 1.4 + hash(cell + 3.0) * 30.0));
    color += vec3(0.85, 0.9, 1.0) * star * uStars * smoothstep(0.08, 0.35, h) * (1.0 - cover);
    float arc = acos(clamp(dot(way, normalize(vec3(0.42, -0.26, -1.0))), -1.0, 1.0));
    float band = (arc - 0.60) / 0.062;
    if (band > 0.0 && band < 1.0) {
      vec3 hue = clamp(abs(fract(vec3(0.78 - band * 0.78) + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
      color += hue * uRainbow * 0.34 * smoothstep(0.0, 0.25, band) * smoothstep(1.0, 0.75, band) * smoothstep(-0.02, 0.1, way.y);
    }
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function jb(t,e){const n={uHigh:{value:new Ne},uLow:{value:new Ne},uSunColor:{value:new Ne},uSun:{value:new D(0,1,0)},uCloud:{value:0},uStars:{value:0},uRainbow:{value:0},uTime:{value:0}},i=new fn({uniforms:n,vertexShader:Jb,fragmentShader:Qb,side:An,depthWrite:!1,fog:!1}),r=new Mt(new ii(60,40,24),i);r.frustumCulled=!1,r.renderOrder=-1;const s=new Ed(16777215,3);s.castShadow=!0;const o=t.quality==="high"?2048:1024;s.shadow.mapSize.set(o,o),s.shadow.camera.left=-11,s.shadow.camera.right=11,s.shadow.camera.top=11,s.shadow.camera.bottom=-11,s.shadow.camera.near=4,s.shadow.camera.far=90,s.shadow.bias=-6e-4,s.shadow.normalBias=.045,s.shadow.radius=3;const a=new Dx(16777215,7829367,1),l=new zp(16777215,.012);e.fog=l,e.add(r,s,s.target,a);const u=new D(-.35,.75,.6),c=new Ne,f=new Ne,h=(m,y,v,d)=>m.setHex(y).lerp(f.setHex(v),d),p={dome:r,sun:s,hemisphere:a,fog:l,rain:0,cloud:0,rainbow:0,night:0,update(m,y,v,d){let g=0;for(;g<eu.length-2&&y>eu[g+1].at;)g+=1;const M=eu[g],x=eu[g+1],w=lt(M.at,x.at,y);let E=0,_=0,S=0;for(const I of v)E=Math.max(E,lt(I.from,I.from+.025,y)*(1-lt(I.to-.03,I.to,y))*I.strength),_=Math.max(_,lt(I.from-.05,I.from+.01,y)*(1-lt(I.to-.03,I.to+.05,y))*Je(.5,1,I.strength)),S=Math.max(S,lt(I.to-.035,I.to+.005,y)*(1-lt(I.to+.035,I.to+.075,y)));p.rain=E,p.cloud=_,p.rainbow=S*lt(.1,.3,y),p.night=Je(M.stars,x.stars,w),h(n.uHigh.value,M.high,x.high,w),h(n.uLow.value,M.low,x.low,w),h(n.uSunColor.value,M.sun,x.sun,w),s.color.copy(n.uSunColor.value),s.intensity=Je(M.sunPower,x.sunPower,w)*Je(1,.2,_),h(a.color,M.hemi,x.hemi,w),h(a.groundColor,M.ground,x.ground,w),a.intensity=Je(M.fill,x.fill,w)*Je(1,1.25,_)*1.25,c.setRGB(.5,.56,.6).multiplyScalar(Je(.95,.35,p.night)),n.uHigh.value.lerp(c,_*.72),c.multiplyScalar(1.25),n.uLow.value.lerp(c,_*.6),n.uCloud.value=Ve(.18+_*.82,0,1),n.uStars.value=p.night,n.uRainbow.value=p.rainbow,n.uTime.value+=m,l.color.copy(n.uLow.value).lerp(n.uHigh.value,.22),l.density=Je(.0085,.017,_)+.009*(1-lt(0,.14,y));const C=Je(-.32,1.12,y)*Math.PI,R=Math.max(.1,Math.sin(Ve(.05+y,0,1)*Math.PI)),N=Math.cos(Ve(C/1.44+.32,0,Math.PI)),U=Je(.62,.95,Math.sin(y*Math.PI))-lt(.7,.96,y)*1.15;n.uSun.value.set(N*1.15,R*1.05,U).normalize();const W=lt(.955,.985,y);s.position.copy(n.uSun.value),W>0&&s.position.lerp(u,W).normalize();const b=22/o;s.target.position.set(Math.round(d.x/b)*b,Math.round(d.y/b)*b,Math.round(d.z/b)*b),s.position.multiplyScalar(42).add(s.target.position)}};return p}function e3(t){const e=new Hp,n=t.canvas2d(16,128),i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,128);r.addColorStop(0,"#7fa6cf"),r.addColorStop(.46,"#e6ecdf"),r.addColorStop(.52,"#7b8655"),r.addColorStop(1,"#3b4128"),i.fillStyle=r,i.fillRect(0,0,16,128);const s=new Ax(n);s.colorSpace=Bn;const o=new Mt(new ii(10,24,16),new Eo({map:s,side:An})),a=new Mt(new ii(1.3,16,12),new Eo({color:new Ne(9,8,6.4)}));a.position.set(4,6,5),e.add(o,a);const l=new $a(t.renderer),u=l.fromScene(e,.03).texture;return l.dispose(),u}const tu=[[-15.4,"upper",.8],[-13.2,"lower",.72],[-9.2,"coping",.35],[-6.4,"upper",.62],[-.6,"lower",.8],[2.6,"coping",.3],[5.4,"upper",.7],[9.2,"upper",.86],[12.6,"lower",.7],[15.6,"upper",.66]],nu=6,Oh=7;class t3{constructor(e,n){this.wall=e,this.group=new Ht,this.all=[],this.falls=[],this.point={position:new D,normal:new D},this.onDrip=()=>{};const i=tu.length*nu,r=new qa({color:12179942,roughness:.04,transparent:!0,opacity:.42,envMapIntensity:6,clearcoat:1,emissive:8828616,emissiveIntensity:.1});this.drops=new Xr(new ii(1,12,9),r,i),this.drops.frustumCulled=!1,this.ferns=new Xr(nm(),im(n),tu.length*Oh),this.ferns.frustumCulled=!1,this.ferns.castShadow=!0;const s=new Ne;for(let o=0;o<tu.length*Oh;o+=1)this.ferns.setColorAt(o,s.setHSL(.23+o%3*.012,.55,.5));for(let o=0;o<i;o+=1)this.falls.push(0);this.group.add(this.drops,this.ferns)}lay(e,n,i,r){const s=tu.map(a=>({place:a,key:e()})).sort((a,l)=>a.key-l.key).map(a=>a.place),o=s.findIndex(a=>Math.abs(a[0])<6);s.unshift(...s.splice(o,1)),s.length=i,this.all=s.map(([a,l,u])=>{const c=Ut.lowerTop(a),f=Ut.ledgeBack(a),h=Ut.crest(a),p=l==="lower"?c*u:l==="upper"?f+(h-f)*u:h+(Ut.farEdge(a)-h)*u,m=l==="lower"?Math.min(p-.3,2.1):l==="upper"?p-c+.5:2.8;return this.wall.at(a,p,this.point),{u:a,v:p,run:m,running:!1,joined:!1,age:0,at:this.point.position.clone().addScaledVector(this.point.normal,.25),ferns:0}});for(let a=0;a<this.falls.length;a+=1)this.falls[a]=-(a%nu)*.9-e();this.release(n,r),n.soakNow(),this.update(0,0)}release(e,n){let i=0;for(const r of this.all)r.running||i>=n||(r.running=!0,i+=1,e.seep(r.u,r.v,r.run+1.1,.5));return i}update(e,n){const i=new nt,r=new Cn,s=new Cn,o=new D,a=new D(0,1,0),l=new D(1,0,0),u=new D;let c=0,f=0;this.all.forEach((h,p)=>{if(h.running){h.joined&&(h.age+=e);for(let m=0;m<nu;m+=1){const y=p*nu+m;this.falls[y]+=e*(h.joined?.62:.45);const v=this.falls[y];if(v>=1&&(this.falls[y]=-.4-(m*37+p*11)%10*.13,m%2===0&&this.onDrip(h)),v<=0)continue;const d=lt(.25,1,v)**1.6,g=h.v-d*h.run,M=h.u+Math.sin(g*2.6+h.u+m*.4)*.12*Ve(d*4,0,1)+(m-2.5)*.045;this.wall.at(M,g,this.point),u.copy(this.point.position).addScaledVector(this.point.normal,.045+.12*.5),r.setFromUnitVectors(a,this.point.normal);const w=.04*(lt(0,.22,v)*(1-lt(.93,1,v)))*(1+.25*Math.sin(m*1.9));i.compose(u,r,o.set(w*.85,w*.62,w*(1.1+d*1.6))),this.drops.setMatrixAt(c,i),c+=1}if(h.ferns=lt(.2,5.5,h.age),h.ferns>0)for(let m=0;m<Oh;m+=1){const y=Ve(h.ferns*1.6-m*.085,0,1);this.wall.at(h.u+.62+.1*Math.sin(m*2.1),h.v+.12,this.point);const v=this.point.normal.clone().multiplyScalar(.8);v.y+=.75,r.setFromUnitVectors(a,v.normalize()),s.setFromAxisAngle(a,m*.9+h.u),r.multiply(s),s.setFromAxisAngle(l,-.9*(1-y)+Math.sin(n*.7+m)*.02),r.multiply(s);const d=y*(1.05+.35*Math.sin(m*1.7+h.u));i.compose(this.point.position,r,o.set(d,d,d)),this.ferns.setMatrixAt(f,i),f+=1}}}),this.drops.count=c,this.drops.instanceMatrix.needsUpdate=!0,this.ferns.count=f,this.ferns.instanceMatrix.needsUpdate=!0}}const bu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const n3=new Zp(-1,1,1,-1,0,1);class i3 extends wt{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}}const r3=new i3;class rm{constructor(e){this._mesh=new Mt(r3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,n3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ny extends Uo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ya.clone(e.uniforms),this.material=new fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Fg extends Uo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class s3 extends Uo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class o3{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Te);this._width=i.width,this._height=i.height,n=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ny(bu),this.copyPass.material.blending=ps,this.timer=new _w}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fg!==void 0&&(o instanceof Fg?i=!0:o instanceof s3&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class a3 extends Uo{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const l3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class bo extends Uo{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(s,o,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Fn(s,o,{type:Un,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Fn(s,o,{type:Un,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=l3;this.highPassUniforms=Ya.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Te(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ya.clone(bu.uniforms),this.blendMaterial=new fn({uniforms:this.copyUniforms,vertexShader:bu.vertexShader,fragmentShader:bu.fragmentShader,premultipliedAlpha:!0,blending:Qu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new Eo,this._fsQuad=new rm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Te(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new fn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new fn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}bo.BlurDirectionX=new Te(1,0);bo.BlurDirectionY=new Te(0,1);const iu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class u3 extends Uo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ya.clone(iu.uniforms),this.material=new Ix({name:iu.name,uniforms:this.uniforms,vertexShader:iu.vertexShader,fragmentShader:iu.fragmentShader}),this._fsQuad=new rm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ap?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Rp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const c3=new D(0,1,0);class h3{constructor(e,n){this.camera=e,this.wall=n,this.yaw=0,this.pitch=0,this.bearing=0,this.lie=0,this.quiet=0,this.focus=new D,this.point={position:new D,normal:new D},this.goal=new D,this.right=new D(1,0,0),this.ahead=new D(0,1,0)}reset(){this.yaw=0,this.pitch=0,this.quiet=0}look(e,n,i,r){this.yaw=Ve(this.yaw-e,-1.2,1.2),this.pitch=Ve(this.pitch-n,-.75,.95),this.quiet=Math.abs(e)+Math.abs(n)>4e-4?0:this.quiet+r,i&&this.quiet>4&&(this.yaw*=1-Zt(.35,r),this.pitch*=1-Zt(.35,r))}place(e,n,i,r,s,o,a){this.wall.at(e,n,this.point),this.goal.copy(this.point.position).addScaledVector(this.point.normal,.35);const l=lt(.1,.95,this.point.normal.y);r?(this.focus.copy(this.goal),this.bearing=this.wall.facing(e),this.lie=l):(this.focus.lerp(this.goal,Zt(4.5,i)),this.bearing+=(this.wall.facing(e)-this.bearing)*Zt(1.6,i),this.lie+=(l-this.lie)*Zt(1.5,i));const u=Ve(1.25/this.camera.aspect,1,1.75),c=5.9*Je(1,u,.55)*s,f=Ve(Je(.17,.42,this.lie)+this.pitch+a,-.3,1.3),h=this.bearing+this.yaw,p=Math.cos(f)*c;this.camera.position.set(this.focus.x+Math.sin(h)*p,Math.max(.7,this.focus.y+Math.sin(f)*c),this.focus.z+Math.cos(h)*p),this.right.set(Math.cos(h),0,-Math.sin(h)),this.camera.lookAt(this.focus.x-this.right.x*o,this.focus.y+Je(.35,1.2,this.lie)+(s-1)*.6,this.focus.z-this.right.z*o),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(this.ahead),this.ahead.addScaledVector(c3,.9).normalize()}}function f3(t,e,n){const i=new Te,r=new Te;t.renderer.getDrawingBufferSize(r);const s=new Fn(Math.max(1,r.x),Math.max(1,r.y),{type:Un,samples:4}),o=new o3(t.renderer,s);o.setPixelRatio(1),o.setSize(Math.max(1,r.x),Math.max(1,r.y)),o.addPass(new a3(e,n)),o.addPass(new bo(new Te(r.x/2,r.y/2),.22,.7,.9)),o.addPass(new u3);const a={value:null},l={value:0};return o.addPass(new ny(new fn({uniforms:{tDiffuse:a,uGlow:l},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uGlow;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        vec2 d = vUv - 0.5;
        float corner = smoothstep(0.3, 0.86, length(d * vec2(1.05, 1.0)));
        float light = dot(c, vec3(0.3, 0.59, 0.11));
        c = mix(vec3(light), c, 1.08);
        c = mix(c, c * vec3(1.06, 1.0, 0.9), uGlow);
        c *= 1.0 - corner * 0.42;
        c += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
        gl_FragColor = vec4(c, 1.0);
      }`}))),{glow:l,render(u){if(t.quality==="low"){u.render(e,n);return}u.getDrawingBufferSize(i),i.equals(r)||(r.copy(i),o.setSize(i.x,i.y)),o.render()}}}const d3=300,Og=1.1,p3=1.8,kg=.34,m3=1.55,g3=9,v3=3,_3=3,x3=6,y3=3;function M3(t){const e=new Hp,n=new ci(46,16/9,.12,420);e.environment=e3(t);const i=gb(),r=new Vb,s={field:{value:r.texture},time:{value:0},wet:{value:0},wind:{value:.3}},o=jb(t,e),a=Bb(t,i,s);e.add(kb(t,i,s),a.group,Gb(t,i,s));const l=Zb(t,s),u=new Pb(t,i),c=new Ib(i,s),f=new t3(i,s),h=new Lb(t,i),p=new Ab(t,i);e.add(l.group,u.group,c.mesh,f.group,h.group,p.group);const m=Rb(t),y=new h3(n,i),v=f3(t,e,n),d={position:new D,normal:new D},g=new D,M=new D,x=new D,w=new D,E=new D(0,.6,.6),_=new Ne(.62,.85,.25),S=new Ne(.6,.85,1),C=new Ne(1,.86,.8),R=new Ne(1,.82,.4);let N=0,U=1.5,W=0,b=0,I=Math.PI/2,k=0,P=0,F=!1,O=!1,G=.6,q=0,le=0,ie=0,V=0,ne=0,se=0,oe=null,fe=0,Se=!1,Ye=!1,we=0,We=0,Ie=0,Ge=0,mt=[],yt={from:.34,to:.46},ze=Ii(1);const rt=[],Ct=[],gt=new Set,Pt=[];let Et=0,Lt=0,Y=0;const ut=(z,K=5)=>{Pt.length<3&&Pt.push({text:z,seconds:K})},Ze=(z,K,ce=5)=>{gt.has(z)||(gt.add(z),ut(K,ce))},je=()=>f.all.filter(z=>z.joined).length,xe=()=>h.all.filter(z=>z.found).length,ft=()=>Math.floor(r.share*100),Le=()=>Math.round(r.share*3e3)+c.opened*8+je()*150+xe()*100+fe*200,Be=(z,K,ce,B)=>z.device==="touch"?K:z.device==="gamepad"?B:ce;c.onOpen=(z,K)=>{F&&(m.bloom(z),p.puff(K,E,3,.35,C))},f.onDrip=z=>{if(!F)return;const K=w.copy(z.at).applyMatrix4(n.matrixWorldInverse).x;m.drip(Math.hypot(z.u-N,z.v-U),Ve(K/7,-.9,.9))};const L=z=>{ze=Ii(z*7919+13);const K=()=>(ze()-.5)*.04,ce=.18+K(),B=.52+K(),re=.77+K()*.4;mt=[{from:ce,to:ce+.11,strength:1},{from:B,to:B+.12,strength:1},{from:re,to:re+.07,strength:.65}],yt={from:.355,to:B-.07},r.clear(),f.lay(ze,r,g3,v3),h.lay(ze,x3),c.clear(),p.clear(),rt.length=0,se=Math.floor(ze()*6)},T=(z,K=.75)=>{let ce=0;for(let B=0;B<z*5&&ce<z;B+=1){const re=Math.random()*Math.PI*2,ee=.42+Math.random()*K,me=Ve(N+Math.cos(re)*ee,-hi,hi),pe=Ve(U+Math.sin(re)*ee,.6,Ut.farEdge(me)-.2);r.coverAt(me,pe)>.4&&c.plant(me,pe,se)&&(ce+=1)}return ce},Z=(z,K,ce)=>{k+=z,s.time.value=k,o.update(z,P,mt,y.focus),q+=(Math.min(1,o.rain*1.3)-q)*Zt(o.rain>q?.5:.06,z),s.wet.value=q,s.wind.value=.22+o.cloud*.35+.12*Math.sin(k*.21),r.update(z,o.rain),Lt-=z,Lt<=0&&(Lt=.4,a.sort(r)),c.update(z,o.rain,N,U),f.update(z,k),h.update(z),v.glow.value=lt(.72,.88,P)*(1-lt(.93,1,P))+(1-lt(0,.12,P))*.7,t.renderer.toneMappingExposure=1.02+o.night*.65,e.environmentIntensity=.32*(1-o.night*.6),ie=Math.max(0,ie-z*1.6),fo(l.group,i,N,U,I,.08,Zt(7,z)),l.update(z,{side:ce,front:K,dew:G,shelter:le,surge:t.reducedMotion?ie*.4:ie,time:k}),p.update(z,y.focus,N,o.rain,1-o.night,lt(.86,.95,P))},he=()=>{const z=u.mood!=="asleep";return P>.955?"The stars are coming out":oe==="night"&&z&&!Se?Ye?"The snail is going to bed":"Line the snail's hollow with moss":oe==="sun"&&z&&!Se?"Shelter the snail from the sun":o.rain>.3?oe==="rain"&&z&&!Se&&c.opened>11?"Shelter the snail from the rain":"It is raining: bloom":je()===0?"Creep toward the dripping water":z?f.all.some(K=>K.running&&!K.joined)?`Follow the drips: ${je()} of ${f.all.length}`:je()<f.all.length&&c.all.length-c.opened<24?"Set buds, ready for the rain":xe()<h.all.length?"Look for things left on the wall":"Green the last of the stone":"Wake the snail on the ledge"},ae=()=>{Ge=Le(),O=!0,F=!1,m.play("dusk"),Ie+=1,t.store.set("days",Ie);const z=u.mood==="abed"||u.mood==="tucked",K=c.opened;t.end({won:!0,title:z?"Goodnight, snail":K>=40?"The wall is in flower":"A good day for moss",reason:z?"The snail is asleep, the stone is cool, and the wall is a little greener than it was at dawn.":"The sun is down, the stone is cool, and the wall is a little greener than it was at dawn.",results:[{label:"Wall covered",value:`${ft()}%`},{label:"Flowers opened",value:String(K)},{label:"Drips reached",value:`${je()}/${f.all.length}`},{label:"Snail sheltered",value:String(fe)},{label:"Things found",value:`${xe()}/${h.all.length}`},{label:"Days on the wall",value:String(Ie)}]})};return(()=>{L(4),N=-4.6,U=Ut.lowerTop(N)+.55,P=.13;for(let z=0;z<46;z+=1){const K=-4+(ze()-.5)*12;r.grow(K,Ve(Ut.lowerTop(K)+.7+(ze()-.6)*4.6,.6,9),.6+ze()*1.5,1,.5+ze()*.5)}r.grow(N,U,3,1,1);for(let z=0;z<26;z+=1)T(3,2.4);for(const z of f.all)z.joined=r.coverAt(z.u,z.v)>.5,z.age=9;for(const z of c.all)z.opening=!0,z.grown=1,z.open=1;u.reset(N+1.35,U+.12),u.mood="roaming",u.out=1,G=.8,y.reset(),y.place(N,U,0,!0,1,0,0),fo(l.group,i,N,U,I,.08)})(),Z(.016,0,0),{scene:e,camera:n,start(){Ie=Math.max(0,Math.floor(Number(t.store.get("days"))||0)),L(Ie+1),N=.4,U=1.5,W=0,b=0,I=Math.PI/2,P=0,G=.6,q=0,le=0,ie=0,V=0,ne=0,oe=null,fe=0,Se=!1,Ye=!1,we=0,Et=0,Y=0,Pt.length=0,gt.clear(),O=!1,F=!0,r.grow(N,U,1.5,1,.5),u.reset(4.4,Ut.lowerTop(4.4)+.5),y.reset(),y.place(N,U,0,!0,1,0,0),fo(l.group,i,N,U,I,.08),m.play("dawn"),Lt=0,ut(Ie===0?"You are a patch of moss. There is no hurry. Listen for dripping water.":`Day ${Ie+1} on the wall. The water has moved in the night. Listen for it.`,6)},update(z,K){if(!F)return;P=Math.min(1,P+z/d3);const ce=lt(.962,.997,P),B=Math.hypot(K.move.x,K.move.y);y.look(K.look.x,K.look.y,B>.1,z),i.along(N,g),i.up(N,U,M),x.copy(y.right).multiplyScalar(K.move.x).addScaledVector(y.ahead,K.move.y);let re=x.dot(g),ee=x.dot(M);const me=Math.hypot(re,ee),pe=K.held("secondary");if(le=pe?1:0,me>.001){const Me=Ve(r.coverAt(N+re/me*.7,U+ee/me*.7),0,1),tt=(Og+(p3-Og)*Me)*Math.min(1,B)*(pe?.3:1)*(1-ce);re=re/me*tt,ee=ee/me*tt}W+=(re-W)*Zt(6,z),b+=(ee-b)*Zt(6,z);const H=N,Q=U;N=Ve(N+W*z,-hi,hi),U=Ve(U+b*z,.75,Ut.farEdge(N)-.35);const ue=Math.hypot(N-H,U-Q)/Math.max(z,.001);if(we+=(Math.min(1,ue/1.8)-we)*Zt(8,z),ue>.25){let Me=Math.atan2(b,W)-I;for(;Me>Math.PI;)Me-=Math.PI*2;for(;Me<-Math.PI;)Me+=Math.PI*2;I+=Me*Zt(5,z)}if(r.grow(N,U,.95,z*2.2,z*.3),G=Ve(G+z*(.012+r.dampAt(N,U)*.13+o.rain*.05),0,1),V-=z,K.pressed("primary")&&V<=0){const Me=G>=kg;rt.push({u:N,v:U,reach:Me?m3:.8,age:0}),G=Math.max(0,G-kg),ie=Me?1:.5,V=.45,m.play(Me?"grow":"dry"),i.at(N,U,d),p.puff(d.position,d.normal,Me?26:9,1.1,_),Me||Ze("dry","Low on dew. Drink where the stone is dark and wet.",5)}for(let Me=rt.length-1;Me>=0;Me-=1){const tt=rt[Me];tt.age+=z,r.grow(tt.u,tt.v,.5+tt.reach*lt(0,.9,tt.age),z*5,z*.9),tt.age>1.1&&rt.splice(Me,1)}if(ne-=z,K.held("use")&&ne<=0){ne=.4;const Me=o.rain>.25;T(Me?2:1)>0?(ie=Math.max(ie,.35),m.play("bud"),Me||Ze("bud","Buds. They will wait here and open when it rains.",5)):K.pressed("use")&&(m.play("dry"),Ze("full","No room for more flowers here. Creep on a little.",4))}Y<mt.length-1&&P>mt[Y].to-.02&&(Y+=1,f.release(r,_3)>0&&ut("The rain has found new ways through the wall. Listen.",5));for(const Me of f.all){if(!Me.running)continue;if(Me.joined){Me.age<7&&r.grow(Me.u,Me.v-Me.run*Ve(Me.age/7,0,1),1+.4*Math.min(1,Me.age),z*1.5,z*.5);continue}if(Math.hypot(Me.u-N,Me.v-U)>1.05)continue;Me.joined=!0,G=Math.min(1,G+.6),ie=1,m.play("join"),p.puff(Me.at,E,34,1.2,S);const tt=je(),an=f.all.length-tt;tt===1?ut(`Water. Use ${Be(K,"Grow","the left mouse button or F","the right trigger")} to spread faster while you have dew.`,6):an===0?ut("That is every drip on the wall. Ferns are uncurling at all of them.",5):f.all.every(mn=>mn.joined||!mn.running)?ut("A fern is uncurling here. There will be more water after the rain.",5):ut("A fern is uncurling here.",3)}for(const Me of h.all)Me.found||Math.hypot(Me.u-N,Me.v-U)>.95||(Me.found=!0,m.play("find"),p.puff(Me.object.position,E,18,.8,R),ut(Me.line,5));const $=P>.86?"night":o.rain>.35?"rain":P>yt.from&&P<yt.to?"sun":null;if($!==oe&&(oe=$,u.shelter=0,Se=!1,u.mood!=="asleep")){const Me=Be(K,"Shelter","the right mouse button or G","the left trigger");oe==="sun"&&ut(`The sun is high and the snail has drawn in. Go to it and hold ${Me}.`,6),oe==="rain"&&!gt.has("shelter")&&ut(`Every drop is as big as the snail's head. Hold ${Me} beside it.`,6),oe==="night"&&ut(r.coverAt(Yt.u,Yt.v)>.5?"It is getting cool. The snail is going to its hollow.":"It is getting cool. The snail would like a bed of moss in its hollow.",6)}if(o.rain>.25){const Me=c.all.length>c.opened+2;Ze("rain",Me?"Rain. Every bud on the wall is opening.":`Rain. Hold ${Be(K,"Bloom","E","X")} to put out flowers.`,5)}u.mood==="asleep"&&(u.distance(N,U)<1.3||r.coverAt(u.u,u.v)>.5)&&(u.mood="roaming",m.play("wake"),ut("A snail. It will follow the moss, and it knows where things are.",5));const de=oe===null&&fe>0?h.nearest(u.u,u.v):null;if(u.update({dt:z,time:k,playerU:N,playerV:U,sheltering:pe,need:oe,field:r,lead:de,evening:P>.86}),u.mood==="tucked"&&u.distance(N,U)<1.1&&(u.shelter+=z,!Se&&oe!==null&&u.shelter>=y3&&(Se=!0,fe+=1,gt.add("shelter"),m.play("tuck"),p.puff(u.group.position,E,20,.7,R),ut(oe==="sun"?"Cool and green under here. The snail is content.":oe==="rain"?"Dry under the fronds. The snail is content.":"Warm enough. The snail is content.",4))),!Ye&&r.coverAt(Yt.u,Yt.v)>.55&&(Ye=!0,ut("A dry hollow, lined with moss. A good place for a snail to sleep.",5)),u.mood==="abed"&&!Se&&(Se=!0,Ye&&(fe+=1),m.play("tuck"),ut("The snail is in bed.",4)),P>.9&&Ze("evening","The light is going. You can see a long way from the top of the wall.",6),Z(z,Math.cos(I)*W+Math.sin(I)*b,Math.sin(I)*W-Math.cos(I)*b),y.place(N,U,z,!1,1+ce*1.7,0,ce*.1),m.update(z,{rain:o.rain,wind:s.wind.value,night:o.night,speed:we,green:r.share}),Et-=z,Et<=0){const Me=Pt.shift();Me&&(t.hud.say(Me.text,Me.seconds),Et=Me.seconds+.6)}const Ce=t.hud;Ce.objective(he()),Ce.meter("dew","Dew",G),Ce.counter("moss","Moss",`${ft()}%`),Ce.counter("flowers","Flowers",String(c.opened)),Ce.counter("drips","Drips",`${je()}/${f.all.length}`),Ct.length=0;const ge=f.all.filter(Me=>Me.running&&!Me.joined).map(Me=>({s:Me,d:Math.hypot(Me.u-N,Me.v-U)})).sort((Me,tt)=>Me.d-tt.d).slice(0,2);for(const{s:Me,d:tt}of ge)Ct.push({kind:"water",at:Me.at,distance:tt,urgent:!1});const $e=u.distance(N,U),_t=oe!==null&&!Se&&u.mood!=="abed";u.mood!=="asleep"&&($e>4.5||_t&&$e>1.4)&&Ct.push({kind:"snail",at:u.group.position,distance:$e,urgent:_t}),P>.72&&!Ye&&(i.at(Yt.u,Yt.v,d),Ct.push({kind:"home",at:d.position,distance:Math.hypot(Yt.u-N,Yt.v-U),urgent:!1})),Kb(Ce.canvas,Ce.layout(),{camera:n,day:P,showers:mt,signs:Ct,time:k,still:t.reducedMotion,shown:1-ce}),P>=1&&!O&&ae()},idle(z){F=!1,We+=z,W=0,b=0,le=0,Z(z,0,0),u.settle(r,z),u.rest(z,k);const K=n.aspect>1.15,ce=t.reducedMotion?0:1;y.yaw=Math.sin(We*.07)*.32*ce+(O?0:.14),y.pitch=Math.sin(We*.05+1)*.05*ce,y.place(N,U,z,!1,O?2.7:K?.92:1.05,K?O?3.6:1.5:0,O?.1:0),m.update(z,{rain:o.rain,wind:s.wind.value,night:o.night,speed:0,green:r.share}),Xb(t.hud.canvas)},snapshot(){const z=F||O;return{score:O?Ge:z?Le():0,progress:z?P:0,health:1,stats:{mossPercent:ft(),flowersOpen:c.opened,budsWaiting:c.all.length-c.opened,dripsReached:je(),thingsFound:xe(),snailSheltered:fe,dewPercent:Math.round(G*100),alongWall:Math.round((N+hi)*10)/10,upWall:Math.round(U*10)/10}}},render(z){v.render(z)}}}const S3={title:"Moss",tagline:"One slow day on an old stone wall",briefing:"You are a patch of moss. Creep toward the dripping water, set buds that open in the rain, and look after a snail until dusk.",theme:{accent:"#7f9c3a",ink:"#f4f1e4",surface:"#1c2414"},actions:{primary:"Grow",use:"Bloom",secondary:"Shelter"},setup:M3},w3=["primary","secondary","jump","dash","use"],Bg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],zg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},ru={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},E3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},kh=56,T3=.16;class A3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,kh);this.stickVector={x:s/a*(l/kh),y:-o/a*(l/kh)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of n)ru[m]&&a.add(ru[m]);for(const m of this.tapped)ru[m]&&a.add(ru[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const y=w=>Math.abs(m.axes[w]??0)>T3?m.axes[w]:0,v=y(0),d=y(1),g=y(2),M=y(3);let x=v!==0||d!==0||g!==0||M!==0;i+=v,r-=d,s+=g*2.6*e,o-=M*1.8*e;for(const[w,E]of Object.entries(E3))(h=m.buttons[Number(w)])!=null&&h.pressed&&(a.add(E),x=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),x&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const b3=[],Bh={items:b3},Hg=Bh==null?void 0:Bh.items,sm=(Array.isArray(Hg)?Hg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),R3=new Set(sm.map(t=>t.id)),Gg=sm.some(t=>t.kind==="coin"),su={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},C3={low:1,medium:1.5,high:2},P3={low:1e6,medium:16e5,high:16e5},Cd=new Set,Ln=t=>(t&&Cd.size<4e3&&Cd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Cd],writable:!1,configurable:!1});function be(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function L3(t,e){var pe;await Py();let n={...su},i={},r=0;try{const H=JSON.parse(_n.loadSaved()||"{}");if(H&&typeof H=="object"){const Q=H.settings||{};n={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):su.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):su.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:su.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},H.store&&typeof H.store=="object"&&(i=H.store),typeof H.best=="number"&&Number.isFinite(H.best)&&(r=Math.max(0,Math.floor(H.best)))}}catch{}const s=()=>_n.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=be("canvas",{id:"toki-view",tabindex:0}),c=be("canvas",{id:"toki-hud-canvas"}),f=be("div",{class:"toki-objective"}),h=be("div",{class:"toki-meters"}),p=be("div",{class:"toki-counters"}),m=be("div",{class:"toki-say",role:"status"}),y=be("div",{class:"toki-crosshair",hidden:!0}),v=be("div",{class:"toki-say-room"},[m]),d=be("div",{id:"toki-hud"},[f,h,p,v,y]),g=be("div",{class:"toki-safe"}),M=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),x=be("div",{class:"toki-touch-buttons",hidden:!0}),w=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Et()}),E=be("div",{id:"toki-screen",hidden:!0}),_=be("div",{id:"toki-shell"},[u,c,d,M,x,w,E,g]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const S=new db({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=sx,S.toneMapping=Ec,S.info.autoReset=!1;let C=1,R=0,N=!1;const U=()=>{const H=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(P3[n.quality]/H),ue=Math.min(window.devicePixelRatio||1,C3[n.quality],Q)*C;Math.abs(ue-S.getPixelRatio())>.01&&S.setPixelRatio(ue)};U();const W=new AudioContext,b=W.createGain(),I=W.createAnalyser();I.fftSize=512,b.gain.value=n.volume,b.connect(I),I.connect(W.destination);const k=new Float32Array(I.fftSize);let P=0;const F=new Map,O=new Map;let G=0,q=null,le=!1;const ie=[],V=()=>{const H=_.getBoundingClientRect(),Q=e.clientWidth||1,ue=e.clientHeight||1,$=oi=>{const vi=oi.getBoundingClientRect();return vi.width<1||vi.height<1?null:Object.freeze({left:Math.floor(vi.left-H.left),top:Math.floor(vi.top-H.top),right:Math.ceil(vi.right-H.left),bottom:Math.ceil(vi.bottom-H.top)})},de=window.getComputedStyle(g),Ce=oi=>Math.max(0,Math.round(parseFloat(oi)||0)),ge=Object.freeze({top:Ce(de.paddingTop),right:Ce(de.paddingRight),bottom:Ce(de.paddingBottom),left:Ce(de.paddingLeft)}),$e=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),_t=$(f),Me=$(h),tt=$(p),an=$(v),mn=$(x),Xi=$(w);let Di=ge.left,Vt=ge.top,$n=Q-ge.right,gi=ue-ge.bottom;for(const oi of[_t,Xi,tt,Me,an])oi&&(oi.top+oi.bottom<ue?Vt=Math.max(Vt,oi.bottom):gi=Math.min(gi,oi.top));return mn&&mn.top<gi&&mn.bottom>Vt&&((mn.left-Di)*(gi-Vt)>=($n-Di)*(mn.top-Vt)?$n=Math.min($n,mn.left):gi=mn.top),$n=Math.max(Di,$n),gi=Math.max(Vt,gi),Object.freeze({width:Q,height:ue,shape:$e==="upright"||$e==="short"?$e:"wide",touch:!w.hidden,inset:ge,objective:_t,meters:Me,counters:tt,say:an,actions:mn,pause:Xi,free:Object.freeze({left:Di,top:Vt,right:$n,bottom:gi})})},ne={layout(){return q??(q=V())},onLayout(H){typeof H=="function"&&ie.length<8&&ie.push(H)},objective(H){f.textContent!==H&&(q=null),f.textContent=Ln(H),f.hidden=!H},meter(H,Q,ue){let $=F.get(H);if(ue===null){$==null||$.row.remove(),F.delete(H),q=null;return}if(!$){q=null;const de=be("div",{class:"toki-meter-fill"}),Ce=be("div",{class:"toki-meter"},[be("span",{text:Ln(Q)}),be("div",{class:"toki-meter-track"},[de])]);h.append(Ce),$={row:Ce,fill:de},F.set(H,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ue))*100)}%`},counter(H,Q,ue){let $=O.get(H);if(ue===null){$==null||$.row.remove(),O.delete(H),q=null;return}if(!$){q=null;const de=be("strong"),Ce=be("div",{class:"toki-counter"},[be("span",{text:Ln(Q)}),de]);p.append(Ce),$={row:Ce,value:de},O.set(H,$)}$.value.textContent!==ue&&(($.value.textContent||"").length!==ue.length&&(q=null),$.value.textContent=Ln(ue))},say(H,Q=4){m.textContent=Ln(H),m.hidden=!H,q=null,window.clearTimeout(G),H&&(G=window.setTimeout(()=>{m.hidden=!0,q=null},Q*1e3))},crosshair(H){y.hidden=!H},canvas:c},se=()=>{var H;ne.objective("");for(const Q of[...F.keys()])ne.meter(Q,"",null);for(const Q of[...O.keys()])ne.counter(Q,"",null);ne.say(""),ne.crosshair(!1),(H=c.getContext("2d"))==null||H.clearRect(0,0,c.width,c.height)};let oe=a?"preview":"title",fe=!1,Se={title:"",reason:"",results:[],newBest:!1};const Ye=(H,Q)=>typeof H=="string"||typeof H=="number"?String(H).replace(/\s+/g," ").trim().slice(0,Q):"",we={renderer:S,audio:{ctx:W,out:b},hud:ne,owns:H=>R3.has(H)&&_n.owns(H),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(H,Q){const ue=document.createElement("canvas");return ue.width=Math.max(1,Math.min(4096,Math.floor(H))),ue.height=Math.max(1,Math.min(4096,Math.floor(Q))),ue},end(H){if(oe!=="playing")return;oe="ended",fe=!!(H!=null&&H.won),Ie.releaseAll(),yt();const Q=Math.max(0,Math.floor(ze.snapshot().score||0)),ue=(Array.isArray(H==null?void 0:H.results)?H.results:[]).slice(0,6).map(de=>({label:Ye(de==null?void 0:de.label,24),value:Ye(de==null?void 0:de.value,24)})).filter(de=>de.label&&de.value),$=Q>r;$&&(r=Q,s()),Se={title:Ye(H==null?void 0:H.title,40),reason:Ye(H==null?void 0:H.reason,160),results:ue,newBest:$},_n.gameOver(Q,fe),he("ended")},store:{get:H=>i[H],set(H,Q){H.length>32||Object.keys(i).length>=16&&!(H in i)||(i[H]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const H=(o.get("preview")||"").split(",").filter(Boolean);_n.setOwnedForPreview(H),d.hidden=!0;const Q=new Hp;Q.background=new Ne(1645345),Q.add(new Dx(14673663,2105898,1.1));const ue=new Ed(16777215,2.4);ue.position.set(3,5,4),ue.castShadow=!0,Q.add(ue);const $=new Ed(10467327,1.2);$.position.set(-4,2,-3),Q.add($);const de=new Mt(new Tc(1.6,48),new Vn({color:2369070,roughness:.9}));de.rotation.x=-Math.PI/2,de.receiveShadow=!0,Q.add(de);const Ce=t.preview?t.preview(we,H):new Ht,ge=new Kr().setFromObject(Ce),$e=ge.getSize(new D),_t=ge.getCenter(new D),Me=1.5/Math.max($e.x,$e.y,$e.z,.001),tt=new Ht;Ce.position.sub(_t),tt.add(Ce),tt.scale.setScalar(Me),tt.position.y=$e.y*Me/2+.02,Q.add(tt);const an=new ci(38,1,.1,50);an.position.set(2.1,1.5,2.6),an.lookAt(0,.7,0);const mn=()=>{const Vt=e.clientWidth||1,$n=e.clientHeight||1;S.setSize(Vt,$n,!1),an.aspect=Vt/$n,an.updateProjectionMatrix()};new ResizeObserver(mn).observe(e),mn();let Xi=0;const Di=Vt=>{l||(tt.rotation.y=Vt*6e-4),S.info.reset(),S.render(Q,an),Xi+=1,_n.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Xi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:lu,audioPeak:0,camera:[an.position.x,an.position.y,an.position.z],yaw:0,pitch:0,device:"keyboard"}),Xi===3&&_n.ready(),window.requestAnimationFrame(Di)};window.requestAnimationFrame(Di);return}const We=w3.filter(H=>typeof t.actions[H]=="string"),Ie=new A3({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{oe==="playing"?Et():oe==="paused"&&Ze==="pause"&&Lt()},onTouch:()=>{je=!0,xe()},onStick:H=>{M.hidden=!H,H&&(M.style.left=`${H.x}px`,M.style.top=`${H.y}px`,M.firstElementChild.style.transform=`translate(${H.dx}px, ${H.dy}px)`)}});for(const H of We){const Q=be("button",{type:"button",class:`toki-touch toki-touch-${H}`,text:Ln(t.actions[H])}),ue=$=>de=>{de.preventDefault(),Ie.setTouchAction(H,$)};Q.addEventListener("pointerdown",ue(!0));for(const $ of["pointerup","pointercancel","pointerleave"])Q.addEventListener($,ue(!1));x.append(Q)}let Ge=!1;const mt=()=>{var H;if(Ie.device==="keyboard")try{const Q=u.requestPointerLock();(H=Q==null?void 0:Q.catch)==null||H.call(Q,()=>{})}catch{}},yt=()=>{document.pointerLockElement&&document.exitPointerLock(),Ge=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Ge=!0:Ge&&oe==="playing"&&(Ge=!1,Et())}),document.addEventListener("visibilitychange",()=>{document.hidden&&oe==="playing"&&Et()}),u.addEventListener("pointerdown",H=>{window.focus(),oe==="playing"&&H.pointerType==="mouse"&&mt()});const ze=t.setup(we),rt={};for(const H of t.options||[])rt[H.id]=((pe=H.choices[0])==null?void 0:pe.id)??"";let Ct=0,gt=0;const Pt=()=>{se(),Ie.releaseAll(),ze.start({...rt}),Ct=0,gt=0,P=0,oe="playing",he(null),W.resume(),_n.gameplayStart(),mt(),N=!1,R=0},Et=()=>{oe==="playing"&&(oe="paused",Ie.releaseAll(),yt(),W.suspend(),he("pause"))},Lt=()=>{oe==="paused"&&(oe="playing",he(null),W.resume(),mt())},Y=()=>{se(),oe="title",W.resume(),he("title")};_n.onPause(()=>Et()),_n.onContinue(()=>{oe!=="ended"||fe||!Gg||!ze.resume||(Ie.releaseAll(),ze.resume(),oe="playing",he(null),W.resume())}),window.addEventListener("keydown",H=>{H.code!=="Enter"||H.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(H.preventDefault(),Ze==="pause"?Lt():Pt())});const ut=H=>{var Q;H&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&H.focus({preventScroll:!0})};let Ze=null,je=!1;function xe(){const H=je&&Ze===null;x.hidden===H&&(q=null,le=!0),x.hidden=!H,w.hidden=!H}let ft="title";const Le=(H,Q,ue,$=!1)=>be("button",{id:H,type:"button",class:$?"toki-button toki-primary":"toki-button",text:Q,onclick:ue}),Be=(H,Q,ue,$)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:H}),be("div",{class:"toki-segmented",role:"group","aria-label":H},Q.map(de=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(ue()===de.id),text:de.label,onclick:()=>{$(de.id),he(Ze)}})))]),L=(H,Q,ue,$,de,Ce)=>{const ge=be("input",{type:"range",min:Q,max:ue,step:$,value:de,"aria-label":H,oninput:()=>{Ce(Number(ge.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:H}),ge])},T=(H,Q,ue)=>{const $=be("input",{type:"checkbox","aria-label":H,oninput:()=>{ue($.checked),s()}});return $.checked=Q,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:H}),$])},Z=()=>sm.length>0&&_n.hasStore()?Le("toki-store","Store",()=>_n.openStore()):null;function he(H){if(Ze=H,xe(),E.hidden=H===null,E.dataset.screen=H??"",d.hidden=oe!=="playing"&&oe!=="paused",q=null,H===null){E.replaceChildren(),ut(u);return}let Q;if(H==="title")Q=be("div",{class:"toki-panel toki-title"},[be("h1",{text:Ln(t.title)}),be("p",{class:"toki-tagline",text:Ln(t.tagline)}),be("p",{class:"toki-briefing",text:Ln(t.briefing)}),...(t.options||[]).map(ue=>Be(Ln(ue.label),ue.choices.map($=>({id:$.id,label:Ln($.label)})),()=>rt[ue.id],$=>{rt[ue.id]=$})),be("div",{class:"toki-row"},[Le("toki-play","Play",Pt,!0),Z(),Le("toki-settings","Settings",()=>{ft="title",he("settings")}),Le("toki-controls","Controls",()=>{ft="title",he("controls")})])]);else if(H==="pause")Q=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[Le("toki-resume","Resume",Lt,!0),Z(),Le("toki-settings","Settings",()=>{ft="pause",he("settings")}),Le("toki-controls","Controls",()=>{ft="pause",he("controls")}),Le("toki-restart","Restart",Pt),Le("toki-title","Quit to title",Y)])]);else if(H==="ended"){const ue=Math.max(0,Math.floor(ze.snapshot().score||0)),$=de=>de.toLocaleString("en-US");Q=be("div",{class:`toki-panel toki-ended ${fe?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:fe?"Run complete":"Run over"}),be("h2",{text:Ln(Se.title)||(fe?"You made it":"Not this time")}),Se.reason?be("p",{class:"toki-briefing",text:Ln(Se.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:$(ue)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:Se.newBest?"New best":"Best"}),be("strong",{text:$(Math.max(r,ue))})])]),Se.results.length?be("dl",{class:"toki-results"},Se.results.flatMap(de=>[be("dt",{text:Ln(de.label)}),be("dd",{text:Ln(de.value)})])):null,be("div",{class:"toki-row"},[Le("toki-again","Play again",Pt,!0),!fe&&Gg&&ze.resume&&_n.hasContinue()?Le("toki-continue","Continue",()=>_n.offerContinue()):null,Z(),Le("toki-title","Title",Y)])])}else if(H==="settings")Q=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),L("Volume",0,1,.05,n.volume,ue=>{n.volume=ue,b.gain.value=ue}),L("Look sensitivity",.2,3,.1,n.sensitivity,ue=>{n.sensitivity=ue}),T("Invert look up and down",n.invertY,ue=>{n.invertY=ue}),Be("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,ue=>{n.quality=ue,S.shadowMap.enabled=ue!=="low",C=1,N=!1,R=0,U(),s()}),T("Reduce motion",n.reducedMotion,ue=>{n.reducedMotion=ue}),be("div",{class:"toki-row"},[Le("toki-back","Back",()=>he(ft),!0)])]);else{const ue=[["Move",Bg[0][1],"Left stick"],["Look",Bg[1][1],"Right stick"],...We.map($=>[t.actions[$],zg[$].keyboard,zg[$].controller]),["Pause","Esc or P","Start"]];Q=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},ue.map(([$,de,Ce])=>be("tr",{},[be("th",{text:$}),be("td",{text:de}),be("td",{text:Ce})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[Le("toki-back","Back",()=>he(ft),!0)])])}E.replaceChildren(Q),E.scrollTop=0,ut(Q.querySelector(".toki-primary"))}const ae=()=>{var ue;const H=e.clientWidth||1,Q=e.clientHeight||1;U(),S.setSize(H,Q,!1),ze.camera.aspect=H/Q,ze.camera.updateProjectionMatrix(),c.width=H,c.height=Q,q=null,le=!0,(ue=ze.resize)==null||ue.call(ze,H,Q)};new ResizeObserver(ae).observe(e),ae();const _e=new D,ye=new D;let z=lu;const K=()=>{const H=ze.scene,Q={...lu,environment:H.environment!==null,fog:H.fog!==null,post:typeof ze.render=="function"};return H.traverseVisible(ue=>{if(ue instanceof Kp){Q.lights+=1,ue.castShadow&&(Q.shadowLights+=1);return}if(!(ue instanceof Mt))return;Q.meshes+=1,ue.castShadow&&(Q.casters+=1);const $=Array.isArray(ue.material)?ue.material[0]:ue.material;$&&($ instanceof Vn?(Q.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(Q.textured+=1),($.bumpMap||$.normalMap)&&(Q.relief+=1),(Q.environment||$.envMap)&&(Q.reflecting+=1)):$ instanceof ws||$ instanceof hw||$ instanceof tg?(Q.lit+=1,($.map||$.bumpMap||$.normalMap)&&(Q.textured+=1),($.bumpMap||$.normalMap)&&(Q.relief+=1),!($ instanceof tg)&&$.envMap&&(Q.reflecting+=1)):$ instanceof Eo?Q.unlit+=1:Q.custom+=1)}),Q},ce=[];let B=performance.now(),re=0,ee=0;const me=H=>{var _t;const Q=(H-B)/1e3;B=H;const ue=Math.min(Math.max(Q,0),1/20);if(ee+=1,le){le=!1;const Me=ne.layout();for(const tt of ie)tt(Me)}oe==="playing"?(Ie.beginFrame(ue),ze.update(ue,Ie),Ct+=1,gt+=ue):(oe==="title"||oe==="ended")&&((_t=ze.idle)==null||_t.call(ze,ue)),S.info.reset(),ze.render?ze.render(S):S.render(ze.scene,ze.camera);const $=Q>.25;oe!=="paused"&&!$&&(ce.push(Q),ce.length>90&&ce.shift());const de=ce.reduce((Me,tt)=>Me+tt,0)/Math.max(1,ce.length),Ce=de>0?1/de:0;if(ee%6===0&&W.state==="running"){I.getFloatTimeDomainData(k);let Me=0;for(let tt=0;tt<k.length;tt+=1)Me+=k[tt]*k[tt];P=Math.max(P,Math.sqrt(Me/k.length))}if($)re=0;else if(oe!=="paused"&&ce.length>=45&&!N){if(R>0)Ce<R*1.1&&(N=!0,C=1,U(),ce.length=0),R=0,re=0;else if(re=Ce<50?re+Q:0,re>1.5&&C>.5){const Me=C===1;Me&&(R=Ce),C=Math.max(.5,C*(Me?.7:.85)),U(),re=0,ce.length=0}}(ee===2||ee%60===0)&&(z=K());const ge=ze.snapshot();ze.camera.getWorldPosition(ye),ze.camera.getWorldDirection(_e);const $e={phase:oe,score:Math.max(0,Math.floor(ge.score||0)),progress:Math.min(1,Math.max(0,ge.progress||0)),health:Math.min(1,Math.max(0,ge.health??1)),stats:ge.stats||{},tick:Ct,runSeconds:gt,fps:Ce,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:z,audioPeak:P,camera:[ye.x,ye.y,ye.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:Ie.device};_n.report($e),ee===2&&_n.ready(),window.requestAnimationFrame(me)};he("title"),window.requestAnimationFrame(me)}function N3(){const t=la.useRef(null),e=la.useRef(!1);return la.useEffect(()=>{e.current||!t.current||(e.current=!0,L3(S3,t.current))},[]),ev.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}rx(document.getElementById("root")).render(ev.jsx(N3,{}));
