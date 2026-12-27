(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var hv={exports:{}},vu={},fv={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sl=Symbol.for("react.element"),I1=Symbol.for("react.portal"),N1=Symbol.for("react.fragment"),D1=Symbol.for("react.strict_mode"),U1=Symbol.for("react.profiler"),F1=Symbol.for("react.provider"),O1=Symbol.for("react.context"),k1=Symbol.for("react.forward_ref"),B1=Symbol.for("react.suspense"),z1=Symbol.for("react.memo"),H1=Symbol.for("react.lazy"),Rm=Symbol.iterator;function G1(t){return t===null||typeof t!="object"?null:(t=Rm&&t[Rm]||t["@@iterator"],typeof t=="function"?t:null)}var dv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},pv=Object.assign,mv={};function Fo(t,e,n){this.props=t,this.context=e,this.refs=mv,this.updater=n||dv}Fo.prototype.isReactComponent={};Fo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Fo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function gv(){}gv.prototype=Fo.prototype;function Yd(t,e,n){this.props=t,this.context=e,this.refs=mv,this.updater=n||dv}var $d=Yd.prototype=new gv;$d.constructor=Yd;pv($d,Fo.prototype);$d.isPureReactComponent=!0;var Cm=Array.isArray,vv=Object.prototype.hasOwnProperty,Kd={current:null},_v={key:!0,ref:!0,__self:!0,__source:!0};function xv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)vv.call(e,i)&&!_v.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:sl,type:t,key:s,ref:o,props:r,_owner:Kd.current}}function V1(t,e){return{$$typeof:sl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Zd(t){return typeof t=="object"&&t!==null&&t.$$typeof===sl}function W1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Pm=/\/+/g;function Vu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?W1(""+t.key):e.toString(36)}function gc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case sl:case I1:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Vu(o,0):i,Cm(r)?(n="",t!=null&&(n=t.replace(Pm,"$&/")+"/"),gc(r,e,n,"",function(c){return c})):r!=null&&(Zd(r)&&(r=V1(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Pm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Cm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Vu(s,a);o+=gc(s,e,n,l,r)}else if(l=G1(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Vu(s,a++),o+=gc(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function gl(t,e,n){if(t==null)return t;var i=[],r=0;return gc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function X1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Zn={current:null},vc={transition:null},q1={ReactCurrentDispatcher:Zn,ReactCurrentBatchConfig:vc,ReactCurrentOwner:Kd};function Mv(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:gl,forEach:function(t,e,n){gl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return gl(t,function(){e++}),e},toArray:function(t){return gl(t,function(e){return e})||[]},only:function(t){if(!Zd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};at.Component=Fo;at.Fragment=N1;at.Profiler=U1;at.PureComponent=Yd;at.StrictMode=D1;at.Suspense=B1;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q1;at.act=Mv;at.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=pv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Kd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)vv.call(e,l)&&!_v.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:sl,type:t.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(t){return t={$$typeof:O1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:F1,_context:t},t.Consumer=t};at.createElement=xv;at.createFactory=function(t){var e=xv.bind(null,t);return e.type=t,e};at.createRef=function(){return{current:null}};at.forwardRef=function(t){return{$$typeof:k1,render:t}};at.isValidElement=Zd;at.lazy=function(t){return{$$typeof:H1,_payload:{_status:-1,_result:t},_init:X1}};at.memo=function(t,e){return{$$typeof:z1,type:t,compare:e===void 0?null:e}};at.startTransition=function(t){var e=vc.transition;vc.transition={};try{t()}finally{vc.transition=e}};at.unstable_act=Mv;at.useCallback=function(t,e){return Zn.current.useCallback(t,e)};at.useContext=function(t){return Zn.current.useContext(t)};at.useDebugValue=function(){};at.useDeferredValue=function(t){return Zn.current.useDeferredValue(t)};at.useEffect=function(t,e){return Zn.current.useEffect(t,e)};at.useId=function(){return Zn.current.useId()};at.useImperativeHandle=function(t,e,n){return Zn.current.useImperativeHandle(t,e,n)};at.useInsertionEffect=function(t,e){return Zn.current.useInsertionEffect(t,e)};at.useLayoutEffect=function(t,e){return Zn.current.useLayoutEffect(t,e)};at.useMemo=function(t,e){return Zn.current.useMemo(t,e)};at.useReducer=function(t,e,n){return Zn.current.useReducer(t,e,n)};at.useRef=function(t){return Zn.current.useRef(t)};at.useState=function(t){return Zn.current.useState(t)};at.useSyncExternalStore=function(t,e,n){return Zn.current.useSyncExternalStore(t,e,n)};at.useTransition=function(){return Zn.current.useTransition()};at.version="18.3.1";fv.exports=at;var va=fv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y1=va,$1=Symbol.for("react.element"),K1=Symbol.for("react.fragment"),Z1=Object.prototype.hasOwnProperty,J1=Y1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Q1={key:!0,ref:!0,__self:!0,__source:!0};function yv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Z1.call(e,i)&&!Q1.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:$1,type:t,key:s,ref:o,props:r,_owner:J1.current}}vu.Fragment=K1;vu.jsx=yv;vu.jsxs=yv;hv.exports=vu;var Sv=hv.exports;const _c={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},j1="arcade-sdk",eM="arcade-host",wv=2,nf=/^[a-z][a-z0-9-]{1,23}$/,Ev=4096;let xc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:_c,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Lm=!1,rf=new Set,sf="",of=null,_a=!1,af=null,ca=!1,Mc="",ua=null;function hs(t){window.parent!==window&&window.parent.postMessage({ns:j1,v:wv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==eM||e.v!==wv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(rf=new Set(e.owned.filter(n=>typeof n=="string"&&nf.test(n))),typeof e.saved=="string"&&e.saved.length<=Ev&&(sf=e.saved),ca=e.store===!0,Mc=typeof e.coin=="string"&&nf.test(e.coin)?e.coin:"",ua==null||ua(),ua=null):e.type==="continue"&&_a&&of?(_a=!1,of()):e.type==="pause"&&af&&af())});function tM(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);ua=()=>{window.clearTimeout(n),e()},hs({type:"hello"})})}const Ln={ready(){Lm||(Lm=!0,hs({type:"ready"}))},gameplayStart(){_a=!1,hs({type:"gameplayStart"})},gameOver(t,e){_a=!e,hs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){xc=t},owns(t){return rf.has(t)},setOwnedForPreview(t){rf=new Set(t.filter(e=>nf.test(e)))},onContinue(t){of=t},onPause(t){af=t},hasStore(){return ca},hasContinue(){return ca&&Mc!==""},openStore(){ca&&hs({type:"store"})},offerContinue(){ca&&Mc&&_a&&hs({type:"store",item:Mc})},loadSaved(){return sf},save(t){t.length>Ev||(sf=t,hs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...xc,stats:{...xc.stats},camera:[...xc.camera]}),writable:!1,configurable:!1});var Tv={exports:{}},di={},Av={exports:{}},bv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(I,b){var C=I.length;I.push(b);e:for(;0<C;){var B=C-1>>>1,te=I[B];if(0<r(te,b))I[B]=b,I[C]=te,C=B;else break e}}function n(I){return I.length===0?null:I[0]}function i(I){if(I.length===0)return null;var b=I[0],C=I.pop();if(C!==b){I[0]=C;e:for(var B=0,te=I.length,Y=te>>>1;B<Y;){var H=2*(B+1)-1,V=I[H],oe=H+1,le=I[oe];if(0>r(V,C))oe<te&&0>r(le,V)?(I[B]=le,I[oe]=C,B=oe):(I[B]=V,I[H]=C,B=H);else if(oe<te&&0>r(le,C))I[B]=le,I[oe]=C,B=oe;else break e}}return b}function r(I,b){var C=I.sortIndex-b.sortIndex;return C!==0?C:I.id-b.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,d=!1,m=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(I){for(var b=n(c);b!==null;){if(b.callback===null)i(c);else if(b.startTime<=I)i(c),b.sortIndex=b.expirationTime,e(l,b);else break;b=n(c)}}function x(I){if(M=!1,y(I),!m)if(n(l)!==null)m=!0,ee(w);else{var b=n(c);b!==null&&O(x,b.startTime-I)}}function w(I,b){m=!1,M&&(M=!1,p(S),S=-1),d=!0;var C=f;try{for(y(b),h=n(l);h!==null&&(!(h.expirationTime>b)||I&&!U());){var B=h.callback;if(typeof B=="function"){h.callback=null,f=h.priorityLevel;var te=B(h.expirationTime<=b);b=t.unstable_now(),typeof te=="function"?h.callback=te:h===n(l)&&i(l),y(b)}else i(l);h=n(l)}if(h!==null)var Y=!0;else{var H=n(c);H!==null&&O(x,H.startTime-b),Y=!1}return Y}finally{h=null,f=C,d=!1}}var E=!1,_=null,S=-1,P=5,R=-1;function U(){return!(t.unstable_now()-R<P)}function F(){if(_!==null){var I=t.unstable_now();R=I;var b=!0;try{b=_(!0,I)}finally{b?G():(E=!1,_=null)}}else E=!1}var G;if(typeof g=="function")G=function(){g(F)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,W=D.port2;D.port1.onmessage=F,G=function(){W.postMessage(null)}}else G=function(){v(F,0)};function ee(I){_=I,E||(E=!0,G())}function O(I,b){S=v(function(){I(t.unstable_now())},b)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(I){I.callback=null},t.unstable_continueExecution=function(){m||d||(m=!0,ee(w))},t.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<I?Math.floor(1e3/I):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(I){switch(f){case 1:case 2:case 3:var b=3;break;default:b=f}var C=f;f=b;try{return I()}finally{f=C}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(I,b){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var C=f;f=I;try{return b()}finally{f=C}},t.unstable_scheduleCallback=function(I,b,C){var B=t.unstable_now();switch(typeof C=="object"&&C!==null?(C=C.delay,C=typeof C=="number"&&0<C?B+C:B):C=B,I){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=C+te,I={id:u++,callback:b,priorityLevel:I,startTime:C,expirationTime:te,sortIndex:-1},C>B?(I.sortIndex=C,e(c,I),n(l)===null&&I===n(c)&&(M?(p(S),S=-1):M=!0,O(x,C-B))):(I.sortIndex=te,e(l,I),m||d||(m=!0,ee(w))),I},t.unstable_shouldYield=U,t.unstable_wrapCallback=function(I){var b=f;return function(){var C=f;f=b;try{return I.apply(this,arguments)}finally{f=C}}}})(bv);Av.exports=bv;var nM=Av.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iM=va,fi=nM;function ye(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Rv=new Set,La={};function Cs(t,e){So(t,e),So(t+"Capture",e)}function So(t,e){for(La[t]=e,t=0;t<e.length;t++)Rv.add(e[t])}var fr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lf=Object.prototype.hasOwnProperty,rM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Im={},Nm={};function sM(t){return lf.call(Nm,t)?!0:lf.call(Im,t)?!1:rM.test(t)?Nm[t]=!0:(Im[t]=!0,!1)}function oM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function aM(t,e,n,i){if(e===null||typeof e>"u"||oM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Jn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Rn[t]=new Jn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Rn[e]=new Jn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Rn[t]=new Jn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Rn[t]=new Jn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Rn[t]=new Jn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Rn[t]=new Jn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Rn[t]=new Jn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Rn[t]=new Jn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Rn[t]=new Jn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Jd=/[\-:]([a-z])/g;function Qd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Jd,Qd);Rn[e]=new Jn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Jd,Qd);Rn[e]=new Jn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Jd,Qd);Rn[e]=new Jn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Rn[t]=new Jn(t,1,!1,t.toLowerCase(),null,!1,!1)});Rn.xlinkHref=new Jn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Rn[t]=new Jn(t,1,!1,t.toLowerCase(),null,!0,!0)});function jd(t,e,n,i){var r=Rn.hasOwnProperty(e)?Rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(aM(e,n,r,i)&&(n=null),i||r===null?sM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var vr=iM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,vl=Symbol.for("react.element"),js=Symbol.for("react.portal"),eo=Symbol.for("react.fragment"),ep=Symbol.for("react.strict_mode"),cf=Symbol.for("react.profiler"),Cv=Symbol.for("react.provider"),Pv=Symbol.for("react.context"),tp=Symbol.for("react.forward_ref"),uf=Symbol.for("react.suspense"),hf=Symbol.for("react.suspense_list"),np=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),Lv=Symbol.for("react.offscreen"),Dm=Symbol.iterator;function Xo(t){return t===null||typeof t!="object"?null:(t=Dm&&t[Dm]||t["@@iterator"],typeof t=="function"?t:null)}var Zt=Object.assign,Wu;function ha(t){if(Wu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Wu=e&&e[1]||""}return`
`+Wu+t}var Xu=!1;function qu(t,e){if(!t||Xu)return"";Xu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Xu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ha(t):""}function lM(t){switch(t.tag){case 5:return ha(t.type);case 16:return ha("Lazy");case 13:return ha("Suspense");case 19:return ha("SuspenseList");case 0:case 2:case 15:return t=qu(t.type,!1),t;case 11:return t=qu(t.type.render,!1),t;case 1:return t=qu(t.type,!0),t;default:return""}}function ff(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case eo:return"Fragment";case js:return"Portal";case cf:return"Profiler";case ep:return"StrictMode";case uf:return"Suspense";case hf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Pv:return(t.displayName||"Context")+".Consumer";case Cv:return(t._context.displayName||"Context")+".Provider";case tp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case np:return e=t.displayName||null,e!==null?e:ff(t.type)||"Memo";case Rr:e=t._payload,t=t._init;try{return ff(t(e))}catch{}}return null}function cM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ff(e);case 8:return e===ep?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Iv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function uM(t){var e=Iv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function _l(t){t._valueTracker||(t._valueTracker=uM(t))}function Nv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Iv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function kc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function df(t,e){var n=e.checked;return Zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Um(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Yr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Dv(t,e){e=e.checked,e!=null&&jd(t,"checked",e,!1)}function pf(t,e){Dv(t,e);var n=Yr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?mf(t,e.type,n):e.hasOwnProperty("defaultValue")&&mf(t,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Fm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function mf(t,e,n){(e!=="number"||kc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var fa=Array.isArray;function fo(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Yr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function gf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ye(91));return Zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Om(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ye(92));if(fa(n)){if(1<n.length)throw Error(ye(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Yr(n)}}function Uv(t,e){var n=Yr(e.value),i=Yr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function km(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Fv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function vf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Fv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var xl,Ov=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(xl=xl||document.createElement("div"),xl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=xl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ia(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var xa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hM=["Webkit","ms","Moz","O"];Object.keys(xa).forEach(function(t){hM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),xa[e]=xa[t]})});function kv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||xa.hasOwnProperty(t)&&xa[t]?(""+e).trim():e+"px"}function Bv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=kv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var fM=Zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _f(t,e){if(e){if(fM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ye(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ye(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ye(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ye(62))}}function xf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mf=null;function ip(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var yf=null,po=null,mo=null;function Bm(t){if(t=ll(t)){if(typeof yf!="function")throw Error(ye(280));var e=t.stateNode;e&&(e=Su(e),yf(t.stateNode,t.type,e))}}function zv(t){po?mo?mo.push(t):mo=[t]:po=t}function Hv(){if(po){var t=po,e=mo;if(mo=po=null,Bm(t),e)for(t=0;t<e.length;t++)Bm(e[t])}}function Gv(t,e){return t(e)}function Vv(){}var Yu=!1;function Wv(t,e,n){if(Yu)return t(e,n);Yu=!0;try{return Gv(t,e,n)}finally{Yu=!1,(po!==null||mo!==null)&&(Vv(),Hv())}}function Na(t,e){var n=t.stateNode;if(n===null)return null;var i=Su(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ye(231,e,typeof n));return n}var Sf=!1;if(fr)try{var qo={};Object.defineProperty(qo,"passive",{get:function(){Sf=!0}}),window.addEventListener("test",qo,qo),window.removeEventListener("test",qo,qo)}catch{Sf=!1}function dM(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var Ma=!1,Bc=null,zc=!1,wf=null,pM={onError:function(t){Ma=!0,Bc=t}};function mM(t,e,n,i,r,s,o,a,l){Ma=!1,Bc=null,dM.apply(pM,arguments)}function gM(t,e,n,i,r,s,o,a,l){if(mM.apply(this,arguments),Ma){if(Ma){var c=Bc;Ma=!1,Bc=null}else throw Error(ye(198));zc||(zc=!0,wf=c)}}function Ps(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Xv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function zm(t){if(Ps(t)!==t)throw Error(ye(188))}function vM(t){var e=t.alternate;if(!e){if(e=Ps(t),e===null)throw Error(ye(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return zm(r),t;if(s===i)return zm(r),e;s=s.sibling}throw Error(ye(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ye(189))}}if(n.alternate!==i)throw Error(ye(190))}if(n.tag!==3)throw Error(ye(188));return n.stateNode.current===n?t:e}function qv(t){return t=vM(t),t!==null?Yv(t):null}function Yv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Yv(t);if(e!==null)return e;t=t.sibling}return null}var $v=fi.unstable_scheduleCallback,Hm=fi.unstable_cancelCallback,_M=fi.unstable_shouldYield,xM=fi.unstable_requestPaint,tn=fi.unstable_now,MM=fi.unstable_getCurrentPriorityLevel,rp=fi.unstable_ImmediatePriority,Kv=fi.unstable_UserBlockingPriority,Hc=fi.unstable_NormalPriority,yM=fi.unstable_LowPriority,Zv=fi.unstable_IdlePriority,_u=null,Xi=null;function SM(t){if(Xi&&typeof Xi.onCommitFiberRoot=="function")try{Xi.onCommitFiberRoot(_u,t,void 0,(t.current.flags&128)===128)}catch{}}var Ui=Math.clz32?Math.clz32:TM,wM=Math.log,EM=Math.LN2;function TM(t){return t>>>=0,t===0?32:31-(wM(t)/EM|0)|0}var Ml=64,yl=4194304;function da(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Gc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=da(a):(s&=o,s!==0&&(i=da(s)))}else o=n&~r,o!==0?i=da(o):s!==0&&(i=da(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ui(e),r=1<<n,i|=t[n],e&=~r;return i}function AM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Ui(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=AM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Ef(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Jv(){var t=Ml;return Ml<<=1,!(Ml&4194240)&&(Ml=64),t}function $u(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ol(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ui(e),t[e]=n}function RM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ui(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function sp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ui(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Tt=0;function Qv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var jv,op,e_,t_,n_,Tf=!1,Sl=[],Br=null,zr=null,Hr=null,Da=new Map,Ua=new Map,Lr=[],CM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gm(t,e){switch(t){case"focusin":case"focusout":Br=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":Da.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ua.delete(e.pointerId)}}function Yo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ll(e),e!==null&&op(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function PM(t,e,n,i,r){switch(e){case"focusin":return Br=Yo(Br,t,e,n,i,r),!0;case"dragenter":return zr=Yo(zr,t,e,n,i,r),!0;case"mouseover":return Hr=Yo(Hr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Da.set(s,Yo(Da.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ua.set(s,Yo(Ua.get(s)||null,t,e,n,i,r)),!0}return!1}function i_(t){var e=ps(t.target);if(e!==null){var n=Ps(e);if(n!==null){if(e=n.tag,e===13){if(e=Xv(n),e!==null){t.blockedOn=e,n_(t.priority,function(){e_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function yc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Af(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Mf=i,n.target.dispatchEvent(i),Mf=null}else return e=ll(n),e!==null&&op(e),t.blockedOn=n,!1;e.shift()}return!0}function Vm(t,e,n){yc(t)&&n.delete(e)}function LM(){Tf=!1,Br!==null&&yc(Br)&&(Br=null),zr!==null&&yc(zr)&&(zr=null),Hr!==null&&yc(Hr)&&(Hr=null),Da.forEach(Vm),Ua.forEach(Vm)}function $o(t,e){t.blockedOn===e&&(t.blockedOn=null,Tf||(Tf=!0,fi.unstable_scheduleCallback(fi.unstable_NormalPriority,LM)))}function Fa(t){function e(r){return $o(r,t)}if(0<Sl.length){$o(Sl[0],t);for(var n=1;n<Sl.length;n++){var i=Sl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Br!==null&&$o(Br,t),zr!==null&&$o(zr,t),Hr!==null&&$o(Hr,t),Da.forEach(e),Ua.forEach(e),n=0;n<Lr.length;n++)i=Lr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Lr.length&&(n=Lr[0],n.blockedOn===null);)i_(n),n.blockedOn===null&&Lr.shift()}var go=vr.ReactCurrentBatchConfig,Vc=!0;function IM(t,e,n,i){var r=Tt,s=go.transition;go.transition=null;try{Tt=1,ap(t,e,n,i)}finally{Tt=r,go.transition=s}}function NM(t,e,n,i){var r=Tt,s=go.transition;go.transition=null;try{Tt=4,ap(t,e,n,i)}finally{Tt=r,go.transition=s}}function ap(t,e,n,i){if(Vc){var r=Af(t,e,n,i);if(r===null)rh(t,e,i,Wc,n),Gm(t,i);else if(PM(r,t,e,n,i))i.stopPropagation();else if(Gm(t,i),e&4&&-1<CM.indexOf(t)){for(;r!==null;){var s=ll(r);if(s!==null&&jv(s),s=Af(t,e,n,i),s===null&&rh(t,e,i,Wc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else rh(t,e,i,null,n)}}var Wc=null;function Af(t,e,n,i){if(Wc=null,t=ip(i),t=ps(t),t!==null)if(e=Ps(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Xv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Wc=t,null}function r_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(MM()){case rp:return 1;case Kv:return 4;case Hc:case yM:return 16;case Zv:return 536870912;default:return 16}default:return 16}}var Dr=null,lp=null,Sc=null;function s_(){if(Sc)return Sc;var t,e=lp,n=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Sc=r.slice(t,1<i?1-i:void 0)}function wc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function wl(){return!0}function Wm(){return!1}function pi(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?wl:Wm,this.isPropagationStopped=Wm,this}return Zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),e}var Oo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cp=pi(Oo),al=Zt({},Oo,{view:0,detail:0}),DM=pi(al),Ku,Zu,Ko,xu=Zt({},al,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:up,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ko&&(Ko&&t.type==="mousemove"?(Ku=t.screenX-Ko.screenX,Zu=t.screenY-Ko.screenY):Zu=Ku=0,Ko=t),Ku)},movementY:function(t){return"movementY"in t?t.movementY:Zu}}),Xm=pi(xu),UM=Zt({},xu,{dataTransfer:0}),FM=pi(UM),OM=Zt({},al,{relatedTarget:0}),Ju=pi(OM),kM=Zt({},Oo,{animationName:0,elapsedTime:0,pseudoElement:0}),BM=pi(kM),zM=Zt({},Oo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),HM=pi(zM),GM=Zt({},Oo,{data:0}),qm=pi(GM),VM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},WM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},XM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=XM[t])?!!e[t]:!1}function up(){return qM}var YM=Zt({},al,{key:function(t){if(t.key){var e=VM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=wc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?WM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:up,charCode:function(t){return t.type==="keypress"?wc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?wc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),$M=pi(YM),KM=Zt({},xu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ym=pi(KM),ZM=Zt({},al,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:up}),JM=pi(ZM),QM=Zt({},Oo,{propertyName:0,elapsedTime:0,pseudoElement:0}),jM=pi(QM),ey=Zt({},xu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ty=pi(ey),ny=[9,13,27,32],hp=fr&&"CompositionEvent"in window,ya=null;fr&&"documentMode"in document&&(ya=document.documentMode);var iy=fr&&"TextEvent"in window&&!ya,o_=fr&&(!hp||ya&&8<ya&&11>=ya),$m=" ",Km=!1;function a_(t,e){switch(t){case"keyup":return ny.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function l_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var to=!1;function ry(t,e){switch(t){case"compositionend":return l_(e);case"keypress":return e.which!==32?null:(Km=!0,$m);case"textInput":return t=e.data,t===$m&&Km?null:t;default:return null}}function sy(t,e){if(to)return t==="compositionend"||!hp&&a_(t,e)?(t=s_(),Sc=lp=Dr=null,to=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return o_&&e.locale!=="ko"?null:e.data;default:return null}}var oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!oy[t.type]:e==="textarea"}function c_(t,e,n,i){zv(i),e=Xc(e,"onChange"),0<e.length&&(n=new cp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Sa=null,Oa=null;function ay(t){M_(t,0)}function Mu(t){var e=ro(t);if(Nv(e))return t}function ly(t,e){if(t==="change")return e}var u_=!1;if(fr){var Qu;if(fr){var ju="oninput"in document;if(!ju){var Jm=document.createElement("div");Jm.setAttribute("oninput","return;"),ju=typeof Jm.oninput=="function"}Qu=ju}else Qu=!1;u_=Qu&&(!document.documentMode||9<document.documentMode)}function Qm(){Sa&&(Sa.detachEvent("onpropertychange",h_),Oa=Sa=null)}function h_(t){if(t.propertyName==="value"&&Mu(Oa)){var e=[];c_(e,Oa,t,ip(t)),Wv(ay,e)}}function cy(t,e,n){t==="focusin"?(Qm(),Sa=e,Oa=n,Sa.attachEvent("onpropertychange",h_)):t==="focusout"&&Qm()}function uy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Mu(Oa)}function hy(t,e){if(t==="click")return Mu(e)}function fy(t,e){if(t==="input"||t==="change")return Mu(e)}function dy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Oi=typeof Object.is=="function"?Object.is:dy;function ka(t,e){if(Oi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!lf.call(e,r)||!Oi(t[r],e[r]))return!1}return!0}function jm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function e0(t,e){var n=jm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=jm(n)}}function f_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?f_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function d_(){for(var t=window,e=kc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=kc(t.document)}return e}function fp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function py(t){var e=d_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&f_(n.ownerDocument.documentElement,n)){if(i!==null&&fp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=e0(n,s);var o=e0(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var my=fr&&"documentMode"in document&&11>=document.documentMode,no=null,bf=null,wa=null,Rf=!1;function t0(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Rf||no==null||no!==kc(i)||(i=no,"selectionStart"in i&&fp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),wa&&ka(wa,i)||(wa=i,i=Xc(bf,"onSelect"),0<i.length&&(e=new cp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=no)))}function El(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var io={animationend:El("Animation","AnimationEnd"),animationiteration:El("Animation","AnimationIteration"),animationstart:El("Animation","AnimationStart"),transitionend:El("Transition","TransitionEnd")},eh={},p_={};fr&&(p_=document.createElement("div").style,"AnimationEvent"in window||(delete io.animationend.animation,delete io.animationiteration.animation,delete io.animationstart.animation),"TransitionEvent"in window||delete io.transitionend.transition);function yu(t){if(eh[t])return eh[t];if(!io[t])return t;var e=io[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in p_)return eh[t]=e[n];return t}var m_=yu("animationend"),g_=yu("animationiteration"),v_=yu("animationstart"),__=yu("transitionend"),x_=new Map,n0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(t,e){x_.set(t,e),Cs(e,[t])}for(var th=0;th<n0.length;th++){var nh=n0[th],gy=nh.toLowerCase(),vy=nh[0].toUpperCase()+nh.slice(1);Zr(gy,"on"+vy)}Zr(m_,"onAnimationEnd");Zr(g_,"onAnimationIteration");Zr(v_,"onAnimationStart");Zr("dblclick","onDoubleClick");Zr("focusin","onFocus");Zr("focusout","onBlur");Zr(__,"onTransitionEnd");So("onMouseEnter",["mouseout","mouseover"]);So("onMouseLeave",["mouseout","mouseover"]);So("onPointerEnter",["pointerout","pointerover"]);So("onPointerLeave",["pointerout","pointerover"]);Cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_y=new Set("cancel close invalid load scroll toggle".split(" ").concat(pa));function i0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,gM(i,e,void 0,t),t.currentTarget=null}function M_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;i0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;i0(r,a,c),s=l}}}if(zc)throw t=wf,zc=!1,wf=null,t}function Ot(t,e){var n=e[Nf];n===void 0&&(n=e[Nf]=new Set);var i=t+"__bubble";n.has(i)||(y_(e,t,2,!1),n.add(i))}function ih(t,e,n){var i=0;e&&(i|=4),y_(n,t,i,e)}var Tl="_reactListening"+Math.random().toString(36).slice(2);function Ba(t){if(!t[Tl]){t[Tl]=!0,Rv.forEach(function(n){n!=="selectionchange"&&(_y.has(n)||ih(n,!1,t),ih(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Tl]||(e[Tl]=!0,ih("selectionchange",!1,e))}}function y_(t,e,n,i){switch(r_(e)){case 1:var r=IM;break;case 4:r=NM;break;default:r=ap}n=r.bind(null,e,n,t),r=void 0,!Sf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function rh(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ps(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Wv(function(){var c=s,u=ip(n),h=[];e:{var f=x_.get(t);if(f!==void 0){var d=cp,m=t;switch(t){case"keypress":if(wc(n)===0)break e;case"keydown":case"keyup":d=$M;break;case"focusin":m="focus",d=Ju;break;case"focusout":m="blur",d=Ju;break;case"beforeblur":case"afterblur":d=Ju;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=FM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=JM;break;case m_:case g_:case v_:d=BM;break;case __:d=jM;break;case"scroll":d=DM;break;case"wheel":d=ty;break;case"copy":case"cut":case"paste":d=HM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Ym}var M=(e&4)!==0,v=!M&&t==="scroll",p=M?f!==null?f+"Capture":null:f;M=[];for(var g=c,y;g!==null;){y=g;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,p!==null&&(x=Na(g,p),x!=null&&M.push(za(g,x,y)))),v)break;g=g.return}0<M.length&&(f=new d(f,m,null,n,u),h.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",f&&n!==Mf&&(m=n.relatedTarget||n.fromElement)&&(ps(m)||m[dr]))break e;if((d||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,d?(m=n.relatedTarget||n.toElement,d=c,m=m?ps(m):null,m!==null&&(v=Ps(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(d=null,m=c),d!==m)){if(M=Xm,x="onMouseLeave",p="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(M=Ym,x="onPointerLeave",p="onPointerEnter",g="pointer"),v=d==null?f:ro(d),y=m==null?f:ro(m),f=new M(x,g+"leave",d,n,u),f.target=v,f.relatedTarget=y,x=null,ps(u)===c&&(M=new M(p,g+"enter",m,n,u),M.target=y,M.relatedTarget=v,x=M),v=x,d&&m)t:{for(M=d,p=m,g=0,y=M;y;y=Ds(y))g++;for(y=0,x=p;x;x=Ds(x))y++;for(;0<g-y;)M=Ds(M),g--;for(;0<y-g;)p=Ds(p),y--;for(;g--;){if(M===p||p!==null&&M===p.alternate)break t;M=Ds(M),p=Ds(p)}M=null}else M=null;d!==null&&r0(h,f,d,M,!1),m!==null&&v!==null&&r0(h,v,m,M,!0)}}e:{if(f=c?ro(c):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var w=ly;else if(Zm(f))if(u_)w=fy;else{w=uy;var E=cy}else(d=f.nodeName)&&d.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=hy);if(w&&(w=w(t,c))){c_(h,w,n,u);break e}E&&E(t,f,c),t==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&mf(f,"number",f.value)}switch(E=c?ro(c):window,t){case"focusin":(Zm(E)||E.contentEditable==="true")&&(no=E,bf=c,wa=null);break;case"focusout":wa=bf=no=null;break;case"mousedown":Rf=!0;break;case"contextmenu":case"mouseup":case"dragend":Rf=!1,t0(h,n,u);break;case"selectionchange":if(my)break;case"keydown":case"keyup":t0(h,n,u)}var _;if(hp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else to?a_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(o_&&n.locale!=="ko"&&(to||S!=="onCompositionStart"?S==="onCompositionEnd"&&to&&(_=s_()):(Dr=u,lp="value"in Dr?Dr.value:Dr.textContent,to=!0)),E=Xc(c,S),0<E.length&&(S=new qm(S,t,null,n,u),h.push({event:S,listeners:E}),_?S.data=_:(_=l_(n),_!==null&&(S.data=_)))),(_=iy?ry(t,n):sy(t,n))&&(c=Xc(c,"onBeforeInput"),0<c.length&&(u=new qm("onBeforeInput","beforeinput",null,n,u),h.push({event:u,listeners:c}),u.data=_))}M_(h,e)})}function za(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Xc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Na(t,n),s!=null&&i.unshift(za(t,s,r)),s=Na(t,e),s!=null&&i.push(za(t,s,r))),t=t.return}return i}function Ds(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function r0(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Na(n,s),l!=null&&o.unshift(za(n,l,a))):r||(l=Na(n,s),l!=null&&o.push(za(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var xy=/\r\n?/g,My=/\u0000|\uFFFD/g;function s0(t){return(typeof t=="string"?t:""+t).replace(xy,`
`).replace(My,"")}function Al(t,e,n){if(e=s0(e),s0(t)!==e&&n)throw Error(ye(425))}function qc(){}var Cf=null,Pf=null;function Lf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var If=typeof setTimeout=="function"?setTimeout:void 0,yy=typeof clearTimeout=="function"?clearTimeout:void 0,o0=typeof Promise=="function"?Promise:void 0,Sy=typeof queueMicrotask=="function"?queueMicrotask:typeof o0<"u"?function(t){return o0.resolve(null).then(t).catch(wy)}:If;function wy(t){setTimeout(function(){throw t})}function sh(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Fa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Fa(e)}function Gr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function a0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ko=Math.random().toString(36).slice(2),Wi="__reactFiber$"+ko,Ha="__reactProps$"+ko,dr="__reactContainer$"+ko,Nf="__reactEvents$"+ko,Ey="__reactListeners$"+ko,Ty="__reactHandles$"+ko;function ps(t){var e=t[Wi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[dr]||n[Wi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=a0(t);t!==null;){if(n=t[Wi])return n;t=a0(t)}return e}t=n,n=t.parentNode}return null}function ll(t){return t=t[Wi]||t[dr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ro(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ye(33))}function Su(t){return t[Ha]||null}var Df=[],so=-1;function Jr(t){return{current:t}}function Bt(t){0>so||(t.current=Df[so],Df[so]=null,so--)}function Dt(t,e){so++,Df[so]=t.current,t.current=e}var $r={},Hn=Jr($r),ii=Jr(!1),ys=$r;function wo(t,e){var n=t.type.contextTypes;if(!n)return $r;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function ri(t){return t=t.childContextTypes,t!=null}function Yc(){Bt(ii),Bt(Hn)}function l0(t,e,n){if(Hn.current!==$r)throw Error(ye(168));Dt(Hn,e),Dt(ii,n)}function S_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ye(108,cM(t)||"Unknown",r));return Zt({},n,i)}function $c(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||$r,ys=Hn.current,Dt(Hn,t),Dt(ii,ii.current),!0}function c0(t,e,n){var i=t.stateNode;if(!i)throw Error(ye(169));n?(t=S_(t,e,ys),i.__reactInternalMemoizedMergedChildContext=t,Bt(ii),Bt(Hn),Dt(Hn,t)):Bt(ii),Dt(ii,n)}var nr=null,wu=!1,oh=!1;function w_(t){nr===null?nr=[t]:nr.push(t)}function Ay(t){wu=!0,w_(t)}function Qr(){if(!oh&&nr!==null){oh=!0;var t=0,e=Tt;try{var n=nr;for(Tt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}nr=null,wu=!1}catch(r){throw nr!==null&&(nr=nr.slice(t+1)),$v(rp,Qr),r}finally{Tt=e,oh=!1}}return null}var oo=[],ao=0,Kc=null,Zc=0,vi=[],_i=0,Ss=null,rr=1,sr="";function fs(t,e){oo[ao++]=Zc,oo[ao++]=Kc,Kc=t,Zc=e}function E_(t,e,n){vi[_i++]=rr,vi[_i++]=sr,vi[_i++]=Ss,Ss=t;var i=rr;t=sr;var r=32-Ui(i)-1;i&=~(1<<r),n+=1;var s=32-Ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,rr=1<<32-Ui(e)+r|n<<r|i,sr=s+t}else rr=1<<s|n<<r|i,sr=t}function dp(t){t.return!==null&&(fs(t,1),E_(t,1,0))}function pp(t){for(;t===Kc;)Kc=oo[--ao],oo[ao]=null,Zc=oo[--ao],oo[ao]=null;for(;t===Ss;)Ss=vi[--_i],vi[_i]=null,sr=vi[--_i],vi[_i]=null,rr=vi[--_i],vi[_i]=null}var hi=null,ui=null,Gt=!1,Pi=null;function T_(t,e){var n=xi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function u0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,hi=t,ui=Gr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,hi=t,ui=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ss!==null?{id:rr,overflow:sr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=xi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,hi=t,ui=null,!0):!1;default:return!1}}function Uf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ff(t){if(Gt){var e=ui;if(e){var n=e;if(!u0(t,e)){if(Uf(t))throw Error(ye(418));e=Gr(n.nextSibling);var i=hi;e&&u0(t,e)?T_(i,n):(t.flags=t.flags&-4097|2,Gt=!1,hi=t)}}else{if(Uf(t))throw Error(ye(418));t.flags=t.flags&-4097|2,Gt=!1,hi=t}}}function h0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;hi=t}function bl(t){if(t!==hi)return!1;if(!Gt)return h0(t),Gt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Lf(t.type,t.memoizedProps)),e&&(e=ui)){if(Uf(t))throw A_(),Error(ye(418));for(;e;)T_(t,e),e=Gr(e.nextSibling)}if(h0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ye(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ui=Gr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ui=null}}else ui=hi?Gr(t.stateNode.nextSibling):null;return!0}function A_(){for(var t=ui;t;)t=Gr(t.nextSibling)}function Eo(){ui=hi=null,Gt=!1}function mp(t){Pi===null?Pi=[t]:Pi.push(t)}var by=vr.ReactCurrentBatchConfig;function Zo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ye(309));var i=n.stateNode}if(!i)throw Error(ye(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ye(284));if(!n._owner)throw Error(ye(290,t))}return t}function Rl(t,e){throw t=Object.prototype.toString.call(e),Error(ye(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function f0(t){var e=t._init;return e(t._payload)}function b_(t){function e(p,g){if(t){var y=p.deletions;y===null?(p.deletions=[g],p.flags|=16):y.push(g)}}function n(p,g){if(!t)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=qr(p,g),p.index=0,p.sibling=null,p}function s(p,g,y){return p.index=y,t?(y=p.alternate,y!==null?(y=y.index,y<g?(p.flags|=2,g):y):(p.flags|=2,g)):(p.flags|=1048576,g)}function o(p){return t&&p.alternate===null&&(p.flags|=2),p}function a(p,g,y,x){return g===null||g.tag!==6?(g=dh(y,p.mode,x),g.return=p,g):(g=r(g,y),g.return=p,g)}function l(p,g,y,x){var w=y.type;return w===eo?u(p,g,y.props.children,x,y.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Rr&&f0(w)===g.type)?(x=r(g,y.props),x.ref=Zo(p,g,y),x.return=p,x):(x=Pc(y.type,y.key,y.props,null,p.mode,x),x.ref=Zo(p,g,y),x.return=p,x)}function c(p,g,y,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=ph(y,p.mode,x),g.return=p,g):(g=r(g,y.children||[]),g.return=p,g)}function u(p,g,y,x,w){return g===null||g.tag!==7?(g=_s(y,p.mode,x,w),g.return=p,g):(g=r(g,y),g.return=p,g)}function h(p,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=dh(""+g,p.mode,y),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case vl:return y=Pc(g.type,g.key,g.props,null,p.mode,y),y.ref=Zo(p,null,g),y.return=p,y;case js:return g=ph(g,p.mode,y),g.return=p,g;case Rr:var x=g._init;return h(p,x(g._payload),y)}if(fa(g)||Xo(g))return g=_s(g,p.mode,y,null),g.return=p,g;Rl(p,g)}return null}function f(p,g,y,x){var w=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return w!==null?null:a(p,g,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case vl:return y.key===w?l(p,g,y,x):null;case js:return y.key===w?c(p,g,y,x):null;case Rr:return w=y._init,f(p,g,w(y._payload),x)}if(fa(y)||Xo(y))return w!==null?null:u(p,g,y,x,null);Rl(p,y)}return null}function d(p,g,y,x,w){if(typeof x=="string"&&x!==""||typeof x=="number")return p=p.get(y)||null,a(g,p,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case vl:return p=p.get(x.key===null?y:x.key)||null,l(g,p,x,w);case js:return p=p.get(x.key===null?y:x.key)||null,c(g,p,x,w);case Rr:var E=x._init;return d(p,g,y,E(x._payload),w)}if(fa(x)||Xo(x))return p=p.get(y)||null,u(g,p,x,w,null);Rl(g,x)}return null}function m(p,g,y,x){for(var w=null,E=null,_=g,S=g=0,P=null;_!==null&&S<y.length;S++){_.index>S?(P=_,_=null):P=_.sibling;var R=f(p,_,y[S],x);if(R===null){_===null&&(_=P);break}t&&_&&R.alternate===null&&e(p,_),g=s(R,g,S),E===null?w=R:E.sibling=R,E=R,_=P}if(S===y.length)return n(p,_),Gt&&fs(p,S),w;if(_===null){for(;S<y.length;S++)_=h(p,y[S],x),_!==null&&(g=s(_,g,S),E===null?w=_:E.sibling=_,E=_);return Gt&&fs(p,S),w}for(_=i(p,_);S<y.length;S++)P=d(_,p,S,y[S],x),P!==null&&(t&&P.alternate!==null&&_.delete(P.key===null?S:P.key),g=s(P,g,S),E===null?w=P:E.sibling=P,E=P);return t&&_.forEach(function(U){return e(p,U)}),Gt&&fs(p,S),w}function M(p,g,y,x){var w=Xo(y);if(typeof w!="function")throw Error(ye(150));if(y=w.call(y),y==null)throw Error(ye(151));for(var E=w=null,_=g,S=g=0,P=null,R=y.next();_!==null&&!R.done;S++,R=y.next()){_.index>S?(P=_,_=null):P=_.sibling;var U=f(p,_,R.value,x);if(U===null){_===null&&(_=P);break}t&&_&&U.alternate===null&&e(p,_),g=s(U,g,S),E===null?w=U:E.sibling=U,E=U,_=P}if(R.done)return n(p,_),Gt&&fs(p,S),w;if(_===null){for(;!R.done;S++,R=y.next())R=h(p,R.value,x),R!==null&&(g=s(R,g,S),E===null?w=R:E.sibling=R,E=R);return Gt&&fs(p,S),w}for(_=i(p,_);!R.done;S++,R=y.next())R=d(_,p,S,R.value,x),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?S:R.key),g=s(R,g,S),E===null?w=R:E.sibling=R,E=R);return t&&_.forEach(function(F){return e(p,F)}),Gt&&fs(p,S),w}function v(p,g,y,x){if(typeof y=="object"&&y!==null&&y.type===eo&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case vl:e:{for(var w=y.key,E=g;E!==null;){if(E.key===w){if(w=y.type,w===eo){if(E.tag===7){n(p,E.sibling),g=r(E,y.props.children),g.return=p,p=g;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Rr&&f0(w)===E.type){n(p,E.sibling),g=r(E,y.props),g.ref=Zo(p,E,y),g.return=p,p=g;break e}n(p,E);break}else e(p,E);E=E.sibling}y.type===eo?(g=_s(y.props.children,p.mode,x,y.key),g.return=p,p=g):(x=Pc(y.type,y.key,y.props,null,p.mode,x),x.ref=Zo(p,g,y),x.return=p,p=x)}return o(p);case js:e:{for(E=y.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){n(p,g.sibling),g=r(g,y.children||[]),g.return=p,p=g;break e}else{n(p,g);break}else e(p,g);g=g.sibling}g=ph(y,p.mode,x),g.return=p,p=g}return o(p);case Rr:return E=y._init,v(p,g,E(y._payload),x)}if(fa(y))return m(p,g,y,x);if(Xo(y))return M(p,g,y,x);Rl(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(n(p,g.sibling),g=r(g,y),g.return=p,p=g):(n(p,g),g=dh(y,p.mode,x),g.return=p,p=g),o(p)):n(p,g)}return v}var To=b_(!0),R_=b_(!1),Jc=Jr(null),Qc=null,lo=null,gp=null;function vp(){gp=lo=Qc=null}function _p(t){var e=Jc.current;Bt(Jc),t._currentValue=e}function Of(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function vo(t,e){Qc=t,gp=lo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(ni=!0),t.firstContext=null)}function yi(t){var e=t._currentValue;if(gp!==t)if(t={context:t,memoizedValue:e,next:null},lo===null){if(Qc===null)throw Error(ye(308));lo=t,Qc.dependencies={lanes:0,firstContext:t}}else lo=lo.next=t;return e}var ms=null;function xp(t){ms===null?ms=[t]:ms.push(t)}function C_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,xp(e)):(n.next=r.next,r.next=n),e.interleaved=n,pr(t,i)}function pr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Cr=!1;function Mp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function P_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function lr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Vr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,vt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,pr(t,n)}return r=i.interleaved,r===null?(e.next=e,xp(i)):(e.next=r.next,r.next=e),i.interleaved=e,pr(t,n)}function Ec(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,sp(t,n)}}function d0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function jc(t,e,n,i){var r=t.updateQueue;Cr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,d=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=t,M=a;switch(f=e,d=n,M.tag){case 1:if(m=M.payload,typeof m=="function"){h=m.call(d,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,f=typeof m=="function"?m.call(d,h,f):m,f==null)break e;h=Zt({},h,f);break e;case 2:Cr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else d={eventTime:d,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=d,l=h):u=u.next=d,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Es|=o,t.lanes=o,t.memoizedState=h}}function p0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ye(191,r));r.call(i)}}}var cl={},qi=Jr(cl),Ga=Jr(cl),Va=Jr(cl);function gs(t){if(t===cl)throw Error(ye(174));return t}function yp(t,e){switch(Dt(Va,e),Dt(Ga,t),Dt(qi,cl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:vf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=vf(e,t)}Bt(qi),Dt(qi,e)}function Ao(){Bt(qi),Bt(Ga),Bt(Va)}function L_(t){gs(Va.current);var e=gs(qi.current),n=vf(e,t.type);e!==n&&(Dt(Ga,t),Dt(qi,n))}function Sp(t){Ga.current===t&&(Bt(qi),Bt(Ga))}var $t=Jr(0);function eu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ah=[];function wp(){for(var t=0;t<ah.length;t++)ah[t]._workInProgressVersionPrimary=null;ah.length=0}var Tc=vr.ReactCurrentDispatcher,lh=vr.ReactCurrentBatchConfig,ws=0,Kt=null,cn=null,mn=null,tu=!1,Ea=!1,Wa=0,Ry=0;function In(){throw Error(ye(321))}function Ep(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Oi(t[n],e[n]))return!1;return!0}function Tp(t,e,n,i,r,s){if(ws=s,Kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Tc.current=t===null||t.memoizedState===null?Iy:Ny,t=n(i,r),Ea){s=0;do{if(Ea=!1,Wa=0,25<=s)throw Error(ye(301));s+=1,mn=cn=null,e.updateQueue=null,Tc.current=Dy,t=n(i,r)}while(Ea)}if(Tc.current=nu,e=cn!==null&&cn.next!==null,ws=0,mn=cn=Kt=null,tu=!1,e)throw Error(ye(300));return t}function Ap(){var t=Wa!==0;return Wa=0,t}function Gi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?Kt.memoizedState=mn=t:mn=mn.next=t,mn}function Si(){if(cn===null){var t=Kt.alternate;t=t!==null?t.memoizedState:null}else t=cn.next;var e=mn===null?Kt.memoizedState:mn.next;if(e!==null)mn=e,cn=t;else{if(t===null)throw Error(ye(310));cn=t,t={memoizedState:cn.memoizedState,baseState:cn.baseState,baseQueue:cn.baseQueue,queue:cn.queue,next:null},mn===null?Kt.memoizedState=mn=t:mn=mn.next=t}return mn}function Xa(t,e){return typeof e=="function"?e(t):e}function ch(t){var e=Si(),n=e.queue;if(n===null)throw Error(ye(311));n.lastRenderedReducer=t;var i=cn,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((ws&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Kt.lanes|=u,Es|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Oi(i,e.memoizedState)||(ni=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Kt.lanes|=s,Es|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function uh(t){var e=Si(),n=e.queue;if(n===null)throw Error(ye(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Oi(s,e.memoizedState)||(ni=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function I_(){}function N_(t,e){var n=Kt,i=Si(),r=e(),s=!Oi(i.memoizedState,r);if(s&&(i.memoizedState=r,ni=!0),i=i.queue,bp(F_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||mn!==null&&mn.memoizedState.tag&1){if(n.flags|=2048,qa(9,U_.bind(null,n,i,r,e),void 0,null),_n===null)throw Error(ye(349));ws&30||D_(n,e,r)}return r}function D_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Kt.updateQueue,e===null?(e={lastEffect:null,stores:null},Kt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function U_(t,e,n,i){e.value=n,e.getSnapshot=i,O_(e)&&k_(t)}function F_(t,e,n){return n(function(){O_(e)&&k_(t)})}function O_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Oi(t,n)}catch{return!0}}function k_(t){var e=pr(t,1);e!==null&&Fi(e,t,1,-1)}function m0(t){var e=Gi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:t},e.queue=t,t=t.dispatch=Ly.bind(null,Kt,t),[e.memoizedState,t]}function qa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Kt.updateQueue,e===null?(e={lastEffect:null,stores:null},Kt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function B_(){return Si().memoizedState}function Ac(t,e,n,i){var r=Gi();Kt.flags|=t,r.memoizedState=qa(1|e,n,void 0,i===void 0?null:i)}function Eu(t,e,n,i){var r=Si();i=i===void 0?null:i;var s=void 0;if(cn!==null){var o=cn.memoizedState;if(s=o.destroy,i!==null&&Ep(i,o.deps)){r.memoizedState=qa(e,n,s,i);return}}Kt.flags|=t,r.memoizedState=qa(1|e,n,s,i)}function g0(t,e){return Ac(8390656,8,t,e)}function bp(t,e){return Eu(2048,8,t,e)}function z_(t,e){return Eu(4,2,t,e)}function H_(t,e){return Eu(4,4,t,e)}function G_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function V_(t,e,n){return n=n!=null?n.concat([t]):null,Eu(4,4,G_.bind(null,e,t),n)}function Rp(){}function W_(t,e){var n=Si();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ep(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function X_(t,e){var n=Si();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ep(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function q_(t,e,n){return ws&21?(Oi(n,e)||(n=Jv(),Kt.lanes|=n,Es|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,ni=!0),t.memoizedState=n)}function Cy(t,e){var n=Tt;Tt=n!==0&&4>n?n:4,t(!0);var i=lh.transition;lh.transition={};try{t(!1),e()}finally{Tt=n,lh.transition=i}}function Y_(){return Si().memoizedState}function Py(t,e,n){var i=Xr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},$_(t))K_(e,n);else if(n=C_(t,e,n,i),n!==null){var r=qn();Fi(n,t,i,r),Z_(n,e,i)}}function Ly(t,e,n){var i=Xr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if($_(t))K_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Oi(a,o)){var l=e.interleaved;l===null?(r.next=r,xp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=C_(t,e,r,i),n!==null&&(r=qn(),Fi(n,t,i,r),Z_(n,e,i))}}function $_(t){var e=t.alternate;return t===Kt||e!==null&&e===Kt}function K_(t,e){Ea=tu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Z_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,sp(t,n)}}var nu={readContext:yi,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},Iy={readContext:yi,useCallback:function(t,e){return Gi().memoizedState=[t,e===void 0?null:e],t},useContext:yi,useEffect:g0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ac(4194308,4,G_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ac(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ac(4,2,t,e)},useMemo:function(t,e){var n=Gi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Gi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Py.bind(null,Kt,t),[i.memoizedState,t]},useRef:function(t){var e=Gi();return t={current:t},e.memoizedState=t},useState:m0,useDebugValue:Rp,useDeferredValue:function(t){return Gi().memoizedState=t},useTransition:function(){var t=m0(!1),e=t[0];return t=Cy.bind(null,t[1]),Gi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Kt,r=Gi();if(Gt){if(n===void 0)throw Error(ye(407));n=n()}else{if(n=e(),_n===null)throw Error(ye(349));ws&30||D_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,g0(F_.bind(null,i,s,t),[t]),i.flags|=2048,qa(9,U_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Gi(),e=_n.identifierPrefix;if(Gt){var n=sr,i=rr;n=(i&~(1<<32-Ui(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Wa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Ry++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Ny={readContext:yi,useCallback:W_,useContext:yi,useEffect:bp,useImperativeHandle:V_,useInsertionEffect:z_,useLayoutEffect:H_,useMemo:X_,useReducer:ch,useRef:B_,useState:function(){return ch(Xa)},useDebugValue:Rp,useDeferredValue:function(t){var e=Si();return q_(e,cn.memoizedState,t)},useTransition:function(){var t=ch(Xa)[0],e=Si().memoizedState;return[t,e]},useMutableSource:I_,useSyncExternalStore:N_,useId:Y_,unstable_isNewReconciler:!1},Dy={readContext:yi,useCallback:W_,useContext:yi,useEffect:bp,useImperativeHandle:V_,useInsertionEffect:z_,useLayoutEffect:H_,useMemo:X_,useReducer:uh,useRef:B_,useState:function(){return uh(Xa)},useDebugValue:Rp,useDeferredValue:function(t){var e=Si();return cn===null?e.memoizedState=t:q_(e,cn.memoizedState,t)},useTransition:function(){var t=uh(Xa)[0],e=Si().memoizedState;return[t,e]},useMutableSource:I_,useSyncExternalStore:N_,useId:Y_,unstable_isNewReconciler:!1};function Ri(t,e){if(t&&t.defaultProps){e=Zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function kf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Tu={isMounted:function(t){return(t=t._reactInternals)?Ps(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=qn(),r=Xr(t),s=lr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Vr(t,s,r),e!==null&&(Fi(e,t,r,i),Ec(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=qn(),r=Xr(t),s=lr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Vr(t,s,r),e!==null&&(Fi(e,t,r,i),Ec(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=qn(),i=Xr(t),r=lr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Vr(t,r,i),e!==null&&(Fi(e,t,i,n),Ec(e,t,i))}};function v0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ka(n,i)||!ka(r,s):!0}function J_(t,e,n){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=yi(s):(r=ri(e)?ys:Hn.current,i=e.contextTypes,s=(i=i!=null)?wo(t,r):$r),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Tu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function _0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Tu.enqueueReplaceState(e,e.state,null)}function Bf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Mp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=yi(s):(s=ri(e)?ys:Hn.current,r.context=wo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(kf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Tu.enqueueReplaceState(r,r.state,null),jc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function bo(t,e){try{var n="",i=e;do n+=lM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function hh(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function zf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Uy=typeof WeakMap=="function"?WeakMap:Map;function Q_(t,e,n){n=lr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){ru||(ru=!0,Zf=i),zf(t,e)},n}function j_(t,e,n){n=lr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){zf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){zf(t,e),typeof i!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function x0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Uy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Ky.bind(null,t,e,n),e.then(t,t))}function M0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function y0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=lr(-1,1),e.tag=2,Vr(n,e,1))),n.lanes|=1),t)}var Fy=vr.ReactCurrentOwner,ni=!1;function Xn(t,e,n,i){e.child=t===null?R_(e,null,n,i):To(e,t.child,n,i)}function S0(t,e,n,i,r){n=n.render;var s=e.ref;return vo(e,r),i=Tp(t,e,n,i,s,r),n=Ap(),t!==null&&!ni?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,mr(t,e,r)):(Gt&&n&&dp(e),e.flags|=1,Xn(t,e,i,r),e.child)}function w0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Fp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,ex(t,e,s,i,r)):(t=Pc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ka,n(o,i)&&t.ref===e.ref)return mr(t,e,r)}return e.flags|=1,t=qr(s,i),t.ref=e.ref,t.return=e,e.child=t}function ex(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ka(s,i)&&t.ref===e.ref)if(ni=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(ni=!0);else return e.lanes=t.lanes,mr(t,e,r)}return Hf(t,e,n,i,r)}function tx(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(uo,li),li|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Dt(uo,li),li|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Dt(uo,li),li|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Dt(uo,li),li|=i;return Xn(t,e,r,n),e.child}function nx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Hf(t,e,n,i,r){var s=ri(n)?ys:Hn.current;return s=wo(e,s),vo(e,r),n=Tp(t,e,n,i,s,r),i=Ap(),t!==null&&!ni?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,mr(t,e,r)):(Gt&&i&&dp(e),e.flags|=1,Xn(t,e,n,r),e.child)}function E0(t,e,n,i,r){if(ri(n)){var s=!0;$c(e)}else s=!1;if(vo(e,r),e.stateNode===null)bc(t,e),J_(e,n,i),Bf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=yi(c):(c=ri(n)?ys:Hn.current,c=wo(e,c));var u=n.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&_0(e,o,i,c),Cr=!1;var f=e.memoizedState;o.state=f,jc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||ii.current||Cr?(typeof u=="function"&&(kf(e,n,u,i),l=e.memoizedState),(a=Cr||v0(e,n,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,P_(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ri(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=yi(l):(l=ri(n)?ys:Hn.current,l=wo(e,l));var d=n.getDerivedStateFromProps;(u=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&_0(e,o,i,l),Cr=!1,f=e.memoizedState,o.state=f,jc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||ii.current||Cr?(typeof d=="function"&&(kf(e,n,d,i),m=e.memoizedState),(c=Cr||v0(e,n,c,i,f,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return Gf(t,e,n,i,s,r)}function Gf(t,e,n,i,r,s){nx(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&c0(e,n,!1),mr(t,e,s);i=e.stateNode,Fy.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=To(e,t.child,null,s),e.child=To(e,null,a,s)):Xn(t,e,a,s),e.memoizedState=i.state,r&&c0(e,n,!0),e.child}function ix(t){var e=t.stateNode;e.pendingContext?l0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&l0(t,e.context,!1),yp(t,e.containerInfo)}function T0(t,e,n,i,r){return Eo(),mp(r),e.flags|=256,Xn(t,e,n,i),e.child}var Vf={dehydrated:null,treeContext:null,retryLane:0};function Wf(t){return{baseLanes:t,cachePool:null,transitions:null}}function rx(t,e,n){var i=e.pendingProps,r=$t.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Dt($t,r&1),t===null)return Ff(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Ru(o,i,0,null),t=_s(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Wf(n),e.memoizedState=Vf,t):Cp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Oy(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=qr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=qr(a,s):(s=_s(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Wf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Vf,i}return s=t.child,t=s.sibling,i=qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Cp(t,e){return e=Ru({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Cl(t,e,n,i){return i!==null&&mp(i),To(e,t.child,null,n),t=Cp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Oy(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=hh(Error(ye(422))),Cl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ru({mode:"visible",children:i.children},r,0,null),s=_s(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&To(e,t.child,null,o),e.child.memoizedState=Wf(o),e.memoizedState=Vf,s);if(!(e.mode&1))return Cl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ye(419)),i=hh(s,i,void 0),Cl(t,e,o,i)}if(a=(o&t.childLanes)!==0,ni||a){if(i=_n,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,pr(t,r),Fi(i,t,r,-1))}return Up(),i=hh(Error(ye(421))),Cl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=Zy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ui=Gr(r.nextSibling),hi=e,Gt=!0,Pi=null,t!==null&&(vi[_i++]=rr,vi[_i++]=sr,vi[_i++]=Ss,rr=t.id,sr=t.overflow,Ss=e),e=Cp(e,i.children),e.flags|=4096,e)}function A0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Of(t.return,e,n)}function fh(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function sx(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Xn(t,e,i.children,n),i=$t.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&A0(t,n,e);else if(t.tag===19)A0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Dt($t,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&eu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),fh(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&eu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}fh(e,!0,n,null,s);break;case"together":fh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function bc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function mr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Es|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ye(153));if(e.child!==null){for(t=e.child,n=qr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=qr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function ky(t,e,n){switch(e.tag){case 3:ix(e),Eo();break;case 5:L_(e);break;case 1:ri(e.type)&&$c(e);break;case 4:yp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Dt(Jc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Dt($t,$t.current&1),e.flags|=128,null):n&e.child.childLanes?rx(t,e,n):(Dt($t,$t.current&1),t=mr(t,e,n),t!==null?t.sibling:null);Dt($t,$t.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return sx(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Dt($t,$t.current),i)break;return null;case 22:case 23:return e.lanes=0,tx(t,e,n)}return mr(t,e,n)}var ox,Xf,ax,lx;ox=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Xf=function(){};ax=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,gs(qi.current);var s=null;switch(n){case"input":r=df(t,r),i=df(t,i),s=[];break;case"select":r=Zt({},r,{value:void 0}),i=Zt({},i,{value:void 0}),s=[];break;case"textarea":r=gf(t,r),i=gf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=qc)}_f(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(La.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(La.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ot("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};lx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Jo(t,e){if(!Gt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Nn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function By(t,e,n){var i=e.pendingProps;switch(pp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nn(e),null;case 1:return ri(e.type)&&Yc(),Nn(e),null;case 3:return i=e.stateNode,Ao(),Bt(ii),Bt(Hn),wp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(bl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(jf(Pi),Pi=null))),Xf(t,e),Nn(e),null;case 5:Sp(e);var r=gs(Va.current);if(n=e.type,t!==null&&e.stateNode!=null)ax(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ye(166));return Nn(e),null}if(t=gs(qi.current),bl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Wi]=e,i[Ha]=s,t=(e.mode&1)!==0,n){case"dialog":Ot("cancel",i),Ot("close",i);break;case"iframe":case"object":case"embed":Ot("load",i);break;case"video":case"audio":for(r=0;r<pa.length;r++)Ot(pa[r],i);break;case"source":Ot("error",i);break;case"img":case"image":case"link":Ot("error",i),Ot("load",i);break;case"details":Ot("toggle",i);break;case"input":Um(i,s),Ot("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ot("invalid",i);break;case"textarea":Om(i,s),Ot("invalid",i)}_f(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,a,t),r=["children",""+a]):La.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ot("scroll",i)}switch(n){case"input":_l(i),Fm(i,s,!0);break;case"textarea":_l(i),km(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=qc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Fv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Wi]=e,t[Ha]=i,ox(t,e,!1,!1),e.stateNode=t;e:{switch(o=xf(n,i),n){case"dialog":Ot("cancel",t),Ot("close",t),r=i;break;case"iframe":case"object":case"embed":Ot("load",t),r=i;break;case"video":case"audio":for(r=0;r<pa.length;r++)Ot(pa[r],t);r=i;break;case"source":Ot("error",t),r=i;break;case"img":case"image":case"link":Ot("error",t),Ot("load",t),r=i;break;case"details":Ot("toggle",t),r=i;break;case"input":Um(t,i),r=df(t,i),Ot("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Zt({},i,{value:void 0}),Ot("invalid",t);break;case"textarea":Om(t,i),r=gf(t,i),Ot("invalid",t);break;default:r=i}_f(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Bv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Ov(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ia(t,l):typeof l=="number"&&Ia(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(La.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ot("scroll",t):l!=null&&jd(t,s,l,o))}switch(n){case"input":_l(t),Fm(t,i,!1);break;case"textarea":_l(t),km(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Yr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?fo(t,!!i.multiple,s,!1):i.defaultValue!=null&&fo(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=qc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Nn(e),null;case 6:if(t&&e.stateNode!=null)lx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ye(166));if(n=gs(Va.current),gs(qi.current),bl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Wi]=e,(s=i.nodeValue!==n)&&(t=hi,t!==null))switch(t.tag){case 3:Al(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Al(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Wi]=e,e.stateNode=i}return Nn(e),null;case 13:if(Bt($t),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Gt&&ui!==null&&e.mode&1&&!(e.flags&128))A_(),Eo(),e.flags|=98560,s=!1;else if(s=bl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ye(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ye(317));s[Wi]=e}else Eo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Nn(e),s=!1}else Pi!==null&&(jf(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||$t.current&1?un===0&&(un=3):Up())),e.updateQueue!==null&&(e.flags|=4),Nn(e),null);case 4:return Ao(),Xf(t,e),t===null&&Ba(e.stateNode.containerInfo),Nn(e),null;case 10:return _p(e.type._context),Nn(e),null;case 17:return ri(e.type)&&Yc(),Nn(e),null;case 19:if(Bt($t),s=e.memoizedState,s===null)return Nn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Jo(s,!1);else{if(un!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=eu(t),o!==null){for(e.flags|=128,Jo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Dt($t,$t.current&1|2),e.child}t=t.sibling}s.tail!==null&&tn()>Ro&&(e.flags|=128,i=!0,Jo(s,!1),e.lanes=4194304)}else{if(!i)if(t=eu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Jo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Gt)return Nn(e),null}else 2*tn()-s.renderingStartTime>Ro&&n!==1073741824&&(e.flags|=128,i=!0,Jo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=tn(),e.sibling=null,n=$t.current,Dt($t,i?n&1|2:n&1),e):(Nn(e),null);case 22:case 23:return Dp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?li&1073741824&&(Nn(e),e.subtreeFlags&6&&(e.flags|=8192)):Nn(e),null;case 24:return null;case 25:return null}throw Error(ye(156,e.tag))}function zy(t,e){switch(pp(e),e.tag){case 1:return ri(e.type)&&Yc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ao(),Bt(ii),Bt(Hn),wp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Sp(e),null;case 13:if(Bt($t),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ye(340));Eo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Bt($t),null;case 4:return Ao(),null;case 10:return _p(e.type._context),null;case 22:case 23:return Dp(),null;case 24:return null;default:return null}}var Pl=!1,Fn=!1,Hy=typeof WeakSet=="function"?WeakSet:Set,Fe=null;function co(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Jt(t,e,i)}else n.current=null}function qf(t,e,n){try{n()}catch(i){Jt(t,e,i)}}var b0=!1;function Gy(t,e){if(Cf=Vc,t=d_(),fp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=t,f=null;t:for(;;){for(var d;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(d=h.firstChild)!==null;)f=h,h=d;for(;;){if(h===t)break t;if(f===n&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(d=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=d}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Pf={focusedElem:t,selectionRange:n},Vc=!1,Fe=e;Fe!==null;)if(e=Fe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Fe=t;else for(;Fe!==null;){e=Fe;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,v=m.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?M:Ri(e.type,M),v);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ye(163))}}catch(x){Jt(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,Fe=t;break}Fe=e.return}return m=b0,b0=!1,m}function Ta(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&qf(e,n,s)}r=r.next}while(r!==i)}}function Au(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Yf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function cx(t){var e=t.alternate;e!==null&&(t.alternate=null,cx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Wi],delete e[Ha],delete e[Nf],delete e[Ey],delete e[Ty])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ux(t){return t.tag===5||t.tag===3||t.tag===4}function R0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ux(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $f(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=qc));else if(i!==4&&(t=t.child,t!==null))for($f(t,e,n),t=t.sibling;t!==null;)$f(t,e,n),t=t.sibling}function Kf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Kf(t,e,n),t=t.sibling;t!==null;)Kf(t,e,n),t=t.sibling}var wn=null,Ci=!1;function Sr(t,e,n){for(n=n.child;n!==null;)hx(t,e,n),n=n.sibling}function hx(t,e,n){if(Xi&&typeof Xi.onCommitFiberUnmount=="function")try{Xi.onCommitFiberUnmount(_u,n)}catch{}switch(n.tag){case 5:Fn||co(n,e);case 6:var i=wn,r=Ci;wn=null,Sr(t,e,n),wn=i,Ci=r,wn!==null&&(Ci?(t=wn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):wn.removeChild(n.stateNode));break;case 18:wn!==null&&(Ci?(t=wn,n=n.stateNode,t.nodeType===8?sh(t.parentNode,n):t.nodeType===1&&sh(t,n),Fa(t)):sh(wn,n.stateNode));break;case 4:i=wn,r=Ci,wn=n.stateNode.containerInfo,Ci=!0,Sr(t,e,n),wn=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!Fn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&qf(n,e,o),r=r.next}while(r!==i)}Sr(t,e,n);break;case 1:if(!Fn&&(co(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Jt(n,e,a)}Sr(t,e,n);break;case 21:Sr(t,e,n);break;case 22:n.mode&1?(Fn=(i=Fn)||n.memoizedState!==null,Sr(t,e,n),Fn=i):Sr(t,e,n);break;default:Sr(t,e,n)}}function C0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Hy),e.forEach(function(i){var r=Jy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ei(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:wn=a.stateNode,Ci=!1;break e;case 3:wn=a.stateNode.containerInfo,Ci=!0;break e;case 4:wn=a.stateNode.containerInfo,Ci=!0;break e}a=a.return}if(wn===null)throw Error(ye(160));hx(s,o,r),wn=null,Ci=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Jt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)fx(e,t),e=e.sibling}function fx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ei(e,t),Bi(t),i&4){try{Ta(3,t,t.return),Au(3,t)}catch(M){Jt(t,t.return,M)}try{Ta(5,t,t.return)}catch(M){Jt(t,t.return,M)}}break;case 1:Ei(e,t),Bi(t),i&512&&n!==null&&co(n,n.return);break;case 5:if(Ei(e,t),Bi(t),i&512&&n!==null&&co(n,n.return),t.flags&32){var r=t.stateNode;try{Ia(r,"")}catch(M){Jt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Dv(r,s),xf(a,o);var c=xf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?Bv(r,h):u==="dangerouslySetInnerHTML"?Ov(r,h):u==="children"?Ia(r,h):jd(r,u,h,c)}switch(a){case"input":pf(r,s);break;case"textarea":Uv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?fo(r,!!s.multiple,d,!1):f!==!!s.multiple&&(s.defaultValue!=null?fo(r,!!s.multiple,s.defaultValue,!0):fo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ha]=s}catch(M){Jt(t,t.return,M)}}break;case 6:if(Ei(e,t),Bi(t),i&4){if(t.stateNode===null)throw Error(ye(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){Jt(t,t.return,M)}}break;case 3:if(Ei(e,t),Bi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Fa(e.containerInfo)}catch(M){Jt(t,t.return,M)}break;case 4:Ei(e,t),Bi(t);break;case 13:Ei(e,t),Bi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Ip=tn())),i&4&&C0(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(Fn=(c=Fn)||u,Ei(e,t),Fn=c):Ei(e,t),Bi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(Fe=t,u=t.child;u!==null;){for(h=Fe=u;Fe!==null;){switch(f=Fe,d=f.child,f.tag){case 0:case 11:case 14:case 15:Ta(4,f,f.return);break;case 1:co(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){Jt(i,n,M)}}break;case 5:co(f,f.return);break;case 22:if(f.memoizedState!==null){L0(h);continue}}d!==null?(d.return=f,Fe=d):L0(h)}u=u.sibling}e:for(u=null,h=t;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=kv("display",o))}catch(M){Jt(t,t.return,M)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(M){Jt(t,t.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ei(e,t),Bi(t),i&4&&C0(t);break;case 21:break;default:Ei(e,t),Bi(t)}}function Bi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(ux(n)){var i=n;break e}n=n.return}throw Error(ye(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ia(r,""),i.flags&=-33);var s=R0(t);Kf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=R0(t);$f(t,a,o);break;default:throw Error(ye(161))}}catch(l){Jt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Vy(t,e,n){Fe=t,dx(t)}function dx(t,e,n){for(var i=(t.mode&1)!==0;Fe!==null;){var r=Fe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Pl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Fn;a=Pl;var c=Fn;if(Pl=o,(Fn=l)&&!c)for(Fe=r;Fe!==null;)o=Fe,l=o.child,o.tag===22&&o.memoizedState!==null?I0(r):l!==null?(l.return=o,Fe=l):I0(r);for(;s!==null;)Fe=s,dx(s),s=s.sibling;Fe=r,Pl=a,Fn=c}P0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Fe=s):P0(t)}}function P0(t){for(;Fe!==null;){var e=Fe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Fn||Au(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Fn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ri(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&p0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}p0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&Fa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ye(163))}Fn||e.flags&512&&Yf(e)}catch(f){Jt(e,e.return,f)}}if(e===t){Fe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function L0(t){for(;Fe!==null;){var e=Fe;if(e===t){Fe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function I0(t){for(;Fe!==null;){var e=Fe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Au(4,e)}catch(l){Jt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Jt(e,r,l)}}var s=e.return;try{Yf(e)}catch(l){Jt(e,s,l)}break;case 5:var o=e.return;try{Yf(e)}catch(l){Jt(e,o,l)}}}catch(l){Jt(e,e.return,l)}if(e===t){Fe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Fe=a;break}Fe=e.return}}var Wy=Math.ceil,iu=vr.ReactCurrentDispatcher,Pp=vr.ReactCurrentOwner,Mi=vr.ReactCurrentBatchConfig,vt=0,_n=null,an=null,An=0,li=0,uo=Jr(0),un=0,Ya=null,Es=0,bu=0,Lp=0,Aa=null,ei=null,Ip=0,Ro=1/0,tr=null,ru=!1,Zf=null,Wr=null,Ll=!1,Ur=null,su=0,ba=0,Jf=null,Rc=-1,Cc=0;function qn(){return vt&6?tn():Rc!==-1?Rc:Rc=tn()}function Xr(t){return t.mode&1?vt&2&&An!==0?An&-An:by.transition!==null?(Cc===0&&(Cc=Jv()),Cc):(t=Tt,t!==0||(t=window.event,t=t===void 0?16:r_(t.type)),t):1}function Fi(t,e,n,i){if(50<ba)throw ba=0,Jf=null,Error(ye(185));ol(t,n,i),(!(vt&2)||t!==_n)&&(t===_n&&(!(vt&2)&&(bu|=n),un===4&&Ir(t,An)),si(t,i),n===1&&vt===0&&!(e.mode&1)&&(Ro=tn()+500,wu&&Qr()))}function si(t,e){var n=t.callbackNode;bM(t,e);var i=Gc(t,t===_n?An:0);if(i===0)n!==null&&Hm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Hm(n),e===1)t.tag===0?Ay(N0.bind(null,t)):w_(N0.bind(null,t)),Sy(function(){!(vt&6)&&Qr()}),n=null;else{switch(Qv(i)){case 1:n=rp;break;case 4:n=Kv;break;case 16:n=Hc;break;case 536870912:n=Zv;break;default:n=Hc}n=yx(n,px.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function px(t,e){if(Rc=-1,Cc=0,vt&6)throw Error(ye(327));var n=t.callbackNode;if(_o()&&t.callbackNode!==n)return null;var i=Gc(t,t===_n?An:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=ou(t,i);else{e=i;var r=vt;vt|=2;var s=gx();(_n!==t||An!==e)&&(tr=null,Ro=tn()+500,vs(t,e));do try{Yy();break}catch(a){mx(t,a)}while(!0);vp(),iu.current=s,vt=r,an!==null?e=0:(_n=null,An=0,e=un)}if(e!==0){if(e===2&&(r=Ef(t),r!==0&&(i=r,e=Qf(t,r))),e===1)throw n=Ya,vs(t,0),Ir(t,i),si(t,tn()),n;if(e===6)Ir(t,i);else{if(r=t.current.alternate,!(i&30)&&!Xy(r)&&(e=ou(t,i),e===2&&(s=Ef(t),s!==0&&(i=s,e=Qf(t,s))),e===1))throw n=Ya,vs(t,0),Ir(t,i),si(t,tn()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ye(345));case 2:ds(t,ei,tr);break;case 3:if(Ir(t,i),(i&130023424)===i&&(e=Ip+500-tn(),10<e)){if(Gc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){qn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=If(ds.bind(null,t,ei,tr),e);break}ds(t,ei,tr);break;case 4:if(Ir(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=tn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Wy(i/1960))-i,10<i){t.timeoutHandle=If(ds.bind(null,t,ei,tr),i);break}ds(t,ei,tr);break;case 5:ds(t,ei,tr);break;default:throw Error(ye(329))}}}return si(t,tn()),t.callbackNode===n?px.bind(null,t):null}function Qf(t,e){var n=Aa;return t.current.memoizedState.isDehydrated&&(vs(t,e).flags|=256),t=ou(t,e),t!==2&&(e=ei,ei=n,e!==null&&jf(e)),t}function jf(t){ei===null?ei=t:ei.push.apply(ei,t)}function Xy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Oi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(t,e){for(e&=~Lp,e&=~bu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ui(e),i=1<<n;t[n]=-1,e&=~i}}function N0(t){if(vt&6)throw Error(ye(327));_o();var e=Gc(t,0);if(!(e&1))return si(t,tn()),null;var n=ou(t,e);if(t.tag!==0&&n===2){var i=Ef(t);i!==0&&(e=i,n=Qf(t,i))}if(n===1)throw n=Ya,vs(t,0),Ir(t,e),si(t,tn()),n;if(n===6)throw Error(ye(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ds(t,ei,tr),si(t,tn()),null}function Np(t,e){var n=vt;vt|=1;try{return t(e)}finally{vt=n,vt===0&&(Ro=tn()+500,wu&&Qr())}}function Ts(t){Ur!==null&&Ur.tag===0&&!(vt&6)&&_o();var e=vt;vt|=1;var n=Mi.transition,i=Tt;try{if(Mi.transition=null,Tt=1,t)return t()}finally{Tt=i,Mi.transition=n,vt=e,!(vt&6)&&Qr()}}function Dp(){li=uo.current,Bt(uo)}function vs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,yy(n)),an!==null)for(n=an.return;n!==null;){var i=n;switch(pp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Yc();break;case 3:Ao(),Bt(ii),Bt(Hn),wp();break;case 5:Sp(i);break;case 4:Ao();break;case 13:Bt($t);break;case 19:Bt($t);break;case 10:_p(i.type._context);break;case 22:case 23:Dp()}n=n.return}if(_n=t,an=t=qr(t.current,null),An=li=e,un=0,Ya=null,Lp=bu=Es=0,ei=Aa=null,ms!==null){for(e=0;e<ms.length;e++)if(n=ms[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ms=null}return t}function mx(t,e){do{var n=an;try{if(vp(),Tc.current=nu,tu){for(var i=Kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}tu=!1}if(ws=0,mn=cn=Kt=null,Ea=!1,Wa=0,Pp.current=null,n===null||n.return===null){un=1,Ya=e,an=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=An,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var d=M0(o);if(d!==null){d.flags&=-257,y0(d,o,a,s,e),d.mode&1&&x0(s,c,e),e=d,l=c;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){x0(s,c,e),Up();break e}l=Error(ye(426))}}else if(Gt&&a.mode&1){var v=M0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),y0(v,o,a,s,e),mp(bo(l,a));break e}}s=l=bo(l,a),un!==4&&(un=2),Aa===null?Aa=[s]:Aa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=Q_(s,l,e);d0(s,p);break e;case 1:a=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Wr===null||!Wr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=j_(s,a,e);d0(s,x);break e}}s=s.return}while(s!==null)}_x(n)}catch(w){e=w,an===n&&n!==null&&(an=n=n.return);continue}break}while(!0)}function gx(){var t=iu.current;return iu.current=nu,t===null?nu:t}function Up(){(un===0||un===3||un===2)&&(un=4),_n===null||!(Es&268435455)&&!(bu&268435455)||Ir(_n,An)}function ou(t,e){var n=vt;vt|=2;var i=gx();(_n!==t||An!==e)&&(tr=null,vs(t,e));do try{qy();break}catch(r){mx(t,r)}while(!0);if(vp(),vt=n,iu.current=i,an!==null)throw Error(ye(261));return _n=null,An=0,un}function qy(){for(;an!==null;)vx(an)}function Yy(){for(;an!==null&&!_M();)vx(an)}function vx(t){var e=Mx(t.alternate,t,li);t.memoizedProps=t.pendingProps,e===null?_x(t):an=e,Pp.current=null}function _x(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=zy(n,e),n!==null){n.flags&=32767,an=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{un=6,an=null;return}}else if(n=By(n,e,li),n!==null){an=n;return}if(e=e.sibling,e!==null){an=e;return}an=e=t}while(e!==null);un===0&&(un=5)}function ds(t,e,n){var i=Tt,r=Mi.transition;try{Mi.transition=null,Tt=1,$y(t,e,n,i)}finally{Mi.transition=r,Tt=i}return null}function $y(t,e,n,i){do _o();while(Ur!==null);if(vt&6)throw Error(ye(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ye(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(RM(t,s),t===_n&&(an=_n=null,An=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ll||(Ll=!0,yx(Hc,function(){return _o(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Mi.transition,Mi.transition=null;var o=Tt;Tt=1;var a=vt;vt|=4,Pp.current=null,Gy(t,n),fx(n,t),py(Pf),Vc=!!Cf,Pf=Cf=null,t.current=n,Vy(n),xM(),vt=a,Tt=o,Mi.transition=s}else t.current=n;if(Ll&&(Ll=!1,Ur=t,su=r),s=t.pendingLanes,s===0&&(Wr=null),SM(n.stateNode),si(t,tn()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(ru)throw ru=!1,t=Zf,Zf=null,t;return su&1&&t.tag!==0&&_o(),s=t.pendingLanes,s&1?t===Jf?ba++:(ba=0,Jf=t):ba=0,Qr(),null}function _o(){if(Ur!==null){var t=Qv(su),e=Mi.transition,n=Tt;try{if(Mi.transition=null,Tt=16>t?16:t,Ur===null)var i=!1;else{if(t=Ur,Ur=null,su=0,vt&6)throw Error(ye(331));var r=vt;for(vt|=4,Fe=t.current;Fe!==null;){var s=Fe,o=s.child;if(Fe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Fe=c;Fe!==null;){var u=Fe;switch(u.tag){case 0:case 11:case 15:Ta(8,u,s)}var h=u.child;if(h!==null)h.return=u,Fe=h;else for(;Fe!==null;){u=Fe;var f=u.sibling,d=u.return;if(cx(u),u===c){Fe=null;break}if(f!==null){f.return=d,Fe=f;break}Fe=d}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Fe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Fe=o;else e:for(;Fe!==null;){if(s=Fe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ta(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Fe=p;break e}Fe=s.return}}var g=t.current;for(Fe=g;Fe!==null;){o=Fe;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Fe=y;else e:for(o=g;Fe!==null;){if(a=Fe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Au(9,a)}}catch(w){Jt(a,a.return,w)}if(a===o){Fe=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,Fe=x;break e}Fe=a.return}}if(vt=r,Qr(),Xi&&typeof Xi.onPostCommitFiberRoot=="function")try{Xi.onPostCommitFiberRoot(_u,t)}catch{}i=!0}return i}finally{Tt=n,Mi.transition=e}}return!1}function D0(t,e,n){e=bo(n,e),e=Q_(t,e,1),t=Vr(t,e,1),e=qn(),t!==null&&(ol(t,1,e),si(t,e))}function Jt(t,e,n){if(t.tag===3)D0(t,t,n);else for(;e!==null;){if(e.tag===3){D0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wr===null||!Wr.has(i))){t=bo(n,t),t=j_(e,t,1),e=Vr(e,t,1),t=qn(),e!==null&&(ol(e,1,t),si(e,t));break}}e=e.return}}function Ky(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=qn(),t.pingedLanes|=t.suspendedLanes&n,_n===t&&(An&n)===n&&(un===4||un===3&&(An&130023424)===An&&500>tn()-Ip?vs(t,0):Lp|=n),si(t,e)}function xx(t,e){e===0&&(t.mode&1?(e=yl,yl<<=1,!(yl&130023424)&&(yl=4194304)):e=1);var n=qn();t=pr(t,e),t!==null&&(ol(t,e,n),si(t,n))}function Zy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),xx(t,n)}function Jy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ye(314))}i!==null&&i.delete(e),xx(t,n)}var Mx;Mx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||ii.current)ni=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return ni=!1,ky(t,e,n);ni=!!(t.flags&131072)}else ni=!1,Gt&&e.flags&1048576&&E_(e,Zc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;bc(t,e),t=e.pendingProps;var r=wo(e,Hn.current);vo(e,n),r=Tp(null,e,i,t,r,n);var s=Ap();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ri(i)?(s=!0,$c(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Mp(e),r.updater=Tu,e.stateNode=r,r._reactInternals=e,Bf(e,i,t,n),e=Gf(null,e,i,!0,s,n)):(e.tag=0,Gt&&s&&dp(e),Xn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(bc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=jy(i),t=Ri(i,t),r){case 0:e=Hf(null,e,i,t,n);break e;case 1:e=E0(null,e,i,t,n);break e;case 11:e=S0(null,e,i,t,n);break e;case 14:e=w0(null,e,i,Ri(i.type,t),n);break e}throw Error(ye(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),Hf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),E0(t,e,i,r,n);case 3:e:{if(ix(e),t===null)throw Error(ye(387));i=e.pendingProps,s=e.memoizedState,r=s.element,P_(t,e),jc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=bo(Error(ye(423)),e),e=T0(t,e,i,n,r);break e}else if(i!==r){r=bo(Error(ye(424)),e),e=T0(t,e,i,n,r);break e}else for(ui=Gr(e.stateNode.containerInfo.firstChild),hi=e,Gt=!0,Pi=null,n=R_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Eo(),i===r){e=mr(t,e,n);break e}Xn(t,e,i,n)}e=e.child}return e;case 5:return L_(e),t===null&&Ff(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Lf(i,r)?o=null:s!==null&&Lf(i,s)&&(e.flags|=32),nx(t,e),Xn(t,e,o,n),e.child;case 6:return t===null&&Ff(e),null;case 13:return rx(t,e,n);case 4:return yp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=To(e,null,i,n):Xn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),S0(t,e,i,r,n);case 7:return Xn(t,e,e.pendingProps,n),e.child;case 8:return Xn(t,e,e.pendingProps.children,n),e.child;case 12:return Xn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Dt(Jc,i._currentValue),i._currentValue=o,s!==null)if(Oi(s.value,o)){if(s.children===r.children&&!ii.current){e=mr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=lr(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Of(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ye(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Of(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Xn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,vo(e,n),r=yi(r),i=i(r),e.flags|=1,Xn(t,e,i,n),e.child;case 14:return i=e.type,r=Ri(i,e.pendingProps),r=Ri(i.type,r),w0(t,e,i,r,n);case 15:return ex(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),bc(t,e),e.tag=1,ri(i)?(t=!0,$c(e)):t=!1,vo(e,n),J_(e,i,r),Bf(e,i,r,n),Gf(null,e,i,!0,t,n);case 19:return sx(t,e,n);case 22:return tx(t,e,n)}throw Error(ye(156,e.tag))};function yx(t,e){return $v(t,e)}function Qy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xi(t,e,n,i){return new Qy(t,e,n,i)}function Fp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function jy(t){if(typeof t=="function")return Fp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===tp)return 11;if(t===np)return 14}return 2}function qr(t,e){var n=t.alternate;return n===null?(n=xi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Pc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Fp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case eo:return _s(n.children,r,s,e);case ep:o=8,r|=8;break;case cf:return t=xi(12,n,e,r|2),t.elementType=cf,t.lanes=s,t;case uf:return t=xi(13,n,e,r),t.elementType=uf,t.lanes=s,t;case hf:return t=xi(19,n,e,r),t.elementType=hf,t.lanes=s,t;case Lv:return Ru(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Cv:o=10;break e;case Pv:o=9;break e;case tp:o=11;break e;case np:o=14;break e;case Rr:o=16,i=null;break e}throw Error(ye(130,t==null?t:typeof t,""))}return e=xi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function _s(t,e,n,i){return t=xi(7,t,i,e),t.lanes=n,t}function Ru(t,e,n,i){return t=xi(22,t,i,e),t.elementType=Lv,t.lanes=n,t.stateNode={isHidden:!1},t}function dh(t,e,n){return t=xi(6,t,null,e),t.lanes=n,t}function ph(t,e,n){return e=xi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function eS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$u(0),this.expirationTimes=$u(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$u(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Op(t,e,n,i,r,s,o,a,l){return t=new eS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=xi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mp(s),t}function tS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:js,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Sx(t){if(!t)return $r;t=t._reactInternals;e:{if(Ps(t)!==t||t.tag!==1)throw Error(ye(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ri(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ye(171))}if(t.tag===1){var n=t.type;if(ri(n))return S_(t,n,e)}return e}function wx(t,e,n,i,r,s,o,a,l){return t=Op(n,i,!0,t,r,s,o,a,l),t.context=Sx(null),n=t.current,i=qn(),r=Xr(n),s=lr(i,r),s.callback=e??null,Vr(n,s,r),t.current.lanes=r,ol(t,r,i),si(t,i),t}function Cu(t,e,n,i){var r=e.current,s=qn(),o=Xr(r);return n=Sx(n),e.context===null?e.context=n:e.pendingContext=n,e=lr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Vr(r,e,o),t!==null&&(Fi(t,r,o,s),Ec(t,r,o)),o}function au(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function U0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function kp(t,e){U0(t,e),(t=t.alternate)&&U0(t,e)}function nS(){return null}var Ex=typeof reportError=="function"?reportError:function(t){console.error(t)};function Bp(t){this._internalRoot=t}Pu.prototype.render=Bp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ye(409));Cu(t,e,null,null)};Pu.prototype.unmount=Bp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ts(function(){Cu(null,t,null,null)}),e[dr]=null}};function Pu(t){this._internalRoot=t}Pu.prototype.unstable_scheduleHydration=function(t){if(t){var e=t_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Lr.length&&e!==0&&e<Lr[n].priority;n++);Lr.splice(n,0,t),n===0&&i_(t)}};function zp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Lu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function F0(){}function iS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=au(o);s.call(c)}}var o=wx(e,i,t,0,null,!1,!1,"",F0);return t._reactRootContainer=o,t[dr]=o.current,Ba(t.nodeType===8?t.parentNode:t),Ts(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=au(l);a.call(c)}}var l=Op(t,0,!1,null,null,!1,!1,"",F0);return t._reactRootContainer=l,t[dr]=l.current,Ba(t.nodeType===8?t.parentNode:t),Ts(function(){Cu(e,l,n,i)}),l}function Iu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=au(o);a.call(l)}}Cu(e,o,t,r)}else o=iS(n,e,t,r,i);return au(o)}jv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=da(e.pendingLanes);n!==0&&(sp(e,n|1),si(e,tn()),!(vt&6)&&(Ro=tn()+500,Qr()))}break;case 13:Ts(function(){var i=pr(t,1);if(i!==null){var r=qn();Fi(i,t,1,r)}}),kp(t,1)}};op=function(t){if(t.tag===13){var e=pr(t,134217728);if(e!==null){var n=qn();Fi(e,t,134217728,n)}kp(t,134217728)}};e_=function(t){if(t.tag===13){var e=Xr(t),n=pr(t,e);if(n!==null){var i=qn();Fi(n,t,e,i)}kp(t,e)}};t_=function(){return Tt};n_=function(t,e){var n=Tt;try{return Tt=t,e()}finally{Tt=n}};yf=function(t,e,n){switch(e){case"input":if(pf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Su(i);if(!r)throw Error(ye(90));Nv(i),pf(i,r)}}}break;case"textarea":Uv(t,n);break;case"select":e=n.value,e!=null&&fo(t,!!n.multiple,e,!1)}};Gv=Np;Vv=Ts;var rS={usingClientEntryPoint:!1,Events:[ll,ro,Su,zv,Hv,Np]},Qo={findFiberByHostInstance:ps,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},sS={bundleType:Qo.bundleType,version:Qo.version,rendererPackageName:Qo.rendererPackageName,rendererConfig:Qo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=qv(t),t===null?null:t.stateNode},findFiberByHostInstance:Qo.findFiberByHostInstance||nS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{_u=Il.inject(sS),Xi=Il}catch{}}di.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rS;di.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zp(e))throw Error(ye(200));return tS(t,e,null,n)};di.createRoot=function(t,e){if(!zp(t))throw Error(ye(299));var n=!1,i="",r=Ex;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Op(t,1,!1,null,null,n,!1,i,r),t[dr]=e.current,Ba(t.nodeType===8?t.parentNode:t),new Bp(e)};di.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ye(188)):(t=Object.keys(t).join(","),Error(ye(268,t)));return t=qv(e),t=t===null?null:t.stateNode,t};di.flushSync=function(t){return Ts(t)};di.hydrate=function(t,e,n){if(!Lu(e))throw Error(ye(200));return Iu(null,t,e,!0,n)};di.hydrateRoot=function(t,e,n){if(!zp(t))throw Error(ye(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Ex;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=wx(e,null,t,1,n??null,r,!1,s,o),t[dr]=e.current,Ba(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Pu(e)};di.render=function(t,e,n){if(!Lu(e))throw Error(ye(200));return Iu(null,t,e,!1,n)};di.unmountComponentAtNode=function(t){if(!Lu(t))throw Error(ye(40));return t._reactRootContainer?(Ts(function(){Iu(null,null,t,!1,function(){t._reactRootContainer=null,t[dr]=null})}),!0):!1};di.unstable_batchedUpdates=Np;di.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Lu(n))throw Error(ye(200));if(t==null||t._reactInternals===void 0)throw Error(ye(38));return Iu(t,e,n,!1,i)};di.version="18.3.1-next-f1338f8080-20240426";function Tx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tx)}catch(t){console.error(t)}}Tx(),Tv.exports=di;var oS=Tv.exports,Ax,O0=oS;Ax=O0.createRoot,O0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hp="187",aS=0,k0=1,lS=2,Lc=1,bx=2,ma=3,As=0,Bn=1,Vt=2,xs=0,Ra=1,lu=2,B0=3,z0=4,cS=5,Qs=100,uS=101,hS=102,fS=103,dS=104,pS=200,mS=201,gS=202,vS=203,Rx=204,Cx=205,_S=206,xS=207,MS=208,yS=209,SS=210,wS=211,ES=212,TS=213,AS=214,ed=0,td=1,nd=2,$a=3,id=4,rd=5,sd=6,od=7,Nu=0,bS=1,RS=2,cr=0,Gp=1,Vp=2,Wp=3,Du=4,Xp=5,qp=6,Yp=7,Px=300,Co=301,Ka=302,mh=303,gh=304,Za=1e3,or=1001,ad=1002,Tn=1003,CS=1004,Nl=1005,On=1006,vh=1007,Fr=1008,ti=1009,Lx=1010,Ix=1011,Ja=1012,$p=1013,Yi=1014,Ii=1015,Yn=1016,Kp=1017,Zp=1018,Po=1020,Nx=35902,Dx=35899,Ux=1021,Fx=1022,Ni=1023,Kr=1026,Or=1027,Jp=1028,Qp=1029,bs=1030,jp=1031,em=1033,Ic=33776,Nc=33777,Dc=33778,Uc=33779,ld=35840,cd=35841,ud=35842,hd=35843,fd=36196,dd=37492,pd=37496,md=37488,gd=37489,cu=37490,vd=37491,_d=37808,xd=37809,Md=37810,yd=37811,Sd=37812,wd=37813,Ed=37814,Td=37815,Ad=37816,bd=37817,Rd=37818,Cd=37819,Pd=37820,Ld=37821,Id=36492,Nd=36494,Dd=36495,Ud=36283,Fd=36284,uu=36285,Od=36286,PS=3200,Lo=0,LS=1,Nr="",Qn="srgb",hu="srgb-linear",fu="linear",yt="srgb",_h=7680,IS=519,NS=512,DS=513,US=514,Ox=515,FS=516,OS=517,kx=518,Bx=519,kS=35044,zx=35048,H0="300 es",Di=2e3,Qa=2001;function BS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function du(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function zS(){const t=du("canvas");return t.style.display="block",t}const G0={};function V0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Hx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ke(...t){t=Hx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function xt(...t){t=Hx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function xo(...t){const e=t.join(" ");e in G0||(G0[e]=!0,Ke(...t))}function HS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const GS={[ed]:ed,[nd]:sd,[id]:id,[$a]:rd,[td]:td,[sd]:nd,[od]:od,[rd]:$a};class Ls{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=Math.PI/180,kd=180/Math.PI;function ul(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[t&255]+Dn[t>>8&255]+Dn[t>>16&255]+Dn[t>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[n&63|128]+Dn[n>>8&255]+"-"+Dn[n>>16&255]+Dn[n>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function st(t,e,n){return Math.max(e,Math.min(n,t))}function VS(t,e){return(t%e+e)%e}function Mh(t,e,n){return(1-n)*t+n*e}function WS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function tm(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function XS(t,e){if(e.constructor===Float32Array)return t;const n=tm(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function qS(t,e){if(e.constructor===Float32Array)return t;const n=tm(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const wm=class wm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wm.prototype.isVector2=!0;let be=wm;class rn{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],m=s[o+2],M=s[o+3];if(h!==M||l!==f||c!==d||u!==m){let v=l*f+c*d+u*m+h*M;v<0&&(f=-f,d=-d,m=-m,M=-M,v=-v);let p=1-a;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);p=Math.sin(p*g)/y,a=Math.sin(a*g)/y,l=l*p+f*a,c=c*p+d*a,u=u*p+m*a,h=h*p+M*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+m*a,h=h*p+M*a;const g=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=g,c*=g,u*=g,h*=g}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[n]=a*m+u*h+l*d-c*f,e[n+1]=l*m+u*f+c*h-a*d,e[n+2]=c*m+u*d+a*f-l*h,e[n+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],h=n[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Em=class Em{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(W0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(W0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Em.prototype.isVector3=!0;let L=Em;const yh=new L,W0=new rn,Tm=class Tm{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],M=r[0],v=r[3],p=r[6],g=r[1],y=r[4],x=r[7],w=r[2],E=r[5],_=r[8];return s[0]=o*M+a*g+l*w,s[3]=o*v+a*y+l*E,s[6]=o*p+a*x+l*_,s[1]=c*M+u*g+h*w,s[4]=c*v+u*y+h*E,s[7]=c*p+u*x+h*_,s[2]=f*M+d*g+m*w,s[5]=f*v+d*y+m*E,s[8]=f*p+d*x+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,m=n*h+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=h*M,e[1]=(r*c-u*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(u*n-r*l)*M,e[5]=(r*s-a*n)*M,e[6]=d*M,e[7]=(i*l-c*n)*M,e[8]=(o*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(e,n)),this}rotate(e){return xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-e)),this}translate(e,n){return xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tm.prototype.isMatrix3=!0;let Ze=Tm;const Sh=new Ze,X0=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q0=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function YS(){const t={enabled:!0,workingColorSpace:hu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=Mo(r.r),r.g=Mo(r.g),r.b=Mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?fu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[hu]:{primaries:e,whitePoint:i,transfer:fu,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),t}const ht=YS();function ur(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Mo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Us;class $S{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=du("canvas")),Us.width=e.width,Us.height=e.height;const r=Us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=du("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ur(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ur(n[i]/255)*255):n[i]=ur(n[i]);return{data:n,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let KS=0;class nm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:KS++}),this.uuid=ul(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wh(r[o].image)):s.push(wh(r[o]))}else s=wh(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function wh(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?$S.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let ZS=0;const Eh=new L;class zn extends Ls{constructor(e=zn.DEFAULT_IMAGE,n=zn.DEFAULT_MAPPING,i=or,r=or,s=On,o=Fr,a=Ni,l=ti,c=zn.DEFAULT_ANISOTROPY,u=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ZS++}),this.uuid=ul(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ke(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Px)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case ad:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case ad:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Px;zn.DEFAULT_ANISOTROPY=1;const Am=class Am{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],M=l[2],v=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+v)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,x=(d+1)/2,w=(p+1)/2,E=(u+f)/4,_=(h+M)/4,S=(m+v)/4;return y>x&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=_/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-m)*(v-m)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(h-M)/g,this.z=(f-u)/g,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this.w=st(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this.w=st(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Am.prototype.isVector4=!0;let Wt=Am;class JS extends Ls{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Wt(0,0,e,n),this.scissorTest=!1,this.viewport=new Wt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new zn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new nm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends JS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Gx extends zn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class QS extends zn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const gu=class gu{constructor(e,n,i,r,s,o,a,l,c,u,h,f,d,m,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,h,f,d,m,M,v)}set(e,n,i,r,s,o,a,l,c,u,h,f,d,m,M,v){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=M,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Fs.setFromMatrixColumn(e,0).length(),s=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,d=o*h,m=a*u,M=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=d+m*c,n[5]=f-M*c,n[9]=-a*l,n[2]=M-f*c,n[6]=m+d*c,n[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,m=c*u,M=c*h;n[0]=f+M*a,n[4]=m*a-d,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=d*a-m,n[6]=M+f*a,n[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,m=c*u,M=c*h;n[0]=f-M*a,n[4]=-o*h,n[8]=m+d*a,n[1]=d+m*a,n[5]=o*u,n[9]=M-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,m=a*u,M=a*h;n[0]=l*u,n[4]=m*c-d,n[8]=f*c+M,n[1]=l*h,n[5]=M*c+f,n[9]=d*c-m,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,m=a*l,M=a*c;n[0]=l*u,n[4]=M-f*h,n[8]=m*h+d,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=d*h+m,n[10]=f-M*h}else if(e.order==="XZY"){const f=o*l,d=o*c,m=a*l,M=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=f*h+M,n[5]=o*u,n[9]=d*h-m,n[2]=m*h-d,n[6]=a*u,n[10]=M*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jS,e,ew)}lookAt(e,n,i){const r=this.elements;return oi.subVectors(e,n),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),wr.crossVectors(i,oi),wr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),wr.crossVectors(i,oi)),wr.normalize(),Dl.crossVectors(oi,wr),r[0]=wr.x,r[4]=Dl.x,r[8]=oi.x,r[1]=wr.y,r[5]=Dl.y,r[9]=oi.y,r[2]=wr.z,r[6]=Dl.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],M=i[6],v=i[10],p=i[14],g=i[3],y=i[7],x=i[11],w=i[15],E=r[0],_=r[4],S=r[8],P=r[12],R=r[1],U=r[5],F=r[9],G=r[13],D=r[2],W=r[6],ee=r[10],O=r[14],I=r[3],b=r[7],C=r[11],B=r[15];return s[0]=o*E+a*R+l*D+c*I,s[4]=o*_+a*U+l*W+c*b,s[8]=o*S+a*F+l*ee+c*C,s[12]=o*P+a*G+l*O+c*B,s[1]=u*E+h*R+f*D+d*I,s[5]=u*_+h*U+f*W+d*b,s[9]=u*S+h*F+f*ee+d*C,s[13]=u*P+h*G+f*O+d*B,s[2]=m*E+M*R+v*D+p*I,s[6]=m*_+M*U+v*W+p*b,s[10]=m*S+M*F+v*ee+p*C,s[14]=m*P+M*G+v*O+p*B,s[3]=g*E+y*R+x*D+w*I,s[7]=g*_+y*U+x*W+w*b,s[11]=g*S+y*F+x*ee+w*C,s[15]=g*P+y*G+x*O+w*B,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],M=e[7],v=e[11],p=e[15],g=l*d-c*f,y=a*d-c*h,x=a*f-l*h,w=o*d-c*u,E=o*f-l*u,_=o*h-a*u;return n*(M*g-v*y+p*x)-i*(m*g-v*w+p*E)+r*(m*y-M*w+p*_)-s*(m*x-M*E+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return n*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],M=e[13],v=e[14],p=e[15],g=n*a-i*o,y=n*l-r*o,x=n*c-s*o,w=i*l-r*a,E=i*c-s*a,_=r*c-s*l,S=u*M-h*m,P=u*v-f*m,R=u*p-d*m,U=h*v-f*M,F=h*p-d*M,G=f*p-d*v,D=g*G-y*F+x*U+w*R-E*P+_*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/D;return e[0]=(a*G-l*F+c*U)*W,e[1]=(r*F-i*G-s*U)*W,e[2]=(M*_-v*E+p*w)*W,e[3]=(f*E-h*_-d*w)*W,e[4]=(l*R-o*G-c*P)*W,e[5]=(n*G-r*R+s*P)*W,e[6]=(v*x-m*_-p*y)*W,e[7]=(u*_-f*x+d*y)*W,e[8]=(o*F-a*R+c*S)*W,e[9]=(i*R-n*F-s*S)*W,e[10]=(m*E-M*x+p*g)*W,e[11]=(h*x-u*E-d*g)*W,e[12]=(a*P-o*U-l*S)*W,e[13]=(n*U-i*P+r*S)*W,e[14]=(M*y-m*w-v*g)*W,e[15]=(u*w-h*y+f*g)*W,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,m=s*h,M=o*u,v=o*h,p=a*h,g=l*c,y=l*u,x=l*h,w=i.x,E=i.y,_=i.z;return r[0]=(1-(M+p))*w,r[1]=(d+x)*w,r[2]=(m-y)*w,r[3]=0,r[4]=(d-x)*E,r[5]=(1-(f+p))*E,r[6]=(v+g)*E,r[7]=0,r[8]=(m+y)*_,r[9]=(v-g)*_,r[10]=(1-(f+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Fs.set(r[0],r[1],r[2]).length();const a=Fs.set(r[4],r[5],r[6]).length(),l=Fs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ti.copy(this);const c=1/o,u=1/a,h=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,n.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Di,l=!1){const c=this.elements,u=2*s/(n-e),h=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r);let m,M;if(l)m=s/(o-s),M=o*s/(o-s);else if(a===Di)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Qa)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Di,l=!1){const c=this.elements,u=2/(n-e),h=2/(i-r),f=-(n+e)/(n-e),d=-(i+r)/(i-r);let m,M;if(l)m=1/(o-s),M=o/(o-s);else if(a===Di)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===Qa)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};gu.prototype.isMatrix4=!0;let et=gu;const Fs=new L,Ti=new et,jS=new L(0,0,0),ew=new L(1,1,1),wr=new L,Dl=new L,oi=new L,Y0=new et,$0=new rn;class $i{constructor(e=0,n=0,i=0,r=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Y0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Y0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return $0.setFromEuler(this),this.setFromQuaternion($0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Vx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tw=0;const K0=new L,Os=new rn,Zi=new et,Ul=new L,jo=new L,nw=new L,iw=new rn,Z0=new L(1,0,0),J0=new L(0,1,0),Q0=new L(0,0,1),j0={type:"added"},rw={type:"removed"},ks={type:"childadded",child:null},Th={type:"childremoved",child:null};class xn extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tw++}),this.uuid=ul(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new L,n=new $i,i=new rn,r=new L(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new et},normalMatrix:{value:new Ze}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Z0,e)}rotateY(e){return this.rotateOnAxis(J0,e)}rotateZ(e){return this.rotateOnAxis(Q0,e)}translateOnAxis(e,n){return K0.copy(e).applyQuaternion(this.quaternion),this.position.add(K0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Z0,e)}translateY(e){return this.translateOnAxis(J0,e)}translateZ(e){return this.translateOnAxis(Q0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ul.copy(e):Ul.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(jo,Ul,this.up):Zi.lookAt(Ul,jo,this.up),this.quaternion.setFromRotationMatrix(Zi),r&&(Zi.extractRotation(r.matrixWorld),Os.setFromRotationMatrix(Zi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j0),ks.child=e,this.dispatchEvent(ks),ks.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(rw),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j0),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,nw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,iw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new L(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Lt extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sw={type:"move"};class Ah{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const v=n.getJointPose(M,i),p=this._getHandJoint(c,M);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function bh(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ie{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ht.workingColorSpace){return this.r=e,this.g=n,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ht.workingColorSpace){if(e=VS(e,1),n=st(n,0,1),i=st(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=bh(o,s,e+1/3),this.g=bh(o,s,e),this.b=bh(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,n=Qn){function i(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Qn){const i=Wx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return ht.workingToColorSpace(Un.copy(this),e),Math.round(st(Un.r*255,0,255))*65536+Math.round(st(Un.g*255,0,255))*256+Math.round(st(Un.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ht.workingColorSpace){ht.workingToColorSpace(Un.copy(this),n);const i=Un.r,r=Un.g,s=Un.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=ht.workingColorSpace){return ht.workingToColorSpace(Un.copy(this),n),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Qn){ht.workingToColorSpace(Un.copy(this),e);const n=Un.r,i=Un.g,r=Un.b;return e!==Qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+n,Er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Er),e.getHSL(Fl);const i=Mh(Er.h,Fl.h,n),r=Mh(Er.s,Fl.s,n),s=Mh(Er.l,Fl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Ie;Ie.NAMES=Wx;class im{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=n}clone(){return new im(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rm extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ai=new L,Ji=new L,Rh=new L,Qi=new L,Bs=new L,zs=new L,eg=new L,Ch=new L,Ph=new L,Lh=new L,Ih=new Wt,Nh=new Wt,Dh=new Wt;class Li{constructor(e=new L,n=new L,i=new L){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ai.subVectors(e,n),r.cross(Ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ai.subVectors(r,n),Ji.subVectors(i,n),Rh.subVectors(e,n);const o=Ai.dot(Ai),a=Ai.dot(Ji),l=Ai.dot(Rh),c=Ji.dot(Ji),u=Ji.dot(Rh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Ih.setScalar(0),Nh.setScalar(0),Dh.setScalar(0),Ih.fromBufferAttribute(e,n),Nh.fromBufferAttribute(e,i),Dh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ih,s.x),o.addScaledVector(Nh,s.y),o.addScaledVector(Dh,s.z),o}static isFrontFacing(e,n,i,r){return Ai.subVectors(i,n),Ji.subVectors(e,n),Ai.cross(Ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ai.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Li.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Li.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Bs.subVectors(r,i),zs.subVectors(s,i),Ch.subVectors(e,i);const l=Bs.dot(Ch),c=zs.dot(Ch);if(l<=0&&c<=0)return n.copy(i);Ph.subVectors(e,r);const u=Bs.dot(Ph),h=zs.dot(Ph);if(u>=0&&h<=u)return n.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),n.copy(i).addScaledVector(Bs,o);Lh.subVectors(e,s);const d=Bs.dot(Lh),m=zs.dot(Lh);if(m>=0&&d<=m)return n.copy(s);const M=d*c-l*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),n.copy(i).addScaledVector(zs,a);const v=u*m-d*h;if(v<=0&&h-u>=0&&d-m>=0)return eg.subVectors(s,r),a=(h-u)/(h-u+(d-m)),n.copy(r).addScaledVector(eg,a);const p=1/(v+M+f);return o=M*p,a=f*p,n.copy(i).addScaledVector(Bs,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class jr{constructor(e=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(bi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(bi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=bi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ol.copy(i.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ea),kl.subVectors(this.max,ea),Hs.subVectors(e.a,ea),Gs.subVectors(e.b,ea),Vs.subVectors(e.c,ea),Tr.subVectors(Gs,Hs),Ar.subVectors(Vs,Gs),is.subVectors(Hs,Vs);let n=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-is.z,is.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,is.z,0,-is.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-is.y,is.x,0];return!Uh(n,Hs,Gs,Vs,kl)||(n=[1,0,0,0,1,0,0,0,1],!Uh(n,Hs,Gs,Vs,kl))?!1:(Bl.crossVectors(Tr,Ar),n=[Bl.x,Bl.y,Bl.z],Uh(n,Hs,Gs,Vs,kl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new L,new L,new L,new L,new L,new L,new L,new L],bi=new L,Ol=new jr,Hs=new L,Gs=new L,Vs=new L,Tr=new L,Ar=new L,is=new L,ea=new L,kl=new L,Bl=new L,rs=new L;function Uh(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){rs.fromArray(t,s);const a=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),c=n.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const on=new L,zl=new be;let ow=0;class gn extends Ls{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ow++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=kS,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?tm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)zl.fromBufferAttribute(this,n),zl.applyMatrix3(e),this.setXY(n,zl.x,zl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix3(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix4(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyNormalMatrix(e),this.setXYZ(n,on.x,on.y,on.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.transformDirection(e),this.setXYZ(n,on.x,on.y,on.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):XS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):qS(e,this.array)}}class Xx extends gn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class qx extends gn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Oe extends gn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const aw=new jr,ta=new L,Fh=new L;class Bo{constructor(e=new L,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):aw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);const n=ta.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ta,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(Fh)),this.expandByPoint(ta.copy(e.center).sub(Fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lw=0;const gi=new et,Oh=new xn,Ws=new L,ai=new jr,na=new jr,pn=new L;class Mt extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lw++}),this.uuid=ul(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(BS(e)?qx:Xx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,n,i){return gi.makeTranslation(e,n,i),this.applyMatrix4(gi),this}scale(e,n,i){return gi.makeScale(e,n,i),this.applyMatrix4(gi),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];na.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ai.min,na.min),ai.expandByPoint(pn),pn.addVectors(ai.max,na.max),ai.expandByPoint(pn)):(ai.expandByPoint(na.min),ai.expandByPoint(na.max))}ai.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),pn.add(Ws)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,l[P]=new L;const u=new L,h=new L,f=new L,d=new be,m=new be,M=new be,v=new L,p=new L;function g(P,R,U){c[P]=c[R]=c[U]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,R),M.fromBufferAttribute(s,U),h.sub(u),f.sub(u),m.sub(d),M.sub(d);const F=1/(m.x*M.y-M.x*m.y);isFinite(F)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(F),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(F),a[P].add(v),a[R].add(v),a[U].add(v),l[P].add(p),l[R].add(p),l[U].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){const U=y[P],F=U.start,G=U.count;for(let D=F,W=F+G;D<W;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new L,w=new L,E=new L,_=new L;function S(P){E.fromBufferAttribute(r,P),_.copy(E);const R=a[P];x.copy(R),x.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(_,R);const F=w.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new gn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,M),o.fromBufferAttribute(n,v),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)pn.fromBufferAttribute(e,n),pn.normalize(),e.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new gn(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Mt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kh=new L,cw=new L,uw=new Ze;class Pr{constructor(e=new L(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=kh.subVectors(i,n).cross(cw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(kh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||uw.getNormalMatrix(e),r=this.coplanarPoint(kh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hw=0;class _r extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=ul(),this.name="",this.type="Material",this.blending=Ra,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rx,this.blendDst=Cx,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=IS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_h,this.stencilZFail=_h,this.stencilZPass=_h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ke(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ke(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const er=new L,Bh=new L,Hl=new L,Gl=new L;class Yx{constructor(e=new L,n=new L(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=er.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,n),er.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Bh.copy(e).add(n).multiplyScalar(.5),Hl.copy(n).sub(e).normalize(),Gl.copy(this.origin).sub(Bh);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Hl),a=Gl.dot(this.direction),l=-Gl.dot(Hl),c=Gl.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const M=1/u;h*=M,f*=M,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Bh).addScaledVector(Hl,f),d}intersectSphere(e,n){if(e.radius<0)return null;er.subVectors(e.center,this.origin);const i=er.dot(this.direction),r=er.dot(er)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=n.x-o.x,M=n.y-o.y,v=n.z-o.z,p=i.x-o.x,g=i.y-o.y,y=i.z-o.z,x=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let _,S,P,R,U,F,G,D,W,ee,O,I;if(x>=w&&x>=E?(P=l,F=h,W=m,I=p,l>=0?(_=c,S=u,R=f,U=d,G=M,D=v,ee=g,O=y):(_=u,S=c,R=d,U=f,G=v,D=M,ee=y,O=g)):w>=E?(P=c,F=f,W=M,I=g,c>=0?(_=u,S=l,R=d,U=h,G=v,D=m,ee=y,O=p):(_=l,S=u,R=h,U=d,G=m,D=v,ee=p,O=y)):(P=u,F=d,W=v,I=y,u>=0?(_=l,S=c,R=h,U=f,G=m,D=M,ee=p,O=g):(_=c,S=l,R=f,U=h,G=M,D=m,ee=g,O=p)),P===0)return null;const b=_/P,C=S/P,B=1/P,te=R-b*F,Y=U-C*F,H=G-b*W,V=D-C*W,oe=ee-b*I,le=O-C*I,de=oe*V-le*H,Re=te*le-Y*oe,Je=H*Y-V*te;if(r){if(de<0||Re<0||Je<0)return null}else if((de<0||Re<0||Je<0)&&(de>0||Re>0||Je>0))return null;const ve=de+Re+Je;if(ve===0)return null;const qe=B*(de*F+Re*W+Je*I);return(ve>0?qe<0:qe>0)?null:this.at(qe/ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Io extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tg=new et,ss=new Yx,Vl=new Bo,ng=new L,Wl=new L,Xl=new L,ql=new L,zh=new L,Yl=new L,ig=new L,$l=new L;class wt extends xn{constructor(e=new Mt,n=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Yl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(zh.fromBufferAttribute(h,e),o?Yl.addScaledVector(zh,u):Yl.addScaledVector(zh.sub(n),u))}n.add(Yl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Vl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Vl,ng)===null||ss.origin.distanceToSquared(ng)>(e.far-e.near)**2))&&(tg.copy(s).invert(),ss.copy(e.ray).applyMatrix4(tg),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ss)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const v=f[m],p=o[v.materialIndex],g=Math.max(v.start,d.start),y=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let x=g,w=y;x<w;x+=3){const E=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);r=Kl(this,p,e,i,c,u,h,E,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let v=m,p=M;v<p;v+=3){const g=a.getX(v),y=a.getX(v+1),x=a.getX(v+2);r=Kl(this,o,e,i,c,u,h,g,y,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const v=f[m],p=o[v.materialIndex],g=Math.max(v.start,d.start),y=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let x=g,w=y;x<w;x+=3){const E=x,_=x+1,S=x+2;r=Kl(this,p,e,i,c,u,h,E,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let v=m,p=M;v<p;v+=3){const g=v,y=v+1,x=v+2;r=Kl(this,o,e,i,c,u,h,g,y,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function fw(t,e,n,i,r,s,o,a){let l;if(e.side===Bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===As,a),l===null)return null;$l.copy(a),$l.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo($l);return c<n.near||c>n.far?null:{distance:c,point:$l.clone(),object:t}}function Kl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Wl),t.getVertexPosition(l,Xl),t.getVertexPosition(c,ql);const u=fw(t,e,n,i,Wl,Xl,ql,ig);if(u){const h=new L;Li.getBarycoord(ig,Wl,Xl,ql,h),r&&(u.uv=Li.getInterpolatedAttribute(r,a,l,c,h,new be)),s&&(u.uv1=Li.getInterpolatedAttribute(s,a,l,c,h,new be)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Li.getNormal(Wl,Xl,ql,f.normal),u.face=f,u.barycoord=h}return u}class sm extends zn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=Tn,u=Tn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hr extends gn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xs=new et,rg=new et,Zl=[],sg=new jr,dw=new et,ia=new wt,ra=new Bo;class kn extends wt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,dw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Xs),sg.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(sg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Xs),ra.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(ra)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(i),e.ray.intersectsSphere(ra)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),rg.multiplyMatrices(i,Xs),ia.matrixWorld=rg,ia.raycast(e,Zl);for(let o=0,a=Zl.length;o<a;o++){const l=Zl[o];l.instanceId=s,l.object=this,n.push(l)}Zl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new sm(new Float32Array(r*this.count),r,this.count,Jp,Ii));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const os=new Bo,pw=new be(.5,.5),Jl=new L;class ja{constructor(e=new Pr,n=new Pr,i=new Pr,r=new Pr,s=new Pr,o=new Pr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Di,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],M=s[9],v=s[10],p=s[11],g=s[12],y=s[13],x=s[14],w=s[15];if(r[0].setComponents(c-o,d-u,p-m,w-g).normalize(),r[1].setComponents(c+o,d+u,p+m,w+g).normalize(),r[2].setComponents(c+a,d+h,p+M,w+y).normalize(),r[3].setComponents(c-a,d-h,p-M,w-y).normalize(),i)r[4].setComponents(l,f,v,x).normalize(),r[5].setComponents(c-l,d-f,p-v,w-x).normalize();else if(r[4].setComponents(c-l,d-f,p-v,w-x).normalize(),n===Di)r[5].setComponents(c+l,d+f,p+v,w+x).normalize();else if(n===Qa)r[5].setComponents(l,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const n=pw.distanceTo(e.center);return os.radius=.7071067811865476+n,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Jl.x=r.normal.x>0?e.max.x:e.min.x,Jl.y=r.normal.y>0?e.max.y:e.min.y,Jl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const og=new et;class om{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];og.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ja),i[r].setFromProjectionMatrix(og,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new ja),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new om().copy(this)}}class mw extends _r{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ag=new et,Bd=new Yx,Ql=new Bo,jl=new L;class gw extends xn{constructor(e=new Mt,n=new mw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=s,e.ray.intersectsSphere(Ql)===!1)return;ag.copy(r).invert(),Bd.copy(e.ray).applyMatrix4(ag);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,M=d;m<M;m++){const v=c.getX(m);jl.fromBufferAttribute(h,v),lg(jl,v,l,r,e,n,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,M=d;m<M;m++)jl.fromBufferAttribute(h,m),lg(jl,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function lg(t,e,n,i,r,s,o){const a=Bd.distanceSqToPoint(t);if(a<n){const l=new L;Bd.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class $x extends zn{constructor(e=[],n=Co,i,r,s,o,a,l,c,u){super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kx extends zn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class No extends zn{constructor(e,n,i=Yi,r,s,o,a=Tn,l=Tn,c,u=Kr,h=1){if(u!==Kr&&u!==Or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Zx extends No{constructor(e,n=Yi,i=Co,r,s,o=Tn,a=Tn,l,c=Kr){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,n,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Jx extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Is extends Mt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,n,e,o,s,0),m("z","y","x",1,-1,i,n,-e,o,s,1),m("x","z","y",1,1,e,i,n,r,o,2),m("x","z","y",1,-1,e,i,-n,r,o,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2));function m(M,v,p,g,y,x,w,E,_,S,P){const R=x/_,U=w/S,F=x/2,G=w/2,D=E/2,W=_+1,ee=S+1;let O=0,I=0;const b=new L;for(let C=0;C<ee;C++){const B=C*U-G;for(let te=0;te<W;te++){const Y=te*R-F;b[M]=Y*g,b[v]=B*y,b[p]=D,c.push(b.x,b.y,b.z),b[M]=0,b[v]=0,b[p]=E>0?1:-1,u.push(b.x,b.y,b.z),h.push(te/_),h.push(1-C/S),O+=1}}for(let C=0;C<S;C++)for(let B=0;B<_;B++){const te=f+B+W*C,Y=f+B+W*(C+1),H=f+(B+1)+W*(C+1),V=f+(B+1)+W*C;l.push(te,Y,V),l.push(Y,H,V),I+=6}a.addGroup(d,I,P),d+=I,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Uu extends Mt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new L,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=n;h++,f+=3){const d=i+h/n*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gr extends Mt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let m=0;const M=[],v=i/2;let p=0;g(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(d,2));function g(){const x=new L,w=new L;let E=0;const _=(n-e)/i;for(let S=0;S<=s;S++){const P=[],R=S/s,U=R*(n-e)+e;for(let F=0;F<=r;F++){const G=F/r,D=G*l+a,W=Math.sin(D),ee=Math.cos(D);w.x=U*W,w.y=-R*i+v,w.z=U*ee,h.push(w.x,w.y,w.z),x.set(W,_,ee).normalize(),f.push(x.x,x.y,x.z),d.push(G,1-R),P.push(m++)}M.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){const R=M[P][S],U=M[P+1][S],F=M[P+1][S+1],G=M[P][S+1];(e>0||P!==0)&&(u.push(R,U,G),E+=3),(n>0||P!==s-1)&&(u.push(U,F,G),E+=3)}c.addGroup(p,E,0),p+=E}function y(x){const w=m,E=new be,_=new L;let S=0;const P=x===!0?e:n,R=x===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,v*R,0),f.push(0,R,0),d.push(.5,.5),m++;const U=m;for(let F=0;F<=r;F++){const D=F/r*l+a,W=Math.cos(D),ee=Math.sin(D);_.x=P*ee,_.y=v*R,_.z=P*W,h.push(_.x,_.y,_.z),f.push(0,R,0),E.x=W*.5+.5,E.y=ee*.5*R+.5,d.push(E.x,E.y),m++}for(let F=0;F<r;F++){const G=w+F,D=U+F;x===!0?u.push(D,D+1,G):u.push(D+1,D,G),S+=3}c.addGroup(p,S,x===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class am extends gr{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new am(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lm extends Mt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(s.slice(),3)),this.setAttribute("uv",new Oe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const y=new L,x=new L,w=new L;for(let E=0;E<n.length;E+=3)d(n[E+0],y),d(n[E+1],x),d(n[E+2],w),l(y,x,w,g)}function l(g,y,x,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const P=g.clone().lerp(x,S/E),R=y.clone().lerp(x,S/E),U=E-S;for(let F=0;F<=U;F++)F===0&&S===E?_[S][F]=P:_[S][F]=P.clone().lerp(R,F/U)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){const R=Math.floor(P/2);P%2===0?(f(_[S][R+1]),f(_[S+1][R]),f(_[S][R])):(f(_[S][R+1]),f(_[S+1][R+1]),f(_[S+1][R]))}}function c(g){const y=new L;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(g),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function u(){const g=new L;for(let y=0;y<s.length;y+=3){g.x=s[y+0],g.y=s[y+1],g.z=s[y+2];const x=v(g)/2/Math.PI+.5,w=p(g)/Math.PI+.5;o.push(x,1-w)}m(),h()}function h(){for(let g=0;g<o.length;g+=6){const y=o[g+0],x=o[g+2],w=o[g+4],E=Math.max(y,x,w),_=Math.min(y,x,w);E>.9&&_<.1&&(y<.2&&(o[g+0]+=1),x<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function d(g,y){const x=g*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){const g=new L,y=new L,x=new L,w=new L,E=new be,_=new be,S=new be;for(let P=0,R=0;P<s.length;P+=9,R+=6){g.set(s[P+0],s[P+1],s[P+2]),y.set(s[P+3],s[P+4],s[P+5]),x.set(s[P+6],s[P+7],s[P+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(g).add(y).add(x).divideScalar(3);const U=v(w);M(E,R+0,g,U),M(_,R+2,y,U),M(S,R+4,x,U)}}function M(g,y,x,w){w<0&&g.x===1&&(o[y]=g.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lm(e.vertices,e.indices,e.radius,e.detail)}}class xr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new be:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new L,r=[],s=[],o=[],a=new L,l=new et;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(st(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(n===!0){let d=Math.acos(st(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Qx extends xr{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new be){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vw extends Qx{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function cm(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const cg=new L,ug=new L,Hh=new cm,Gh=new cm,Vh=new cm;class jx extends xr{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new L){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ug.subVectors(r[0],r[1]).add(r[0]),c=ug);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(cg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=cg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),m<1e-4&&(m=M),v<1e-4&&(v=M),Hh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,M,v),Gh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,M,v),Vh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,M,v)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Gh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Vh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Hh.calc(l),Gh.calc(l),Vh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hg(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function _w(t,e){const n=1-t;return n*n*e}function xw(t,e){return 2*(1-t)*t*e}function Mw(t,e){return t*t*e}function Ca(t,e,n,i){return _w(t,e)+xw(t,n)+Mw(t,i)}function yw(t,e){const n=1-t;return n*n*n*e}function Sw(t,e){const n=1-t;return 3*n*n*t*e}function ww(t,e){return 3*(1-t)*t*t*e}function Ew(t,e){return t*t*t*e}function Pa(t,e,n,i,r){return yw(t,e)+Sw(t,n)+ww(t,i)+Ew(t,r)}class Tw extends xr{constructor(e=new be,n=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new be){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Aw extends xr{constructor(e=new L,n=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new L){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,r.x,s.x,o.x,a.x),Pa(e,r.y,s.y,o.y,a.y),Pa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bw extends xr{constructor(e=new be,n=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new be){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new be){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rw extends xr{constructor(e=new L,n=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new L){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new L){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cw extends xr{constructor(e=new be,n=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new be){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e1 extends xr{constructor(e=new L,n=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new L){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y),Ca(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pw extends xr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new be){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(hg(a,l.x,c.x,u.x,h.x),hg(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new be().fromArray(r))}return this}}var Lw=Object.freeze({__proto__:null,ArcCurve:vw,CatmullRomCurve3:jx,CubicBezierCurve:Tw,CubicBezierCurve3:Aw,EllipseCurve:Qx,LineCurve:bw,LineCurve3:Rw,QuadraticBezierCurve:Cw,QuadraticBezierCurve3:e1,SplineCurve:Pw});class Rs extends lm{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Rs(e.radius,e.detail)}}class Fu extends Mt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=st(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/n,h=new L,f=new be,d=new L,m=new L,M=new L;let v=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-v,d.z=p*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-v,d.z=p*0,m.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(m)}for(let g=0;g<=n;g++){const y=i+g*u*r,x=Math.sin(y),w=Math.cos(y);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*x,h.y=e[E].y,h.z=e[E].x*w,o.push(h.x,h.y,h.z),f.x=g/n,f.y=E/(e.length-1),a.push(f.x,f.y);const _=l[3*E+0]*x,S=l[3*E+1],P=l[3*E+0]*w;c.push(_,S,P)}}for(let g=0;g<n;g++)for(let y=0;y<e.length-1;y++){const x=y+g*e.length,w=x,E=x+e.length,_=x+e.length+1,S=x+1;s.push(w,E,S),s.push(_,S,E)}this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fu(e.points,e.segments,e.phiStart,e.phiLength)}}class Ns extends Mt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=n/l,d=[],m=[],M=[],v=[];for(let p=0;p<u;p++){const g=p*f-o;for(let y=0;y<c;y++){const x=y*h-s;m.push(x,-g,0),M.push(0,0,1),v.push(y/a),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<a;g++){const y=g+c*p,x=g+c*(p+1),w=g+1+c*(p+1),E=g+1+c*p;d.push(y,x,E),d.push(x,w,E)}this.setIndex(d),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(M,3)),this.setAttribute("uv",new Oe(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.width,e.height,e.widthSegments,e.heightSegments)}}class um extends Mt{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let h=e;const f=(n-e)/r,d=new L,m=new be;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const p=s+v/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/n+1)/2,m.y=(d.y/n+1)/2,u.push(m.x,m.y)}h+=f}for(let M=0;M<r;M++){const v=M*(i+1);for(let p=0;p<i;p++){const g=p+v,y=g,x=g+i+1,w=g+i+2,E=g+1;a.push(y,x,E),a.push(x,w,E)}}this.setIndex(a),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class nn extends Mt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new L,f=new L,d=[],m=[],M=[],v=[];for(let p=0;p<=i;p++){const g=[],y=p/i,x=o+y*a,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w);let _=0;p===0&&o===0?_=.5/n:p===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){const P=S/n,R=r+P*s;h.x=-E*Math.cos(R),h.y=w,h.z=E*Math.sin(R),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),v.push(P+_,1-y),g.push(c++)}u.push(g)}for(let p=0;p<i;p++)for(let g=0;g<n;g++){const y=u[p][g+1],x=u[p][g],w=u[p+1][g],E=u[p+1][g+1];(p!==0||o>0)&&d.push(y,x,E),(p!==i-1||l<Math.PI)&&d.push(x,w,E)}this.setIndex(d),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(M,3)),this.setAttribute("uv",new Oe(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hm extends Mt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new L,d=new L,m=new L;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let p=0;p<=r;p++){const g=p/r*s;d.x=(e+n*Math.cos(v))*Math.cos(g),d.y=(e+n*Math.cos(v))*Math.sin(g),d.z=n*Math.sin(v),c.push(d.x,d.y,d.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const p=(r+1)*M+v-1,g=(r+1)*(M-1)+v-1,y=(r+1)*(M-1)+v,x=(r+1)*M+v;l.push(p,g,x),l.push(g,y,x)}this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class fm extends Mt{constructor(e=new e1(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new be;let u=new L;const h=[],f=[],d=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(d,2));function M(){for(let y=0;y<n;y++)v(y);v(s===!1?n:0),g(),p()}function v(y){u=e.getPointAt(y/n,u);const x=o.normals[y],w=o.binormals[y];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,S=Math.sin(_),P=-Math.cos(_);l.x=P*x.x+S*w.x,l.y=P*x.y+S*w.y,l.z=P*x.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=n;y++)for(let x=1;x<=r;x++){const w=(r+1)*(y-1)+(x-1),E=(r+1)*y+(x-1),_=(r+1)*y+x,S=(r+1)*(y-1)+x;m.push(w,E,S),m.push(E,_,S)}}function g(){for(let y=0;y<=n;y++)for(let x=0;x<=r;x++)c.x=y/n,c.y=x/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new fm(new Lw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Do(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(fg(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(fg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Wn(t){const e={};for(let n=0;n<t.length;n++){const i=Do(t[n]);for(const r in i)e[r]=i[r]}return e}function fg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Iw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function t1(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const el={clone:Do,merge:Wn};var Nw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nw,this.fragmentShader=Dw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=Iw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(r.value);break;case"v2":this.uniforms[i].value=new be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new L().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class n1 extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ln extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tl extends ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Uw extends _r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Nu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dg extends _r{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ki extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Nu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class i1 extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=PS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fw extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ou extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class r1 extends Ou{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Wh=new et,pg=new L,mg=new L;class s1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;pg.setFromMatrixPosition(e.matrixWorld),n.position.copy(pg),mg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(mg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Qa||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ec=new L,tc=new rn,zi=new L;class o1 extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,zi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(ec,tc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const br=new L,gg=new be,vg=new be;class ci extends o1{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=kd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kd*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,n){return this.getViewBounds(e,gg,vg),n.subVectors(vg,gg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(xh*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Ow extends s1{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class _g extends Ou{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ow}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class dm extends o1{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class kw extends s1{constructor(){super(new dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zd extends Ou{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new kw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class Bw extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const qs=-90,Ys=1;class Hd extends xn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ci(qs,Ys,e,n);r.layers=this.layers,this.add(r);const s=new ci(qs,Ys,e,n);s.layers=this.layers,this.add(s);const o=new ci(qs,Ys,e,n);o.layers=this.layers,this.add(o);const a=new ci(qs,Ys,e,n);a.layers=this.layers,this.add(a);const l=new ci(qs,Ys,e,n);l.layers=this.layers,this.add(l);const c=new ci(qs,Ys,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class zw extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Hw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Gw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Gw(){this._document.hidden===!1&&this.reset()}function xg(t,e,n,i){const r=Vw(i);switch(n){case Ux:return t*e;case Jp:return t*e/r.components*r.byteLength;case Qp:return t*e/r.components*r.byteLength;case bs:return t*e*2/r.components*r.byteLength;case jp:return t*e*2/r.components*r.byteLength;case Fx:return t*e*3/r.components*r.byteLength;case Ni:return t*e*4/r.components*r.byteLength;case em:return t*e*4/r.components*r.byteLength;case Ic:case Nc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Uc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case cd:case hd:return Math.max(t,16)*Math.max(e,8)/4;case ld:case ud:return Math.max(t,8)*Math.max(e,8)/2;case fd:case dd:case md:case gd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case pd:case cu:case vd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case _d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Md:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case yd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case wd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Td:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ad:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case bd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Cd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Id:case Nd:case Dd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ud:case Fd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case uu:case Od:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Vw(t){switch(t){case ti:case Lx:return{byteLength:1,components:1};case Ja:case Ix:case Yn:return{byteLength:2,components:1};case Kp:case Zp:return{byteLength:2,components:4};case Yi:case $p:case Ii:return{byteLength:4,components:1};case Nx:case Dx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hp}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function a1(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Ww(t){const e=new WeakMap;function n(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],M=h[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const M=h[d];t.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Xw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qw=`#ifdef USE_ALPHAHASH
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
#endif`,Yw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$w=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jw=`#ifdef USE_AOMAP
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
#endif`,Qw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jw=`#ifdef USE_BATCHING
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
#endif`,eE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rE=`#ifdef USE_IRIDESCENCE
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
#endif`,sE=`#ifdef USE_BUMPMAP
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
#endif`,oE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pE=`#define PI 3.141592653589793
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
} // validated`,mE=`vec3 transformedNormal = objectNormal;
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
#endif`,gE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_E=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ME="gl_FragColor = linearToOutputTexel( gl_FragColor );",yE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,SE=`#ifdef USE_ENVMAP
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
#endif`,wE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,EE=`#ifdef USE_ENVMAP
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
#endif`,TE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AE=`#ifdef USE_ENVMAP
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
#endif`,bE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LE=`#ifdef USE_GRADIENTMAP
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
}`,IE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,UE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,FE=`#ifdef USE_ENVMAP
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
#endif`,OE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,BE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HE=`PhysicalMaterial material;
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
#endif`,GE=`uniform sampler2D dfgLUT;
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
}`,VE=`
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
#endif`,WE=`#if defined( RE_IndirectDiffuse )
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
#endif`,XE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,YE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$E=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eT=`#if defined( USE_POINTS_UV )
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
#endif`,tT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rT=`#if defined( USE_MORPHCOLORS )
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
#endif`,sT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`#ifdef USE_MORPHTARGETS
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
#endif`,aT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dT=`#ifdef USE_NORMALMAP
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
#endif`,pT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_T=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ST=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ET=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CT=`float getShadowMask() {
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
}`,PT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LT=`#ifdef USE_SKINNING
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
#endif`,IT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NT=`#ifdef USE_SKINNING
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
#endif`,DT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kT=`#ifdef USE_TRANSMISSION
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
#endif`,BT=`#ifdef USE_TRANSMISSION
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
#endif`,zT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const WT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XT=`uniform sampler2D t2D;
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
}`,qT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YT=`uniform float backgroundBlurriness;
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
}`,$T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZT=`#include <common>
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
}`,JT=`#if DEPTH_PACKING == 3200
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
}`,QT=`#define DISTANCE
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
}`,jT=`#define DISTANCE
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`uniform float scale;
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
}`,i2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,s2=`uniform vec3 diffuse;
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
}`,o2=`#define LAMBERT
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
}`,a2=`#define LAMBERT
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
}`,l2=`#define MATCAP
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
}`,c2=`#define MATCAP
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
}`,u2=`#define NORMAL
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
}`,h2=`#define NORMAL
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
}`,f2=`#define PHONG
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
}`,d2=`#define PHONG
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
}`,p2=`#define STANDARD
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
}`,m2=`#define STANDARD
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
}`,g2=`#define TOON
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
}`,v2=`#define TOON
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
}`,_2=`uniform float size;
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
}`,x2=`uniform vec3 diffuse;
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
}`,M2=`#include <common>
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
}`,y2=`uniform vec3 color;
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
}`,S2=`uniform float rotation;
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
}`,w2=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Xw,alphahash_pars_fragment:qw,alphamap_fragment:Yw,alphamap_pars_fragment:$w,alphatest_fragment:Kw,alphatest_pars_fragment:Zw,aomap_fragment:Jw,aomap_pars_fragment:Qw,batching_pars_vertex:jw,batching_vertex:eE,begin_vertex:tE,beginnormal_vertex:nE,bsdfs:iE,iridescence_fragment:rE,bumpmap_pars_fragment:sE,clipping_planes_fragment:oE,clipping_planes_pars_fragment:aE,clipping_planes_pars_vertex:lE,clipping_planes_vertex:cE,color_fragment:uE,color_pars_fragment:hE,color_pars_vertex:fE,color_vertex:dE,common:pE,defaultnormal_vertex:mE,displacementmap_pars_vertex:gE,displacementmap_vertex:vE,emissivemap_fragment:_E,emissivemap_pars_fragment:xE,colorspace_fragment:ME,colorspace_pars_fragment:yE,envmap_fragment:SE,envmap_common_pars_fragment:wE,envmap_pars_fragment:EE,envmap_pars_vertex:TE,envmap_physical_pars_fragment:FE,envmap_vertex:AE,fog_vertex:bE,fog_pars_vertex:RE,fog_fragment:CE,fog_pars_fragment:PE,gradientmap_pars_fragment:LE,lightmap_pars_fragment:IE,lights_lambert_fragment:NE,lights_lambert_pars_fragment:DE,lights_pars_begin:UE,lights_toon_fragment:OE,lights_toon_pars_fragment:kE,lights_phong_fragment:BE,lights_phong_pars_fragment:zE,lights_physical_fragment:HE,lights_physical_pars_fragment:GE,lights_fragment_begin:VE,lights_fragment_maps:WE,lights_fragment_end:XE,lightprobes_pars_fragment:qE,logdepthbuf_fragment:YE,logdepthbuf_pars_fragment:$E,logdepthbuf_pars_vertex:KE,logdepthbuf_vertex:ZE,map_fragment:JE,map_pars_fragment:QE,map_particle_fragment:jE,map_particle_pars_fragment:eT,metalnessmap_fragment:tT,metalnessmap_pars_fragment:nT,morphinstance_vertex:iT,morphcolor_vertex:rT,morphnormal_vertex:sT,morphtarget_pars_vertex:oT,morphtarget_vertex:aT,normal_fragment_begin:lT,normal_fragment_maps:cT,normal_pars_fragment:uT,normal_pars_vertex:hT,normal_vertex:fT,normalmap_pars_fragment:dT,clearcoat_normal_fragment_begin:pT,clearcoat_normal_fragment_maps:mT,clearcoat_pars_fragment:gT,iridescence_pars_fragment:vT,opaque_fragment:_T,packing:xT,premultiplied_alpha_fragment:MT,project_vertex:yT,dithering_fragment:ST,dithering_pars_fragment:wT,roughnessmap_fragment:ET,roughnessmap_pars_fragment:TT,shadowmap_pars_fragment:AT,shadowmap_pars_vertex:bT,shadowmap_vertex:RT,shadowmask_pars_fragment:CT,skinbase_vertex:PT,skinning_pars_vertex:LT,skinning_vertex:IT,skinnormal_vertex:NT,specularmap_fragment:DT,specularmap_pars_fragment:UT,tonemapping_fragment:FT,tonemapping_pars_fragment:OT,transmission_fragment:kT,transmission_pars_fragment:BT,uv_pars_fragment:zT,uv_pars_vertex:HT,uv_vertex:GT,worldpos_vertex:VT,background_vert:WT,background_frag:XT,backgroundCube_vert:qT,backgroundCube_frag:YT,cube_vert:$T,cube_frag:KT,depth_vert:ZT,depth_frag:JT,distance_vert:QT,distance_frag:jT,equirect_vert:e2,equirect_frag:t2,linedashed_vert:n2,linedashed_frag:i2,meshbasic_vert:r2,meshbasic_frag:s2,meshlambert_vert:o2,meshlambert_frag:a2,meshmatcap_vert:l2,meshmatcap_frag:c2,meshnormal_vert:u2,meshnormal_frag:h2,meshphong_vert:f2,meshphong_frag:d2,meshphysical_vert:p2,meshphysical_frag:m2,meshtoon_vert:g2,meshtoon_frag:v2,points_vert:_2,points_frag:x2,shadow_vert:M2,shadow_frag:y2,sprite_vert:S2,sprite_frag:w2},Le={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Vi={basic:{uniforms:Wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Wn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Wn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Wn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Wn([Le.points,Le.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Wn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Wn([Le.common,Le.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Wn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Wn([Le.sprite,Le.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Wn([Le.common,Le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Wn([Le.lights,Le.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Vi.physical={uniforms:Wn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const nc={r:0,b:0,g:0},E2=new et,l1=new Ze;l1.set(-1,0,0,0,1,0,0,0,1);function T2(t,e,n,i,r,s){const o=new Ie(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function d(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const x=g.backgroundBlurriness>0;y=e.get(y,x)}return y}function m(g){let y=!1;const x=d(g);x===null?v(o,a):x&&x.isColor&&(v(x,1),y=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(g,y){const x=d(y);x&&x.isCubeTexture?(c===void 0&&(c=new wt(new Is(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Do(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E2.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(l1),c.material.toneMapped=ht.getTransfer(x.colorSpace)!==yt,(u!==x||h!==x.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new wt(new Ns(2,2),new vn({name:"BackgroundMaterial",uniforms:Do(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ht.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(nc,t1(t)),n.buffers.color.setClear(nc.r,nc.g,nc.b,y,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:M,dispose:p}}function A2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(U,F,G,D,W){let ee=!1;const O=h(U,D,G,F);s!==O&&(s=O,c(s.object)),ee=d(U,D,G,W),ee&&m(U,D,G,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,x(U,F,G,D),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(U){return t.bindVertexArray(U)}function u(U){return t.deleteVertexArray(U)}function h(U,F,G,D){const W=D.wireframe===!0;let ee=i[F.id];ee===void 0&&(ee={},i[F.id]=ee);const O=U.isInstancedMesh===!0?U.id:0;let I=ee[O];I===void 0&&(I={},ee[O]=I);let b=I[G.id];b===void 0&&(b={},I[G.id]=b);let C=b[W];return C===void 0&&(C=f(l()),b[W]=C),C}function f(U){const F=[],G=[],D=[];for(let W=0;W<n;W++)F[W]=0,G[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:D,object:U,attributes:{},index:null}}function d(U,F,G,D){const W=s.attributes,ee=F.attributes;let O=0;const I=G.getAttributes();for(const b in I)if(I[b].location>=0){const B=W[b];let te=ee[b];if(te===void 0&&(b==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),b==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),B===void 0||B.attribute!==te||te&&B.data!==te.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function m(U,F,G,D){const W={},ee=F.attributes;let O=0;const I=G.getAttributes();for(const b in I)if(I[b].location>=0){let B=ee[b];B===void 0&&(b==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),b==="instanceColor"&&U.instanceColor&&(B=U.instanceColor));const te={};te.attribute=B,B&&B.data&&(te.data=B.data),W[b]=te,O++}s.attributes=W,s.attributesNum=O,s.index=D}function M(){const U=s.newAttributes;for(let F=0,G=U.length;F<G;F++)U[F]=0}function v(U){p(U,0)}function p(U,F){const G=s.newAttributes,D=s.enabledAttributes,W=s.attributeDivisors;G[U]=1,D[U]===0&&(t.enableVertexAttribArray(U),D[U]=1),W[U]!==F&&(t.vertexAttribDivisor(U,F),W[U]=F)}function g(){const U=s.newAttributes,F=s.enabledAttributes;for(let G=0,D=F.length;G<D;G++)F[G]!==U[G]&&(t.disableVertexAttribArray(G),F[G]=0)}function y(U,F,G,D,W,ee,O){O===!0?t.vertexAttribIPointer(U,F,G,W,ee):t.vertexAttribPointer(U,F,G,D,W,ee)}function x(U,F,G,D){M();const W=D.attributes,ee=G.getAttributes(),O=F.defaultAttributeValues;for(const I in ee){const b=ee[I];if(b.location>=0){let C=W[I];if(C===void 0&&(I==="instanceMatrix"&&U.instanceMatrix&&(C=U.instanceMatrix),I==="instanceColor"&&U.instanceColor&&(C=U.instanceColor)),C!==void 0){const B=C.normalized,te=C.itemSize,Y=e.get(C);if(Y===void 0)continue;const H=Y.buffer,V=Y.type,oe=Y.bytesPerElement,le=V===t.INT||V===t.UNSIGNED_INT||C.gpuType===$p;if(C.isInterleavedBufferAttribute){const de=C.data,Re=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Je=C.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let ve=0;ve<b.locationSize;ve++)p(b.location+ve,de.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ve=0;ve<b.locationSize;ve++)v(b.location+ve);t.bindBuffer(t.ARRAY_BUFFER,H);for(let ve=0;ve<b.locationSize;ve++)y(b.location+ve,te/b.locationSize,V,B,Re*oe,(Je+te/b.locationSize*ve)*oe,le)}else{if(C.isInstancedBufferAttribute){for(let de=0;de<b.locationSize;de++)p(b.location+de,C.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let de=0;de<b.locationSize;de++)v(b.location+de);t.bindBuffer(t.ARRAY_BUFFER,H);for(let de=0;de<b.locationSize;de++)y(b.location+de,te/b.locationSize,V,B,te*oe,te/b.locationSize*de*oe,le)}}else if(O!==void 0){const B=O[I];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(b.location,B);break;case 3:t.vertexAttrib3fv(b.location,B);break;case 4:t.vertexAttrib4fv(b.location,B);break;default:t.vertexAttrib1fv(b.location,B)}}}}g()}function w(){P();for(const U in i){const F=i[U];for(const G in F){const D=F[G];for(const W in D){const ee=D[W];for(const O in ee)u(ee[O].object),delete ee[O];delete D[W]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const F=i[U.id];for(const G in F){const D=F[G];for(const W in D){const ee=D[W];for(const O in ee)u(ee[O].object),delete ee[O];delete D[W]}}delete i[U.id]}function _(U){for(const F in i){const G=i[F];for(const D in G){const W=G[D];if(W[U.id]===void 0)continue;const ee=W[U.id];for(const O in ee)u(ee[O].object),delete ee[O];delete W[U.id]}}}function S(U){for(const F in i){const G=i[F],D=U.isInstancedMesh===!0?U.id:0,W=G[D];if(W!==void 0){for(const ee in W){const O=W[ee];for(const I in O)u(O[I].object),delete O[I];delete W[ee]}delete G[D],Object.keys(G).length===0&&delete i[F]}}}function P(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:v,disableUnusedAttributes:g}}function b2(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];n.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function R2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Ni&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ti&&_!==Ii&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:E}}function C2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Pr,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){n=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,p=t.get(h);if(!r||m===null||m.length===0||s&&!v)s?u(null):c();else{const g=s?0:i,y=g*4;let x=p.clippingState||null;l.value=x,x=u(m,f,y,d);for(let w=0;w!==y;++w)x[w]=n[w];p.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,m!==!0||v===null){const p=d+M*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,x=d;y!==M;++y,x+=4)o.copy(h[y]).applyMatrix4(g,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class pm extends $n{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $x(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Is(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:Do(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:xs});s.uniforms.tEquirect.value=n;const o=new wt(r,s),a=n.minFilter;return n.minFilter===Fr&&(n.minFilter=On),new Hd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Mg=256,P2=3,L2=20,c1=256,u1=16,I2=3,N2=new L,D2=new Ie;class nl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hd(1,10,null),this._boxMesh=new wt(new Is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=N2}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(D2));const v=new Hd(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=M,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Mg,WS(e))}_fromTexture(e,n){e.mapping===Co||e.mapping===Ka?this._setSize(e.image.length===0?Mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=yg(e,!1,!1),i=Math.log2(e)-P2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Co||e.mapping===Ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=wg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=U2(),this._integrationMaterial=F2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/u1);for(let o=0;o<=i;o++){const a=nl.lodToRoughness(o,i);if(o>i-I2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(c1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=O2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function yg(t,e,n){return new pm(t,{minFilter:Fr,generateMipmaps:e,type:Yn,colorSpace:hu,depthBuffer:n})}function hl(t,e,n){return new vn({name:t,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:n,side:Bn,blending:xs,depthTest:!1,depthWrite:!1})}function U2(){return hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c1}u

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
	`)}function F2(){return hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u1}},`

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
	`)}function O2(){return hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L2}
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
	`)}function Sg(){return hl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wg(){return hl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function k2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===mh||d===gh)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const M=new pm(m.height);return M.fromEquirectangularTexture(t,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,m=d===mh||d===gh,M=d===Co||d===Ka;if(m||M){let v=n.get(f);const p=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new nl(t)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,n.set(f,v),v.texture;if(v!==void 0)return v.texture;{const g=f.image;return m&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new nl(t)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,n.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function a(f,d){return d===mh?f.mapping=Co:d===gh&&(f.mapping=Ka),f}function l(f){let d=0;const m=6;for(let M=0;M<m;M++)f[M]!==void 0&&d++;return d===m}function c(f){const d=f.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=n.get(d);m!==void 0&&(n.delete(d),m.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function B2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&xo("WebGLRenderer: "+i+" extension not supported."),r}}}function z2(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),n.memory.geometries++),M}function u(m){const M=m.attributes;for(const v in M)e.update(M[v],t.ARRAY_BUFFER)}function h(m){const M=m.index,v=m.attributes.position;let p=0;if(v===void 0)return;const g=M!==null?M.array.length:v.array.length/3-1,y=v.count>=65535?qx:Xx,x=new y(Math.ceil(g/3)*6,1),w=x.array;if(M!==null){const _=M.array;p=M.version;for(let S=0,P=0;S<g;S+=3){const R=_[S+0],U=_[S+1],F=_[S+2];w[P++]=R,w[P++]=U,w[P++]=U,w[P++]=F,w[P++]=F,w[P++]=R}}else{p=v.version;for(let _=0,S=0;_<g;_+=3){const P=_+0,R=_+1,U=_+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=U,w[S++]=U,w[S++]=P}}x.version=p;const E=s.get(m);E&&e.remove(E),s.set(m,x)}function f(m){const M=s.get(m);if(M){const v=m.index;v!==null&&M.version<v.version&&h(m)}else h(m);return s.get(m)}function d(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function H2(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){t.drawElements(i,f,s,h*o),n.update(f,i,1)}function c(h,f,d){d!==0&&(t.drawElementsInstanced(i,f,s,h*o,d),n.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let M=0;for(let v=0;v<d;v++)M+=f[v];n.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function G2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function V2(t,e,n){const i=new WeakMap,r=new Wt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),M===!0&&(x=2),v===!0&&(x=3);let w=a.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*h),S=new Gx(_,w,E,h);S.type=Ii,S.needsUpdate=!0;const P=x*4;for(let U=0;U<h;U++){const F=p[U],G=g[U],D=y[U],W=w*E*4*U;for(let ee=0;ee<F.count;ee++){const O=ee*P;m===!0&&(r.fromBufferAttribute(F,ee),_[W+O+0]=r.x,_[W+O+1]=r.y,_[W+O+2]=r.z,_[W+O+3]=0),M===!0&&(r.fromBufferAttribute(G,ee),_[W+O+4]=r.x,_[W+O+5]=r.y,_[W+O+6]=r.z,_[W+O+7]=0),v===!0&&(r.fromBufferAttribute(D,ee),_[W+O+8]=r.x,_[W+O+9]=r.y,_[W+O+10]=r.z,_[W+O+11]=D.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new be(w,E)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function W2(t,e,n,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:o,dispose:a}}const X2={[Gp]:"LINEAR_TONE_MAPPING",[Vp]:"REINHARD_TONE_MAPPING",[Wp]:"CINEON_TONE_MAPPING",[Du]:"ACES_FILMIC_TONE_MAPPING",[qp]:"AGX_TONE_MAPPING",[Yp]:"NEUTRAL_TONE_MAPPING",[Xp]:"CUSTOM_TONE_MAPPING"};function q2(t,e,n,i,r,s){const o=new $n(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Mt;u.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Oe([0,2,0,0,2,0],2));const h=new n1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new wt(u,h),d=new dm(-1,1,1,-1,0,1);let m=null,M=null,v=!1,p,g=null,y=[],x=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;const E=o.width,_=o.height;y.length>0&&a===null&&(a=new $n(E,_,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new $n(E,_,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new No(E,_),s===!0&&(c.format=Or,c.type=Po)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<y.length;P++){const R=y[P];R.setSize&&R.setSize(E,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===cr&&y.length===0)return!1;if(g=E,E!==null){const _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return x===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=cr,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=p,v=!0;let _=o,S=a;for(let P=0;P<y.length;P++){const R=y[P];R.enabled!==!1&&(R.render(w,S,_,E),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==w.outputColorSpace||M!==w.toneMapping){m=w.outputColorSpace,M=w.toneMapping,h.defines={},ht.getTransfer(m)===yt&&(h.defines.SRGB_TRANSFER="");const P=X2[M];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(g),w.render(f,d),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const h1=new zn,f1=new No(1,1),d1=new Zx(1),p1=new Gx,m1=new QS,g1=new $x,Eg=[],Tg=[],Ag=new Float32Array(16),bg=new Float32Array(9),Rg=new Float32Array(4);function zo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Eg[r];if(s===void 0&&(s=new Float32Array(r),Eg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function hn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ku(t,e){let n=Tg[e];n===void 0&&(n=new Int32Array(e),Tg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Y2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function $2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2fv(this.addr,e),fn(n,e)}}function K2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(hn(n,e))return;t.uniform3fv(this.addr,e),fn(n,e)}}function Z2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4fv(this.addr,e),fn(n,e)}}function J2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),fn(n,e)}else{if(hn(n,i))return;Rg.set(i),t.uniformMatrix2fv(this.addr,!1,Rg),fn(n,i)}}function Q2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),fn(n,e)}else{if(hn(n,i))return;bg.set(i),t.uniformMatrix3fv(this.addr,!1,bg),fn(n,i)}}function j2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),fn(n,e)}else{if(hn(n,i))return;Ag.set(i),t.uniformMatrix4fv(this.addr,!1,Ag),fn(n,i)}}function eA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function tA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2iv(this.addr,e),fn(n,e)}}function nA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(hn(n,e))return;t.uniform3iv(this.addr,e),fn(n,e)}}function iA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4iv(this.addr,e),fn(n,e)}}function rA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function sA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2uiv(this.addr,e),fn(n,e)}}function oA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(hn(n,e))return;t.uniform3uiv(this.addr,e),fn(n,e)}}function aA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4uiv(this.addr,e),fn(n,e)}}function Bu(t){return t.version===0&&(t.compareFunction=Bx,t.needsUpdate=!0),t}function lA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Bu(f1):s=h1,n.setTexture2D(e||s,r)}function cA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||m1,r)}function uA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Bu(d1):s=g1,n.setTextureCube(e||s,r)}function hA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||p1,r)}function fA(t){switch(t){case 5126:return Y2;case 35664:return $2;case 35665:return K2;case 35666:return Z2;case 35674:return J2;case 35675:return Q2;case 35676:return j2;case 5124:case 35670:return eA;case 35667:case 35671:return tA;case 35668:case 35672:return nA;case 35669:case 35673:return iA;case 5125:return rA;case 36294:return sA;case 36295:return oA;case 36296:return aA;case 35678:case 36198:case 36298:case 36306:case 35682:return lA;case 35679:case 36299:case 36307:return cA;case 35680:case 36300:case 36308:case 36293:return uA;case 36289:case 36303:case 36311:case 36292:return hA}}function dA(t,e){t.uniform1fv(this.addr,e)}function pA(t,e){const n=zo(e,this.size,2);t.uniform2fv(this.addr,n)}function mA(t,e){const n=zo(e,this.size,3);t.uniform3fv(this.addr,n)}function gA(t,e){const n=zo(e,this.size,4);t.uniform4fv(this.addr,n)}function vA(t,e){const n=zo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function _A(t,e){const n=zo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function xA(t,e){const n=zo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function MA(t,e){t.uniform1iv(this.addr,e)}function yA(t,e){t.uniform2iv(this.addr,e)}function SA(t,e){t.uniform3iv(this.addr,e)}function wA(t,e){t.uniform4iv(this.addr,e)}function EA(t,e){t.uniform1uiv(this.addr,e)}function TA(t,e){t.uniform2uiv(this.addr,e)}function AA(t,e){t.uniform3uiv(this.addr,e)}function bA(t,e){t.uniform4uiv(this.addr,e)}function RA(t,e,n){const i=this.cache,r=e.length,s=ku(n,r);hn(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Bu(f1):o=h1;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function CA(t,e,n){const i=this.cache,r=e.length,s=ku(n,r);hn(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||m1,s[o])}function PA(t,e,n){const i=this.cache,r=e.length,s=ku(n,r);hn(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Bu(d1):o=g1;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function LA(t,e,n){const i=this.cache,r=e.length,s=ku(n,r);hn(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||p1,s[o])}function IA(t){switch(t){case 5126:return dA;case 35664:return pA;case 35665:return mA;case 35666:return gA;case 35674:return vA;case 35675:return _A;case 35676:return xA;case 5124:case 35670:return MA;case 35667:case 35671:return yA;case 35668:case 35672:return SA;case 35669:case 35673:return wA;case 5125:return EA;case 36294:return TA;case 36295:return AA;case 36296:return bA;case 35678:case 36198:case 36298:case 36306:case 35682:return RA;case 35679:case 36299:case 36307:return CA;case 35680:case 36300:case 36308:case 36293:return PA;case 36289:case 36303:case 36311:case 36292:return LA}}class NA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=fA(n.type)}}class DA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=IA(n.type)}}class UA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Xh=/(\w+)(\])?(\[|\.)?/g;function Cg(t,e){t.seq.push(e),t.map[e.id]=e}function FA(t,e,n){const i=t.name,r=i.length;for(Xh.lastIndex=0;;){const s=Xh.exec(i),o=Xh.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Cg(n,c===void 0?new NA(a,t,e):new DA(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new UA(a),Cg(n,h)),n=h}}}class Fc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);FA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Pg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const OA=37297;let kA=0;function BA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Lg=new Ze;function zA(t){ht._getMatrix(Lg,ht.workingColorSpace,t);const e=`mat3( ${Lg.elements.map(n=>n.toFixed(4))} )`;switch(ht.getTransfer(t)){case fu:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ig(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+BA(t.getShaderSource(e),a)}else return s}function HA(t,e){const n=zA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const GA={[Gp]:"Linear",[Vp]:"Reinhard",[Wp]:"Cineon",[Du]:"ACESFilmic",[qp]:"AgX",[Yp]:"Neutral",[Xp]:"Custom"};function VA(t,e){const n=GA[e];return n===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ic=new L;function WA(){ht.getLuminanceCoefficients(ic);const t=ic.x.toFixed(4),e=ic.y.toFixed(4),n=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function qA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function YA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ga(t){return t!==""}function Ng(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $A=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(t){return t.replace($A,KA)}function KA(t,e){const n=nt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gd(n)}const ZA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(t){return t.replace(ZA,JA)}function JA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const QA={[Lc]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function jA(t){return QA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const e3={[Ka]:"ENVMAP_MODE_REFRACTION"};function t3(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":e3[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const n3={[Nu]:"ENVMAP_BLENDING_MULTIPLY",[bS]:"ENVMAP_BLENDING_MIX",[RS]:"ENVMAP_BLENDING_ADD"};function i3(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":n3[t.combine]||"ENVMAP_BLENDING_NONE"}function r3(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=jA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=t3(n),h=i3(n),f=XA(n),d=qA(s),m=r.createProgram();let M,v,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(ga).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(ga).join(`
`),v.length>0&&(v+=`
`)):(M=[Fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),v=[Fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==cr?"#define TONE_MAPPING":"",n.toneMapping!==cr?nt.tonemapping_pars_fragment:"",n.toneMapping!==cr?VA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,HA("linearToOutputTexel",n.outputColorSpace),WA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ga).join(`
`)),o=Gd(o),o=Ng(o,n),o=Dg(o,n),a=Gd(a),a=Ng(a,n),a=Dg(a,n),o=Ug(o),a=Ug(a),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",n.glslVersion===H0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===H0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=p+M+o,y=p+v+a,x=Pg(r,r.VERTEX_SHADER,g),w=Pg(r,r.FRAGMENT_SHADER,y);r.attachShader(m,x),r.attachShader(m,w),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(R){if(t.debug.checkShaderErrors){const U=r.getProgramInfoLog(m)||"",F=r.getShaderInfoLog(x)||"",G=r.getShaderInfoLog(w)||"",D=U.trim(),W=F.trim(),ee=G.trim();let O=!0,I=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,x,w);else{const b=Ig(r,x,"vertex"),C=Ig(r,w,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+b+`
`+C)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(W===""||ee==="")&&(I=!1);I&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:W,prefix:M},fragmentShader:{log:ee,prefix:v}})}r.deleteShader(x),r.deleteShader(w),_=new Fc(r,m),S=YA(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,OA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=kA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}let s3=0;class o3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new a3(e),n.set(e,i)),i}}class a3{constructor(e){this.id=s3++,this.code=e,this.usedTimes=0}}function l3(t){return t===bs||t===cu||t===uu}function c3(t,e,n,i,r,s){const o=new Vx,a=new o3,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,P,R,U,F){const G=R.fog,D=U.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||W,ee),I=f[_.type];let b=i.precision;_.precision!==null&&(b=i.getMaxPrecision(_.precision),b!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",b,"instead."));const C=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,B=C!==void 0?C.length:0;let te=0;D.morphAttributes.position!==void 0&&(te=1),D.morphAttributes.normal!==void 0&&(te=2),D.morphAttributes.color!==void 0&&(te=3);let Y,H,V,oe;if(I){const _e=Vi[I];Y=_e.vertexShader,H=_e.fragmentShader}else{Y=_.vertexShader,H=_.fragmentShader;const _e=a.getVertexShaderStage(_),je=a.getFragmentShaderStage(_);a.update(_,_e,je),V=_e.id,oe=je.id}const le=t.getRenderTarget(),de=t.state.buffers.depth.getReversed(),Re=U.isInstancedMesh===!0,Je=U.isBatchedMesh===!0,ve=!!_.map,qe=!!_.matcap,ke=!!O,We=ke&&O.isPMREMTexture===!0,it=!!_.aoMap,dt=!!_.lightMap,Xe=!!_.bumpMap&&_.wireframe===!1,ot=!!_.normalMap,Xt=!!_.displacementMap,At=!!_.emissiveMap,It=!!_.metalnessMap,zt=!!_.roughnessMap,Ut=_.anisotropy>0,q=_.clearcoat>0,bt=_.diffuseRoughness>0,Qe=_.dispersion>0,tt=_.retroreflectivity>0,Se=_.iridescence>0,lt=_.sheen>0,Pe=_.transmission>0,Ge=Ut&&!!_.anisotropyMap,N=q&&!!_.clearcoatMap,T=q&&!!_.clearcoatNormalMap,Z=q&&!!_.clearcoatRoughnessMap,fe=bt&&!!_.diffuseRoughnessMap,ue=Se&&!!_.iridescenceMap,xe=Se&&!!_.iridescenceThicknessMap,we=lt&&!!_.sheenColorMap,ae=lt&&!!_.sheenRoughnessMap,ce=!!_.specularMap,pe=!!_.specularColorMap,k=!!_.specularIntensityMap,se=Pe&&!!_.transmissionMap,re=Pe&&!!_.thicknessMap,Ee=!!_.gradientMap,Me=!!_.alphaMap,z=_.alphaTest>0,K=!!_.alphaHash,he=!!_.extensions;let $=cr;_.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&($=t.toneMapping);const ge=We?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ne={shaderID:I,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:H,defines:_.defines,customVertexShaderID:V,customFragmentShaderID:oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:b,batching:Je,batchingColor:Je&&U._colorsTexture!==null,instancing:Re,instancingColor:Re&&U.instanceColor!==null,instancingMorph:Re&&U.morphTexture!==null,outputColorSpace:le===null?t.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:qe,envMap:ke,envMapMode:ke&&O.mapping,envMapPMREM:We,envMapMaxLod:We?ge.length-1:null,envMapSize:We?ge[0].width:null,aoMap:it,lightMap:dt,bumpMap:Xe,normalMap:ot,displacementMap:Xt,emissiveMap:At,normalMapObjectSpace:ot&&_.normalMapType===LS,normalMapTangentSpace:ot&&_.normalMapType===Lo,packedNormalMap:ot&&_.normalMapType===Lo&&l3(_.normalMap.format),metalnessMap:It,roughnessMap:zt,anisotropy:Ut,anisotropyMap:Ge,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:bt,diffuseRoughnessMap:fe,dispersion:Qe,retroreflection:tt,iridescence:Se,iridescenceMap:ue,iridescenceThicknessMap:xe,sheen:lt,sheenColorMap:we,sheenRoughnessMap:ae,specularMap:ce,specularColorMap:pe,specularIntensityMap:k,transmission:Pe,transmissionMap:se,thicknessMap:re,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===Ra&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:z,alphaHash:K,combine:_.combine,mapUv:ve&&d(_.map.channel),aoMapUv:it&&d(_.aoMap.channel),lightMapUv:dt&&d(_.lightMap.channel),bumpMapUv:Xe&&d(_.bumpMap.channel),normalMapUv:ot&&d(_.normalMap.channel),displacementMapUv:Xt&&d(_.displacementMap.channel),emissiveMapUv:At&&d(_.emissiveMap.channel),metalnessMapUv:It&&d(_.metalnessMap.channel),roughnessMapUv:zt&&d(_.roughnessMap.channel),anisotropyMapUv:Ge&&d(_.anisotropyMap.channel),clearcoatMapUv:N&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(_.sheenRoughnessMap.channel),specularMapUv:ce&&d(_.specularMap.channel),specularColorMapUv:pe&&d(_.specularColorMap.channel),specularIntensityMapUv:k&&d(_.specularIntensityMap.channel),transmissionMapUv:se&&d(_.transmissionMap.channel),thicknessMapUv:re&&d(_.thicknessMap.channel),alphaMapUv:Me&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ot||Ut),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(ve||Me),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ot===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:$,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:At&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vt,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(v(S,_),p(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const S=f[_.type];let P;if(S){const R=Vi[S];P=el.clone(R.uniforms)}else P=_.uniforms;return P}function y(_,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new r3(t,S,_,r),c.push(P),u.set(S,P)),P}function x(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:g,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:E}}function u3(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function h3(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Og(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function kg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,M,v,p){let g=t[e];return g===void 0?(g={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:p},t[e]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=m,g.materialVariant=o(f),g.groupOrder=M,g.renderOrder=f.renderOrder,g.z=v,g.group=p),e++,g}function l(f,d,m,M,v,p,g){g.reversedDepth===!0&&(v=-v);const y=a(f,d,m,M,v,p);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):n.push(y)}function c(f,d,m,M,v,p){const g=a(f,d,m,M,v,p);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):n.unshift(g)}function u(f,d){n.length>1&&n.sort(f||h3),i.length>1&&i.sort(d||Og),r.length>1&&r.sort(d||Og)}function h(){for(let f=e,d=t.length;f<d;f++){const m=t[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function f3(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new kg,t.set(i,[o])):r>=s.length?(o=new kg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function d3(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new L,color:new Ie};break;case"SpotLight":n={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return t[e.id]=n,n}}}function p3(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let m3=0;function g3(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function v3(t){const e=new d3,n=p3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const r=new L,s=new et,o=new et;function a(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,m=0,M=0,v=0,p=0,g=0,y=0,x=0,w=0,E=0,_=0,S=0,P=0,R=0;c.sort(g3);for(let F=0,G=c.length;F<G;F++){const D=c[F],W=D.color,ee=D.intensity,O=D.distance;let I=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bs?I=D.shadow.map.texture:I=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=W.r*ee,h+=W.g*ee,f+=W.b*ee;else if(D.isLightProbe){for(let b=0;b<9;b++)i.probe[b].addScaledVector(D.sh.coefficients[b],ee);R++}else if(D.isSunLight){const b=e.get(D);if(b.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const C=D.shadow,B=n.get(D);B.shadowIntensity=C.intensity,B.shadowBias=C.bias,B.shadowNormalBias=C.normalBias,B.shadowRadius=C.radius,B.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[m]=B,i.sunShadowMap[m]=I;const te=C.getViewportCount();for(let Y=0;Y<te;Y++)i.sunShadowMatrix[M+Y]=C.getMatrix(Y),i.sunShadowCascade[M+Y]=C._cascadeData[Y];M+=te,m++}i.sun[d]=b,d++}else if(D.isDirectionalLight){const b=e.get(D);if(b.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const C=D.shadow,B=n.get(D);B.shadowIntensity=C.intensity,B.shadowBias=C.bias,B.shadowNormalBias=C.normalBias,B.shadowRadius=C.radius,B.shadowMapSize=C.mapSize,i.directionalShadow[v]=B,i.directionalShadowMap[v]=I,i.directionalShadowMatrix[v]=D.shadow.matrix,w++}i.directional[v]=b,v++}else if(D.isSpotLight){const b=e.get(D);b.position.setFromMatrixPosition(D.matrixWorld),b.color.copy(W).multiplyScalar(ee),b.distance=O,b.coneCos=Math.cos(D.angle),b.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),b.decay=D.decay,i.spot[g]=b;const C=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,C.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[g]=C.matrix,D.castShadow){const B=n.get(D);B.shadowIntensity=C.intensity,B.shadowBias=C.bias,B.shadowNormalBias=C.normalBias,B.shadowRadius=C.radius,B.shadowMapSize=C.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=I,_++}g++}else if(D.isRectAreaLight){const b=e.get(D);b.color.copy(W).multiplyScalar(ee),b.halfWidth.set(D.width*.5,0,0),b.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=b,y++}else if(D.isPointLight){const b=e.get(D);if(b.color.copy(D.color).multiplyScalar(D.intensity),b.distance=D.distance,b.decay=D.decay,D.castShadow){const C=D.shadow,B=n.get(D);B.shadowIntensity=C.intensity,B.shadowBias=C.bias,B.shadowNormalBias=C.normalBias,B.shadowRadius=C.radius,B.shadowMapSize=C.mapSize,B.shadowCameraNear=C.camera.near,B.shadowCameraFar=C.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=I,i.pointShadowMatrix[p]=D.shadow.matrix,E++}i.point[p]=b,p++}else if(D.isHemisphereLight){const b=e.get(D);b.skyColor.copy(D.color).multiplyScalar(ee),b.groundColor.copy(D.groundColor).multiplyScalar(ee),i.hemi[x]=b,x++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const U=i.hash;(U.sunLength!==d||U.directionalLength!==v||U.pointLength!==p||U.spotLength!==g||U.rectAreaLength!==y||U.hemiLength!==x||U.numSunShadows!==m||U.numDirectionalShadows!==w||U.numPointShadows!==E||U.numSpotShadows!==_||U.numSpotMaps!==S||U.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=p,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,U.sunLength=d,U.directionalLength=v,U.pointLength=p,U.spotLength=g,U.rectAreaLength=y,U.hemiLength=x,U.numSunShadows=m,U.numDirectionalShadows=w,U.numPointShadows=E,U.numSpotShadows=_,U.numSpotMaps=S,U.numLightProbes=R,i.version=m3++)}function l(c,u){let h=0,f=0,d=0,m=0,M=0,v=0;const p=u.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const x=c[g];if(x.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(p),h++}else if(x.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),f++}else if(x.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(x.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function Bg(t){const e=new v3(t),n=[],i=[],r=[];function s(h){u.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(n,h)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _3(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Bg(t),e.set(r,[a])):s>=o.length?(a=new Bg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const x3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M3=`uniform sampler2D shadow_pass;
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
}`,y3=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],S3=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],zg=new et,sa=new L,qh=new L;function w3(t,e,n){let i=new ja;const r=new be,s=new be,o=new Wt,a=new i1,l=new Fw,c={},u=n.maxTextureSize,h={[As]:Bn,[Bn]:As,[Vt]:Vt},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:x3,fragmentShader:M3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Mt;m.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new wt(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let p=this.type;this.render=function(E,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===bx&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lc);const P=t.getRenderTarget(),R=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),F=t.state;F.setBlending(xs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const G=p!==this.type;G&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=E.length;D<W;D++){const ee=E[D],O=ee.shadow;if(O===void 0){Ke("WebGLShadowMap:",ee,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const I=O.getFrameExtents();r.multiply(I),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/I.x),r.x=s.x*I.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/I.y),r.y=s.y*I.y,O.mapSize.y=s.y));const b=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=b,O.map===null||G===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ma){if(ee.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new $n(r.x,r.y,{format:bs,type:Yn,minFilter:On,magFilter:On,generateMipmaps:!1}),O.map.texture.name=ee.name+".shadowMap",O.map.depthTexture=new No(r.x,r.y,Ii),O.map.depthTexture.name=ee.name+".shadowMapDepth",O.map.depthTexture.format=Kr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Tn,O.map.depthTexture.magFilter=Tn}else ee.isPointLight?(O.map=new pm(r.x),O.map.depthTexture=new Zx(r.x,Yi)):(O.map=new $n(r.x,r.y),O.map.depthTexture=new No(r.x,r.y,Yi)),O.map.depthTexture.name=ee.name+".shadowMap",O.map.depthTexture.format=Kr,this.type===Lc?(O.map.depthTexture.compareFunction=b?kx:Ox,O.map.depthTexture.minFilter=On,O.map.depthTexture.magFilter=On):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Tn,O.map.depthTexture.magFilter=Tn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const C=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();ee.isPointLight!==!0&&O.updateMatrices(ee,S);const B=O.camera.layers.mask&4294967294?O.camera.layers:S.layers;for(let te=0;te<C;te++){const Y=O.getCamera(te);if(ee.isPointLight){const H=O.camera,V=O.matrix,oe=ee.distance||H.far;oe!==H.far&&(H.far=oe,H.updateProjectionMatrix()),sa.setFromMatrixPosition(ee.matrixWorld),H.position.copy(sa),qh.copy(H.position),qh.add(y3[te]),H.up.copy(S3[te]),H.lookAt(qh),H.updateMatrixWorld(),V.makeTranslation(-sa.x,-sa.y,-sa.z),zg.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O._frustum.setFromProjectionMatrix(zg,H.coordinateSystem,H.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,te),t.clear();else{te===0&&(t.setRenderTarget(O.map),t.clear());const H=O.getViewport(te);o.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),F.viewport(o)}i=O.getFrustum(te),x(_,S,Y,ee,B,this.type)}O.isPointLightShadow!==!0&&this.type===ma&&g(O,S),O.needsUpdate=!1}p=this.type,v.needsUpdate=!1,t.setRenderTarget(P,R,U)};function g(E,_){const S=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new $n(r.x,r.y,{format:bs,type:Yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,S,f,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,S,d,M,null)}function y(E,_,S,P){let R=null;const U=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)R=U;else if(R=S.isPointLight===!0?l:a,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=R.uuid,G=_.uuid;let D=c[F];D===void 0&&(D={},c[F]=D);let W=D[G];W===void 0&&(W=R.clone(),D[G]=W,_.addEventListener("dispose",w)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,P===ma?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=t.properties.get(R);F.light=S}return R}function x(E,_,S,P,R,U){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===ma)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const D=e.update(E),W=E.material;if(Array.isArray(W)){const ee=D.groups;for(let O=0,I=ee.length;O<I;O++){const b=ee[O],C=W[b.materialIndex];if(C&&C.visible){const B=y(E,C,P,U);E.onBeforeShadow(t,E,_,S,D,B,b),t.renderBufferDirect(S,null,D,B,E,b),E.onAfterShadow(t,E,_,S,D,B,b)}}}else if(W.visible){const ee=y(E,W,P,U);E.onBeforeShadow(t,E,_,S,D,ee,null),t.renderBufferDirect(S,null,D,ee,E,null),E.onAfterShadow(t,E,_,S,D,ee,null)}}const G=E.children;for(let D=0,W=G.length;D<W;D++)x(G[D],_,S,P,R,U)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const P=c[S],R=E.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function E3(t,e){function n(){let k=!1;const se=new Wt;let re=null;const Ee=new Wt(0,0,0,0);return{setMask:function(Me){re!==Me&&!k&&(t.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){k=Me},setClear:function(Me,z,K,he,$){$===!0&&(Me*=he,z*=he,K*=he),se.set(Me,z,K,he),Ee.equals(se)===!1&&(t.clearColor(Me,z,K,he),Ee.copy(se))},reset:function(){k=!1,re=null,Ee.set(-1,0,0,0)}}}function i(){let k=!1,se=!1,re=null,Ee=null,Me=null;return{setReversed:function(z){if(se!==z){const K=e.get("EXT_clip_control");z?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),se=z;const he=Me;Me=null,this.setClear(he)}},getReversed:function(){return se},setTest:function(z){z?de(t.DEPTH_TEST):Re(t.DEPTH_TEST)},setMask:function(z){re!==z&&!k&&(t.depthMask(z),re=z)},setFunc:function(z){if(se&&(z=GS[z]),Ee!==z){switch(z){case ed:t.depthFunc(t.NEVER);break;case td:t.depthFunc(t.ALWAYS);break;case nd:t.depthFunc(t.LESS);break;case $a:t.depthFunc(t.LEQUAL);break;case id:t.depthFunc(t.EQUAL);break;case rd:t.depthFunc(t.GEQUAL);break;case sd:t.depthFunc(t.GREATER);break;case od:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ee=z}},setLocked:function(z){k=z},setClear:function(z){Me!==z&&(Me=z,se&&(z=1-z),t.clearDepth(z))},reset:function(){k=!1,re=null,Ee=null,Me=null,se=!1}}}function r(){let k=!1,se=null,re=null,Ee=null,Me=null,z=null,K=null,he=null,$=null;return{setTest:function(ge){k||(ge?de(t.STENCIL_TEST):Re(t.STENCIL_TEST))},setMask:function(ge){se!==ge&&!k&&(t.stencilMask(ge),se=ge)},setFunc:function(ge,Ne,_e){(re!==ge||Ee!==Ne||Me!==_e)&&(t.stencilFunc(ge,Ne,_e),re=ge,Ee=Ne,Me=_e)},setOp:function(ge,Ne,_e){(z!==ge||K!==Ne||he!==_e)&&(t.stencilOp(ge,Ne,_e),z=ge,K=Ne,he=_e)},setLocked:function(ge){k=ge},setClear:function(ge){$!==ge&&(t.clearStencil(ge),$=ge)},reset:function(){k=!1,se=null,re=null,Ee=null,Me=null,z=null,K=null,he=null,$=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,m=[],M=null,v=!1,p=null,g=null,y=null,x=null,w=null,E=null,_=null,S=new Ie(0,0,0),P=0,R=!1,U=null,F=null,G=null,D=null,W=null;const ee=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,I=0;const b=t.getParameter(t.VERSION);b.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(b)[1]),O=I>=1):b.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),O=I>=2);let C=null,B={};const te=t.getParameter(t.SCISSOR_BOX),Y=t.getParameter(t.VIEWPORT),H=new Wt().fromArray(te),V=new Wt().fromArray(Y);function oe(k,se,re,Ee){const Me=new Uint8Array(4),z=t.createTexture();t.bindTexture(k,z),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let K=0;K<re;K++)k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,Ee,0,t.RGBA,t.UNSIGNED_BYTE,Me):t.texImage2D(se+K,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Me);return z}const le={};le[t.TEXTURE_2D]=oe(t.TEXTURE_2D,t.TEXTURE_2D,1),le[t.TEXTURE_CUBE_MAP]=oe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[t.TEXTURE_2D_ARRAY]=oe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),le[t.TEXTURE_3D]=oe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(t.DEPTH_TEST),o.setFunc($a),Xe(!1),ot(k0),de(t.CULL_FACE),it(xs);function de(k){u[k]!==!0&&(t.enable(k),u[k]=!0)}function Re(k){u[k]!==!1&&(t.disable(k),u[k]=!1)}function Je(k,se){return f[k]!==se?(t.bindFramebuffer(k,se),f[k]=se,k===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=se),k===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=se),!0):!1}function ve(k,se){let re=m,Ee=!1;if(k){re=d.get(se),re===void 0&&(re=[],d.set(se,re));const Me=k.textures;if(re.length!==Me.length||re[0]!==t.COLOR_ATTACHMENT0){for(let z=0,K=Me.length;z<K;z++)re[z]=t.COLOR_ATTACHMENT0+z;re.length=Me.length,Ee=!0}}else re[0]!==t.BACK&&(re[0]=t.BACK,Ee=!0);Ee&&t.drawBuffers(re)}function qe(k){return M!==k?(t.useProgram(k),M=k,!0):!1}const ke={[Qs]:t.FUNC_ADD,[uS]:t.FUNC_SUBTRACT,[hS]:t.FUNC_REVERSE_SUBTRACT};ke[fS]=t.MIN,ke[dS]=t.MAX;const We={[pS]:t.ZERO,[mS]:t.ONE,[gS]:t.SRC_COLOR,[Rx]:t.SRC_ALPHA,[SS]:t.SRC_ALPHA_SATURATE,[MS]:t.DST_COLOR,[_S]:t.DST_ALPHA,[vS]:t.ONE_MINUS_SRC_COLOR,[Cx]:t.ONE_MINUS_SRC_ALPHA,[yS]:t.ONE_MINUS_DST_COLOR,[xS]:t.ONE_MINUS_DST_ALPHA,[wS]:t.CONSTANT_COLOR,[ES]:t.ONE_MINUS_CONSTANT_COLOR,[TS]:t.CONSTANT_ALPHA,[AS]:t.ONE_MINUS_CONSTANT_ALPHA};function it(k,se,re,Ee,Me,z,K,he,$,ge){if(k===xs){v===!0&&(Re(t.BLEND),v=!1);return}if(v===!1&&(de(t.BLEND),v=!0),k!==cS){if(k!==p||ge!==R){if((g!==Qs||w!==Qs)&&(t.blendEquation(t.FUNC_ADD),g=Qs,w=Qs),ge)switch(k){case Ra:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lu:t.blendFunc(t.ONE,t.ONE);break;case B0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case z0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:xt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ra:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case B0:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",k);break}y=null,x=null,E=null,_=null,S.set(0,0,0),P=0,p=k,R=ge}return}Me=Me||se,z=z||re,K=K||Ee,(se!==g||Me!==w)&&(t.blendEquationSeparate(ke[se],ke[Me]),g=se,w=Me),(re!==y||Ee!==x||z!==E||K!==_)&&(t.blendFuncSeparate(We[re],We[Ee],We[z],We[K]),y=re,x=Ee,E=z,_=K),(he.equals(S)===!1||$!==P)&&(t.blendColor(he.r,he.g,he.b,$),S.copy(he),P=$),p=k,R=!1}function dt(k,se){k.side===Vt?Re(t.CULL_FACE):de(t.CULL_FACE);let re=k.side===Bn;se&&(re=!re),Xe(re),k.blending===Ra&&k.transparent===!1?it(xs):it(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Ee=k.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),At(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?de(t.SAMPLE_ALPHA_TO_COVERAGE):Re(t.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(k){U!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),U=k)}function ot(k){k!==aS?(de(t.CULL_FACE),k!==F&&(k===k0?t.cullFace(t.BACK):k===lS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Re(t.CULL_FACE),F=k}function Xt(k){k!==G&&(O&&t.lineWidth(k),G=k)}function At(k,se,re){k?(de(t.POLYGON_OFFSET_FILL),(D!==se||W!==re)&&(D=se,W=re,o.getReversed()&&(se=-se,re=-re),t.polygonOffset(se,re))):Re(t.POLYGON_OFFSET_FILL)}function It(k){k?de(t.SCISSOR_TEST):Re(t.SCISSOR_TEST)}function zt(k){k===void 0&&(k=t.TEXTURE0+ee-1),C!==k&&(t.activeTexture(k),C=k)}function Ut(k,se,re){re===void 0&&(C===null?re=t.TEXTURE0+ee-1:re=C);let Ee=B[re];Ee===void 0&&(Ee={type:void 0,texture:void 0},B[re]=Ee),(Ee.type!==k||Ee.texture!==se)&&(C!==re&&(t.activeTexture(re),C=re),t.bindTexture(k,se||le[k]),Ee.type=k,Ee.texture=se)}function q(){const k=B[C];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function bt(){try{t.compressedTexImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Qe(){try{t.compressedTexImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function tt(){try{t.texSubImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Se(){try{t.texSubImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function lt(){try{t.compressedTexSubImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Pe(){try{t.compressedTexSubImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function Ge(){try{t.texStorage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function N(){try{t.texStorage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function T(){try{t.texImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Z(){try{t.texImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function fe(k){return h[k]!==void 0?h[k]:t.getParameter(k)}function ue(k,se){h[k]!==se&&(t.pixelStorei(k,se),h[k]=se)}function xe(k){H.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),H.copy(k))}function we(k){V.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function ae(k,se){let re=c.get(se);re===void 0&&(re=new WeakMap,c.set(se,re));let Ee=re.get(k);Ee===void 0&&(Ee=t.getUniformBlockIndex(se,k.name),t.uniformBlockBinding(se,Ee,Ee),re.set(k,Ee))}function ce(k,se,re){const Me=c.get(se).get(k);l[Me]!==re&&(t.bindBufferBase(t.UNIFORM_BUFFER,Me,re),l[Me]=re)}function pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},h={},C=null,B={},f={},l={},d=new WeakMap,m=[],M=null,v=!1,p=null,g=null,y=null,x=null,w=null,E=null,_=null,S=new Ie(0,0,0),P=0,R=!1,U=null,F=null,G=null,D=null,W=null,H.set(0,0,t.canvas.width,t.canvas.height),V.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:de,disable:Re,bindFramebuffer:Je,drawBuffers:ve,useProgram:qe,setBlending:it,setMaterial:dt,setFlipSided:Xe,setCullFace:ot,setLineWidth:Xt,setPolygonOffset:At,setScissorTest:It,activeTexture:zt,bindTexture:Ut,unbindTexture:q,compressedTexImage2D:bt,compressedTexImage3D:Qe,texImage2D:T,texImage3D:Z,pixelStorei:ue,getParameter:fe,updateUBOMapping:ae,uniformBlockBinding:ce,texStorage2D:Ge,texStorage3D:N,texSubImage2D:tt,texSubImage3D:Se,compressedTexSubImage2D:lt,compressedTexSubImage3D:Pe,scissor:xe,viewport:we,reset:pe}}function T3(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,h=new Set;let f;const d=new WeakMap,m=new Set,M=new FinalizationRegistry(N=>m.delete(N));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,T){return v?new OffscreenCanvas(N,T):du("canvas")}function g(N,T,Z){let fe=1;const ue=Ge(N);if((ue.width>Z||ue.height>Z)&&(fe=Z/Math.max(ue.width,ue.height)),fe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const xe=Math.floor(fe*ue.width),we=Math.floor(fe*ue.height);f===void 0&&(f=p(xe,we));const ae=T?p(xe,we):f;return ae.width=xe,ae.height=we,ae.getContext("2d").drawImage(N,0,0,xe,we),Ke("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+xe+"x"+we+")."),ae}else return"data"in N&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function y(N){return N.generateMipmaps}function x(N){t.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?t.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(N,T,Z,fe,ue,xe=!1){if(N!==null){if(t[N]!==void 0)return t[N];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let we;fe&&(we=e.get("EXT_texture_norm16"),we||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=T;if(T===t.RED&&(Z===t.FLOAT&&(ae=t.R32F),Z===t.HALF_FLOAT&&(ae=t.R16F),Z===t.UNSIGNED_BYTE&&(ae=t.R8),Z===t.UNSIGNED_SHORT&&we&&(ae=we.R16_EXT),Z===t.SHORT&&we&&(ae=we.R16_SNORM_EXT)),T===t.RED_INTEGER&&(Z===t.UNSIGNED_BYTE&&(ae=t.R8UI),Z===t.UNSIGNED_SHORT&&(ae=t.R16UI),Z===t.UNSIGNED_INT&&(ae=t.R32UI),Z===t.BYTE&&(ae=t.R8I),Z===t.SHORT&&(ae=t.R16I),Z===t.INT&&(ae=t.R32I)),T===t.RG&&(Z===t.FLOAT&&(ae=t.RG32F),Z===t.HALF_FLOAT&&(ae=t.RG16F),Z===t.UNSIGNED_BYTE&&(ae=t.RG8),Z===t.UNSIGNED_SHORT&&we&&(ae=we.RG16_EXT),Z===t.SHORT&&we&&(ae=we.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(Z===t.UNSIGNED_BYTE&&(ae=t.RG8UI),Z===t.UNSIGNED_SHORT&&(ae=t.RG16UI),Z===t.UNSIGNED_INT&&(ae=t.RG32UI),Z===t.BYTE&&(ae=t.RG8I),Z===t.SHORT&&(ae=t.RG16I),Z===t.INT&&(ae=t.RG32I)),T===t.RGB_INTEGER&&(Z===t.UNSIGNED_BYTE&&(ae=t.RGB8UI),Z===t.UNSIGNED_SHORT&&(ae=t.RGB16UI),Z===t.UNSIGNED_INT&&(ae=t.RGB32UI),Z===t.BYTE&&(ae=t.RGB8I),Z===t.SHORT&&(ae=t.RGB16I),Z===t.INT&&(ae=t.RGB32I)),T===t.RGBA_INTEGER&&(Z===t.UNSIGNED_BYTE&&(ae=t.RGBA8UI),Z===t.UNSIGNED_SHORT&&(ae=t.RGBA16UI),Z===t.UNSIGNED_INT&&(ae=t.RGBA32UI),Z===t.BYTE&&(ae=t.RGBA8I),Z===t.SHORT&&(ae=t.RGBA16I),Z===t.INT&&(ae=t.RGBA32I)),T===t.RGB&&(Z===t.UNSIGNED_SHORT&&we&&(ae=we.RGB16_EXT),Z===t.SHORT&&we&&(ae=we.RGB16_SNORM_EXT),Z===t.UNSIGNED_INT_5_9_9_9_REV&&(ae=t.RGB9_E5),Z===t.UNSIGNED_INT_10F_11F_11F_REV&&(ae=t.R11F_G11F_B10F)),T===t.RGBA){const ce=xe?fu:ht.getTransfer(ue);Z===t.FLOAT&&(ae=t.RGBA32F),Z===t.HALF_FLOAT&&(ae=t.RGBA16F),Z===t.UNSIGNED_BYTE&&(ae=ce===yt?t.SRGB8_ALPHA8:t.RGBA8),Z===t.UNSIGNED_SHORT&&we&&(ae=we.RGBA16_EXT),Z===t.SHORT&&we&&(ae=we.RGBA16_SNORM_EXT),Z===t.UNSIGNED_SHORT_4_4_4_4&&(ae=t.RGBA4),Z===t.UNSIGNED_SHORT_5_5_5_1&&(ae=t.RGB5_A1)}return(ae===t.R16F||ae===t.R32F||ae===t.RG16F||ae===t.RG32F||ae===t.RGBA16F||ae===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(N,T){let Z;return N?T===null||T===Yi||T===Po?Z=t.DEPTH24_STENCIL8:T===Ii?Z=t.DEPTH32F_STENCIL8:T===Ja&&(Z=t.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===Po?Z=t.DEPTH_COMPONENT24:T===Ii?Z=t.DEPTH_COMPONENT32F:T===Ja&&(Z=t.DEPTH_COMPONENT16),Z}function S(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function P(N){const T=new WeakRef(N);i.get(N).__ref=T,m.add(T),M.register(N,T,T)}function R(N){const T=i.get(N).__ref;T!==void 0&&(m.delete(T),M.unregister(T))}function U(N){G(N.target)}function F(N){D(N.target)}function G(N){N.removeEventListener("dispose",U),R(N),ee(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function D(N){N.removeEventListener("dispose",F),R(N),I(N)}function W(){for(const N of m){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):G(T))}m.clear(),h.clear()}function ee(N){const T=i.get(N);if(T.__webglInit===void 0)return;const Z=N.source,fe=d.get(Z);if(fe){const ue=fe[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&O(N),Object.keys(fe).length===0&&d.delete(Z)}i.remove(N)}function O(N){const T=i.get(N);t.deleteTexture(T.__webglTexture);const Z=N.source,fe=d.get(Z);delete fe[T.__cacheKey],o.memory.textures--}function I(N){const T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=N.depthTexture;if(Z&&Z.renderTarget===N&&G(Z),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let xe=0;xe<T.__webglFramebuffer[ue].length;xe++)t.deleteFramebuffer(T.__webglFramebuffer[ue][xe]);else t.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)t.deleteFramebuffer(T.__webglFramebuffer[ue]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const fe=N.textures;for(let ue=0,xe=fe.length;ue<xe;ue++){const we=i.get(fe[ue]);we.__webglTexture&&(t.deleteTexture(we.__webglTexture),o.memory.textures--),i.remove(fe[ue])}i.remove(N)}let b=0;function C(){b=0}function B(){return b}function te(N){b=N}function Y(){const N=b;return N>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),b+=1,N}function H(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function V(N,T){const Z=i.get(N);if(N.isVideoTexture&&lt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){const fe=N.image;if(fe===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(Z,N,T);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+T)}function oe(N,T){const Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){dt(Z,N,T);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+T)}function le(N,T){const Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){dt(Z,N,T);return}n.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+T)}function de(N,T){const Z=i.get(N);if(N.version>0&&Z.__version!==N.version){Xe(Z,N,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+T)}const Re={[Za]:t.REPEAT,[or]:t.CLAMP_TO_EDGE,[ad]:t.MIRRORED_REPEAT},Je={[Tn]:t.NEAREST,[CS]:t.NEAREST_MIPMAP_NEAREST,[Nl]:t.NEAREST_MIPMAP_LINEAR,[On]:t.LINEAR,[vh]:t.LINEAR_MIPMAP_NEAREST,[Fr]:t.LINEAR_MIPMAP_LINEAR},ve={[NS]:t.NEVER,[Bx]:t.ALWAYS,[DS]:t.LESS,[Ox]:t.LEQUAL,[US]:t.EQUAL,[kx]:t.GEQUAL,[FS]:t.GREATER,[OS]:t.NOTEQUAL};function qe(N,T){if(T.type===Ii&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===vh||T.magFilter===Nl||T.magFilter===Fr||T.minFilter===On||T.minFilter===vh||T.minFilter===Nl||T.minFilter===Fr)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,Re[T.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,Re[T.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,Re[T.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,Je[T.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,Je[T.minFilter]),T.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==Nl&&T.minFilter!==Fr||T.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ke(N,T){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",U),P(T));const fe=T.source;let ue=d.get(fe);ue===void 0&&(ue={},d.set(fe,ue));const xe=H(T);if(xe!==N.__cacheKey){ue[xe]===void 0&&(ue[xe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ue[xe].usedTimes++;const we=ue[N.__cacheKey];we!==void 0&&(ue[N.__cacheKey].usedTimes--,we.usedTimes===0&&O(T)),N.__cacheKey=xe,N.__webglTexture=ue[xe].texture}return Z}function We(N,T,Z){return Math.floor(Math.floor(N/Z)/T)}function it(N,T,Z,fe){const xe=N.updateRanges;if(xe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,Z,fe,T.data);else{xe.sort((k,se)=>k.start-se.start);let we=0;for(let k=1;k<xe.length;k++){const se=xe[we],re=xe[k],Ee=se.start+se.count,Me=We(re.start,T.width,4),z=We(se.start,T.width,4);re.start<=Ee+1&&Me===z&&We(re.start+re.count-1,T.width,4)===Me?se.count=Math.max(se.count,re.start+re.count-se.start):(++we,xe[we]=re)}xe.length=we+1;const ae=n.getParameter(t.UNPACK_ROW_LENGTH),ce=n.getParameter(t.UNPACK_SKIP_PIXELS),pe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let k=0,se=xe.length;k<se;k++){const re=xe[k],Ee=Math.floor(re.start/4),Me=Math.ceil(re.count/4),z=Ee%T.width,K=Math.floor(Ee/T.width),he=Me,$=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,z),n.pixelStorei(t.UNPACK_SKIP_ROWS,K),n.texSubImage2D(t.TEXTURE_2D,0,z,K,he,$,Z,fe,T.data)}N.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ae),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(t.UNPACK_SKIP_ROWS,pe)}}function dt(N,T,Z){let fe=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=t.TEXTURE_3D);const ue=ke(N,T),xe=T.source;n.bindTexture(fe,N.__webglTexture,t.TEXTURE0+Z);const we=i.get(xe);if(xe.version!==we.__version||ue===!0){if(n.activeTexture(t.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const $=ht.getPrimaries(ht.workingColorSpace),ge=T.colorSpace===Nr?null:ht.getPrimaries(T.colorSpace),Ne=T.colorSpace===Nr||$===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ce=g(T.image,!1,r.maxTextureSize);ce=Pe(T,ce);const pe=s.convert(T.format,T.colorSpace),k=s.convert(T.type);let se=E(T.internalFormat,pe,k,T.normalized,T.colorSpace,T.isVideoTexture);qe(fe,T);let re;const Ee=T.mipmaps,Me=T.isVideoTexture!==!0,z=we.__version===void 0||ue===!0,K=xe.dataReady,he=S(T,ce);if(T.isDepthTexture)se=_(T.format===Or,T.type),z&&(Me?n.texStorage2D(t.TEXTURE_2D,1,se,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,se,ce.width,ce.height,0,pe,k,null));else if(T.isDataTexture)if(Ee.length>0){Me&&z&&n.texStorage2D(t.TEXTURE_2D,he,se,Ee[0].width,Ee[0].height);for(let $=0,ge=Ee.length;$<ge;$++)re=Ee[$],Me?K&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,re.width,re.height,pe,k,re.data):n.texImage2D(t.TEXTURE_2D,$,se,re.width,re.height,0,pe,k,re.data);T.generateMipmaps=!1}else Me?(z&&n.texStorage2D(t.TEXTURE_2D,he,se,ce.width,ce.height),K&&it(T,ce,pe,k)):n.texImage2D(t.TEXTURE_2D,0,se,ce.width,ce.height,0,pe,k,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,se,Ee[0].width,Ee[0].height,ce.depth);for(let $=0,ge=Ee.length;$<ge;$++)if(re=Ee[$],T.format!==Ni)if(pe!==null)if(Me){if(K)if(T.layerUpdates.size>0){const Ne=xg(re.width,re.height,T.format,T.type);for(const _e of T.layerUpdates){const je=re.data.subarray(_e*Ne/re.data.BYTES_PER_ELEMENT,(_e+1)*Ne/re.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,_e,re.width,re.height,1,pe,je)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,re.width,re.height,ce.depth,pe,re.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,$,se,re.width,re.height,ce.depth,0,re.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?K&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,re.width,re.height,ce.depth,pe,k,re.data):n.texImage3D(t.TEXTURE_2D_ARRAY,$,se,re.width,re.height,ce.depth,0,pe,k,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&z&&n.texStorage2D(t.TEXTURE_2D,he,se,Ee[0].width,Ee[0].height);for(let $=0,ge=Ee.length;$<ge;$++)re=Ee[$],T.format!==Ni?pe!==null?Me?K&&n.compressedTexSubImage2D(t.TEXTURE_2D,$,0,0,re.width,re.height,pe,re.data):n.compressedTexImage2D(t.TEXTURE_2D,$,se,re.width,re.height,0,re.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?K&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,re.width,re.height,pe,k,re.data):n.texImage2D(t.TEXTURE_2D,$,se,re.width,re.height,0,pe,k,re.data)}else if(T.isDataArrayTexture)if(Me){if(z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,se,ce.width,ce.height,ce.depth),K)if(T.layerUpdates.size>0){const $=xg(ce.width,ce.height,T.format,T.type);for(const ge of T.layerUpdates){const Ne=ce.data.subarray(ge*$/ce.data.BYTES_PER_ELEMENT,(ge+1)*$/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ge,ce.width,ce.height,1,pe,k,Ne)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,pe,k,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,ce.width,ce.height,ce.depth,0,pe,k,ce.data);else if(T.isData3DTexture)Me?(z&&n.texStorage3D(t.TEXTURE_3D,he,se,ce.width,ce.height,ce.depth),K&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,pe,k,ce.data)):n.texImage3D(t.TEXTURE_3D,0,se,ce.width,ce.height,ce.depth,0,pe,k,ce.data);else if(T.isFramebufferTexture){if(z)if(Me)n.texStorage2D(t.TEXTURE_2D,he,se,ce.width,ce.height);else{let $=ce.width,ge=ce.height;for(let Ne=0;Ne<he;Ne++)n.texImage2D(t.TEXTURE_2D,Ne,se,$,ge,0,pe,k,null),$>>=1,ge>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const $=t.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),ce.parentNode!==$){$.appendChild(ce),h.add(T),$.onpaint=ge=>{const Ne=ge.changedElements;for(const _e of h)Ne.includes(_e.image)&&(_e.needsUpdate=!0)},$.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ce);else{const Ne=t.RGBA,_e=t.RGBA,je=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ne,_e,je,ce)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Me&&z){const $=Ge(Ee[0]);n.texStorage2D(t.TEXTURE_2D,he,se,$.width,$.height)}for(let $=0,ge=Ee.length;$<ge;$++)re=Ee[$],Me?K&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,pe,k,re):n.texImage2D(t.TEXTURE_2D,$,se,pe,k,re);T.generateMipmaps=!1}else if(Me){if(z){const $=Ge(ce);n.texStorage2D(t.TEXTURE_2D,he,se,$.width,$.height)}K&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,k,ce)}else n.texImage2D(t.TEXTURE_2D,0,se,pe,k,ce);y(T)&&T.mipmapsAutoUpdate===!0&&x(fe),we.__version=xe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Xe(N,T,Z){if(T.image.length!==6)return;const fe=ke(N,T),ue=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+Z);const xe=i.get(ue);if(ue.version!==xe.__version||fe===!0){n.activeTexture(t.TEXTURE0+Z);const we=ht.getPrimaries(ht.workingColorSpace),ae=T.colorSpace===Nr?null:ht.getPrimaries(T.colorSpace),ce=T.colorSpace===Nr||we===ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,se=[];for(let _e=0;_e<6;_e++)!pe&&!k?se[_e]=g(T.image[_e],!0,r.maxCubemapSize):se[_e]=k?T.image[_e].image:T.image[_e],se[_e]=Pe(T,se[_e]);const re=se[0],Ee=s.convert(T.format,T.colorSpace),Me=s.convert(T.type);let z=E(T.internalFormat,Ee,Me,T.normalized,T.colorSpace);const K=T.isVideoTexture!==!0,he=xe.__version===void 0||fe===!0,$=ue.dataReady;let ge=S(T,re);qe(t.TEXTURE_CUBE_MAP,T);let Ne;if(T.isDepthTexture){if(z=_(T.format===Or,T.type),he)if(K)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,z,re.width,re.height);else for(let _e=0;_e<6;_e++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,z,re.width,re.height,0,Ee,Me,null)}else if(pe){K&&he&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ge,z,re.width,re.height);for(let _e=0;_e<6;_e++){Ne=se[_e].mipmaps;for(let je=0;je<Ne.length;je++){const Rt=Ne[je];T.format!==Ni?Ee!==null?K?$&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,Rt.width,Rt.height,Ee,Rt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,z,Rt.width,Rt.height,0,Rt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,Rt.width,Rt.height,Ee,Me,Rt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,z,Rt.width,Rt.height,0,Ee,Me,Rt.data)}}}else{if(Ne=T.mipmaps,K&&he){Ne.length>0&&ge++;const _e=Ge(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ge,z,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(k){K?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,se[_e].width,se[_e].height,Ee,Me,se[_e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,z,se[_e].width,se[_e].height,0,Ee,Me,se[_e].data);for(let je=0;je<Ne.length;je++){const Ft=Ne[je].image[_e].image;K?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,Ft.width,Ft.height,Ee,Me,Ft.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,z,Ft.width,Ft.height,0,Ee,Me,Ft.data)}}else{K?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ee,Me,se[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,z,Ee,Me,se[_e]);for(let je=0;je<Ne.length;je++){const Rt=Ne[je];K?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,Ee,Me,Rt.image[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,z,Ee,Me,Rt.image[_e])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(t.TEXTURE_CUBE_MAP),xe.__version=ue.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ot(N,T,Z,fe,ue,xe){const we=s.convert(Z.format,Z.colorSpace),ae=s.convert(Z.type),ce=E(Z.internalFormat,we,ae,Z.normalized,Z.colorSpace),pe=i.get(T),k=i.get(Z);if(k.__renderTarget=T,!pe.__hasExternalTextures){const se=Math.max(1,T.width>>xe),re=Math.max(1,T.height>>xe);ue===t.TEXTURE_3D||ue===t.TEXTURE_2D_ARRAY?n.texImage3D(ue,xe,ce,se,re,T.depth,0,we,ae,null):n.texImage2D(ue,xe,ce,se,re,0,we,ae,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),Se(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,ue,k.__webglTexture,0,tt(T)):(ue===t.TEXTURE_2D||ue>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,fe,ue,k.__webglTexture,xe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xt(N,T,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,N),T.depthBuffer){const fe=T.depthTexture,ue=fe&&fe.isDepthTexture?fe.type:null,xe=_(T.stencilBuffer,ue),we=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Se(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,tt(T),xe,T.width,T.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,tt(T),xe,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,xe,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,N)}else{const fe=T.textures;for(let ue=0;ue<fe.length;ue++){const xe=fe[ue],we=s.convert(xe.format,xe.colorSpace),ae=s.convert(xe.type),ce=E(xe.internalFormat,we,ae,xe.normalized,xe.colorSpace);Se(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,tt(T),ce,T.width,T.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,tt(T),ce,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ce,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function At(N,T,Z){const fe=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(T.depthTexture);ue.__renderTarget=T;const xe=fe?T.depthTexture.image[0]:T.depthTexture.image;(!ue.__webglTexture||xe.width!==T.width||xe.height!==T.height)&&(xe.width=T.width,xe.height=T.height,T.depthTexture.needsUpdate=!0),fe?de(T.depthTexture,0):V(T.depthTexture,0);const we=ue.__webglTexture,ae=tt(T),ce=fe?t.TEXTURE_CUBE_MAP_POSITIVE_X+Z:t.TEXTURE_2D,pe=T.depthTexture.format===Or?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Kr)Se(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,ce,we,0,ae):t.framebufferTexture2D(t.FRAMEBUFFER,pe,ce,we,0);else if(T.depthTexture.format===Or)Se(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,ce,we,0,ae):t.framebufferTexture2D(t.FRAMEBUFFER,pe,ce,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(N){const T=i.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const fe=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",ue)};fe.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=fe}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let fe=0;fe<6;fe++)At(T.__webglFramebuffer[fe],N,fe);else N.texture.mipmaps.length>0?At(T.__webglFramebuffer[0],N,0):At(T.__webglFramebuffer,N,0);else if(Z){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=t.createRenderbuffer(),Xt(T.__webglDepthbuffer[fe],N,!1);else{const ue=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer[fe];t.bindRenderbuffer(t.RENDERBUFFER,xe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,xe)}}else if(N.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Xt(T.__webglDepthbuffer,N,!1);else{const ue=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,xe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,xe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function zt(N,T,Z){const fe=i.get(N);T!==void 0&&ot(fe.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Z!==void 0&&It(N)}function Ut(N){const T=N.texture,Z=i.get(N),fe=i.get(T);N.addEventListener("dispose",F),P(N);const ue=N.textures,xe=N.isWebGLCubeRenderTarget===!0,we=ue.length>1;if(we||(fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture()),fe.__version=T.version,o.memory.textures++),xe){Z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps.length>0){Z.__webglFramebuffer[ae]=[];for(let ce=0;ce<T.mipmaps.length;ce++)Z.__webglFramebuffer[ae][ce]=t.createFramebuffer()}else Z.__webglFramebuffer[ae]=t.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)Z.__webglFramebuffer[ae]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(we)for(let ae=0,ce=ue.length;ae<ce;ae++){const pe=i.get(ue[ae]);pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture(),o.memory.textures++)}if(N.samples>0&&Se(N)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ae=0;ae<ue.length;ae++){const ce=ue[ae];Z.__webglColorRenderbuffer[ae]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[ae]);const pe=s.convert(ce.format,ce.colorSpace),k=s.convert(ce.type),se=E(ce.internalFormat,pe,k,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),re=tt(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,re,se,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.RENDERBUFFER,Z.__webglColorRenderbuffer[ae])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=t.createRenderbuffer(),Xt(Z.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(xe){n.bindTexture(t.TEXTURE_CUBE_MAP,fe.__webglTexture),qe(t.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)ot(Z.__webglFramebuffer[ae][ce],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce);else ot(Z.__webglFramebuffer[ae],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);y(T)?x(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(we){for(let ae=0,ce=ue.length;ae<ce;ae++){const pe=ue[ae],k=i.get(pe);let se=t.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,k.__webglTexture),qe(se,pe),ot(Z.__webglFramebuffer,N,pe,t.COLOR_ATTACHMENT0+ae,se,0),y(pe)&&x(se)}n.unbindTexture()}else{let ae=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ae=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ae,fe.__webglTexture),qe(ae,T),T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)ot(Z.__webglFramebuffer[ce],N,T,t.COLOR_ATTACHMENT0,ae,ce);else ot(Z.__webglFramebuffer,N,T,t.COLOR_ATTACHMENT0,ae,0);y(T)?x(ae):T.mipmaps.length>0&&t.texParameteri(ae,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}N.depthBuffer&&It(N)}function q(N){const T=N.textures;for(let Z=0,fe=T.length;Z<fe;Z++){const ue=T[Z];if(y(ue)&&ue.mipmapsAutoUpdate===!0){const xe=w(N),we=i.get(ue).__webglTexture;n.bindTexture(xe,we),x(xe),n.unbindTexture()}}}const bt=[];function Qe(N){if(N.samples>0){if(Se(N)===!1){const T=N.textures,Z=N.width,fe=N.height;let ue=t.COLOR_BUFFER_BIT;const xe=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=i.get(N),ae=T.length>1;if(ae)for(let pe=0;pe<T.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=t.STENCIL_BUFFER_BIT)),ae){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,we.__webglColorRenderbuffer[pe]);const k=i.get(T[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,k,0)}t.blitFramebuffer(0,0,Z,fe,0,0,Z,fe,ue,t.NEAREST),l===!0&&(bt.length=0,bt.push(t.COLOR_ATTACHMENT0+pe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&bt.push(xe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,bt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ae)for(let pe=0;pe<T.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,we.__webglColorRenderbuffer[pe]);const k=i.get(T[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,k,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function tt(N){return Math.min(r.maxSamples,N.samples)}function Se(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(N){const T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Pe(N,T){const Z=N.colorSpace,fe=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==hu&&Z!==Nr&&(ht.getTransfer(Z)===yt?(fe!==Ni||ue!==ti)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Z)),T}function Ge(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=C,this.getTextureUnits=B,this.setTextureUnits=te,this.setTexture2D=V,this.setTexture2DArray=oe,this.setTexture3D=le,this.setTextureCube=de,this.rebindTextures=zt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Se,this.dispose=W}function A3(t,e){function n(i,r=Nr){let s;const o=ht.getTransfer(r);if(i===ti)return t.UNSIGNED_BYTE;if(i===Kp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Zp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Nx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Dx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lx)return t.BYTE;if(i===Ix)return t.SHORT;if(i===Ja)return t.UNSIGNED_SHORT;if(i===$p)return t.INT;if(i===Yi)return t.UNSIGNED_INT;if(i===Ii)return t.FLOAT;if(i===Yn)return t.HALF_FLOAT;if(i===Ux)return t.ALPHA;if(i===Fx)return t.RGB;if(i===Ni)return t.RGBA;if(i===Kr)return t.DEPTH_COMPONENT;if(i===Or)return t.DEPTH_STENCIL;if(i===Jp)return t.RED;if(i===Qp)return t.RED_INTEGER;if(i===bs)return t.RG;if(i===jp)return t.RG_INTEGER;if(i===em)return t.RGBA_INTEGER;if(i===Ic||i===Nc||i===Dc||i===Uc)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ld||i===cd||i===ud||i===hd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ld)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ud)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fd||i===dd||i===pd||i===md||i===gd||i===cu||i===vd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fd||i===dd)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===md)return s.COMPRESSED_R11_EAC;if(i===gd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===cu)return s.COMPRESSED_RG11_EAC;if(i===vd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_d||i===xd||i===Md||i===yd||i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_d)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Md)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ed)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Td)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ad)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pd)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ld)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Id||i===Nd||i===Dd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Id)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ud||i===Fd||i===uu||i===Od)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ud)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Od)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Po?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const b3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R3=`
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

}`;class C3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Jx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new vn({vertexShader:b3,fragmentShader:R3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new wt(new Ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P3 extends Ls{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const M=typeof XRWebGLBinding<"u",v=new C3,p={},g=n.getContextAttributes();let y=null,x=null;const w=[],E=[],_=new be;let S=null,P=null;const R=new ci;R.viewport=new Wt;const U=new ci;U.viewport=new Wt;const F=[R,U],G=new zw;let D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let V=w[H];return V===void 0&&(V=new Ah,w[H]=V),V.getTargetRaySpace()},this.getControllerGrip=function(H){let V=w[H];return V===void 0&&(V=new Ah,w[H]=V),V.getGripSpace()},this.getHand=function(H){let V=w[H];return V===void 0&&(V=new Ah,w[H]=V),V.getHandSpace()};function ee(H){const V=E.indexOf(H.inputSource);if(V===-1)return;const oe=w[V];oe!==void 0&&(oe.update(H.inputSource,H.frame,c||o),oe.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",I);for(let H=0;H<w.length;H++){const V=E[H];V!==null&&(E[H]=null,w[H].disconnect(V))}D=null,W=null,v.reset();for(const H in p)delete p[H];if(e.setRenderTarget(y),d=null,f=null,h=null,r=null,x=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),P!==null){const H=P.camera;H.fov=P.fov,H.zoom=P.zoom,H.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",O),r.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,le=null,de=null;g.depth&&(de=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,oe=g.stencil?Or:Kr,le=g.stencil?Po:Yi);const Re={colorFormat:n.RGBA8,depthFormat:de,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Re),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new $n(f.textureWidth,f.textureHeight,{format:Ni,type:ti,depthTexture:new No(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,oe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new $n(d.framebufferWidth,d.framebufferHeight,{format:Ni,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Y.setContext(r),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(H){for(let V=0;V<H.removed.length;V++){const oe=H.removed[V],le=E.indexOf(oe);le>=0&&(E[le]=null,w[le].disconnect(oe))}for(let V=0;V<H.added.length;V++){const oe=H.added[V];let le=E.indexOf(oe);if(le===-1){for(let Re=0;Re<w.length;Re++)if(Re>=E.length){E.push(oe),le=Re;break}else if(E[Re]===null){E[Re]=oe,le=Re;break}if(le===-1)break}const de=w[le];de&&de.connect(oe)}}function b(H,V){V===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(V.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let V=H.near,oe=H.far;v.texture!==null&&(v.depthNear>0&&(V=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),G.near=U.near=R.near=V,G.far=U.far=R.far=oe,(D!==G.near||W!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,W=G.far),G.layers.mask=H.layers.mask|6,R.layers.mask=G.layers.mask&-5,U.layers.mask=G.layers.mask&-3;const le=H.parent,de=G.cameras;b(G,le);for(let Re=0;Re<de.length;Re++)b(de[Re],le);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&H.isPerspectiveCamera&&(P={camera:H,fov:H.fov,zoom:H.zoom}),C(H,G,le)};function C(H,V,oe){oe===null?H.matrix.copy(V.matrixWorld):(H.matrix.copy(oe.matrixWorld),H.matrix.invert(),H.matrix.multiply(V.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(V.projectionMatrix),H.projectionMatrixInverse.copy(V.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=kd*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)},this.getCameraTexture=function(H){return p[H]};let B=null;function te(H,V){if(u=V.getViewerPose(c||o),m=V,u!==null){const oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let le=!1;oe.length!==G.cameras.length&&(G.cameras.length=0,le=!0);for(let ve=0;ve<oe.length;ve++){const qe=oe[ve];let ke=null;if(d!==null)ke=d.getViewport(qe);else{const it=h.getViewSubImage(f,qe);ke=it.viewport,ve===0&&(e.setRenderTargetTextures(x,it.colorTexture,it.depthStencilTexture),e.setRenderTarget(x))}let We=F[ve];We===void 0&&(We=new ci,We.layers.enable(ve),We.viewport=new Wt,F[ve]=We),We.matrix.fromArray(qe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(qe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(ke.x,ke.y,ke.width,ke.height),ve===0&&(G.matrix.copy(We.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),le===!0&&G.cameras.push(We)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const ve=h.getDepthInformation(oe[0]);ve&&ve.isValid&&ve.texture&&v.init(ve,r.renderState)}if(de&&de.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let ve=0;ve<oe.length;ve++){const qe=oe[ve].camera;if(qe){let ke=p[qe];ke||(ke=new Jx,p[qe]=ke);const We=h.getCameraImage(qe);ke.sourceTexture=We}}}}for(let oe=0;oe<w.length;oe++){const le=E[oe],de=w[oe];le!==null&&de!==void 0&&de.update(le,V,c||o)}B&&B(H,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),m=null}const Y=new a1;Y.setAnimationLoop(te),this.setAnimationLoop=function(H){B=H},this.dispose=function(){}}}const L3=new et,v1=new Ze;v1.set(-1,0,0,0,1,0,0,0,1);function I3(t,e){function n(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,t1(t)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,g,y,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(v,p):p.isMeshLambertMaterial?(s(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(v,p),h(v,p)):p.isMeshPhongMaterial?(s(v,p),u(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(v,p),f(v,p),p.isMeshPhysicalMaterial&&d(v,p,x)):p.isMeshMatcapMaterial?(s(v,p),m(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),M(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?l(v,p,g,y):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,n(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,n(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,n(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Bn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,n(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Bn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,n(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,n(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const g=e.get(p),y=g.envMap,x=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(L3.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(v1),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,n(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,g,y){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*g,v.scale.value=y*.5,p.map&&(v.map.value=p.map,n(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,n(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,n(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,n(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function h(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,g){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function M(v,p){const g=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function N3(t,e,n,i){let r={},s={};function o(g,y){const x=y.program;i.uniformBlockBinding(g,x,r[g.id])}function a(g,y){let x=r[g.id];x===void 0&&(m(g),x=l(g),r[g.id]=x,g.addEventListener("dispose",v));const w=y.program;i.updateUBOMapping(g,w);const E=e.render.frame;s[g.id]!==E&&(c(g),s[g.id]=E)}function l(g){const y=t.createBuffer(),x=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,x,w),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(g){const y=r[g.id],x=g.uniforms,w=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let E=0,_=x.length;E<_;E++){const S=x[E];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)u(S[P],E,P,w);else u(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(g,y,x,w){if(f(g,y,x,w)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){const R=_[P],U=M(R,!0);h(R,g.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,g.__data)}}function h(g,y,x){typeof g=="number"||typeof g=="boolean"?y[x]=g:g.isMatrix3?(y[x]=g.elements[0],y[x+1]=g.elements[1],y[x+2]=g.elements[2],y[x+3]=0,y[x+4]=g.elements[3],y[x+5]=g.elements[4],y[x+6]=g.elements[5],y[x+7]=0,y[x+8]=g.elements[6],y[x+9]=g.elements[7],y[x+10]=g.elements[8],y[x+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-x),x):g.toArray(y,x)}function f(g,y,x,w){const E=g.value,_=y+"_"+x;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let P=!1;for(let R=0;R<E.length;R++)d(E[R],S,R)===!0&&(P=!0);return P}return d(E,w,_)}function d(g,y,x){if(y[x]===void 0)return typeof g=="number"||typeof g=="boolean"?y[x]=g:ArrayBuffer.isView(g)?y[x]=g.slice():y[x]=g.clone(),!0;{const w=y[x];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return y[x]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function m(g){const y=g.uniforms;let x=0;const w=16;for(let _=0,S=y.length;_<S;_++){const P=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,U=P.length;R<U;R++){const F=P[R],G=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(y[_])||Array.isArray(F.value);let W=x;for(let O=0,I=G.length;O<I;O++){const b=G[O],C=M(b,D),B=x%w,te=B%C.boundary,Y=B+te;x+=te,Y!==0&&w-Y<C.storage&&(x+=w-Y),O===0&&(W=x),x+=C.storage}const ee=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new ee((x-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}const E=x%w;return E>0&&(x+=w-E),g.__size=x,g.__cache={},this}function M(g,y){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=16,x.storage=48):g.isMatrix4?(x.boundary=16,x.storage=64):g.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(g){const y=g.target;y.removeEventListener("dispose",v),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:p}}const D3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function U3(){return Hi===null&&(Hi=new sm(D3,16,16,bs,Yn),Hi.name="DFG_LUT",Hi.minFilter=On,Hi.magFilter=On,Hi.wrapS=or,Hi.wrapT=or,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class F3{constructor(e={}){const{canvas:n=zS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ti}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const M=d,v=new Set([em,jp,Qp]),p=new Set([ti,Yi,Ja,Po,Kp,Zp]),g=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,F=null,G=null,D=null,W=null;this._outputColorSpace=Qn;let ee=0,O=0,I=null,b=-1,C=null;const B=new Wt,te=new Wt;let Y=null;const H=new Ie(0);let V=0,oe=n.width,le=n.height,de=1,Re=null,Je=null;const ve=new Wt(0,0,oe,le),qe=new Wt(0,0,oe,le);let ke=!1;const We=new ja,it=new om;let dt=!1,Xe=!1;const ot=new et,Xt=new L,At=new Wt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function Ut(){return I===null?de:1}let q=i;function bt(A,X){return n.getContext(A,X)}let Qe,tt,Se,lt,Pe,Ge,N,T,Z,fe,ue,xe,we,ae,ce,pe,k,se,re,Ee,Me,z,K;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Hp}`),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",Ne,!1),n.addEventListener("webglcontextcreationerror",_e,!1),q===null){const X="webgl2";if(q=bt(X,A),q===null)throw bt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),xt("WebGLRenderer: "+A.message),A}function he(){Qe=new B2(q),Qe.init(),Me=new A3(q,Qe),tt=new R2(q,Qe,e,Me),Se=new E3(q,Qe),tt.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),G=q.createFramebuffer(),D=q.createFramebuffer(),W=q.createFramebuffer(),lt=new G2(q),Pe=new u3,Ge=new T3(q,Qe,Se,Pe,tt,Me,lt),N=new k2(R),T=new Ww(q),z=new A2(q,T),Z=new z2(q,T,lt,z),fe=new W2(q,Z,T,z,lt),se=new V2(q,tt,Ge),ce=new C2(Pe),ue=new c3(R,N,Qe,tt,z,ce),xe=new I3(R,Pe),we=new f3,ae=new _3(Qe),k=new T2(R,N,Se,fe,m,l),pe=new w3(R,fe,tt),K=new N3(q,lt,tt,Se),re=new b2(q,Qe,lt),Ee=new H2(q,Qe,lt),lt.programs=ue.programs,R.capabilities=tt,R.extensions=Qe,R.properties=Pe,R.renderLists=we,R.shadowMap=pe,R.state=Se,R.info=lt}M!==ti&&(P=new q2(M,n.width,n.height,a,r,s));const $=new P3(R,q);this.xr=$,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A!==void 0&&(de=A,this.setSize(oe,le,!1))},this.getSize=function(A){return A.set(oe,le)},this.setSize=function(A,X,ie=!0){if($.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=A,le=X,n.width=Math.floor(A*de),n.height=Math.floor(X*de),ie===!0&&(n.style.width=A+"px",n.style.height=X+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(oe*de,le*de).floor()},this.setDrawingBufferSize=function(A,X,ie){oe=A,le=X,de=ie,n.width=Math.floor(A*ie),n.height=Math.floor(X*ie),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(M===ti){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(ve)},this.setViewport=function(A,X,ie,J){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,X,ie,J),Se.viewport(B.copy(ve).multiplyScalar(Ut()).round())},this.getScissor=function(A){return A.copy(qe)},this.setScissor=function(A,X,ie,J){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,X,ie,J),Se.scissor(te.copy(qe).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(A){Se.setScissorTest(ke=A)},this.setOpaqueSort=function(A){Re=A},this.setTransparentSort=function(A){Je=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ie=!0){let J=0;if(A){let Q=!1;if(I!==null){const Te=I.texture.format;Q=v.has(Te)}if(Q){const Te=I.texture.type,Ue=p.has(Te),j=k.getClearColor(),me=k.getClearAlpha(),De=j.r,$e=j.g,ct=j.b;Ue?(g[0]=De,g[1]=$e,g[2]=ct,g[3]=me,q.clearBufferuiv(q.COLOR,0,g)):(y[0]=De,y[1]=$e,y[2]=ct,y[3]=me,q.clearBufferiv(q.COLOR,0,y))}else J|=q.COLOR_BUFFER_BIT}X&&(J|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(J|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&q.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),k.dispose(),we.dispose(),ae.dispose(),Ge.dispose(),Pe.dispose(),N.dispose(),fe.dispose(),Z.dispose(),z.dispose(),K.dispose(),ue.dispose(),$.dispose(),$.removeEventListener("sessionstart",rt),$.removeEventListener("sessionend",ft),pt.stop()};function ge(A){A.preventDefault(),V0("WebGLRenderer: Context Lost."),U=!0}function Ne(){V0("WebGLRenderer: Context Restored."),U=!1;const A=lt.autoReset,X=pe.enabled,ie=pe.autoUpdate,J=pe.needsUpdate,Q=pe.type;he(),lt.autoReset=A,pe.enabled=X,pe.autoUpdate=ie,pe.needsUpdate=J,pe.type=Q}function _e(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function je(A){const X=A.target;X.removeEventListener("dispose",je),Rt(X)}function Rt(A){Ft(A),Pe.remove(A)}function Ft(A){const X=Pe.get(A).programs;X!==void 0&&(X.forEach(function(ie){ue.releaseProgram(ie)}),A.isShaderMaterial&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ie,J,Q,Te){X===null&&(X=It);const Ue=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,j=Vo(A,X,ie,J,Q);Se.setMaterial(J,Ue);let me=ie.index,De=1;if(J.wireframe===!0){if(me=Z.getWireframeAttribute(ie),me===void 0)return;De=2}const $e=ie.drawRange,ct=ie.attributes.position;let Be=$e.start*De,ut=($e.start+$e.count)*De;Te!==null&&(Be=Math.max(Be,Te.start*De),ut=Math.min(ut,(Te.start+Te.count)*De)),me!==null?(Be=Math.max(Be,0),ut=Math.min(ut,me.count)):ct!=null&&(Be=Math.max(Be,0),ut=Math.min(ut,ct.count));const sn=ut-Be;if(sn<0||sn===1/0)return;z.setup(Q,J,j,ie,me);let Nt,Pt=re;if(me!==null&&(Nt=T.get(me),Pt=Ee,Pt.setIndex(Nt)),Q.isMesh)J.wireframe===!0?(Se.setLineWidth(J.wireframeLinewidth*Ut()),Pt.setMode(q.LINES)):Pt.setMode(q.TRIANGLES);else if(Q.isLine){let Cn=J.linewidth;Cn===void 0&&(Cn=1),Se.setLineWidth(Cn*Ut()),Q.isLineSegments?Pt.setMode(q.LINES):Q.isLineLoop?Pt.setMode(q.LINE_LOOP):Pt.setMode(q.LINE_STRIP)}else Q.isPoints?Pt.setMode(q.POINTS):Q.isSprite&&Pt.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Cn=Q._multiDrawStarts,ze=Q._multiDrawCounts,Gn=Q._multiDrawCount,_t=me?T.get(me).bytesPerElement:1,ts=Pe.get(J).currentProgram.getUniforms();for(let Pn=0;Pn<Gn;Pn++)ts.setValue(q,"_gl_DrawID",Pn),Pt.render(Cn[Pn]/_t,ze[Pn])}else if(Q.isInstancedMesh)Pt.renderInstances(Be,sn,Q.count);else if(ie.isInstancedBufferGeometry){const Cn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ze=Math.min(ie.instanceCount,Cn);Pt.renderInstances(Be,sn,ze)}else Pt.render(Be,sn)};function Qt(A,X,ie,J){F!==null&&A.isNodeMaterial&&F.setObject(J,A),dt===!0&&ce.setState(A,ie,!1),A.transparent===!0&&A.side===Vt&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,es(A,X,J),A.side=As,A.needsUpdate=!0,es(A,X,J),A.side=Vt):es(A,X,J)}this.compile=function(A,X,ie=null){ie===null&&(ie=A),F!==null&&F.renderStart(A,X,ie),E=ae.get(ie),E.init(X),S.push(E),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),A!==ie&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Xe=this.localClippingEnabled,dt=ce.init(this.clippingPlanes,Xe),dt===!0&&ce.setGlobalState(this.clippingPlanes,X),F!==null&&pe.render(E.state.shadowsArray,ie,X);const J=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Te=Q.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){const j=Te[Ue];Qt(j,ie,X,Q),J.add(j)}else Qt(Te,ie,X,Q),J.add(Te)}),E=S.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(A,X,ie=null){const J=this.compile(A,X,ie);return new Promise(Q=>{function Te(){if(J.forEach(function(Ue){const me=Pe.get(Ue).currentProgram;(me===void 0||me.isReady())&&J.delete(Ue)}),J.size===0){Q(A);return}setTimeout(Te,10)}Qe.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ne=null;function Ae(A){ne&&ne(A)}function rt(){pt.stop()}function ft(){pt.start()}const pt=new a1;pt.setAnimationLoop(Ae),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(A){ne=A,$.setAnimationLoop(A),A===null?pt.stop():pt.start()},$.addEventListener("sessionstart",rt),$.addEventListener("sessionend",ft),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(A,X);const ie=$.enabled===!0&&$.isPresenting===!0,J=P!==null&&(I===null||ie)&&P.begin(R,I);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(X),X=$.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,X,I),E=ae.get(A,S.length),E.init(X),E.state.textureUnits=Ge.getTextureUnits(),S.push(E),ot.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?it.setFromArrayCamera(X):We.setFromProjectionMatrix(ot,Di,X.reversedDepth),Xe=this.localClippingEnabled,dt=ce.init(this.clippingPlanes,Xe),w=we.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Ue=R.xr.getDepthSensingMesh();Ue!==null&&Ct(Ue,X,-1/0,R.sortObjects)}Ct(A,X,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Re,Je),zt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,zt&&k.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),dt===!0&&ce.beginShadows();const Q=E.state.shadowsArray;if(pe.render(Q,A,X),dt===!0&&ce.endShadows(),(J&&P.hasRenderPass())===!1){const Ue=w.opaque,j=w.transmissive;if(E.setupLights(),X.isArrayCamera){const me=X.cameras;if(j.length>0)for(let De=0,$e=me.length;De<$e;De++){const ct=me[De];en(Ue,j,A,ct)}zt&&k.render(A);for(let De=0,$e=me.length;De<$e;De++){const ct=me[De];jt(w,A,ct,ct.viewport)}}else j.length>0&&en(Ue,j,A,X),zt&&k.render(A),jt(w,A,X)}I!==null&&O===0&&(Ge.updateMultisampleRenderTarget(I),Ge.updateRenderTargetMipmap(I)),J&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,X),z.resetDefaultState(),b=-1,C=null,S.pop(),S.length>0?(E=S[S.length-1],Ge.setTextureUnits(E.state.textureUnits),dt===!0&&ce.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function Ct(A,X,ie,J){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Ue=X.isArrayCamera?it:We;if(!A.frustumCulled||A.intersectsFrustum(Ue)){J&&At.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ot);const j=fe.update(A),me=A.material;me.visible&&w.push(A,j,me,ie,At.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const Ue=X.isArrayCamera?it:We;if(!A.frustumCulled||A.intersectsFrustum(Ue)){const j=fe.update(A),me=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),At.copy(A.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),At.copy(j.boundingSphere.center)),At.applyMatrix4(A.matrixWorld).applyMatrix4(ot)),Array.isArray(me)){const De=j.groups;for(let $e=0,ct=De.length;$e<ct;$e++){const Be=De[$e],ut=me[Be.materialIndex];ut&&ut.visible&&w.push(A,j,ut,ie,At.z,Be,X)}}else me.visible&&w.push(A,j,me,ie,At.z,null,X)}}}const Te=A.children;for(let Ue=0,j=Te.length;Ue<j;Ue++)Ct(Te[Ue],X,ie,J)}function jt(A,X,ie,J){const{opaque:Q,transmissive:Te,transparent:Ue}=A;E.setupLightsView(ie),dt===!0&&ce.setGlobalState(R.clippingPlanes,ie),J&&Se.viewport(B.copy(J)),Q.length>0&&Mn(Q,X,ie),Te.length>0&&Mn(Te,X,ie),Ue.length>0&&Mn(Ue,X,ie),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function en(A,X,ie,J){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){const Be=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new $n(1,1,{generateMipmaps:!0,type:Be?Yn:ti,minFilter:Fr,samples:Math.max(4,tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Te=E.state.transmissionRenderTarget[J.id],Ue=J.viewport||B;Te.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);const j=R.getRenderTarget(),me=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(H),V=R.getClearAlpha(),V<1&&R.setClearColor(16777215,.5),R.clear(),zt&&k.render(ie);const $e=R.toneMapping;R.toneMapping=cr;const ct=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),dt===!0&&ce.setGlobalState(R.clippingPlanes,J),Mn(A,ie,J),Ge.updateMultisampleRenderTarget(Te),Ge.updateRenderTargetMipmap(Te),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ut=0,sn=X.length;ut<sn;ut++){const Nt=X[ut],{object:Pt,geometry:Cn,material:ze,group:Gn}=Nt;if(ze.side===Vt&&Pt.layers.test(J.layers)){const _t=ze.side;ze.side=Bn,ze.needsUpdate=!0,Mr(Pt,ie,J,Cn,ze,Gn),ze.side=_t,ze.needsUpdate=!0,Be=!0}}Be===!0&&(Ge.updateMultisampleRenderTarget(Te),Ge.updateRenderTargetMipmap(Te))}R.setRenderTarget(j,me,De),R.setClearColor(H,V),ct!==void 0&&(J.viewport=ct),R.toneMapping=$e}function Mn(A,X,ie){const J=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Te=A.length;Q<Te;Q++){const Ue=A[Q],{object:j,geometry:me,group:De}=Ue;let $e=Ue.material;$e.allowOverride===!0&&J!==null&&($e=J),j.layers.test(ie.layers)&&Mr(j,X,ie,me,$e,De)}}function Mr(A,X,ie,J,Q,Te){F!==null&&Q.isNodeMaterial&&F.setObject(A,Q),A.onBeforeRender(R,X,ie,J,Q,Te),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(R,X,ie,J,A,Te),Q.transparent===!0&&Q.side===Vt&&Q.forceSinglePass===!1?(Q.side=Bn,Q.needsUpdate=!0,R.renderBufferDirect(ie,X,J,Q,A,Te),Q.side=As,Q.needsUpdate=!0,R.renderBufferDirect(ie,X,J,Q,A,Te),Q.side=Vt):R.renderBufferDirect(ie,X,J,Q,A,Te),A.onAfterRender(R,X,ie,J,Q,Te)}function fl(A){let X=0;for(const ie of A)ie.texture!==null&&X++;return X}function es(A,X,ie){X.isScene!==!0&&(X=It);const J=Pe.get(A),Q=E.state.lights,Te=E.state.shadowsArray,Ue=Q.state.version,j=ue.getParameters(A,Q.state,Te,X,ie,E.state.lightProbeGridArray),me=ue.getProgramCacheKey(j);let De=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;const $e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=N.get(A.envMap||J.environment,$e),J.envMapRotation=J.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",je),De=new Map,J.programs=De,J.programVariants=new Map);let ct=De.get(me);if(ct!==void 0){if(J.currentProgram===ct&&J.lightsStateVersion===Ue)return pl(A,j),ct}else j.uniforms=ue.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,ie,j),A.onBeforeCompile(j,R),ct=ue.acquireProgram(j,me),De.set(me,ct),J.uniforms=j.uniforms;const Be=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=ce.uniform),pl(A,j),J.needsLights=Wo(A),J.lightsStateVersion=Ue,J.needsLights&&(Be.ambientLightColor.value=Q.state.ambient,Be.lightProbe.value=Q.state.probe,Be.sunLights.value=Q.state.sun,Be.sunLightShadows.value=Q.state.sunShadow,Be.directionalLights.value=Q.state.directional,Be.directionalLightShadows.value=Q.state.directionalShadow,Be.spotLights.value=Q.state.spot,Be.spotLightShadows.value=Q.state.spotShadow,Be.rectAreaLights.value=Q.state.rectArea,Be.ltc_1.value=Q.state.rectAreaLTC1,Be.ltc_2.value=Q.state.rectAreaLTC2,Be.pointLights.value=Q.state.point,Be.pointLightShadows.value=Q.state.pointShadow,Be.hemisphereLights.value=Q.state.hemi,Be.sunShadowMatrix.value=Q.state.sunShadowMatrix,Be.sunShadowCascade.value=Q.state.sunShadowCascade,Be.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Be.spotLightMatrix.value=Q.state.spotLightMatrix,Be.spotLightMap.value=Q.state.spotLightMap,Be.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=fl(E.state.lightProbeGridArray),J.currentProgram=ct,J.uniformsList=null,ct}function dl(A,X,ie,J,Q){const Te=Pe.get(A),Ue=Te.currentProgram.id+","+J+","+Q;let j=Te.programVariants.get(Ue);return j===void 0?(j=es(A,X,ie),Te.programVariants.set(Ue,j)):(Te.currentProgram=j,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=Q),j}function Go(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Fc.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function pl(A,X){const ie=Pe.get(A);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function Vo(A,X,ie,J,Q){X.isScene!==!0&&(X=It),Ge.resetTextureUnits();const Te=X.fog,Ue=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,j=I===null?R.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ht.workingColorSpace,me=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,De=N.get(J.envMap||Ue,me),$e=J.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ct=!!ie.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!ie.morphAttributes.position,ut=!!ie.morphAttributes.normal,sn=!!ie.morphAttributes.color;let Nt=cr;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Nt=R.toneMapping);const Pt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Cn=Pt!==void 0?Pt.length:0,ze=Pe.get(J),Gn=E.state.lights;if(dt===!0&&(Xe===!0||A!==C)){const qt=A===C&&J.id===b;ce.setState(J,A,qt)}let _t=!1,ts=!1;J.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Gn.state.version||Q.isBatchedMesh&&ze.batching===!1||!Q.isBatchedMesh&&ze.batching===!0||Q.isBatchedMesh&&ze.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&ze.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&ze.instancing===!1||!Q.isInstancedMesh&&ze.instancing===!0||Q.isSkinnedMesh&&ze.skinning===!1||!Q.isSkinnedMesh&&ze.skinning===!0||Q.isInstancedMesh&&ze.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ze.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ze.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ze.instancingMorph===!1&&Q.morphTexture!==null||ze.envMap!==De||J.fog===!0&&ze.fog!==Te||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==$e||ze.vertexTangents!==ct||ze.morphTargets!==Be||ze.morphNormals!==ut||ze.morphColors!==sn||ze.morphTargetsCount!==Cn||ze.numLightProbeGrids!==fl(E.state.lightProbeGridArray)?_t=!0:(ze.outputColorSpace!==j||ze.toneMapping!==Nt)&&(ts=!0):(_t=!0,ze.__version=J.version);let Pn=ze.currentProgram;(_t===!0||ts===!0)&&(Pn=ts===!0?dl(J,X,Q,j,Nt):es(J,X,Q),F&&J.isNodeMaterial&&F.onUpdateProgram(J,Pn,ze));let ml=!1,yr=!1,ns=!1;const gt=Pn.getUniforms(),yn=ze.uniforms;if(Se.useProgram(Pn.program)&&(ml=!0,yr=!0,ns=!0),J.id!==b&&(b=J.id,yr=!0),ml||C!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(q,"projectionMatrix",A.projectionMatrix),gt.setValue(q,"viewMatrix",A.matrixWorldInverse);const dn=gt.map.cameraPosition;dn!==void 0&&dn.setValue(q,Xt.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&gt.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&gt.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,yr=!0,ns=!0)}if(ze.needsLights&&(Gn.state.sunShadowMap.length>0&&gt.setValue(q,"sunShadowMap",Gn.state.sunShadowMap,Ge),Gn.state.directionalShadowMap.length>0&&gt.setValue(q,"directionalShadowMap",Gn.state.directionalShadowMap,Ge),Gn.state.spotShadowMap.length>0&&gt.setValue(q,"spotShadowMap",Gn.state.spotShadowMap,Ge),Gn.state.pointShadowMap.length>0&&gt.setValue(q,"pointShadowMap",Gn.state.pointShadowMap,Ge)),Q.isSkinnedMesh){gt.setOptional(q,Q,"bindMatrix"),gt.setOptional(q,Q,"bindMatrixInverse");const qt=Q.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),gt.setValue(q,"boneTexture",qt.boneTexture,Ge))}Q.isBatchedMesh&&(gt.setOptional(q,Q,"batchingTexture"),gt.setValue(q,"batchingTexture",Q._matricesTexture,Ge),gt.setOptional(q,Q,"batchingIdTexture"),gt.setValue(q,"batchingIdTexture",Q._indirectTexture,Ge),gt.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(q,"batchingColorTexture",Q._colorsTexture,Ge));const wi=ie.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&se.update(Q,ie,Pn),(yr||ze.receiveShadow!==Q.receiveShadow)&&(ze.receiveShadow=Q.receiveShadow,gt.setValue(q,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(yn.envMapIntensity.value=X.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=U3()),yr){if(gt.setValue(q,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&Gu(yn,ns),Te&&J.fog===!0&&xe.refreshFogUniforms(yn,Te),xe.refreshMaterialUniforms(yn,J,de,le,E.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){const qt=x;let dn=0;for(const Ki of E.state.lightProbeGridArray)Ki.texture!==null&&(qt.textures[dn]=Ki.texture,qt.min[dn]=Ki.boundingBox.min,qt.max[dn]=Ki.boundingBox.max,qt.resolution[dn]=Ki.resolution,dn++);for(const Ki in qt)qt[Ki].length=dn;yn.probesSH.value=qt.textures,yn.probesMin.value=qt.min,yn.probesMax.value=qt.max,yn.probesResolution.value=qt.resolution}Fc.upload(q,Go(ze),yn,Ge)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Fc.upload(q,Go(ze),yn,Ge),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&gt.setValue(q,"center",Q.center),gt.setValue(q,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(q,"normalMatrix",Q.normalMatrix),gt.setValue(q,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const qt=J.uniformsGroups;for(let dn=0,Ki=qt.length;dn<Ki;dn++){const bm=qt[dn];K.update(bm,Pn),K.bind(bm,Pn)}}return Pn}function Gu(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Wo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,X,ie){const J=Pe.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Pe.get(A.texture).__webglTexture=X,Pe.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ie,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const ie=Pe.get(A);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ie=0){I=A,ee=X,O=ie;let J=null,Q=!1,Te=!1;if(A){const j=Pe.get(A);if(j.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(q.FRAMEBUFFER,j.__webglFramebuffer),B.copy(A.viewport),te.copy(A.scissor),Y=A.scissorTest,Se.viewport(B),Se.scissor(te),Se.setScissorTest(Y),b=-1;return}else if(j.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(j.__hasExternalTextures)Ge.rebindTextures(A,Pe.get(A.texture).__webglTexture,Pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $e=A.depthTexture;if(j.__boundDepthTexture!==$e){if($e!==null&&Pe.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}const me=A.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(Te=!0);const De=Pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[X])?J=De[X][ie]:J=De[X],Q=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?J=Pe.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?J=De[ie]:J=De,B.copy(A.viewport),te.copy(A.scissor),Y=A.scissorTest}else B.copy(ve).multiplyScalar(de).floor(),te.copy(qe).multiplyScalar(de).floor(),Y=ke;if(ie!==0&&(J=G),Se.bindFramebuffer(q.FRAMEBUFFER,J)&&Se.drawBuffers(A,J),Se.viewport(B),Se.scissor(te),Se.setScissorTest(Y),Q){const j=Pe.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,j.__webglTexture,ie)}else if(Te){const j=X;for(let me=0;me<A.textures.length;me++){const De=Pe.get(A.textures[me]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+me,De.__webglTexture,ie,j)}}else if(A!==null&&ie!==0){const j=Pe.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,j.__webglTexture,ie)}b=-1};function mi(A){const X=Pe.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=tt.textureFormatReadable(A.format),X.__typeReadable=tt.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ie,J,Q,Te,Ue,j=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(me=me[Ue],Array.isArray(me)&&(me=me[0])),me){Se.bindFramebuffer(q.FRAMEBUFFER,me);try{const De=A.textures[j],$e=De.format,ct=De.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+j);const Be=mi(De);if(Be.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-J&&ie>=0&&ie<=A.height-Q&&q.readPixels(X,ie,J,Q,Me.convert($e),Me.convert(ct),Te)}finally{const De=I!==null?Pe.get(I).__webglFramebuffer:null;Se.bindFramebuffer(q.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,X,ie,J,Q,Te,Ue,j=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(me=me[Ue],Array.isArray(me)&&(me=me[0])),me)if(X>=0&&X<=A.width-J&&ie>=0&&ie<=A.height-Q){Se.bindFramebuffer(q.FRAMEBUFFER,me);const De=A.textures[j],$e=De.format,ct=De.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+j);const Be=mi(De);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ut),q.bufferData(q.PIXEL_PACK_BUFFER,Te.byteLength,q.STREAM_READ),q.readPixels(X,ie,J,Q,Me.convert($e),Me.convert(ct),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const sn=I!==null?Pe.get(I).__webglFramebuffer:null;Se.bindFramebuffer(q.FRAMEBUFFER,sn);const Nt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await HS(q,Nt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ut),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Te),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ut),q.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ie=0){const J=Math.pow(2,-ie),Q=Math.floor(A.image.width*J),Te=Math.floor(A.image.height*J),Ue=X!==null?X.x:0,j=X!==null?X.y:0;Ge.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,ie,0,0,Ue,j,Q,Te),Se.unbindTexture()},this.copyTextureToTexture=function(A,X,ie=null,J=null,Q=0,Te=0){let Ue,j,me,De,$e,ct,Be,ut,sn;const Nt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(ie!==null)Ue=ie.max.x-ie.min.x,j=ie.max.y-ie.min.y,me=ie.isBox3?ie.max.z-ie.min.z:1,De=ie.min.x,$e=ie.min.y,ct=ie.isBox3?ie.min.z:0;else{const gt=Math.pow(2,-Q);Ue=Math.floor(Nt.width*gt),j=Math.floor(Nt.height*gt),A.isDataArrayTexture?me=Nt.depth:A.isData3DTexture?me=Math.floor(Nt.depth*gt):me=1,De=0,$e=0,ct=0}J!==null?(Be=J.x,ut=J.y,sn=J.z):(Be=0,ut=0,sn=0);const Pt=Me.convert(X.format),Cn=Me.convert(X.type);let ze;X.isData3DTexture?(Ge.setTexture3D(X,0),ze=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ge.setTexture2DArray(X,0),ze=q.TEXTURE_2D_ARRAY):(Ge.setTexture2D(X,0),ze=q.TEXTURE_2D),Se.activeTexture(q.TEXTURE0),Se.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),Se.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Se.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const Gn=Se.getParameter(q.UNPACK_ROW_LENGTH),_t=Se.getParameter(q.UNPACK_IMAGE_HEIGHT),ts=Se.getParameter(q.UNPACK_SKIP_PIXELS),Pn=Se.getParameter(q.UNPACK_SKIP_ROWS),ml=Se.getParameter(q.UNPACK_SKIP_IMAGES);Se.pixelStorei(q.UNPACK_ROW_LENGTH,Nt.width),Se.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Nt.height),Se.pixelStorei(q.UNPACK_SKIP_PIXELS,De),Se.pixelStorei(q.UNPACK_SKIP_ROWS,$e),Se.pixelStorei(q.UNPACK_SKIP_IMAGES,ct);const yr=A.isDataArrayTexture||A.isData3DTexture,ns=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const gt=Pe.get(A),yn=Pe.get(X),wi=Pe.get(gt.__renderTarget),qt=Pe.get(yn.__renderTarget);Se.bindFramebuffer(q.READ_FRAMEBUFFER,wi.__webglFramebuffer),Se.bindFramebuffer(q.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let dn=0;dn<me;dn++)yr&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,Q,ct+dn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Pe.get(X).__webglTexture,Te,sn+dn)),q.blitFramebuffer(De,$e,De+Ue,$e+j,Be,ut,Be+Ue,ut+j,q.DEPTH_BUFFER_BIT,q.NEAREST);Se.bindFramebuffer(q.READ_FRAMEBUFFER,null),Se.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||Pe.has(A)){const gt=Pe.get(A),yn=Pe.get(X);Se.bindFramebuffer(q.READ_FRAMEBUFFER,D),Se.bindFramebuffer(q.DRAW_FRAMEBUFFER,W);for(let wi=0;wi<me;wi++)yr?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,gt.__webglTexture,Q,ct+wi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,gt.__webglTexture,Q),ns?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,yn.__webglTexture,Te,sn+wi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yn.__webglTexture,Te),Q!==0?q.blitFramebuffer(De,$e,De+Ue,$e+j,Be,ut,Be+Ue,ut+j,q.COLOR_BUFFER_BIT,q.NEAREST):ns?q.copyTexSubImage3D(ze,Te,Be,ut,sn+wi,De,$e,Ue,j):q.copyTexSubImage2D(ze,Te,Be,ut,De,$e,Ue,j);Se.bindFramebuffer(q.READ_FRAMEBUFFER,null),Se.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ns?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(ze,Te,Be,ut,sn,Ue,j,me,Pt,Cn,Nt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(ze,Te,Be,ut,sn,Ue,j,me,Pt,Nt.data):q.texSubImage3D(ze,Te,Be,ut,sn,Ue,j,me,Pt,Cn,Nt):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Te,Be,ut,Ue,j,Pt,Cn,Nt.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Te,Be,ut,Nt.width,Nt.height,Pt,Nt.data):q.texSubImage2D(q.TEXTURE_2D,Te,Be,ut,Ue,j,Pt,Cn,Nt);Se.pixelStorei(q.UNPACK_ROW_LENGTH,Gn),Se.pixelStorei(q.UNPACK_IMAGE_HEIGHT,_t),Se.pixelStorei(q.UNPACK_SKIP_PIXELS,ts),Se.pixelStorei(q.UNPACK_SKIP_ROWS,Pn),Se.pixelStorei(q.UNPACK_SKIP_IMAGES,ml),Te===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(ze),Se.unbindTexture()},this.initRenderTarget=function(A){Pe.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){ee=0,O=0,I=null,Se.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),n.unpackColorSpace=ht._getUnpackColorSpace()}}class O3{constructor(){this.all=[{id:"drips",label:"Drips",need:5,line:"Aim met: five drips reached. The wall is well watered.",count:0,met:!1},{id:"flowers",label:"Flowers",need:60,line:"Aim met: sixty flowers open.",count:0,met:!1},{id:"planted",label:"Planted",need:3,line:"Aim met: three seeds in the ground. They will be back tomorrow.",count:0,met:!1},{id:"snail",label:"Snail",need:2,line:"Aim met: the snail has been sheltered twice.",count:0,met:!1},{id:"lights",label:"Lights",need:3,line:"Aim met: three lights at the snail's door.",count:0,met:!1}]}clear(){for(const e of this.all)e.count=0,e.met=!1}note(e,n){const i=this.all.find(r=>r.id===e);return!i||(i.count=n,i.met||n<i.need)?null:(i.met=!0,i)}get met(){return this.all.filter(e=>e.met).length}}function Kn(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const He=(t,e,n)=>Math.max(e,Math.min(n,t)),Ve=(t,e,n)=>t+(e-t)*n,Ye=(t,e,n)=>{const i=He((n-t)/(e-t),0,1);return i*i*(3-2*i)},St=(t,e)=>1-Math.exp(-t*e);function rc(t,e,n){let i=Math.imul(t,374761393)^Math.imul(e,668265263)^Math.imul(n,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function bn(t,e,n){const i=Math.floor(t),r=Math.floor(e);let s=t-i,o=e-r;s=s*s*(3-2*s),o=o*o*(3-2*o);const a=Ve(rc(i,r,n),rc(i+1,r,n),s),l=Ve(rc(i,r+1,n),rc(i+1,r+1,n),s);return Ve(a,l,o)}function kr(t,e,n,i){let r=0,s=.5,o=0;for(let a=0;a<n;a+=1)r+=s*bn(t,e,i+a*17),o+=s,s*=.5,t*=2,e*=2;return r/o}function ar(t,e,n,i){const r=new Float32Array(t*t),s=Kn(i);let o=.5,a=0,l=e;for(let c=0;c<n;c+=1){const u=new Float32Array(l*l);for(let f=0;f<u.length;f+=1)u[f]=s();const h=t/l;for(let f=0;f<t;f+=1){const d=f/h,m=Math.floor(d)%l,M=(m+1)%l;let v=d-Math.floor(d);v=v*v*(3-2*v);for(let p=0;p<t;p+=1){const g=p/h,y=Math.floor(g)%l,x=(y+1)%l;let w=g-Math.floor(g);w=w*w*(3-2*w);const E=u[m*l+y],_=u[m*l+x],S=u[M*l+y],P=u[M*l+x];r[f*t+p]+=o*(E+(_-E)*w+(S-E)*v+(E-_-S+P)*w*v)}}a+=o,o*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=a;return r}const En=-21,_1=21,ir=12,yo=_1-En,jn=16.8,as=608,ls=174,cs=480,x1=(t,e,n)=>Math.exp(-(((t-e)/n)**2)),M1=t=>1.35*Ye(-12.6,-11.5,t)*(1-Ye(-7.6,-6.4,t))+.6*x1(t,12.5,2.2),mm=t=>3.05+.28*Math.sin(t*.31+1),pu=t=>mm(t)+.8+.35*bn(t*.4,3,5)+M1(t),mu=t=>pu(t)+3+.45*Math.sin(t*.22+.6)-1.55*x1(t,5.6,2.8),y1=t=>mu(t)+2.55,oa=t=>1.5*Math.sin(t*.17)+.8*Math.sin(t*.071+2),Et={lowerTop:mm,ledgeBack:pu,crest:mu,farEdge:y1},k3=[[5,-3.4],[1,9.6],[5,14.5],[1,-15.6]],mt={u:-3.4,v:0},Hg=[11840924,12563613,10855323,13220767,11317163,12166792,10197650,13616299];function B3(){const t=Kn(4107),e=[];for(let n=0;n<12;n+=1){const i=n===3||n>=7,r={joints:[],push:[],tiltU:[],tiltV:[],tone:[],hollow:[]};let s=En-t()*1.5;for(;s<_1+.1;){r.joints.push(s);const o=i?1.5+t()*1.6:.85+t()*t()*2.4+t()*.4,a=s+o/2;r.hollow.push(k3.some(([l,c])=>l===n&&c>=s&&c<s+o)),r.push.push((t()-.42)*(i?.16:.3)),r.tiltU.push((t()-.5)*.18),r.tiltV.push((t()-.5)*.2),r.tone.push(new Ie(Hg[Math.floor(t()*Hg.length)]).multiplyScalar(.82+t()*.32+.04*Math.sin(a))),s+=o}r.joints.push(s),e.push(r)}return e}function z3(){const t=B3(),e=as+1,n=ls+1,i=new Float32Array(e*n*3),r=new Float32Array(e*n*3),s=new Float32Array(e*n*3),o=new Float32Array(e*n),a=t[5].joints.findIndex((x,w)=>x<=mt.u&&t[5].joints[w+1]>mt.u);mt.u=(t[5].joints[a]+t[5].joints[a+1])/2,mt.v=Ve(pu(mt.u),mu(mt.u),.5);const l=new Ie,c=new Float32Array(cs+1),u=new Float32Array(cs+1),h=new Float32Array(cs+1);for(let x=0;x<e;x+=1){const w=En+yo*x/as,E=mm(w),_=pu(w),S=mu(w),P=y1(w),R=(oa(w+.05)-oa(w-.05))/.1,U=Math.hypot(1,R),F=-R/U,G=1/U;let D=-.45,W=M1(w);const ee=ir/cs;for(let O=0;O<=cs;O+=1){const I=O*ee,b=.2,C=Ye(E-b,E+b,I)*(1-Ye(_-b,_+b,I)),B=Ye(S-b*1.6,S+b*1.6,I),te=Ye(P-.35,P+.35,I);let Y=Ve(1.44,.08,C);Y=Ve(Y,.05,B),Y=Ve(Y,-1.45,te),c[O]=D,u[O]=W,h[O]=Y,D+=Math.sin(Y)*ee,W-=Math.cos(Y)*ee}for(let O=0;O<n;O+=1){const I=ir*O/ls,b=I/ir*cs,C=Math.min(cs-1,Math.floor(b)),B=b-C,te=Ve(h[C],h[C+1],B),Y=Ve(c[C],c[C+1],B),H=Ve(u[C],u[C+1],B),V=O*e+x;let oe,le;I<E?(oe=I/E*3,le=E/3):I<_?(oe=3+(I-E)/(_-E),le=_-E):I<S?(oe=4+(I-_)/(S-_)*3,le=(S-_)/3):I<P?(oe=7+(I-S)/(P-S)*2,le=(P-S)/2):(oe=9+(I-P)/.9,le=.9);const de=oe<3?Math.sin(oe/3*Math.PI):oe>4&&oe<7?Math.sin((oe-4)/3*Math.PI):0;oe+=(bn(w*.55,1.5,31)-.5)*.75*de;const Re=He(Math.floor(oe),0,t.length-1),Je=oe-Re,ve=t[Re],qe=w+(bn(I*1.7,Re*3.1,77)-.5)*.3;let ke=0;for(;ke<ve.push.length-1&&ve.joints[ke+1]<=qe;)ke+=1;const We=qe-ve.joints[ke],it=ve.joints[ke+1]-qe,dt=We+it,Xe=Math.min(We,it),ot=Math.min(Je,1-Je)*le,Xt=.24,At=(kr(w*2.6,I*2.6,2,9)-.5)*.12,It=Xt-Math.hypot(Math.max(Xt-Xe,0),Math.max(Xt-ot,0))+At,zt=He(It/.19,0,1),Ut=1-(1-zt)*(1-zt),q=kr(w*1.3+Re*7,I*1.3,4,21)-.5;let bt=ve.push[ke]+ve.tiltU[ke]*(We/dt-.5)+ve.tiltV[ke]*(Je-.5)+q*.24;ve.hollow[ke]&&(bt=-.85+q*.2);const Qe=Ve(ve.hollow[ke]?-.3:-.24,bt,Ut),tt=Math.cos(te),Se=Math.sin(te),lt=oa(w),Pe=w+F*H,Ge=lt+G*H;r[V*3]=F*Se,r[V*3+1]=tt,r[V*3+2]=G*Se,o[V]=te,i[V*3]=Pe+r[V*3]*Qe,i[V*3+1]=Y+tt*Qe,i[V*3+2]=Ge+r[V*3+2]*Qe;const N=Ve(.34,1,Ut)*(ve.hollow[ke]?.42:1)*(.86+q*.5);l.copy(ve.tone[ke]).multiplyScalar(N*Ve(.7,1,Ye(0,1.3,I))),s[V*3]=l.r,s[V*3+1]=l.g,s[V*3+2]=l.b}}const f=new Float32Array(e*n*3),d=new L,m=new L;for(let x=0;x<n;x+=1)for(let w=0;w<e;w+=1){const E=x*e+Math.max(0,w-1),_=x*e+Math.min(e-1,w+1),S=Math.max(0,x-1)*e+w,P=Math.min(n-1,x+1)*e+w;d.set(i[_*3]-i[E*3],i[_*3+1]-i[E*3+1],i[_*3+2]-i[E*3+2]),m.set(i[P*3]-i[S*3],i[P*3+1]-i[S*3+1],i[P*3+2]-i[S*3+2]),d.cross(m).normalize();const R=x*e+w;f[R*3]=d.x,f[R*3+1]=d.y,f[R*3+2]=d.z}const M=[],v=8,p=as/v;for(let x=0;x<v;x+=1){const w=p+1,E=new Float32Array(w*n*3),_=new Float32Array(w*n*3),S=new Float32Array(w*n*3),P=new Float32Array(w*n*2);for(let F=0;F<n;F+=1){const G=F*e+x*p;E.set(i.subarray(G*3,(G+w)*3),F*w*3),_.set(f.subarray(G*3,(G+w)*3),F*w*3),S.set(s.subarray(G*3,(G+w)*3),F*w*3);for(let D=0;D<w;D+=1)P[(F*w+D)*2]=(x*p+D)/as,P[(F*w+D)*2+1]=F/ls}const R=[];for(let F=0;F<ls;F+=1)for(let G=0;G<p;G+=1){const D=F*w+G;R.push(D,D+1,D+w,D+1,D+w+1,D+w)}const U=new Mt;U.setAttribute("position",new gn(E,3)),U.setAttribute("normal",new gn(_,3)),U.setAttribute("color",new gn(S,3)),U.setAttribute("uv",new gn(P,2)),U.setIndex(R),M.push(U)}const g=(x,w,E,_)=>{const S=He((w-En)/yo,0,1)*as,P=He(E/ir,0,1)*ls,R=Math.min(as-1,Math.floor(S)),U=Math.min(ls-1,Math.floor(P)),F=S-R,G=P-U,D=(U*e+R)*3,W=D+e*3;_.set(Ve(Ve(x[D],x[D+3],F),Ve(x[W],x[W+3],F),G),Ve(Ve(x[D+1],x[D+4],F),Ve(x[W+1],x[W+4],F),G),Ve(Ve(x[D+2],x[D+5],F),Ve(x[W+2],x[W+5],F),G))},y=x=>Math.atan2(-(oa(x+.05)-oa(x-.05))/.1,1);return{at(x,w,E){g(i,x,w,E.position),g(r,x,w,E.normal),E.normal.normalize()},up(x,w,E){const _=Math.round(He((x-En)/yo,0,1)*as),S=Math.round(He(w/ir,0,1)*ls),P=o[S*e+_],R=y(x);E.set(-Math.sin(R)*Math.cos(P),Math.sin(P),-Math.cos(R)*Math.cos(P))},along(x,w){const E=y(x);w.set(Math.cos(E),0,-Math.sin(E))},facing:y,geometry:M}}function il(t,e,n){const i=new Kx(t);return e&&(i.wrapS=Za,i.wrapT=Za),n&&(i.colorSpace=Qn),i.anisotropy=8,i}function rl(t){return t.getContext("2d")}function zu(t,e,n){const i=t.canvas2d(e,e),r=t.canvas2d(e,e),s=rl(i),o=rl(r),a=s.createImageData(e,e),l=o.createImageData(e,e),c=[0,0,0,0];for(let u=0;u<e;u+=1)for(let h=0;h<e;h+=1){const f=u*e+h;n(f,h,u,c),a.data[f*4]=He(c[0],0,1)*255,a.data[f*4+1]=He(c[1],0,1)*255,a.data[f*4+2]=He(c[2],0,1)*255,a.data[f*4+3]=255;const d=He(c[3],0,1)*255;l.data[f*4]=d,l.data[f*4+1]=d,l.data[f*4+2]=d,l.data[f*4+3]=255}return s.putImageData(a,0,0),o.putImageData(l,0,0),{map:il(i,!0,!0),bump:il(r,!0,!1)}}function gm(t){const n=ar(512,5,6,12),i=ar(512,64,3,29),r=ar(512,9,4,44),s=ar(512,40,2,71);return zu(t,512,(o,a,l,c)=>{const u=.62+(n[o]-.5)*.9+(i[o]-.5)*.55,h=Math.max(0,s[o]-.66)*3,f=He((r[o]-.6)*9,0,1)*(.55+i[o]*.7),d=He((r[o]-.68)*14,0,1)*He((n[o]-.45)*8,0,1),m=u-h*.5;c[0]=m+f*.24+d*.2,c[1]=m*.985+f*.27+d*.08,c[2]=m*.94+f*.18-d*.16,c[3]=.35+(n[o]-.5)*.8+(i[o]-.5)*.5-h*.6+f*.16})}function S1(t){const n=ar(256,5,5,91),i=ar(256,48,2,93);return zu(t,256,(r,s,o,a)=>{const l=.5+(n[r]-.5)*.9+(i[r]-.5)*.8,c=He((.42-n[r])*6,0,1);a[0]=.26*l+c*.1,a[1]=.36*l+c*.02,a[2]=.13*l+c*.02,a[3]=l})}function w1(t){const n=ar(256,6,5,131),i=ar(256,3,3,137);return zu(t,256,(r,s,o,a)=>{const c=.25+Math.abs(Math.sin(s/256*Math.PI*14+(i[r]-.5)*9))*.45+(n[r]-.5)*.6;a[0]=.5*c,a[1]=.42*c,a[2]=.33*c,a[3]=c})}function vm(t){const n=t.canvas2d(256,256),i=t.canvas2d(256,256),r=rl(n),s=rl(i);r.fillStyle="#1c2c14",r.fillRect(0,0,256,256),s.fillStyle="#000",s.fillRect(0,0,256,256);const o=Kn(5);for(let a=0;a<1500;a+=1){const l=o()*256,c=o()*256,u=6+o()*9,h=o()*Math.PI*2,f=a/1500,d=24+f*26+o()*9;for(const m of[-256,0,256])for(const M of[-256,0,256])if(!(l+m<-16||l+m>272||c+M<-16||c+M>272))for(const[v,p]of[[r,`hsl(${82+o()*26}, ${34+o()*16}%, ${d}%)`],[s,`rgb(${60+f*190}, ${60+f*190}, ${60+f*190})`]])v.fillStyle=p,v.beginPath(),v.ellipse(l+m,c+M,u,u*.42,h,0,Math.PI*2),v.fill()}return{map:il(n,!0,!0),bump:il(i,!0,!1)}}function H3(t){const n=ar(256,8,4,210);return zu(t,256,(i,r,s,o)=>{const a=s/256,l=Math.exp(-(((a-.3)/.05)**2))+.8*Math.exp(-(((a-.62)/.035)**2)),c=.5+.5*Math.sin(r/256*Math.PI*60+n[i]*5),u=.82+(n[i]-.5)*.4+c*.12,h=He(l,0,1)*.72;o[0]=.86*u*(1-h*.72),o[1]=.62*u*(1-h*.86),o[2]=.36*u*(1-h*.9),o[3]=.35+c*.4+n[i]*.2})}function G3(t){const e=t.canvas2d(128,128),n=rl(e),i=n.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.35,"rgba(255, 255, 255, 0.45)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),il(e,!1,!0)}const V3=new L(26,16,22),W3=`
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
  }`,X3=`
  uniform vec3 uTint;
  varying float vAlpha;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(uTint, vAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,q3=`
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
  }`,Y3=`
  uniform sampler2D uMap;
  varying vec4 vLook;
  void main() {
    float soft = texture2D(uMap, gl_PointCoord).a;
    float a = soft * soft * vLook.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vLook.rgb, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;class $3{constructor(e,n){this.kit=e,this.wall=n,this.group=new Lt,this.rain={uCentre:{value:new L},uBox:{value:V3},uTime:{value:0},uRain:{value:0},uTint:{value:new Ie(.75,.82,.88)}},this.motes=[],this.scale={value:600},this.lamps=[],this.ringAge=[],this.ringAt=[],this.nextRing=0,this.point={position:new L,normal:new L},this.size=new be;const i=e.quality==="low"?700:e.quality==="medium"?2600:5200,r=new Bw;r.setAttribute("position",new Oe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const s=new Float32Array(i*4);for(let c=0;c<s.length;c+=1)s[c]=Math.random();r.setAttribute("aDrop",new hr(s,4)),r.instanceCount=i,this.rainMesh=new wt(r,new vn({uniforms:this.rain,vertexShader:W3,fragmentShader:X3,transparent:!0,depthWrite:!1})),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,this.most=e.quality==="low"?240:620;const o=this.most+60;this.places=new Float32Array(o*3),this.looks=new Float32Array(o*4),this.sizes=new Float32Array(o);const a=new Mt;a.setAttribute("position",new gn(this.places,3)),a.setAttribute("aLook",new gn(this.looks,4)),a.setAttribute("aSize",new gn(this.sizes,1)),this.points=new gw(a,new vn({uniforms:{uMap:{value:G3(e)},uScale:this.scale},vertexShader:q3,fragmentShader:Y3,transparent:!0,depthWrite:!1,blending:lu})),this.points.frustumCulled=!1,this.rings=new kn(new um(.78,1,18).rotateX(-Math.PI/2),new Io({color:13623526,transparent:!0,opacity:.34,depthWrite:!1}),90),this.rings.frustumCulled=!1;const l=new et().makeScale(0,0,0);for(let c=0;c<90;c+=1)this.ringAge.push(9),this.ringAt.push(new et),this.rings.setMatrixAt(c,l);this.group.add(this.rainMesh,this.points,this.rings)}mote(e){if(this.motes.length>=this.most)return;const n=e.span??1;this.motes.push({x:e.x,y:e.y,z:e.z,vx:e.vx??0,vy:e.vy??0,vz:e.vz??0,life:n,span:n,size:e.size??.08,r:e.r??1,g:e.g??1,b:e.b??1,lift:e.lift??0})}lamp(e,n,i,r,s,o,a,l){this.lamps.length<60*8&&this.lamps.push(e,n,i,r,s,o,a,l)}puff(e,n,i,r,s){for(let o=0;o<i;o+=1)this.mote({x:e.x+(Math.random()-.5)*.7,y:e.y+(Math.random()-.5)*.7,z:e.z+(Math.random()-.5)*.7,vx:n.x*r+(Math.random()-.5)*r,vy:n.y*r+(Math.random()-.3)*r,vz:n.z*r+(Math.random()-.5)*r,span:.9+Math.random()*1.3,size:.05+Math.random()*.07,r:s.r*1.5,g:s.g*1.5,b:s.b*1.5,lift:.12})}update(e,n,i,r,s,o){if(this.rain.uTime.value=(this.rain.uTime.value+e)%600,this.rain.uRain.value=r,this.rain.uCentre.value.copy(n),this.rainMesh.visible=r>.01,r>.05&&Math.random()<r*e*70){const u=Math.max(-jn,Math.min(jn,i+(Math.random()-.5)*12)),h=Math.random()<.45,f=h?Et.lowerTop(u):Et.crest(u),d=h?Et.ledgeBack(u):Et.farEdge(u);this.wall.at(u,f+.15+Math.random()*(d-f-.3),this.point);const m=this.nextRing;this.nextRing=(m+1)%this.ringAge.length,this.ringAge[m]=0,this.ringAt[m].makeTranslation(this.point.position.x,this.point.position.y+.09,this.point.position.z)}const a=new et;for(let u=0;u<this.ringAge.length;u+=1){this.ringAge[u]+=e;const h=this.ringAge[u]/.45,f=h<1?.03+h*.14:0;a.copy(this.ringAt[u]).scale(new L(f,f,f)),this.rings.setMatrixAt(u,a)}this.rings.instanceMatrix.needsUpdate=!0,Math.random()<e*9*s*(1-r)&&this.mote({x:n.x+(Math.random()-.5)*11,y:n.y+(Math.random()-.4)*6,z:n.z+Math.random()*4,vx:.12+Math.random()*.2,vy:.04,vz:(Math.random()-.5)*.15,span:4+Math.random()*3,size:.02,r:1.3,g:1.1,b:.7}),Math.random()<e*7*o*(1-r)&&this.mote({x:n.x+(Math.random()-.5)*30,y:Math.max(.6,n.y+(Math.random()-.5)*8),z:n.z-7-Math.random()*10,vx:(Math.random()-.5)*.5,vy:.12+Math.random()*.2,vz:(Math.random()-.5)*.5,span:3.5+Math.random()*3,size:.085,r:2.4,g:2.6,b:.7}),this.kit.renderer.getDrawingBufferSize(this.size),this.scale.value=this.size.y*1.15;let l=0;for(let u=this.motes.length-1;u>=0;u-=1){const h=this.motes[u];h.life-=e,h.life<=0&&(this.motes[u]=this.motes[this.motes.length-1],this.motes.pop())}for(const u of this.motes){const h=1-Math.min(1,e*.8);u.vy+=u.lift*e,u.span<3&&(u.vx*=h,u.vy*=h,u.vz*=h),u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e;const f=u.life/u.span;this.places.set([u.x,u.y,u.z],l*3),this.looks.set([u.r,u.g,u.b,Math.min(1,(1-f)*6)*Math.min(1,f*2.5)*.75],l*4),this.sizes[l]=u.size*2,l+=1}for(let u=0;u<this.lamps.length;u+=8)this.places.set([this.lamps[u],this.lamps[u+1],this.lamps[u+2]],l*3),this.looks.set([this.lamps[u+4],this.lamps[u+5],this.lamps[u+6],this.lamps[u+7]],l*4),this.sizes[l]=this.lamps[u+3]*2,l+=1;this.lamps.length=0;const c=this.points.geometry;c.setDrawRange(0,l),c.getAttribute("position").needsUpdate=!0,c.getAttribute("aLook").needsUpdate=!0,c.getAttribute("aSize").needsUpdate=!0}clear(){this.motes.length=0,this.lamps.length=0}}const Vd=196,K3=[0,2,4,7,9],Yt=t=>{const e=Math.floor(t/5);return Vd*Math.pow(2,e+K3[(t%5+5)%5]/12)},Yh=[[-12,7,11,14],[-15,4,9,12],[-8,4,7,14],[-7,5,9,12]];function Z3(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=Math.floor(e.sampleRate*2.4),s=e.createBuffer(2,r,e.sampleRate);for(let I=0;I<2;I+=1){const b=s.getChannelData(I);for(let C=0;C<r;C+=1)b[C]=(Math.random()*2-1)*Math.pow(1-C/r,3.4)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.42,a.connect(o),o.connect(n);const l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),c=l.getChannelData(0);for(let I=0;I<c.length;I+=1)c[I]=Math.random()*2-1;const u=(I,b,C)=>{const B=e.createBufferSource();B.buffer=l,B.loop=!0,B.playbackRate.value=.8+Math.random()*.4;const te=e.createBiquadFilter();te.type=I,te.frequency.value=b,te.Q.value=C;const Y=e.createGain();return Y.gain.value=0,B.connect(te),te.connect(Y),Y.connect(i),B.start(),{gain:Y,filter:te}},h=u("lowpass",380,.4),f=u("bandpass",2600,.5),d=u("highpass",2400,.3),m=u("bandpass",620,.6),M=u("bandpass",1500,1.1),v=e.createGain();v.gain.value=0,v.connect(i);for(const[I,b]of[[4300,17],[4720,21]]){const C=e.createOscillator();C.frequency.value=I;const B=e.createGain();B.gain.value=.5;const te=e.createOscillator();te.type="square",te.frequency.value=b;const Y=e.createGain();Y.gain.value=.5,te.connect(Y),Y.connect(B.gain),C.connect(B),B.connect(v),C.start(),te.start()}const p=e.createGain();p.gain.value=0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=720,p.connect(g),g.connect(i);const y=[168,187].map(I=>{const b=e.createOscillator();return b.type="sawtooth",b.frequency.value=I,b.connect(p),b.start(),b}),x=e.createGain();x.gain.value=0;const w=e.createBiquadFilter();w.type="lowpass",w.frequency.value=620,x.connect(w),w.connect(i),w.connect(a);const E=Yh[0].map((I,b)=>{const C=e.createOscillator();C.type=b===0?"sine":"triangle",C.frequency.value=Vd*Math.pow(2,I/12),C.detune.value=(b-1.5)*5;const B=e.createGain();return B.gain.value=b===0?.42:.2,C.connect(B),B.connect(x),C.start(),C}),_=(I,b,C,B,te={})=>{const Y=e.createOscillator();Y.type=te.type??"sine",Y.frequency.setValueAtTime(I,b),te.to&&Y.frequency.exponentialRampToValueAtTime(te.to,b+(te.glide??C));const H=e.createGain();H.gain.setValueAtTime(1e-4,b),H.gain.exponentialRampToValueAtTime(Math.max(2e-4,B),b+(te.attack??.006)),H.gain.exponentialRampToValueAtTime(1e-4,b+C);const V=e.createStereoPanner();V.pan.value=Math.max(-1,Math.min(1,te.side??0)),Y.connect(H),H.connect(V),V.connect(i);const oe=e.createGain();oe.gain.value=te.echo??.6,V.connect(oe),oe.connect(a),Y.start(b),Y.stop(b+C+.05)},S=(I,b,C,B=0)=>{_(I,b,1.5,C,{side:B,echo:.9}),_(I*2.76,b,.28,C*.22,{side:B,echo:.5})},P=(I,b,C,B,te)=>{const Y=e.createBufferSource();Y.buffer=l;const H=e.createBiquadFilter();H.type="bandpass",H.Q.value=1.1,H.frequency.setValueAtTime(C,I),H.frequency.exponentialRampToValueAtTime(B,I+b);const V=e.createGain();V.gain.setValueAtTime(1e-4,I),V.gain.exponentialRampToValueAtTime(te,I+b*.3),V.gain.exponentialRampToValueAtTime(1e-4,I+b),Y.connect(H),H.connect(V),V.connect(i),V.connect(a),Y.start(I,Math.random()*2,b+.1)},R=I=>{const b=Math.random()*1.8-.9,C=2300+Math.random()*1900,B=Math.floor(Math.random()*3),te=B===0?2:3+Math.floor(Math.random()*5),Y=.008+Math.random()*.018;for(let H=0;H<te;H+=1){const V=I+H*(B===1?.09:.2)+Math.random()*.02,oe=C*(B===2?1+.13*(H%3):1-H*.03);_(oe,V,B===0?.24:.09,Y,{to:oe*(B===0?.76:1.22),side:b,echo:1.3,attack:.012})}};let U=0,F=9,G=1.5,D=4,W=0,ee=0,O=6;return{update(I,b){if(e.state!=="running")return;const C=e.currentTime;U+=I;const B=.5+.3*Math.sin(U*.31)+.2*Math.sin(U*.83+1),te=(Y,H,V=.4)=>Y.gain.setTargetAtTime(H,C,V);if(te(h.gain,.05+.07*B*(.5+b.wind)),h.filter.frequency.setTargetAtTime(260+260*B,C,.6),te(f.gain,.006+.012*B*(.4+b.wind)),te(d.gain,b.rain*.052),te(m.gain,b.rain*.14),te(M.gain,Math.min(1,b.speed)*.014,.12),te(v,Math.max(0,b.night-.15)*.0065,1.5),te(p,b.bees*.011,.5),y.forEach((Y,H)=>Y.frequency.setTargetAtTime((H?187:168)*(1+.07*Math.sin(U*(2.3+H))+.04*Math.sin(U*5.7)),C,.1)),te(x,.03+b.green*.025,2),w.frequency.setTargetAtTime(420+520*(1-b.night)*(1-b.rain*.5),C,2),G-=I*(1-b.rain*.92)*(1-Math.min(1,b.night*1.3)),G<=0&&(R(C+.02),G=.7+Math.random()*4.5),F-=I*b.night,F<=0){F=9+Math.random()*8;const Y=Math.random()*1.6-.8;[0,.62,.86,1.06].forEach((H,V)=>_(392,C+H,V===3?.8:V===0?.42:.17,.016,{to:372,side:Y,echo:1.6,attack:.05}))}W-=I,W<=0&&(W=15,ee=(ee+1)%Yh.length,E.forEach((Y,H)=>Y.frequency.setTargetAtTime(Vd*Math.pow(2,Yh[ee][H]/12),C,1.6))),D-=I,D<=0&&(O=Math.max(3,Math.min(12,O+Math.round((Math.random()-.5)*4))),S(Yt(O),C+.02,.028,Math.random()*.8-.4),Math.random()<.4&&S(Yt(O+2),C+.42,.018,Math.random()*.8-.4),D=2.6+Math.random()*5*(1.2-Math.min(.7,b.green*1.4)))},play(I){const b=e.currentTime+.01;if(I==="grow")P(b,.95,500,2600,.07),_(98,b,1,.1,{to:147,attack:.12,echo:.3}),[5,7,9].forEach((C,B)=>S(Yt(C),b+.08+B*.09,.034));else if(I==="dry")P(b,.5,700,1500,.035),S(Yt(4),b+.04,.03);else if(I==="bud")_(Yt(9),b,.22,.028,{to:Yt(10),glide:.1});else if(I==="join")_(420,b,.28,.12,{to:980,glide:.14}),[2,5,7,9,12].forEach((C,B)=>S(Yt(C),b+.16+B*.13,.055,(B-2)*.2)),P(b+.2,1.6,700,3200,.03);else if(I==="find")[10,12,14].forEach((C,B)=>{S(Yt(C),b+B*.11,.04),_(Yt(C)*3,b+B*.11,.7,.005,{echo:1.4})});else if(I==="wake")_(300,b,.34,.05,{to:470,glide:.25,attack:.05}),_(360,b+.38,.4,.045,{to:620,glide:.2,attack:.05});else if(I==="tuck")[7,5,4,2].forEach((C,B)=>S(Yt(C),b+B*.17,.045)),P(b,1.1,1400,500,.03);else if(I==="shelter")P(b,.42,900,2400,.045),_(Yt(4),b,.5,.03,{to:Yt(5),glide:.18,attack:.03});else if(I==="seed")[11,13].forEach((C,B)=>S(Yt(C),b+B*.07,.036,.2));else if(I==="plant")_(150,b,.24,.13,{to:82,glide:.12,echo:.3}),P(b,.35,420,900,.05),[4,7].forEach((C,B)=>S(Yt(C),b+.16+B*.12,.04));else if(I==="sprout")[2,4,7,9,11].forEach((C,B)=>S(Yt(C),b+B*.15,.036,(B-2)*.25));else if(I==="aim")[5,7,9,12,14].forEach((C,B)=>{S(Yt(C),b+B*.09,.044,(B-2)*.2),S(Yt(C-5),b+B*.09,.02)});else if(I==="light")_(Yt(12),b,1.1,.026,{to:Yt(14),glide:.3,attack:.04,echo:1.3});else if(I==="door")[9,12].forEach((C,B)=>S(Yt(C),b+B*.14,.04,B*.4-.2));else if(I==="wren")for(let C=0;C<22;C+=1){const B=4200+900*Math.sin(C*1.9)+(C>9&&C<17?700:0);_(B,b+C*.062,.05,.011,{to:B*(C%2?1.18:.86),side:-.35,echo:.9,attack:.006})}else I==="dusk"?[0,4,7,9].forEach((C,B)=>S(Yt(C),b+B*.42,.055)):[5,7,10].forEach((C,B)=>S(Yt(C),b+B*.3,.045))},bloom(I){if(e.state!=="running")return;const b=8+[0,2,4,1,3,6,5][I%7];S(Yt(b),e.currentTime+.01,.026,Math.sin(I*1.7)*.6)},drip(I,b){if(e.state!=="running")return;const C=.13/(1+I*I*.09);if(C<.003)return;const B=760+Math.random()*520;_(B,e.currentTime+.01,.16,C,{to:B*1.75,glide:.07,side:b,echo:1.2,attack:.003})}}}const $s={position:new L,normal:new L},Gg=new L,Vg=new L,sc=new L,$h=new L,Wg=new et,Kh=new rn;function Ms(t,e,n,i,r,s,o=1){e.at(n,i,$s),e.along(n,Gg),e.up(n,i,Vg),sc.copy(Gg).multiplyScalar(Math.cos(r)).addScaledVector(Vg,Math.sin(r)),$h.crossVectors($s.normal,sc).normalize(),sc.crossVectors($h,$s.normal).normalize(),Wg.makeBasis($h,$s.normal,sc),Kh.setFromRotationMatrix(Wg),t.position.copy($s.position).addScaledVector($s.normal,s),o>=1?t.quaternion.copy(Kh):t.quaternion.slerp(Kh,o)}const J3=2.6;function E1(t){const i=[],r=[],s=[];for(let a=0;a<=92;a+=1){const l=a/92,c=l*J3*Math.PI*2,u=Math.exp((l-1)*2.15),h=.2*u,f=.155*u;for(let d=0;d<=16;d+=1){const m=d/16*Math.PI*2,M=h+Math.cos(m)*f;if(i.push(Math.sin(m)*f*1.12+(1-u)*t,Math.cos(c)*M,Math.sin(c)*M),r.push(l*6,d/16),a<92&&d<16){const v=a*17+d;s.push(v,v+1,v+16+1,v+1,v+16+2,v+16+1)}}}const o=new Mt;return o.setAttribute("position",new Oe(i,3)),o.setAttribute("uv",new Oe(r,2)),o.setIndex(s),o.computeVertexNormals(),o}class Q3{constructor(e,n){this.wall=n,this.group=new Lt,this.u=0,this.v=0,this.mood="asleep",this.shelter=0,this.out=0,this.heading=0,this.speed=0,this.stretch=0,this.ride=0,this.stalks=[],this.head=new Lt;const i=gm(e);i.map.repeat.set(2,2),i.bump.repeat.set(2,2);const r=new tl({map:i.map,bumpMap:i.bump,bumpScale:.5,color:16769204,roughness:.38,clearcoat:.5,clearcoatRoughness:.35}),s=new nn(1,28,16),o=s.getAttribute("position");for(let u=0;u<o.count;u+=1){const h=o.getZ(u),f=o.getY(u),d=h<0?1-.62*h*h:1-.32*h*h,m=Math.max(0,h-.35);o.setXYZ(u,o.getX(u)*.115*d*(f<-.2?1.25:1),Math.max(-.02,f*.09*d+.05)+m*m*.22,h*.44)}s.computeVertexNormals(),this.foot=new wt(s,r),this.foot.castShadow=!0,this.footRest=new Float32Array(o.array),this.group.add(this.foot);const a=new ln({map:i.map,color:2760987,roughness:.15});for(const[u,h,f,d]of[[-.045,.2,.0085,-.28],[.045,.2,.0085,.28],[-.035,.07,.006,-.5],[.035,.07,.006,.5]]){const m=new Lt,M=new wt(new gr(f*.75,f*1.7,h,8).translate(0,h/2,0),r);M.castShadow=!0,m.add(M);const v=new wt(new nn(h>.1?.018:.009,10,8),h>.1?a:r);v.position.y=h,m.add(v),m.position.set(u,h>.1?.03:-.02,h>.1?0:.05),m.rotation.set(h>.1?.42:1.35,0,-d),this.stalks.push(m),this.head.add(m)}this.group.add(this.head);const l=H3(e),c=new wt(E1(.19),new tl({map:l.map,bumpMap:l.bump,bumpScale:1.4,roughness:.34,clearcoat:.7,clearcoatRoughness:.25,side:Vt}));c.castShadow=!0,c.receiveShadow=!0,c.rotation.set(2.5,0,.16),this.shell=new Lt,this.shell.add(c),this.shell.position.set(-.045,.31,-.07),this.group.add(this.shell),this.group.scale.setScalar(1.35)}reset(e,n){this.u=e,this.v=n,this.mood="asleep",this.heading=.4,this.speed=0,this.out=0,this.shelter=0,this.pose(0,1)}settle(e,n){this.ride+=(e.heightAt(this.u,this.v)*.85-this.ride)*St(4,n)}get gliding(){return this.speed>.15&&this.out>.4}distance(e,n){return Math.hypot(this.u-e,this.v-n)}update(e){const{dt:n}=e,i=this.distance(e.playerU,e.playerV),r=Math.hypot(mt.u-this.u,mt.v-this.v);let s=this.u,o=this.v,a=.1,l=0,c=1;if(this.mood==="asleep")c=0;else if(this.mood==="abed")c=.08;else if(e.sheltering&&i<2.4)this.mood="tucked",s=e.playerU,o=e.playerV,a=.62,l=1.3,c=.62;else if(e.need==="night"||e.evening)this.mood="roaming",s=mt.u,o=mt.v,a=.12,l=1.15,r<.2&&(this.mood="abed");else if(e.need!==null&&e.shade){s=e.shade.u+.35,o=e.shade.v-.15,a=.3,l=1.25;const v=Math.hypot(s-this.u,o-this.v)<.45;this.mood=v?"shaded":"roaming",c=v?.4:.8}else e.need!==null?(this.mood="hiding",c=.06):(this.mood="roaming",e.lead&&i<5?(s=e.lead.u,o=e.lead.v,a=.7,l=.8):i>1.25&&(s=e.playerU,o=e.playerV,a=1.2,l=i<9?1:.6));const u=s-this.u,h=o-this.v,f=Math.hypot(u,h),d=Ve(.42,1,He(e.field.coverAt(this.u,this.v)*1.3,0,1)),m=f>a&&this.out>.5?l*d:0;if(this.speed+=(m-this.speed)*St(2.2,n),f>a){let v=Math.atan2(h,u)+(bn(e.time*.4,0,3)-.5)*.7-this.heading;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;this.heading+=v*St(1.8,n)}const M=f>a*.8?this.speed:this.speed*.2;this.u=He(this.u+Math.cos(this.heading)*M*n,-jn,jn),this.v=He(this.v+Math.sin(this.heading)*M*n,.7,Et.farEdge(this.u)-.3),this.out+=(c-this.out)*St(c>this.out?1.5:3,n),this.settle(e.field,n),this.stretch=(this.stretch+this.speed*n*5)%(Math.PI*200),this.pose(e.time,St(6,n))}rest(e,n){const i=this.mood==="asleep"||this.mood==="abed"?.06:.85;this.out+=(i-this.out)*St(1,e),this.speed=0,this.pose(n,1)}pose(e,n){Ms(this.group,this.wall,this.u,this.v,this.heading,.07+this.ride,n);const i=this.foot.geometry.getAttribute("position"),r=Ve(.42,1,this.out),s=.03*Math.min(1,this.speed*2);for(let o=0;o<i.count;o+=1){const a=this.footRest[o*3+2],l=1+Math.sin(a*26-this.stretch)*s;i.setXYZ(o,this.footRest[o*3]*Ve(.8,1,this.out),this.footRest[o*3+1]*l*Ve(.7,1,this.out),a*r*(1+Math.sin(this.stretch*.5)*s*1.4))}i.needsUpdate=!0,this.head.position.set(0,.125*Ve(.6,1,this.out),.4*r),this.head.scale.setScalar(Math.max(.001,He((this.out-.12)*1.6,0,1)));for(let o=0;o<this.stalks.length;o+=1){const a=o<2;this.stalks[o].rotation.x=(a?.42:1.35)+Math.sin(e*1.3+o*2)*.14,this.stalks[o].scale.y=1+Math.sin(e*.9+o*1.7)*.08}this.shell.position.y=Ve(.24,.31,this.out)+Math.sin(this.stretch)*.006,this.shell.rotation.z=Math.sin(this.stretch*.5)*.05,this.shell.rotation.x=Math.sin(e*.8)*.02}}const oc=(t,e=28)=>new Fu(t.map(([n,i])=>new be(n,i)),e);class j3{constructor(e,n){this.wall=n,this.group=new Lt,this.all=[],this.stock=[];const i=gm(e),r=vm(e),s=(_,S,P=0)=>new ln({map:i.map,bumpMap:i.bump,bumpScale:1,color:_,roughness:S,metalness:P,side:Vt}),o=(_,S)=>{const P=new wt(_,S);return P.castShadow=!0,P.receiveShadow=!0,P},a=(_,S,P,R,U,...F)=>{const G=new Lt;G.add(...F),G.scale.setScalar(U),G.visible=!1,this.group.add(G),this.stock.push({name:_,line:S,u:P,v:R,found:!1,age:0,object:G})},l=o(E1(0).scale(.45,1,1).rotateZ(Math.PI/2),s(13285268,.8));a("Ammonite","An ammonite. This stone was sea floor once.",-11.8,Et.crest(-11.8)-1.1,1.25,l);const c=o(oc([[0,0],[.09,.03],[.12,.12],[.1,.24],[.03,.31],[0,.34]]),s(12880453,.4)),u=o(oc([[.02,0],[.11,.02],[.145,.08],[.12,.13],[.1,.13]]),new ln({map:r.map,bumpMap:r.bump,bumpScale:4,color:13674616,roughness:.9,side:Vt}));u.position.y=-.03;const h=new Lt;h.add(c,u),h.rotation.set(1.35,.3,.2),h.position.y=.13,a("Acorn","An acorn a jay hid and forgot.",-14.4,Et.crest(-14.4)+1.5,1.2,h);const f=new Ns(.22,1,10,24).rotateX(-Math.PI/2),d=f.getAttribute("position");for(let _=0;_<d.count;_+=1){const S=d.getZ(_)+.5,P=d.getX(_),R=Math.sin(Math.min(1,S*1.15+.06)*Math.PI)**.6;d.setXYZ(_,P*R+.09*S*S,.03+.22*(S-.45)**2+Math.abs(P)*.5,d.getZ(_)+Math.abs(P)*.5)}f.computeVertexNormals();const m=o(f,s(8366560,.55)),M=o(new gr(.006,.012,1.15,6).rotateX(Math.PI/2).translate(.02,.05,0),s(16051416,.5));a("Feather","A jay's feather, blue at the edge.",.9,Et.crest(.9)+1.3,.95,m,M);const v=o(new nn(.2,28,14,0,Math.PI*2,0,Math.PI*.52),s(10476768,.45));v.rotation.x=2.5,v.scale.set(1,1.2,1),v.position.y=.17,a("Eggshell","Half a thrush's egg. Whoever was in it has flown.",6.1,Et.lowerTop(6.1)+.55,1.15,v);const p=o(oc([[0,.03],[.07,.03],[.17,.035],[.2,.07],[.23,.06],[.235,.02],[.2,0],[0,0]]),s(15777378,.32,.85)),g=[[-.05,-.05],[.05,-.05],[-.05,.05],[.05,.05]].map(([_,S])=>{const P=o(new gr(.02,.02,.012,10),s(2760724,1));return P.position.set(_,.036,S),P});a("Brass button","A brass button from somebody's good coat.",-8.7,Et.lowerTop(-8.7)+.9,1.15,p,...g);const y=o(oc([[.15,0],[.165,.02],[.145,.04],[.13,.2],[.1,.29],[.04,.32],[0,.325]]),s(14673646,.28,.9));y.rotation.z=.5,y.position.y=.05,a("Thimble","A thimble. A wren has been using it as a bath.",13.2,Et.lowerTop(13.2)+.7,1.2,y);const x=o(new nn(.17,28,20),new tl({map:r.map,color:10481880,roughness:.04,clearcoat:1,envMapIntensity:3,emissive:3116920,emissiveIntensity:.4}));x.position.y=.16,a("Marble","A green glass marble, warm from the sun.",9.7,1.55,1.1,x);const w=[[0,.24,0],[0,.24,Math.PI/3],[0,.24,-Math.PI/3]].map(([,_,S])=>{const P=o(new Is(.03,.02,_*2),s(3814443,1));return P.rotation.y=S,P}),E=o(new hm(.27,.014,6,40).rotateX(Math.PI/2),s(3814443,1));a("Mason's mark","A mason's mark. Somebody was proud of this stone.",14.6,Et.crest(14.6)-1,.8,...w,E)}lay(e,n){const i=this.stock.map(r=>({find:r,key:e()})).sort((r,s)=>r.key-s.key);this.all=[],i.forEach(({find:r},s)=>{r.found=!1,r.age=0,r.object.visible=s<n,!(s>=n)&&(Math.hypot(r.u-mt.u,r.v-mt.v)<1&&(r.u+=1.4),Ms(r.object,this.wall,r.u,r.v,e()*1.2+.4,.05),this.all.push(r))})}nearest(e,n){let i=null,r=1/0;for(const s of this.all){const o=Math.hypot(s.u-e,s.v-n);!s.found&&o<r&&(r=o,i=s)}return i}update(e){for(const n of this.all)n.found&&(n.age+=e,Ms(n.object,this.wall,n.u,n.v,.8+.5*Math.exp(-n.age*1.5)*Math.sin(n.age*5),.05+.27*(1-Math.exp(-n.age*1.8))))}}const eb=1.35,tb=1.7;class nb{constructor(e,n){this.wall=e,this.air=n,this.group=new Lt,this.all=[],this.wait=0,this.carried=new _g(14411882,0,7,1.6),this.porch=new _g(16765562,0,8,1.5),this.goal=new L,this.point={position:new L,normal:new L},this.onCaught=()=>{},this.onDoor=()=>{},this.wall.at(mt.u,mt.v,this.point),this.porch.position.copy(this.point.position).addScaledVector(this.point.normal,1.5),this.group.add(this.carried,this.porch)}clear(){this.all.length=0,this.wait=0,this.carried.intensity=0,this.porch.intensity=0}count(e){let n=0;for(const i of this.all)i.where===e&&(n+=1);return n}nearest(e,n){let i=null;for(const r of this.all){if(r.where!=="wild")continue;const s=Math.hypot(r.u-e,r.v-n);(!i||s<i.distance)&&(i={fly:r,distance:s})}return i}wake(e){const n=e.perches().filter(s=>Math.hypot(s.u-e.u,s.v-e.v)>3.2&&Math.hypot(s.u-mt.u,s.v-mt.v)>2.4&&this.all.every(o=>Math.hypot(o.u-s.u,o.v-s.v)>1.9)).sort((s,o)=>Math.hypot(s.u-e.u,s.v-e.v)-Math.hypot(o.u-e.u,o.v-e.v));if(n.length===0)return;const{u:i,v:r}=n[0];this.wall.at(i,r,this.point),this.all.push({u:i,v:r,at:this.point.position.clone().addScaledVector(this.point.normal,.4),seed:Math.random()*40,where:"wild",age:0,place:0})}update(e){const{dt:n,time:i}=e;this.wait-=n,this.wait<=0&&this.all.length<e.most&&(this.wait=3.2,this.wake(e));const r=Math.hypot(e.u-mt.u,e.v-mt.v)<tb;let s=0;for(const o of this.all){o.age+=n;const a=o.seed;if(o.where==="wild")this.wall.at(o.u+Math.sin(i*.5+a)*.5,o.v+Math.sin(i*.37+a*2)*.35,this.point),this.goal.copy(this.point.position).addScaledVector(this.point.normal,.75+.2*Math.sin(i*.8+a)),this.goal.y+=.25,o.at.lerp(this.goal,St(1.6,n)),e.playing&&o.age>.8&&Math.hypot(o.u-e.u,o.v-e.v)<eb&&(o.where="riding",o.age=0,this.onCaught(o.at,this.count("riding")));else if(o.where==="riding"){const h=i*1.1+s*2.4+a;this.goal.copy(e.stand).addScaledVector(e.normal,.95+.14*Math.sin(i*1.7+a)),this.goal.x+=Math.cos(h)*.46,this.goal.y+=.3+Math.sin(h*1.3)*.16,this.goal.z+=Math.sin(h)*.3,o.at.lerp(this.goal,St(5,n)),s+=1,e.playing&&r&&o.age>.6+s*.35&&(o.where="door",o.age=0,o.place=this.count("door")-1,this.onDoor(o.at,o.place+1))}else{const f=Math.ceil(o.place/2)*(o.place%2===0?1:-1)*.42;this.wall.at(mt.u+Math.sin(f)*1.15,mt.v+Math.cos(f)*.95,this.point),this.goal.copy(this.point.position).addScaledVector(this.point.normal,.42+.06*Math.sin(i*1.2+a)),this.goal.y+=.05*Math.sin(i*.9+a),o.at.lerp(this.goal,St(2.4,n))}const l=o.where==="wild"?.55+.45*Math.max(0,Math.sin(i*2.1+a)):.82+.18*Math.sin(i*2.1+a),c=Math.min(1,o.age*1.5+(o.where==="wild"?0:1)),u=o.where==="door"?1:0;this.air.lamp(o.at.x,o.at.y,o.at.z,.62,1.5+u*.5,1.7-u*.2,.42,.55*l*c),this.air.lamp(o.at.x,o.at.y,o.at.z,.16,3.2,3.2,1.6,l*c)}this.carried.position.copy(e.stand).addScaledVector(e.normal,1.1),this.carried.intensity+=(Math.min(5,s)*1.5-this.carried.intensity)*St(3,n),this.porch.intensity+=(Math.min(6,this.count("door"))*1-this.porch.intensity)*St(2,n)}}const ac=560,Xg=[16777215,16767466,16773288,14275327,16759241,13626111];function ib(){const t=[],e=[],n=[],i=[],r=(l,c,u,h)=>{for(let f=0;f<3;f+=1)t.push(...l[f]),i.push(l[f][0]*2,.9,l[f][2]*2),e.push(...h>0?[c[f],c[f],c[f]]:[.36,.5,.16]),n.push(u[f],h)};for(const l of[0,2.1,4.2]){const c=Math.cos(l)*.03,u=Math.sin(l)*.03;r([[c,0,u],[-c,0,-u],[0,1,0]],[1,1,1],[0,0,0],0)}for(const l of[.4,3.4])r([[0,.3,0],[Math.cos(l)*.2,.5,Math.sin(l)*.2],[Math.cos(l+.5)*.12,.44,Math.sin(l+.5)*.12]],[1,1,1],[0,0,0],0);for(let l=0;l<6;l+=1){const c=l/6*Math.PI*2,u=(M,v,p)=>[Math.cos(c+M)*v,1+p,Math.sin(c+M)*v],h=u(0,.03,0),f=u(-.42,.3,.05),d=u(.42,.3,.05),m=u(0,.5,0);r([h,d,f],[.72,.95,.95],[0,.3,.3],1),r([f,d,m],[.95,.95,1.05],[.3,.3,.5],1)}const s=new Mt,a=new Rs(.085,1).scale(1,.7,1).translate(0,1.03,0).getAttribute("position");for(let l=0;l<a.count;l+=1)t.push(a.getX(l),a.getY(l),a.getZ(l)),i.push(0,1,0),e.push(1,.72,.16),n.push(0,0);return s.setAttribute("position",new Oe(t,3)),s.setAttribute("normal",new Oe(i,3)),s.setAttribute("color",new Oe(e,3)),s.setAttribute("aFold",new Oe(n,2)),s}class rb{constructor(e,n){this.wall=e,this.all=[],this.rand=Kn(17),this.point={position:new L,normal:new L},this.onOpen=()=>{};const i=ib();this.state=new hr(new Float32Array(ac*2),2),this.state.setUsage(zx),this.hue=new hr(new Float32Array(ac*3),3),i.setAttribute("aState",this.state),i.setAttribute("aHue",this.hue);const r=new ki({vertexColors:!0,side:Vt,emissive:16777215,emissiveIntensity:0});r.onBeforeCompile=s=>{s.uniforms.uTime=n.time,s.uniforms.uWind=n.wind,s.vertexShader=`attribute vec2 aFold;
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
diffuseColor.rgb *= vHue;`)},this.mesh=new kn(i,r,ac),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}clear(){this.all.length=0,this.mesh.count=0}get opened(){let e=0;for(const n of this.all)n.opening&&(e+=1);return e}clearOf(e,n,i){for(const r of this.all)if(Math.abs(r.u-e)<i&&Math.hypot(r.u-e,r.v-n)<i)return!1;return this.all.length<ac}plant(e,n,i){if(!this.clearOf(e,n,.2))return!1;const r=this.all.length;this.wall.at(e,n,this.point);const s=this.point.normal.clone();s.y+=.55,s.x+=(this.rand()-.5)*.5,s.z+=(this.rand()-.5)*.3,s.normalize();const o=new rn().setFromUnitVectors(new L(0,1,0),s).multiply(new rn().setFromAxisAngle(new L(0,1,0),this.rand()*6.3)),a=.24+this.rand()*.12;this.mesh.setMatrixAt(r,new et().compose(this.point.position.clone().addScaledVector(this.point.normal,.16),o,new L(a,a,a))),this.mesh.instanceMatrix.needsUpdate=!0;const l=new Ie(Xg[(i+Math.floor(this.rand()*2.6))%Xg.length]);this.hue.setXYZ(r,l.r,l.g,l.b),this.hue.needsUpdate=!0;const c=this.point.position.clone().addScaledVector(this.point.normal,.16).addScaledVector(s,a);return this.all.push({u:e,v:n,grown:0,open:0,wait:0,opening:!1,at:c,visited:!1}),this.mesh.count=this.all.length,!0}update(e,n,i,r){const s=n>.25;for(let o=0;o<this.all.length;o+=1){const a=this.all[o];a.grown+=(1-a.grown)*sb(e),!a.opening&&s&&(a.wait<=0&&(a.wait=.25+Math.min(9,Math.hypot(a.u-i,a.v-r)*.45)+this.rand()*.7),a.wait-=e,a.wait<=0&&a.grown>.5&&(a.opening=!0,this.wall.at(a.u,a.v,this.point),this.onOpen(o,this.point.position))),a.opening&&(a.open=Math.min(1,a.open+e*.9));const l=a.open,c=l*l*(3-2*l)+Math.sin(l*Math.PI)*.22;this.state.setXY(o,a.grown,c)}this.all.length&&(this.state.needsUpdate=!0)}}const sb=t=>1-Math.exp(-3*t);function T1(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<t.length;++u){const h=t[u];let f=0,d=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==t[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(n)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(n){let u=0;const h=[];for(let f=0;f<t.length;++f){const d=t[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=t[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=qg(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let M=0;M<o[u].length;++M)d.push(o[u][M][f]);const m=qg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function qg(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const u=t[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*n}const o=new e(s),a=new gn(o,n,i);let l=0;for(let c=0;c<t.length;++c){const u=t[c];if(u.isInterleavedBufferAttribute){const h=l/n;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<n;m++){const M=u.getComponent(f,m);a.setComponent(f+h,m,M)}}else o.set(u.array,l);l+=u.count*n}return r!==void 0&&(a.gpuType=r),a}const ob=`
  vec4 threeSides(sampler2D from, vec3 at) {
    vec3 share = pow(abs(normalize(vSide)), vec3(5.0));
    share /= share.x + share.y + share.z;
    return texture2D(from, at.xy) * share.z + texture2D(from, at.zy + 0.37) * share.x + texture2D(from, at.xz + 0.61) * share.y;
  }`,ab=`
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
  }`,A1=`
uniform vec4 uPulse;
float wave(vec2 place) {
  vec2 from = place * vec2(${yo.toFixed(1)}, ${ir.toFixed(1)}) - uPulse.xy;
  float off = (length(from) - uPulse.z) / (0.28 + uPulse.z * 0.1);
  return exp(-off * off) * uPulse.w;
}`;function lb(t,e,n){const i=gm(t),r=new ln({map:i.map,bumpMap:i.bump,bumpScale:2.6,roughness:.94,metalness:0,vertexColors:!0});r.onBeforeCompile=o=>{o.uniforms.uField=n.field,o.uniforms.uWet=n.wet,o.uniforms.uPulse=n.pulse,o.uniforms.uPulseTint=n.pulseTint,o.vertexShader=`uniform sampler2D uField;
varying vec2 vPlace;
varying vec3 vSolid;
varying vec3 vSide;
${o.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vPlace = uv;
      vSolid = position * 0.238;
      vSide = normal;
      vec4 growth = texture2D(uField, uv);
      transformed += objectNormal * smoothstep(0.25, 0.9, growth.r) * (0.05 + 0.13 * growth.g);`),o.fragmentShader=`${A1}
uniform vec3 uPulseTint;
uniform sampler2D uField;
uniform float uWet;
varying vec2 vPlace;
varying vec3 vSolid;
varying vec3 vSide;
float mossy;
float damp;
${ob}
${o.fragmentShader}`.replace("#include <map_fragment>","diffuseColor.rgb *= threeSides(map, vSolid).rgb * 1.25;").replace("#include <bumpmap_pars_fragment>",ab).replace("#include <color_fragment>",`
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
      roughnessFactor = mix(mix(roughnessFactor, 0.2, damp), 0.95, mossy);`).replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance += uPulseTint * wave(vPlace) * (0.05 + 0.34 * mossy);`)};const s=new Lt;for(const o of e.geometry){const a=new wt(o,r);a.castShadow=!0,a.receiveShadow=!0,s.add(a)}return s}function b1(t,e){const n=[],i=[],r=[],s=(a,l,c,u,h,f,d,m)=>{n.push(a,l,c);const M=Math.hypot(u*.55,1,h*.55);i.push(u*.55/M,1/M,h*.55/M),r.push(f,d,m)};for(let a=0;a<t;a+=1){const l=a%2===0,c=a/t*Math.PI*2,u=Math.cos(c),h=Math.sin(c),f=l?.42:.95,d=l?e:e*.62,m=.125,M=u*f*.5,v=h*f*.5,p=[0,-.1,0],g=[M-h*m,d*.62,v+u*m],y=[M+h*m,d*.62,v-u*m],x=[u*f,d,h*f];s(...p,u,h,.1,.17,.05),s(...y,u,h,.42,.56,.17),s(...g,u,h,.42,.56,.17),s(...g,u,h,.42,.56,.17),s(...y,u,h,.42,.56,.17),s(...x,u,h,.95,1.05,.42)}const o=new Mt;return o.setAttribute("position",new Oe(n,3)),o.setAttribute("normal",new Oe(i,3)),o.setAttribute("color",new Oe(r,3)),o}const Hu=`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`,Yg=16,Ks=[.42,2.9,5.2,7.6,ir-.4];function cb(t,e,n){const i=new Lt,r=[],s=t.quality==="low"?24:t.quality==="medium"?48:76,o=1/Math.sqrt(s),a=Kn(808),l=new ki({vertexColors:!0,side:Vt});l.onBeforeCompile=w=>{w.uniforms.uField=n.field,w.uniforms.uTime=n.time,w.uniforms.uWind=n.wind,w.uniforms.uWet=n.wet,w.uniforms.uPulse=n.pulse,w.uniforms.uPulseTint=n.pulseTint,w.vertexShader=`${A1}
varying float vWave;
uniform sampler2D uField;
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
      vWave = wave(aPlace.xy);
      transformed *= risen * (0.85 + 0.62 * growth.g) * (1.0 + 0.45 * vWave);
      // Stand on the cushion, however deep it has grown under this sprig.
      transformed.y += smoothstep(0.25, 0.9, growth.r) * (0.035 + 0.13 * growth.g) / length(instanceMatrix[1].xyz);
      transformed.xz += vec2(sin(uTime * 1.7 + aPlace.x * 190.0), cos(uTime * 1.3 + aPlace.y * 60.0)) * uWind * 0.16 * position.y;`),w.fragmentShader=`uniform vec3 uPulseTint;
varying float vWave;
uniform float uWet;
varying float vFresh;
${w.fragmentShader}`.replace("#include <normal_fragment_begin>",Hu).replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.35, 0.9), vFresh * 0.7);
      diffuseColor.rgb *= mix(1.0, 0.8, uWet);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uPulseTint * vWave * diffuseColor.rgb * 1.1;`)};const c=b1(t.quality==="low"?6:8,1),u={position:new L,normal:new L},h=new L,f=new L,d=new L,m=new L(0,1,0),M=new rn,v=new rn,p=new L,g=new et,y=new Ie,x=(jn*2+1.4)/Yg;for(let w=0;w<Yg*(Ks.length-1);w+=1){const E=-jn-.7+Math.floor(w/(Ks.length-1))*x,_=Ks[w%(Ks.length-1)],S=Ks[w%(Ks.length-1)+1],P=[],R=[],U=[];for(let W=_;W<S;W+=o)for(let ee=E;ee<E+x;ee+=o){const O=ee+(a()-.5)*o*1.5,I=W+(a()-.5)*o*1.5;if(I>Et.farEdge(O)+.1)continue;e.at(O,I,u),e.along(O,h),e.up(O,I,f),d.copy(u.normal);const b=u.position.clone();e.at(O+.12,I,u);const C=u.position.clone().sub(b).dot(d);e.at(O,I+.12,u);const B=u.position.clone().sub(b).dot(d);d.addScaledVector(h,-C*5).addScaledVector(f,-B*5),d.y+=.25,d.normalize(),M.setFromUnitVectors(m,d),v.setFromAxisAngle(m,a()*Math.PI*2);const te=o*(.78+a()*.5);p.set(te,te*(.8+a()*.6),te),g.compose(b,M.multiply(v),p);for(const V of g.elements)P.push(V);R.push((O-En)/yo,I/ir,a());const Y=bn(O*.55,I*.55,15),H=bn(O*1.9,I*1.9,19);y.setHSL(.2+Y*.085,.52+H*.14,.27+H*.1+a()*.06),U.push(y.r,y.g,y.b)}const F=R.length/3,G=new Mt;G.setAttribute("position",c.getAttribute("position")),G.setAttribute("normal",c.getAttribute("normal")),G.setAttribute("color",c.getAttribute("color")),G.setAttribute("aPlace",new hr(new Float32Array(R),3));const D=new kn(G,l,F);D.instanceMatrix=new hr(new Float32Array(P),16),D.instanceColor=new hr(new Float32Array(U),3),D.receiveShadow=!0,D.computeBoundingSphere(),i.add(D),r.push({mesh:D,u0:E,u1:E+x,v0:_,v1:S})}return{group:i,sort(w){for(const E of r)E.mesh.visible=w.any(E.u0,E.u1,E.v0,E.v1)}}}const Zs=new L(0,1,0);function us(t,e){const n=Math.max(0,Math.abs(e)-6);return(kr(t*.12,e*.12,3,51)-.5)*(.5+Math.min(5,n*.08))+Math.min(9,n*n*.0016)}function Wd(t,e,n){t.onBeforeCompile=i=>{i.uniforms.uTime=e.time,i.uniforms.uWind=e.wind,i.vertexShader=`uniform float uTime;
uniform float uWind;
${i.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz;
      float gust = sin(uTime * 1.1 + root.x * 0.35 + root.z * 0.2) + 0.4 * sin(uTime * 2.7 + root.x * 1.3);
      transformed.x += gust * (0.25 + uWind) * ${n.toFixed(3)} * position.y * position.y;
      transformed.z += gust * 0.5 * uWind * ${n.toFixed(3)} * position.y * position.y;`),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",Hu)}}function Js(t,e,n,i){const r=new kn(t,e,n),s=new et,o=new Ie;let a=0;for(let l=0;l<n;l+=1)o.set(1,1,1),i(l,s,o)&&(r.setMatrixAt(a,s),r.setColorAt(a,o),a+=1);return r.count=a,r.computeBoundingSphere(),r}function ub(){const t=Kn(77),e=[],n=[],i=[];for(let s=0;s<6;s+=1){const o=t()*Math.PI*2,a=.1+t()*.42,l=.65+t()*.5,c=(t()-.5)*.4,u=(t()-.5)*.4,h=.035,f=-Math.sin(o)*h,d=Math.cos(o)*h,m=(M,v)=>{const p=v*(1-M*.9);e.push(c+Math.cos(o)*a*M*M+f*p,l*M,u+Math.sin(o)*a*M*M+d*p),n.push(Math.cos(o)*.3,.9,Math.sin(o)*.3),i.push(.22+M*.75,.3+M*.75,.16+M*.4)};for(const[M,v]of[[0,.5],[.5,1]])m(M,-1),m(M,1),m(v,-1),m(v,-1),m(M,1),m(v,1)}const r=new Mt;return r.setAttribute("position",new Oe(e,3)),r.setAttribute("normal",new Oe(n,3)),r.setAttribute("color",new Oe(i,3)),r}function _m(){const t=[],e=[],n=[],i=a=>[Math.sin(a*1.75)*.62,a*.86],r=(a,l,c,u)=>{t.push(...a,...l,...c);for(let h=0;h<3;h+=1)e.push(0,.94,.34),n.push(.5*u,.72*u,.28*u)};for(let a=0;a<15;a+=1){const l=.1+a/15*.9,[c,u]=i(l),[h,f]=i(Math.min(1,l+.055)),d=.27*Math.sin(Math.min(1,(1.06-l)*1.25)*Math.PI*.5)*(.55+.45*Ye(0,.3,l));for(const m of[-1,1])r([0,c,u],[m*d,c-d*.22,u+d*.42],[0,h,f],.75+l*.6)}for(let a=0;a<6;a+=1){const[l,c]=i(a/6),[u,h]=i((a+1)/6);r([-.012,l,c],[.012,l,c],[0,u,h],.5)}const o=new Mt;return o.setAttribute("position",new Oe(t,3)),o.setAttribute("normal",new Oe(e,3)),o.setAttribute("color",new Oe(n,3)),o}function xm(t){const e=new ki({vertexColors:!0,side:Vt});return Wd(e,t,.07),e}function hb(t,e){const n=new Rs(1,e),i=n.getAttribute("position"),r=n.getAttribute("uv"),s=new L;for(let o=0;o<i.count;o+=1){s.fromBufferAttribute(i,o).normalize();const a=.74+.5*bn(s.x*2.4+9,s.y*2.4+s.z*2.1,t)+.2*bn(s.x*7,s.y*7+s.z*6,t+3);i.setXYZ(o,s.x*a,s.y*a*.82,s.z*a),r.setXY(o,r.getX(o)*4,r.getY(o)*2.4)}return n.computeVertexNormals(),n}function fb(t,e,n){const i=new Lt,r=t.quality==="low"?.35:t.quality==="medium"?.65:1,s=Kn(3003),o=S1(t);o.map.repeat.set(46,46),o.bump.repeat.set(46,46);const a=new Ns(260,260,90,90).rotateX(-Math.PI/2),l=a.getAttribute("position");for(let Y=0;Y<l.count;Y+=1)l.setY(Y,us(l.getX(Y),l.getZ(Y)));a.computeVertexNormals();const c=new wt(a,new ln({map:o.map,bumpMap:o.bump,bumpScale:4,roughness:1}));c.receiveShadow=!0,i.add(c);const u=ub(),h=new ki({vertexColors:!0,side:Vt});Wd(h,n,.09);const f=new rn,d=new L,m=new L,M={position:new L,normal:new L},v=(Y,H,V,oe,le)=>Js(u,h,Math.floor(Y*r),(de,Re,Je)=>{const ve=(s()-.5)*le;e.at(Math.max(-21,Math.min(21,ve)),.45,M);const qe=M.position.z+H+(V-H)*Math.pow(s(),1.35);if(kr(ve*.3,qe*.3,2,66)<.36)return!1;const ke=oe*(.6+s()*.8);m.set(ve,us(ve,qe)-.05,qe),f.setFromAxisAngle(Zs,s()*Math.PI*2),Re.compose(m,f,d.set(ke*1.1,ke,ke*1.1));const We=bn(ve*.2,qe*.2,4);return Je.setHSL(.17+We*.08,.42+s()*.12,.27+s()*.1),!0}),p=v(3800,.1,5.6,.42,50);p.receiveShadow=!0,i.add(p,v(2600,7.5,24,1,90),v(5200,-4.6,-34,2.7,110));const g=new gr(.008,.014,1,4,1,!0).translate(0,.5,0).toNonIndexed(),y=new Rs(.03,0).scale(1,.7,1).translate(0,1.02,0),x=Array.from({length:9},(Y,H)=>new Uu(.055,6).scale(.55,1,1).translate(0,.075,0).rotateX(-Math.PI/2+.35).rotateY(H/9*Math.PI*2).translate(0,1,0).toNonIndexed()),w=T1([g,y,...x]),E=new Float32Array(w.getAttribute("position").count*3);for(let Y=0;Y<E.length/3;Y+=1){const H=Y>=g.getAttribute("position").count+y.getAttribute("position").count,V=!H&&Y>=g.getAttribute("position").count;E[Y*3]=H?1:V?.95:.2,E[Y*3+1]=H?1:V?.6:.32,E[Y*3+2]=H?1:V?.12:.1}w.setAttribute("color",new gn(E,3));const _=new ki({vertexColors:!0,side:Vt});Wd(_,n,.09);const S=[16052194,15321162,13073328,14708826,9408470];i.add(Js(w,_,Math.floor(1100*r),(Y,H,V)=>{const oe=(s()-.5)*90,le=-6-s()*32,de=bn(oe*.09,le*.12,90);m.set(oe,us(oe,le),le);const Re=1.9+s()*1.6;return f.setFromAxisAngle(Zs,s()*6),H.compose(m,f,d.set(Re,Re,Re)),V.setHex(S[Math.floor(de*S.length*.999)]),!0}));const P=Js(_m(),xm(n),22*9,(Y,H,V)=>{const oe=Math.floor(Y/9),le=Kn(700+oe),de=oe%3===0?1:-1,Re=-20+le()*40;if(de>0&&Math.abs(Re)<13)return!1;const Je=de>0?3.4+le()*2:-4.6-le()*4,ve=(de>0?2.1:3.2)*(.8+le()*.5);return m.set(Re,us(Re,Je),Je),f.setFromAxisAngle(Zs,Y%9*.698+le()),H.compose(m,f,d.set(ve,ve*(.8+.3*bn(Y,1,2)),ve)),V.setHSL(.24,.5,.42),!0});P.castShadow=!0,i.add(P);const R=w1(t);R.map.repeat.set(3,7),R.bump.repeat.set(3,7);const U=new ln({map:R.map,bumpMap:R.bump,bumpScale:6,roughness:.95}),F=vm(t),G=new ln({map:F.map,bumpMap:F.bump,bumpScale:5,roughness:.8}),D=new gr(.62,1,1,18,14,!0).translate(0,.5,0),W=D.getAttribute("position");for(let Y=0;Y<W.count;Y+=1){const H=W.getY(Y),V=Math.atan2(W.getZ(Y),W.getX(Y)),oe=1+.9*Math.exp(-H*13)*(.6+.4*Math.sin(V*5))+.05*Math.sin(V*7+H*5);W.setXYZ(Y,W.getX(Y)*oe+.25*Math.sin(H*2.4),H,W.getZ(Y)*oe)}D.computeVertexNormals();const ee=hb(12,5),O=[[-24.6,-1.6,2.5,34],[24.4,-2.6,2.1,30]];for(let Y=0;Y<17;Y+=1){const H=Math.PI*(1.02+Y/16*.96),V=48+s()*34;O.push([Math.cos(H)*V*1.25,Math.sin(H)*V,1+s()*1.1,17+s()*13])}for(let Y=0;Y<9;Y+=1)O.push([-60+Y*15+s()*6,52+s()*24,1.2+s(),18+s()*12]);const I=Js(D,U,O.length,(Y,H)=>{const[V,oe,le,de]=O[Y];return m.set(V,us(V,oe)-.6,oe),f.setFromAxisAngle(Zs,Y*1.7),H.compose(m,f,d.set(le,de,le)),!0});I.castShadow=!0,I.receiveShadow=!0;const b=Js(ee,G,O.length*7,(Y,H,V)=>{const[oe,le,de,Re]=O[Math.floor(Y/7)],Je=Y%7,ve=Je*2.4+Y,qe=Je===0?0:Re*.25;m.set(oe+Math.cos(ve)*qe,us(oe,le)+Re*(.82+Je%3*.12),le+Math.sin(ve)*qe),Math.abs(oe)<26&&Math.abs(le)<4&&(m.y+=3);const ke=Re*(.2+.09*s())+de;return f.setFromAxisAngle(Zs,s()*6),H.compose(m,f,d.set(ke,ke*.85,ke)),V.setHSL(.2+s()*.07,.35,.62+s()*.2),!0});b.castShadow=!0,i.add(I,b);const C=[[-20.6,1.2,1.4,2.2],[-21.8,3.7,.2,2.8],[-20.9,6.2,-1.6,2.2],[-22.6,1.4,3,2.6],[-22,7.6,-2.8,2.4],[20.9,1.1,1.6,2.3],[21.9,3.9,0,2.7],[21.2,6.4,-1.9,2.2],[22.8,1.3,3.2,2.7],[22,7.8,-3,2.5]];for(let Y=0;Y<16;Y+=1){const H=-52+s()*104,V=-20-s()*26;C.push([H,us(H,V)+.5,V,1.7+s()*2.2])}const B=Js(ee,G,C.length,(Y,H,V)=>{const[oe,le,de,Re]=C[Y];return e.at(Math.max(-21,Math.min(21,oe)),.45,M),m.set(oe,le,Y<10?de+M.position.z-.6:de),f.setFromAxisAngle(Zs,Y*1.3),H.compose(m,f,d.set(Re,Re,Re)),V.setHSL(.24,.3,.5+s()*.16),!0});B.castShadow=!0,B.receiveShadow=!0,i.add(B);const te=new ln({map:o.map,color:11124114,roughness:1});for(let Y=0;Y<9;Y+=1){const H=new wt(new nn(1,32,12,0,Math.PI*2,0,Math.PI/2),te),V=105+Y%3*26,oe=Math.PI*(1.05+Y/8*.9);H.position.set(Math.cos(oe)*V*1.2,-3,Math.sin(oe)*V),H.scale.set(46+Y%4*10,15+Y*7%5*5,30),H.rotation.y=Y,i.add(H)}return i}function ho(t,e,n,i){return t.device==="touch"?e:t.device==="gamepad"?i:n}function db(t){return t.day>.955?"The stars are coming out":t.riding>=3||t.riding>0&&t.day>.92?"Carry the lights to the snail's hollow":t.riding>0?`Gather fireflies: ${t.riding} with you`:t.need==="night"&&!t.bedMade?"Line the snail's hollow with moss":t.wild>0?"Creep up to a firefly":t.need==="night"?t.abed?"The snail is in bed. Watch the light go":"The snail is going to bed":t.need==="sun"&&t.awake&&!t.spellDone?"Shelter the snail from the sun":t.rain>.3?t.need==="rain"&&t.awake&&!t.spellDone&&t.opened>11?"Shelter the snail from the rain":"It is raining: bloom":t.drips===0?"Creep toward the dripping water":t.hasGrown?t.awake?t.seeds>0&&t.room?"Plant a seed in dark earth":t.opened===0&&t.buds<12?`Set buds for the rain: ${ho(t.input,"hold Bloom","hold E","hold X")}`:t.ripe>0&&t.room?"Gather a seed the bees have left":t.dripsRunning>t.drips?`Follow the drips: ${t.drips} of ${t.dripsInAll}`:t.buds-t.opened<24&&t.day<.7?"Set buds, ready for the rain":t.finds>0?"Look for things left on the wall":"Green the last of the stone":"Wake the snail on the ledge":`Grow: ${ho(t.input,"tap Grow","press F or click","pull the right trigger")}`}function $g(t){return t<.09?"Dawn":t<.34?"Morning":t<.5?"Midday":t<.78?"Afternoon":t<.93?"Evening":"Dusk"}const kt=8,Ht=yo*kt,Sn=ir*kt;class pb{constructor(){this.cover=new Float32Array(Ht*Sn),this.depth=new Float32Array(Ht*Sn),this.damp=new Float32Array(Ht*Sn),this.soak=new Float32Array(Ht*Sn),this.fresh=new Float32Array(Ht*Sn),this.open=new Uint8Array(Ht*Sn),this.bytes=new Uint8Array(Ht*Sn*4),this.room=0,this.covered=0,this.line=0,this.due=0,this.texture=new sm(this.bytes,Ht,Sn,Ni,ti),this.texture.magFilter=On,this.texture.minFilter=On;for(let e=0;e<Sn;e+=1)for(let n=0;n<Ht;n+=1){const i=En+(n+.5)/kt,r=(e+.5)/kt,s=Math.abs(i)<jn+.6&&r>.45&&r<Et.farEdge(i);this.open[e*Ht+n]=s?1:0,s&&(this.room+=1)}}clear(){this.cover.fill(0),this.depth.fill(0),this.fresh.fill(0),this.damp.fill(0),this.covered=0;for(let e=0;e<Sn;e+=1)for(let n=0;n<Ht;n+=1){const i=(e+.5)/kt;this.soak[e*Ht+n]=.5*(1-Ye(.2,1.7,i+kr(n*.12,0,2,3)-.5))}}soakNow(){this.damp.set(this.soak)}seep(e,n,i,r){const s=Math.ceil((r+.8)*kt),o=(e-En)*kt;for(let a=Math.max(0,Math.floor((n-i)*kt));a<Math.min(Sn,(n+.7)*kt);a+=1){const l=(a+.5)/kt,c=(n-l)/i,u=(kr(l*.8,e,2,41)-.5)*1.3*He(c*3,0,1);for(let h=Math.max(0,Math.floor(o-s-8));h<Math.min(Ht,o+s+8);h+=1){const f=En+(h+.5)/kt,d=Math.abs(f-e-u)/(r*(.55+.7*He(c,0,1))),m=Ye(-.7/i,.02,c)*(1-Ye(.65,1,c)),M=(1-Ye(.45,1.25,d+(kr(f*3,l*3,2,8)-.5)*.5))*m,v=a*Ht+h;this.soak[v]=Math.max(this.soak[v],M)}}}dampen(e,n,i,r){const s=Math.max(0,Math.floor((e-i-En)*kt)),o=Math.min(Ht-1,Math.ceil((e+i-En)*kt)),a=Math.max(0,Math.floor((n-i)*kt)),l=Math.min(Sn-1,Math.ceil((n+i)*kt));for(let c=a;c<=l;c+=1)for(let u=s;u<=o;u+=1){const h=c*Ht+u,f=r*(1-Ye(.45,1,Math.hypot(En+(u+.5)/kt-e,(c+.5)/kt-n)/i));this.open[h]&&f>this.soak[h]&&(this.soak[h]=f)}}index(e,n){const i=He(Math.floor((e-En)*kt),0,Ht-1);return He(Math.floor(n*kt),0,Sn-1)*Ht+i}coverAt(e,n){return this.cover[this.index(e,n)]}heightAt(e,n){const i=this.index(e,n);return Ye(.3,.9,this.cover[i])*(.1+.17*this.depth[i])}any(e,n,i,r){for(let s=i-.1;s<=r+.1;s+=.12)for(let o=e-.1;o<=n+.1;o+=.12)if(this.cover[this.index(o,s)]>.2)return!0;return!1}dampAt(e,n){return this.damp[this.index(e,n)]}raise(e,n,i,r){const s=this.cover[e];n>s&&(this.cover[e]=n,this.fresh[e]=Math.min(1,this.fresh[e]+(n-s)*1.6*r),s<.5&&n>=.5&&(this.covered+=1)),i>this.depth[e]&&(this.depth[e]=i)}grow(e,n,i,r,s){const o=Math.max(0,Math.floor((e-i-En)*kt)),a=Math.min(Ht-1,Math.ceil((e+i-En)*kt)),l=Math.max(0,Math.floor((n-i)*kt)),c=Math.min(Sn-1,Math.ceil((n+i)*kt));for(let u=l;u<=c;u+=1)for(let h=o;h<=a;h+=1){const f=u*Ht+h;if(!this.open[f])continue;const d=En+(h+.5)/kt,m=(u+.5)/kt,M=(kr(d*1.7,m*1.7,3,61)-.5)*.7,v=Math.hypot(d-e,m-n)/i+M;if(v>=1)continue;const p=1-Ye(.35,1,v);this.raise(f,Math.min(1,this.cover[f]+r*p),Math.min(1,this.depth[f]+s*p),1)}}update(e,n){for(this.due+=e*40;this.due>=1;){this.due-=1,this.line=(this.line+1)%Sn;const i=this.line,r=Sn/40;for(let s=1;s<Ht-1;s+=1){const o=i*Ht+s,a=this.cover[o];if(this.fresh[o]=Math.max(0,this.fresh[o]-r*.13),this.damp[o]+=(this.soak[o]-this.damp[o])*Math.min(1,r*.22),!this.open[o]||a>=1){a>=1&&this.depth[o]<1&&(this.depth[o]=Math.min(1,this.depth[o]+r*(.002+.02*this.damp[o]+n*.006)));continue}if(Math.max(this.cover[o-1],this.cover[o+1],i>0?this.cover[o-Ht]:0,i<Sn-1?this.cover[o+Ht]:0)<.62)continue;const c=He(this.damp[o]+n*.45,0,1);this.raise(o,Math.min(1,a+r*(.003+c*.075)),this.depth[o],.5)}}for(let i=0;i<this.cover.length;i+=1){const r=i*4;this.bytes[r]=this.cover[i]*255,this.bytes[r+1]=this.depth[i]*255,this.bytes[r+2]=this.damp[i]*255,this.bytes[r+3]=this.fresh[i]*255}this.texture.needsUpdate=!0}get share(){return this.covered/this.room}}const aa=new L,mb="rgba(247, 243, 230, 0.96)",R1="rgba(17, 22, 14, 0.62)",C1="rgba(190, 228, 250, 0.98)";let Xd=!1;function gb(t){if(!Xd)return;Xd=!1;const{width:e}=t;t.width=e}function P1(t,e,n,i){t.beginPath(),t.moveTo(e,n-i*1.5),t.bezierCurveTo(e+i*.4,n-i*.7,e+i,n-i*.2,e+i,n+i*.35),t.arc(e,n+i*.35,i,0,Math.PI),t.bezierCurveTo(e-i,n-i*.2,e-i*.4,n-i*.7,e,n-i*1.5)}function vb(t,e,n,i,r){const s=r/2;t.beginPath(),t.arc(e+s,n+s,s,Math.PI/2,Math.PI*1.5),t.arc(e+i-s,n+s,s,-Math.PI/2,Math.PI/2),t.closePath()}function _b(t,e,n,i){const{free:r,inset:s,width:o,height:a}=e,l=e.shape!=="wide",c=l?128:172,u=l?36:44;let h=o-s.right;for(const S of[e.pause,e.counters])S&&S.top+S.bottom<a&&(h=Math.min(h,S.left));const f=e.objective?e.objective.right:s.left,d=h-f>=c+28,m=d?He(o/2-c/2,f+14,h-14-c):(r.left+r.right)/2-c/2,M=d?s.top+12:r.top+8;t.fillStyle=R1,vb(t,m,M,c,u),t.fill();const v=m+u*.5,p=m+c-u*.5,g=M+u-11,y=u-24,x=S=>[v+(p-v)*S,g-Math.sin(S*Math.PI)*y],w=(S,P)=>{t.beginPath();for(let R=0;R<=24;R+=1){const[U,F]=x(S+(P-S)*R/24);R===0?t.moveTo(U,F):t.lineTo(U,F)}t.stroke()};t.lineCap="round",t.lineWidth=2,t.strokeStyle="rgba(247, 243, 230, 0.34)",w(0,1),t.strokeStyle="rgba(247, 222, 150, 0.95)",w(0,Math.max(.004,n));for(const S of i){const[P,R]=x((S.from+S.to)/2);t.fillStyle=n>S.to?"rgba(190, 222, 240, 0.4)":C1,P1(t,P,R+8,3),t.fill()}const[E,_]=x(n);return t.fillStyle="rgba(17, 22, 14, 0.6)",t.beginPath(),t.arc(E,_,7.5,0,Math.PI*2),t.fill(),t.fillStyle="#ffd873",t.beginPath(),t.arc(E,_,5.5,0,Math.PI*2),t.fill(),M+u}function xb(t,e,n,i,r,s){if(t.fillStyle=R1,t.beginPath(),t.arc(n,i,r,0,Math.PI*2),t.fill(),s!==null&&(t.save(),t.translate(n,i),t.rotate(s),t.beginPath(),t.moveTo(r+7,0),t.lineTo(r+.5,-5),t.lineTo(r+.5,5),t.closePath(),t.fillStyle=mb,t.fill(),t.restore()),t.lineWidth=1.8,t.lineCap="round",e==="water")t.fillStyle=C1,P1(t,n,i+r*.08,r*.4),t.fill();else if(e==="snail"){t.strokeStyle="rgba(255, 205, 140, 0.98)",t.beginPath();for(let o=0;o<=40;o+=1){const a=o/40,l=a*Math.PI*4.2+1.2,c=r*.62*a;o===0?t.moveTo(n,i):t.lineTo(n+Math.cos(l)*c,i+Math.sin(l)*c)}t.stroke()}else if(e==="seed"){t.strokeStyle="rgba(255, 221, 138, 0.98)",t.beginPath();for(const o of[-.95,-.48,0,.48,.95])t.moveTo(n,i+r*.28),t.lineTo(n+Math.sin(o)*r*.68,i+r*.28-Math.cos(o)*r*.8);t.stroke(),t.fillStyle="rgba(255, 221, 138, 0.98)",t.beginPath(),t.ellipse(n,i+r*.42,r*.13,r*.24,0,0,Math.PI*2),t.fill()}else if(e==="soil"){t.strokeStyle="rgba(222, 178, 138, 0.98)",t.beginPath(),t.moveTo(n-r*.55,i+r*.48),t.lineTo(n+r*.55,i+r*.48),t.stroke(),t.strokeStyle="rgba(206, 228, 140, 0.98)",t.fillStyle="rgba(206, 228, 140, 0.98)",t.beginPath(),t.moveTo(n,i+r*.44),t.lineTo(n,i-r*.05),t.stroke();for(const o of[-1,1])t.beginPath(),t.moveTo(n,i),t.quadraticCurveTo(n+o*r*.12,i-r*.55,n+o*r*.62,i-r*.5),t.quadraticCurveTo(n+o*r*.5,i,n,i),t.fill()}else if(e==="light"){t.fillStyle="rgba(232, 246, 130, 0.98)",t.strokeStyle="rgba(232, 246, 130, 0.98)",t.beginPath(),t.arc(n,i,r*.24,0,Math.PI*2),t.fill(),t.beginPath();for(let o=0;o<6;o+=1){const a=o/6*Math.PI*2;t.moveTo(n+Math.cos(a)*r*.44,i+Math.sin(a)*r*.44),t.lineTo(n+Math.cos(a)*r*.66,i+Math.sin(a)*r*.66)}t.stroke()}else t.strokeStyle="rgba(206, 228, 140, 0.98)",t.beginPath(),t.arc(n,i+r*.3,r*.52,Math.PI,0),t.lineTo(n-r*.52,i+r*.3),t.stroke()}function Mb(t,e,n){const i=t.getContext("2d");if(!i||(i.clearRect(0,0,t.width,t.height),n.shown<.02))return;Xd=!0,i.globalAlpha=n.shown;const r=_b(i,e,n.day,n.showers),{camera:s}=n,{free:o,width:a,height:l}=e,c=13,u=c+12,h=o.left+u,f=o.right-u,d=Math.max(o.top,r)+u,m=o.bottom-u;if(f-h<60||m-d<24){i.globalAlpha=1;return}const M=Math.tan(s.fov*Math.PI/360),v=[];for(const p of n.signs){aa.copy(p.at).applyMatrix4(s.matrixWorldInverse);const g=-aa.z;let y=g>.1?a/2+aa.x/(g*M*s.aspect)*(a/2):aa.x>=0?a*2:-a,x=g>.1?l/2-aa.y/(g*M)*(l/2)-30:l*.5,w=null;if(y<h||y>f||x<d||x>m){const S=He(a/2,h,f),P=He(l/2,d,m),R=y-S,U=x-P,F=R>0?(f-S)/R:R<0?(h-S)/R:1,G=U>0?(m-P)/U:U<0?(d-P)/U:1,D=Math.min(F,G,1);y=S+R*D,x=P+U*D,w=Math.atan2(U,R)}const E=c*2+11;for(let S=0;S<6;S+=1){const P=v.find(([R,U])=>Math.hypot(R-y,U-x)<E-1);if(!P)break;x=P[1]+(x>=P[1]&&P[1]+E<m?E:-E)}if(x<d||x>m)continue;v.push([y,x]);const _=p.urgent?n.still?1.1:1+.12*Math.sin(n.time*4):1;i.globalAlpha=n.shown*(p.urgent?1:He(1.15-p.distance/42,.5,.95)),xb(i,p.kind,y,x,c*_,w)}i.globalAlpha=1}const lc=9,Kg=9,cc=11;function yb(t,e){const n=new Lt,i=new Lt;n.add(i);const r=Kn(99),s=vm(t),o=new nn(1,40,18,0,Math.PI*2,0,Math.PI*.56),a=o.getAttribute("position");for(let O=0;O<a.count;O+=1){const I=a.getX(O),b=a.getZ(O),C=.86+.34*bn(I*1.9+4,b*1.9+4,6);a.setXYZ(O,I*.6*C,a.getY(O)*.33*C-.02,b*.6*C)}o.computeVertexNormals();const l=new wt(o,new ln({map:s.map,bumpMap:s.bump,bumpScale:3,color:10138962,roughness:.95}));l.castShadow=!0,l.receiveShadow=!0,i.add(l);const c=t.quality==="low"?170:340,u=new ki({vertexColors:!0,side:Vt,emissive:3955216,emissiveIntensity:.35});u.onBeforeCompile=O=>{O.uniforms.uTime=e.time,O.vertexShader=`uniform float uTime;
${O.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.xz += vec2(sin(uTime * 2.1 + instanceMatrix[3].x * 9.0), cos(uTime * 1.7 + instanceMatrix[3].z * 9.0)) * 0.09 * position.y;`),O.fragmentShader=O.fragmentShader.replace("#include <normal_fragment_begin>",Hu)};const h=new kn(b1(8,1),u,c),f=new et,d=new rn,m=new rn,M=new L(0,1,0),v=new L,p=new L,g=new L,y=new Ie;for(let O=0;O<c;O+=1){const I=1-(O+.5)/c*.98,b=O*2.39996,C=Math.sqrt(1-I*I),B=Math.cos(b)*C,te=Math.sin(b)*C,Y=.86+.34*bn(B*1.9+4,te*1.9+4,6);p.set(B*.6*Y,I*.33*Y-.01,te*.6*Y),v.set(B*.9,I*1.1+.15,te*.9).normalize(),d.setFromUnitVectors(M,v),m.setFromAxisAngle(M,r()*6.3);const H=.078+r()*.035;f.compose(p,d.multiply(m),g.set(H,H*1.15,H)),h.setMatrixAt(O,f),y.setHSL(.205+r()*.045,.62,.43+r()*.12),h.setColorAt(O,y)}h.receiveShadow=!0,i.add(h);const x=new jx([new L(0,0,0),new L(.012,.3,.01),new L(.035,.56,.02),new L(.095,.66,.03)]),w=new fm(x,12,.0085,5,!1),E=new Fu([[0,0],[.026,.012],[.036,.05],[.031,.095],[.035,.1],[.014,.128],[0,.136]].map(([O,I])=>new be(O,I)),10);E.rotateZ(-1.9).translate(.095,.655,.03);const _=new ln({map:s.map,color:14182458,roughness:.6}),S=new ln({map:s.map,bumpMap:s.bump,color:15773776,roughness:.5,emissive:8014352,emissiveIntensity:.35}),P=new ln({map:s.map,bumpMap:s.bump,color:16767370,roughness:.4,emissive:14719528,emissiveIntensity:1.1}),R=[];for(let O=0;O<Kg;O+=1){const I=new Lt,b=O*2.39996+.7,C=.09+.27*Math.sqrt(O/Kg);I.position.set(Math.cos(b)*C,.24-C*.24,Math.sin(b)*C);const B=new Lt;B.rotation.y=r()*6.3,B.scale.setScalar(.72+r()*.55);const te=new wt(w,_),Y=new wt(E,S);te.castShadow=!0,Y.castShadow=!0,B.add(te,Y),I.add(B),i.add(I),R.push({pivot:I,cup:Y,full:0,x:0,z:0,vx:0,vz:0,loose:.8+r()*.5,restX:Math.cos(b)*C*.9,restZ:Math.sin(b)*C*.9})}const U=new tl({color:12573924,roughness:.03,metalness:0,transparent:!0,opacity:.45,envMapIntensity:4,clearcoat:1,emissive:8368317,emissiveIntensity:.06}),F=new nn(1,16,12),G=[];for(let O=0;O<lc;O+=1){const I=new wt(F,U),b=O*2.39996+2,C=.14+.36*Math.sqrt((O+.4)/lc);I.position.set(Math.cos(b)*C,.37-C*C*.72,Math.sin(b)*C),G.push(I),i.add(I)}const D=new kn(_m(),xm(e),cc);D.castShadow=!0,D.frustumCulled=!1;for(let O=0;O<cc;O+=1)D.setColorAt(O,y.setHSL(.22,.6,.62));i.add(D);let W=0,ee=0;return{group:n,update(O,I){const b=I.time;W+=(I.shelter-W)*St(5,O);const C=Math.hypot(I.side,I.front);ee+=(Math.min(1,C/3)-ee)*St(6,O);const B=Math.sin(b*7)*.05*ee,te=Math.sin(b*1.4)*.018,Y=1+I.surge*.28,H=(1+te*2+W*.25-ee*.14)*(1+I.surge*.5);l.scale.set((1-ee*.06+te)*Y,H,(1+ee*.16+B)*Y),h.scale.copy(l.scale),R.forEach((V,oe)=>{const le=oe<I.seeds;V.full+=((le?1:0)-V.full)*St(7,O),V.cup.material=le?P:S;const de=34*V.loose;V.vx+=(-(V.x-V.restX*(1+W))*de-V.vx*3.6-I.side*5.2+Math.sin(b*1.3+V.loose*9)*(.6+e.wind.value*3))*O,V.vz+=(-(V.z-V.restZ*(1+W))*de-V.vz*3.6-I.front*5.2+Math.cos(b*1.1+V.loose*7)*(.6+e.wind.value*3))*O,V.x=He(V.x+V.vx*O,-1,1),V.z=He(V.z+V.vz*O,-1,1),V.pivot.rotation.set(V.z,0,-V.x),V.pivot.scale.setScalar(1+I.surge*.25+V.full*.22)});for(let V=0;V<lc;V+=1){const le=He(I.dew*lc-V,0,1)*(.05+.022*Math.sin(V*2.3))*(1+.05*Math.sin(b*3+V));G[V].visible=le>.004,G[V].scale.set(le,le*.82,le)}if(D.visible=W>.02,D.visible){for(let V=0;V<cc;V+=1){const oe=V/cc*Math.PI*2+.2;m.setFromAxisAngle(M,oe),v.set(1,0,0),d.setFromAxisAngle(v,Ve(-1.1,.12,W)),p.set(Math.sin(oe)*.16,.12,Math.cos(oe)*.16);const le=W*(1.12+.16*Math.sin(V*2.7));f.compose(p,m.multiply(d),g.set(le,le,le)),D.setMatrixAt(V,f)}D.instanceMatrix.needsUpdate=!0}}}}const Zh=[[-14.9,"ledge"],[-12.1,"coping"],[-10.3,"ledge"],[-7.4,"lower"],[-5.3,"ledge"],[-5,"coping"],[1.9,"ledge"],[3.3,"lower"],[5.9,"coping"],[8.5,"ledge"],[11.9,"coping"]],Sb=["wallflower","harebell","strawberry"],wb=48;class Mm{constructor(){this.position=[],this.normal=[],this.colour=[],this.anchor=[],this.born=[]}tri(e,n,i,r,s,o,a,l,c=[0,.9,.42]){this.position.push(...e,...n,...i),this.colour.push(...r,...s,...o);for(let u=0;u<3;u+=1)this.normal.push(...c),this.anchor.push(...a),this.born.push(l)}stem(e,n,i,r,s,o){for(let a=0;a<n;a+=1){const l=e(a/n),c=e((a+1)/n),u=i*(1-.55*(a/n)),h=Ve(s,o,a/n);for(const[f,d]of[[u,0],[0,u]]){const m=[l[0]-f,l[1],l[2]-d],M=[l[0]+f,l[1],l[2]+d],v=[c[0]-f*.9,c[1],c[2]-d*.9],p=[c[0]+f*.9,c[1],c[2]+d*.9];this.tri(m,M,p,r,r,r,l,h),this.tri(m,p,v,r,r,r,l,h)}}}leaf(e,n,i,r,s,o,a,l=e){const c=Math.cos(n),u=Math.sin(n),h=[e[0]+c*i*.5,e[1]+s,e[2]+u*i*.5],f=[h[0]-u*r,h[1]+r*.45,h[2]+c*r],d=[h[0]+u*r,h[1]+r*.45,h[2]-c*r],m=[e[0]+c*i,e[1]+s*.55,e[2]+u*i],M=[o[0]*.6,o[1]*.66,o[2]*.6],v=[o[0]*1.2,o[1]*1.15,o[2]];this.tri(e,d,h,M,o,M,l,a),this.tri(e,h,f,M,M,v,l,a),this.tri(h,d,m,M,o,v,l,a),this.tri(h,m,f,M,v,v,l,a)}flower(e,n,i,r,s,o,a){const l=new L(1,0,.3).cross(n).normalize(),c=n.clone().cross(l),u=(m,M,v)=>{const p=Math.cos(m)*M*i,g=Math.sin(m)*M*i;return[e[0]+l.x*p+c.x*g+n.x*v*i,e[1]+l.y*p+c.y*g+n.y*v*i,e[2]+l.z*p+c.z*g+n.z*v*i]},h=[n.x*.7,.5+n.y*.5,n.z*.7+.2],f=[s[0]*.72,s[1]*.62,s[2]*.6],d=Math.PI/r*1.08;for(let m=0;m<r;m+=1){const M=m/r*Math.PI*2;this.tri(u(M,.08,0),u(M-d*.85,.72,.2),u(M+d*.85,.72,.2),f,s,s,e,a,h),this.tri(u(M-d*.85,.72,.2),u(M,1.02,.16),u(M+d*.85,.72,.2),s,s,s,e,a,h)}for(let m=0;m<5;m+=1)this.tri(u(m/5*6.283,.2,.1),u((m+1)/5*6.283,.2,.1),u(0,0,.26),o,o,o,e,a,h)}hung(e,n,i,r,s,o=0){const a=(l,c)=>{const[u,h]=n[l],f=c/i*Math.PI*2;return[e[0]+Math.cos(f)*u,e[1]-h-(l===n.length-1?c%2*o:0),e[2]+Math.sin(f)*u]};for(let l=0;l<n.length-1;l+=1)for(let c=0;c<i;c+=1){const u=(c+.5)/i*Math.PI*2,h=[Math.cos(u)*.8,.45,Math.sin(u)*.8];this.tri(a(l,c),a(l+1,c),a(l,c+1),r(l,c),r(l+1,c),r(l,c+1),e,s,h),this.tri(a(l,c+1),a(l+1,c),a(l+1,c+1),r(l,c+1),r(l+1,c),r(l+1,c+1),e,s,h)}}finish(){const e=new Mt;return e.setAttribute("position",new Oe(this.position,3)),e.setAttribute("normal",new Oe(this.normal,3)),e.setAttribute("color",new Oe(this.colour,3)),e.setAttribute("aAnchor",new Oe(this.anchor,3)),e.setAttribute("aBorn",new Oe(this.born,1)),e}}function Eb(){const t=new Mm,e=Kn(61),n=[.2,.36,.12];for(let i=0;i<7;i+=1){const r=i*2.4,s=i===0?.1:.42+e()*.36,o=i===0?1.95:1.2+e()*.6,a=h=>[Math.cos(r)*s*h**1.4,o*h,Math.sin(r)*s*h**1.4];t.stem(a,7,.026,[.3,.34,.14],.02+i*.025,.5);for(let h=0;h<11;h+=1){const f=.1+h*.075;t.leaf(a(f),h*2.2+i,.46*(1.15-f*.6),.055,.17,n,.14+f*.42)}const[l,c,u]=a(1);for(let h=0;h<9;h+=1){const f=h*2.4,d=h===0?0:.1+.1*Math.sqrt(h/9),m=new L(Math.cos(f)*d*4.6,.75-h*.05,Math.sin(f)*d*4.6+.12).normalize(),M=e();t.flower([l+Math.cos(f)*d,c+.1-h*.018,u+Math.sin(f)*d],m,.125,4,[1.05,Ve(.4,.72,M),Ve(.04,.12,M)],[.5,.24,.04],.6+h*.022+i*.008)}}return t.finish()}function Tb(){const t=new Mm,e=Kn(62),n=[.24,.42,.16];for(let i=0;i<16;i+=1)t.leaf([0,.02,0],i*2.4,.3+e()*.25,.075,.14,n,.04+i*.012);for(let i=0;i<9;i+=1){const r=i*2.4+.5,s=.28+e()*.42,o=1.15+e()*.75,a=l=>[Math.cos(r)*s*l*l*1.3,o*(l-.12*l**4),Math.sin(r)*s*l*l*1.3];t.stem(a,9,.014,[.28,.4,.2],.05+i*.02,.54);for(let l=0;l<5;l+=1)t.leaf(a(.2+l*.13),l*2.6+i,.34,.022,.12,n,.26+l*.06);for(let l=0;l<3;l+=1){const[c,u,h]=a(1-l*.13),f=r+(l-1)*1.5,d=[c+Math.cos(f)*.15*(l>0?1:.5),u-.03,h+Math.sin(f)*.15*(l>0?1:.5)];t.stem(M=>[Ve(c,d[0],M),u+.05*Math.sin(M*3.1)-.03*M,Ve(h,d[2],M)],3,.009,[.3,.38,.26],.55,.64);const m=.86+e()*.3;t.hung(d,[[.012,0],[.085,.03],[.105,.13],[.17,.235]],10,M=>[Ve(.2,.52,M/3)*m,Ve(.2,.5,M/3)*m,Ve(.62,1.08,M/3)*m],.64+l*.05+i*.01,.045)}}return t.finish()}function Ab(){const t=new Mm,e=Kn(63),n=[.2,.42,.11];for(let i=0;i<14;i+=1){const r=i*2.4,s=.22+.62*Math.sqrt(i/14),o=.75-.4*(i/14)+e()*.15,a=c=>[Math.cos(r)*s*c,o*Math.sin(c*1.6),Math.sin(r)*s*c];t.stem(a,5,.015,[.4,.34,.16],.02+i*.02,.26+i*.02);const l=a(1);for(const c of[-1.15,0,1.15])t.leaf(l,r+c,.36,.145,.07,n,.28+i*.02)}for(let i=0;i<6;i+=1){const r=i*1.05+.3,s=o=>[Math.cos(r)*.55*o,.85*Math.sin(o*1.9),Math.sin(r)*.55*o];t.stem(s,6,.012,[.36,.4,.18],.4,.56),t.flower(s(1),new L(Math.cos(r)*.5,.8,Math.sin(r)*.5+.35).normalize(),.12,5,[1,1,.96],[.95,.7,.12],.56+i*.015)}for(let i=0;i<8;i+=1){const r=i*.79+.1,s=.62+e()*.24,o=a=>[Math.cos(r)*s*a,.62*Math.sin(a*2.45),Math.sin(r)*s*a];t.stem(o,7,.01,[.42,.36,.16],.46,.64),t.hung(o(1),[[.01,-.01],[.085,.025],[.09,.08],[.055,.15],[.004,.19]],9,(a,l)=>a===0?[.3,.45,.12]:(a+l)%3===0?[1,.3,.12]:[.86,.05,.05],.7+i*.015)}return t.finish()}const Zg=`
  float awake = smoothstep(aBorn, aBorn + 0.15, aGrow);
  transformed = aAnchor + (transformed - aAnchor) * awake * (1.0 + 0.18 * sin(awake * 3.1416));
  float breeze = sin(uTime * 1.5 + instanceMatrix[3].x * 2.0) + 0.5 * sin(uTime * 3.1 + instanceMatrix[3].x + transformed.y * 2.0);
  transformed.xz += vec2(breeze, breeze * 0.4) * (0.012 + uWind * 0.035) * transformed.y * transformed.y;`;class bb{constructor(e,n,i){this.shared=i,this.group=new Lt,this.all=[],this.meshes=[],this.frame=0,this.onGrown=()=>{};const r={position:new L,normal:new L},s=new L(0,1,0),o=new L,a=new rn,l=new rn,c=new et,u=new L(1,1,1),h=new Rs(1,4),f=h.getAttribute("position");for(let w=0;w<f.count;w+=1){const E=f.getX(w),_=f.getZ(w),S=.8+.36*bn(E*2.6+5,_*2.6+5,8)+.16*bn(E*9+5,_*9+f.getY(w)*7,9);f.setXYZ(w,E*.44*S,f.getY(w)*.1*S+.01,_*.34*S)}const d=h.getAttribute("uv");for(let w=0;w<f.count;w+=1)d.setXY(w,f.getX(w)*1.1,f.getZ(w)*1.1);h.computeVertexNormals();const m=S1(e),M=new kn(h,new ln({map:m.map,bumpMap:m.bump,bumpScale:2,color:new Ie(2.3,1.2,1.7),roughness:1}),Zh.length);M.castShadow=!0,M.receiveShadow=!0;const v=new kn(new Rs(.05,0),M.material,Zh.length*9);v.castShadow=!0;const p=Kn(640),g=new L,y=new L,x=new Map;Zh.forEach(([w,E],_)=>{const S=E==="lower"?Et.lowerTop(w)*.52:E==="ledge"?Ve(Et.lowerTop(w),Et.ledgeBack(w),.62):Et.crest(w)+.75;n.at(w,S,r),a.setFromUnitVectors(s,r.normal),M.setMatrixAt(_,c.compose(g.copy(r.position).addScaledVector(r.normal,.05),a,y.set(1,1,1)));for(let R=0;R<9;R+=1){const U=p()*6.3;n.at(w+Math.cos(U)*(.42+p()*.3),S+Math.sin(U)*(.34+p()*.22),r);const F=.5+p()*1.1;l.setFromAxisAngle(o.set(p()+.01,p(),p()).normalize(),p()*6),v.setMatrixAt(_*9+R,c.compose(g.copy(r.position).addScaledVector(r.normal,.05),l,y.set(F,F*.8,F)))}n.at(w,S,r),o.copy(r.normal).multiplyScalar(.6),o.y+=.8,a.setFromUnitVectors(s,o.normalize()),l.setFromAxisAngle(s,_*1.9);const P=r.position.clone().addScaledVector(r.normal,.16);x.set(_,new et().compose(P,a.clone().multiply(l),u)),this.all.push({id:_,u:w,v:S,kind:E==="ledge"?"wallflower":E==="coping"?"harebell":"strawberry",planted:!1,today:!1,grow:0,grown:!1,at:P})}),this.group.add(M,v);for(const w of Sb){const E=this.all.filter(G=>G.kind===w).map(G=>G.id),_=w==="wallflower"?Eb():w==="harebell"?Tb():Ab(),S=new hr(new Float32Array(E.length),1);S.setUsage(zx),_.setAttribute("aGrow",S);const P=new ki({vertexColors:!0,side:Vt}),R=new i1({side:Vt}),U=`attribute vec3 aAnchor;
attribute float aBorn;
attribute float aGrow;
uniform float uTime;
uniform float uWind;
`;P.onBeforeCompile=G=>{G.uniforms.uTime=this.shared.time,G.uniforms.uWind=this.shared.wind,G.vertexShader=U+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${Zg}`),G.fragmentShader=G.fragmentShader.replace("#include <normal_fragment_begin>",Hu)},R.onBeforeCompile=G=>{G.uniforms.uTime=this.shared.time,G.uniforms.uWind=this.shared.wind,G.vertexShader=U+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${Zg}`)};const F=new kn(_,P,E.length);F.customDepthMaterial=R,E.forEach((G,D)=>{const W=x.get(G);W&&F.setMatrixAt(D,W)}),F.castShadow=!0,F.receiveShadow=!0,F.frustumCulled=!1,F.visible=!1,this.group.add(F),this.meshes.push({kind:w,mesh:F,grow:S,ids:E})}}lay(e){for(const n of this.all)n.planted=e.includes(n.id),n.today=!1,n.grow=n.planted?.3:0,n.grown=!1}empty(e,n){return this.nearest(e,n,i=>!i.planted)}shade(e,n){return this.nearest(e,n,i=>i.grown)}nearest(e,n,i){let r=null;for(const s of this.all){if(!i(s))continue;const o=Math.hypot(s.u-e,s.v-n);(!r||o<r.distance)&&(r={pocket:s,distance:o})}return r}get grown(){return this.all.filter(e=>e.grown)}get setToday(){return this.all.filter(e=>e.today).length}update(e,n,i){this.frame+=1;for(const r of this.all)if(r.planted&&(r.grow<1&&(r.grow=Math.min(1,r.grow+e/wb*(1+n*1.4)),r.grow>=.94&&!r.grown&&(r.grown=!0,this.onGrown(r))),e>0&&(this.frame+r.id)%8===0)){const s=.4+1.7*Ye(0,1,r.grow);i.dampen(r.u,r.v-.1,s*.8,.85),i.grow(r.u,r.v,s,e*4,e*1.6)}for(const r of this.meshes){let s=!1;r.ids.forEach((o,a)=>{const l=this.all[o];s=s||l.planted,r.grow.setX(a,He(l.grow,0,1))}),r.mesh.visible=s,r.grow.needsUpdate=!0}}}const Jg=24,Rb=5;function Cb(){const t=[],e=[],n=[],i=(s,o,a,l)=>{t.push(...s,...o,...a);for(let c=0;c<3;c+=1)e.push(0,.9,.4),n.push(...l)};for(let s=0;s<15;s+=1){const o=s*2.4,a=.25+.95*(s/15),l=Math.cos(o)*Math.sin(a),c=Math.sin(o)*Math.sin(a),u=Math.cos(a),h=.035;i([-Math.sin(o)*h,.1,Math.cos(o)*h],[Math.sin(o)*h,.1,-Math.cos(o)*h],[l*.75,.1+u*.75,c*.75],[1,.82,.42]),i([l*.62-Math.sin(o)*.09,.1+u*.72,c*.62+Math.cos(o)*.09],[l*.62+Math.sin(o)*.09,.1+u*.72,c*.62-Math.cos(o)*.09],[l*.86,.1+u*.86,c*.86],[1,.95,.75])}for(let s=0;s<6;s+=1){const o=s/6*6.283,a=(s+1)/6*6.283;i([Math.cos(o)*.1,.02,Math.sin(o)*.1],[Math.cos(a)*.1,.02,Math.sin(a)*.1],[0,.18,0],[.7,.42,.14]),i([Math.cos(a)*.1,.02,Math.sin(a)*.1],[Math.cos(o)*.1,.02,Math.sin(o)*.1],[0,-.3,0],[.5,.28,.1])}const r=new Mt;return r.setAttribute("position",new Oe(t,3)),r.setAttribute("normal",new Oe(e,3)),r.setAttribute("color",new Oe(n,3)),r}class Pb{constructor(){this.ripe=[],this.flights=[],this.matrix=new et,this.spot=new L,this.size=new L,this.turn=new rn,this.up=new L(0,1,0),this.mesh=new kn(Cb(),new ki({vertexColors:!0,side:Vt,emissive:13142568,emissiveIntensity:.6}),Jg),this.mesh.frustumCulled=!1,this.mesh.count=0}clear(){this.ripe.length=0,this.flights.length=0}ripen(e){return this.ripe.length>=Rb||e.visited?!1:(e.visited=!0,this.ripe.push({flower:e,age:0}),!0)}nearest(e,n){let i=null;for(const{flower:r}of this.ripe){const s=Math.hypot(r.u-e,r.v-n);(!i||s<i.distance)&&(i={flower:r,distance:s})}return i}gather(e,n,i,r,s){const o=this.ripe.findIndex(a=>a.age>.3&&Math.hypot(a.flower.u-e,a.flower.v-n)<i);return o<0?!1:(this.fly(this.ripe[o].flower.at,r,s),this.ripe.splice(o,1),!0)}fly(e,n,i){this.flights.push({from:e.clone(),to:n,age:0,land:i})}update(e,n,i){let r=0;const s=(o,a)=>{r>=Jg||(this.turn.setFromAxisAngle(this.up,a),this.matrix.compose(this.spot,this.turn,this.size.set(o,o,o)),this.mesh.setMatrixAt(r,this.matrix),r+=1)};for(const o of this.ripe){o.age+=e,this.spot.copy(o.flower.at),this.spot.y+=.17+.035*Math.sin(n*1.8+o.flower.u*7);const a=1-Math.exp(-o.age*3);s(.2*a*(1+.5*Math.exp(-o.age*3)*Math.sin(o.age*12)),n*.5+o.flower.u),i.lamp(this.spot.x,this.spot.y+.05,this.spot.z,.34*a,1.1,.72,.25,.4+.12*Math.sin(n*2.4+o.flower.v*5))}for(let o=this.flights.length-1;o>=0;o-=1){const a=this.flights[o];a.age+=e/.62;const l=Ye(0,1,a.age);this.spot.lerpVectors(a.from,a.to,l),this.spot.y+=Math.sin(l*Math.PI)*.75,this.spot.z+=Math.sin(l*Math.PI)*.35,s(.22*(1-.4*St(3,l)),n*6),i.lamp(this.spot.x,this.spot.y,this.spot.z,.5,1.3,.85,.3,.7),Math.random()<e*40&&i.mote({x:this.spot.x,y:this.spot.y,z:this.spot.z,vy:-.1,span:.7,size:.035,r:1.6,g:1.1,b:.4}),a.age>=1&&(this.flights.splice(o,1),a.land())}this.mesh.count=r,r>0&&(this.mesh.instanceMatrix.needsUpdate=!0)}}const uc=[{at:0,sun:16754027,sunPower:1.5,high:5535647,low:15906188,hemi:11124696,ground:5919040,fill:.95,stars:.12},{at:.09,sun:16761994,sunPower:2.7,high:6263750,low:16045740,hemi:12177638,ground:7037256,fill:1,stars:0},{at:.28,sun:16771528,sunPower:3.2,high:5017552,low:13624042,hemi:12901616,ground:7301708,fill:1.05,stars:0},{at:.48,sun:16774108,sunPower:3.3,high:4163279,low:13230056,hemi:13230322,ground:7827535,fill:1.05,stars:0},{at:.72,sun:16768166,sunPower:3.3,high:5080765,low:15522224,hemi:12571362,ground:7825992,fill:1,stars:0},{at:.86,sun:16754014,sunPower:2.9,high:5008283,low:16168056,hemi:11121871,ground:7034432,fill:.95,stars:0},{at:.94,sun:16742984,sunPower:1.5,high:3359343,low:14845022,hemi:8688314,ground:4866104,fill:1.1,stars:.35},{at:1,sun:10991336,sunPower:.8,high:1844808,low:8020086,hemi:7307438,ground:3421242,fill:1.15,stars:1}],Lb=`
  varying vec3 vWay;
  void main() {
    vWay = normalize(position);
    vec4 at = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
    gl_Position = at.xyww;
  }`,Ib=`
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
  }`;function Nb(t,e){const n={uHigh:{value:new Ie},uLow:{value:new Ie},uSunColor:{value:new Ie},uSun:{value:new L(0,1,0)},uCloud:{value:0},uStars:{value:0},uRainbow:{value:0},uTime:{value:0}},i=new vn({uniforms:n,vertexShader:Lb,fragmentShader:Ib,side:Bn,depthWrite:!1,fog:!1}),r=new wt(new nn(60,40,24),i);r.frustumCulled=!1,r.renderOrder=-1;const s=new zd(16777215,3);s.castShadow=!0;const o=t.quality==="high"?2048:1024;s.shadow.mapSize.set(o,o),s.shadow.camera.left=-11,s.shadow.camera.right=11,s.shadow.camera.top=11,s.shadow.camera.bottom=-11,s.shadow.camera.near=4,s.shadow.camera.far=90,s.shadow.bias=-6e-4,s.shadow.normalBias=.045,s.shadow.radius=3;const a=new r1(16777215,7829367,1),l=new im(16777215,.012);e.fog=l,e.add(r,s,s.target,a);const c=new L(-.35,.75,.6),u=new Ie,h=new Ie,f=(m,M,v,p)=>m.setHex(M).lerp(h.setHex(v),p),d={dome:r,sun:s,hemisphere:a,fog:l,rain:0,cloud:0,rainbow:0,night:0,update(m,M,v,p){let g=0;for(;g<uc.length-2&&M>uc[g+1].at;)g+=1;const y=uc[g],x=uc[g+1],w=Ye(y.at,x.at,M);let E=0,_=0,S=0;for(const W of v)E=Math.max(E,Ye(W.from,W.from+.025,M)*(1-Ye(W.to-.03,W.to,M))*W.strength),_=Math.max(_,Ye(W.from-.05,W.from+.01,M)*(1-Ye(W.to-.03,W.to+.05,M))*Ve(.5,1,W.strength)),S=Math.max(S,Ye(W.to-.035,W.to+.005,M)*(1-Ye(W.to+.035,W.to+.075,M)));d.rain=E,d.cloud=_,d.rainbow=S*Ye(.1,.3,M),d.night=Ve(y.stars,x.stars,w),f(n.uHigh.value,y.high,x.high,w),f(n.uLow.value,y.low,x.low,w),f(n.uSunColor.value,y.sun,x.sun,w),s.color.copy(n.uSunColor.value),s.intensity=Ve(y.sunPower,x.sunPower,w)*Ve(1,.2,_),f(a.color,y.hemi,x.hemi,w),f(a.groundColor,y.ground,x.ground,w),a.intensity=Ve(y.fill,x.fill,w)*Ve(1,1.25,_)*1.25,u.setRGB(.5,.56,.6).multiplyScalar(Ve(.95,.35,d.night)),n.uHigh.value.lerp(u,_*.72),u.multiplyScalar(1.25),n.uLow.value.lerp(u,_*.6),n.uCloud.value=He(.18+_*.82,0,1),n.uStars.value=d.night,n.uRainbow.value=d.rainbow,n.uTime.value+=m,l.color.copy(n.uLow.value).lerp(n.uHigh.value,.22),l.density=Ve(.0085,.017,_)+.009*(1-Ye(0,.14,M));const P=Ve(-.32,1.12,M)*Math.PI,R=Math.max(.1,Math.sin(He(.05+M,0,1)*Math.PI)),U=Math.cos(He(P/1.44+.32,0,Math.PI)),F=Ve(.62,.95,Math.sin(M*Math.PI))-Ye(.7,.96,M)*1.15;n.uSun.value.set(U*1.15,R*1.05,F).normalize();const G=Ye(.955,.985,M);s.position.copy(n.uSun.value),G>0&&s.position.lerp(c,G).normalize();const D=22/o;s.target.position.set(Math.round(p.x/D)*D,Math.round(p.y/D)*D,Math.round(p.z/D)*D),s.position.multiplyScalar(42).add(s.target.position)}};return d}function Db(t){const e=new rm,n=t.canvas2d(16,128),i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,128);r.addColorStop(0,"#7fa6cf"),r.addColorStop(.46,"#e6ecdf"),r.addColorStop(.52,"#7b8655"),r.addColorStop(1,"#3b4128"),i.fillStyle=r,i.fillRect(0,0,16,128);const s=new Kx(n);s.colorSpace=Qn;const o=new wt(new nn(10,24,16),new Io({map:s,side:Bn})),a=new wt(new nn(1.3,16,12),new Io({color:new Ie(9,8,6.4)}));a.position.set(4,6,5),e.add(o,a);const l=new nl(t.renderer),c=l.fromScene(e,.03).texture;return l.dispose(),c}const hc=[[-15.4,"upper",.8],[-13.2,"lower",.72],[-9.2,"coping",.35],[-6.4,"upper",.62],[-.6,"lower",.8],[2.6,"coping",.3],[5.4,"upper",.7],[9.2,"upper",.86],[12.6,"lower",.7],[15.6,"upper",.66]],fc=6,Jh=7;class Ub{constructor(e,n){this.wall=e,this.group=new Lt,this.all=[],this.falls=[],this.point={position:new L,normal:new L},this.onDrip=()=>{};const i=hc.length*fc,r=new tl({color:12179942,roughness:.04,transparent:!0,opacity:.42,envMapIntensity:6,clearcoat:1,emissive:8828616,emissiveIntensity:.1});this.drops=new kn(new nn(1,12,9),r,i),this.drops.frustumCulled=!1,this.ferns=new kn(_m(),xm(n),hc.length*Jh),this.ferns.frustumCulled=!1,this.ferns.castShadow=!0;const s=new Ie;for(let o=0;o<hc.length*Jh;o+=1)this.ferns.setColorAt(o,s.setHSL(.23+o%3*.012,.55,.5));for(let o=0;o<i;o+=1)this.falls.push(0);this.group.add(this.drops,this.ferns)}lay(e,n,i,r){const s=hc.map(a=>({place:a,key:e()})).sort((a,l)=>a.key-l.key).map(a=>a.place),o=s.findIndex(a=>Math.abs(a[0])<6);s.unshift(...s.splice(o,1)),s.length=i,this.all=s.map(([a,l,c])=>{const u=Et.lowerTop(a),h=Et.ledgeBack(a),f=Et.crest(a),d=l==="lower"?u*c:l==="upper"?h+(f-h)*c:f+(Et.farEdge(a)-f)*c,m=l==="lower"?Math.min(d-.3,2.1):l==="upper"?d-u+.5:2.8;return this.wall.at(a,d,this.point),{u:a,v:d,run:m,running:!1,joined:!1,age:0,at:this.point.position.clone().addScaledVector(this.point.normal,.25),ferns:0}});for(let a=0;a<this.falls.length;a+=1)this.falls[a]=-(a%fc)*.9-e();this.release(n,r),n.soakNow(),this.update(0,0)}release(e,n){let i=0;for(const r of this.all)r.running||i>=n||(r.running=!0,i+=1,e.seep(r.u,r.v,r.run+1.1,.5));return i}update(e,n){const i=new et,r=new rn,s=new rn,o=new L,a=new L(0,1,0),l=new L(1,0,0),c=new L;let u=0,h=0;this.all.forEach((f,d)=>{if(f.running){f.joined&&(f.age+=e);for(let m=0;m<fc;m+=1){const M=d*fc+m;this.falls[M]+=e*(f.joined?.62:.45);const v=this.falls[M];if(v>=1&&(this.falls[M]=-.4-(m*37+d*11)%10*.13,m%2===0&&this.onDrip(f)),v<=0)continue;const p=Ye(.25,1,v)**1.6,g=f.v-p*f.run,y=f.u+Math.sin(g*2.6+f.u+m*.4)*.12*He(p*4,0,1)+(m-2.5)*.045;this.wall.at(y,g,this.point),c.copy(this.point.position).addScaledVector(this.point.normal,.045+.12*.5),r.setFromUnitVectors(a,this.point.normal);const w=.04*(Ye(0,.22,v)*(1-Ye(.93,1,v)))*(1+.25*Math.sin(m*1.9));i.compose(c,r,o.set(w*.85,w*.62,w*(1.1+p*1.6))),this.drops.setMatrixAt(u,i),u+=1}if(f.ferns=Ye(.2,5.5,f.age),f.ferns>0)for(let m=0;m<Jh;m+=1){const M=He(f.ferns*1.6-m*.085,0,1);this.wall.at(f.u+.62+.1*Math.sin(m*2.1),f.v+.12,this.point);const v=this.point.normal.clone().multiplyScalar(.8);v.y+=.75,r.setFromUnitVectors(a,v.normalize()),s.setFromAxisAngle(a,m*.9+f.u),r.multiply(s),s.setFromAxisAngle(l,-.9*(1-M)+Math.sin(n*.7+m)*.02),r.multiply(s);const p=M*(1.05+.35*Math.sin(m*1.7+f.u));i.compose(this.point.position,r,o.set(p,p,p)),this.ferns.setMatrixAt(h,i),h+=1}}}),this.drops.count=u,this.drops.instanceMatrix.needsUpdate=!0,this.ferns.count=h,this.ferns.instanceMatrix.needsUpdate=!0}}const Oc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Fb=new dm(-1,1,1,-1,0,1);class Ob extends Mt{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}}const kb=new Ob;class ym{constructor(e){this._mesh=new wt(kb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Fb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class L1 extends Ho{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof vn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=el.clone(e.uniforms),this.material=new vn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ym(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qg extends Ho{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Bb extends Ho{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class zb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new be);this._width=i.width,this._height=i.height,n=new $n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new L1(Oc),this.copyPass.material.blending=xs,this.timer=new Hw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qg!==void 0&&(o instanceof Qg?i=!0:o instanceof Bb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Hb extends Ho{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Gb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Uo extends Ho{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $n(s,o,{type:Yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new $n(s,o,{type:Yn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new $n(s,o,{type:Yn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=Gb;this.highPassUniforms=el.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=el.clone(Oc.uniforms),this.blendMaterial=new vn({uniforms:this.copyUniforms,vertexShader:Oc.vertexShader,fragmentShader:Oc.fragmentShader,premultipliedAlpha:!0,blending:lu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new Io,this._fsQuad=new ym(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new be(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new vn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new vn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Uo.BlurDirectionX=new be(1,0);Uo.BlurDirectionY=new be(0,1);const dc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Vb extends Ho{constructor(){super(),this.isOutputPass=!0,this.uniforms=el.clone(dc.uniforms),this.material=new n1({name:dc.name,uniforms:this.uniforms,vertexShader:dc.vertexShader,fragmentShader:dc.fragmentShader}),this._fsQuad=new ym(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Du?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Wb=new L(0,1,0);class Xb{constructor(e,n){this.camera=e,this.wall=n,this.yaw=0,this.pitch=0,this.bearing=0,this.lie=0,this.quiet=0,this.focus=new L,this.point={position:new L,normal:new L},this.goal=new L,this.right=new L(1,0,0),this.ahead=new L(0,1,0)}reset(){this.yaw=0,this.pitch=0,this.quiet=0}look(e,n,i,r){this.yaw=He(this.yaw-e,-1.2,1.2),this.pitch=He(this.pitch-n,-.75,.95),this.quiet=Math.abs(e)+Math.abs(n)>4e-4?0:this.quiet+r,i&&this.quiet>4&&(this.yaw*=1-St(.35,r),this.pitch*=1-St(.35,r))}place(e,n,i,r,s,o,a){this.wall.at(e,n,this.point),this.goal.copy(this.point.position).addScaledVector(this.point.normal,.35);const l=Ye(.1,.95,this.point.normal.y);r?(this.focus.copy(this.goal),this.bearing=this.wall.facing(e),this.lie=l):(this.focus.lerp(this.goal,St(4.5,i)),this.bearing+=(this.wall.facing(e)-this.bearing)*St(1.6,i),this.lie+=(l-this.lie)*St(1.5,i));const c=He(1.25/this.camera.aspect,1,1.75),u=5.9*Ve(1,c,.55)*s,h=He(Ve(.17,.42,this.lie)+this.pitch+a,-.3,1.3),f=this.bearing+this.yaw,d=Math.cos(h)*u;this.camera.position.set(this.focus.x+Math.sin(f)*d,Math.max(.7,this.focus.y+Math.sin(h)*u),this.focus.z+Math.cos(f)*d),this.right.set(Math.cos(f),0,-Math.sin(f)),this.camera.lookAt(this.focus.x-this.right.x*o,this.focus.y+Ve(.35,1.2,this.lie)+(s-1)*.6,this.focus.z-this.right.z*o),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(this.ahead),this.ahead.addScaledVector(Wb,.9).normalize()}}const jg=`
  uniform float uQuiet;
  float quiet(vec2 at) {
    float sides = 0.55 + 0.45 * smoothstep(0.12, 0.42, abs(at.x - 0.5));
    return uQuiet * (0.62 * smoothstep(0.24, 0.03, at.y) * sides + 0.5 * smoothstep(0.86, 0.98, at.y));
  }`;function qb(t,e,n){const i=new be,r=new be;t.renderer.getDrawingBufferSize(r);const s=new $n(Math.max(1,r.x),Math.max(1,r.y),{type:Yn,samples:4}),o=new zb(t.renderer,s);o.setPixelRatio(1),o.setSize(Math.max(1,r.x),Math.max(1,r.y)),o.addPass(new Hb(e,n)),o.addPass(new Uo(new be(r.x/2,r.y/2),.22,.7,.9)),o.addPass(new Vb);const a={value:null},l={value:0},c={value:0};o.addPass(new L1(new vn({uniforms:{tDiffuse:a,uGlow:l,uQuiet:c},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uGlow;
      ${jg}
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
        c *= 1.0 - quiet(vUv);
        c += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
        gl_FragColor = vec4(c, 1.0);
      }`})));const u=new wt(new Ns(2,2),new vn({uniforms:{uQuiet:c},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`varying vec2 vUv;
${jg}
void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, quiet(vUv)); }`}));return u.frustumCulled=!1,u.renderOrder=1e3,e.add(u),{glow:l,quiet:c,render(h){if(u.visible=t.quality==="low",t.quality==="low"){h.render(e,n);return}h.getDrawingBufferSize(i),i.equals(r)||(r.copy(i),o.setSize(i.x,i.y)),o.render()}}}const la=6,Qh=6,ev=9;function tv(t,e){const n=t.getAttribute("position"),i=new Float32Array(n.count*3);for(let r=0;r<n.count;r+=1)i.set(e(n.getX(r),n.getY(r),n.getZ(r)),r*3);return t.setAttribute("color",new gn(i,3)),t.deleteAttribute("uv"),t}function Yb(){const t=tv(new nn(1,14,10).scale(.62,.6,.95),(n,i,r)=>(r<-.62?[.95,.9,.8]:Math.sin(r*7.5+.6)>-.1?[1,.62,.1]:[.09,.06,.04]).map(s=>s*(.8+i*.35))),e=tv(new nn(.36,10,8).translate(0,.02,1),()=>[.07,.05,.04]);return T1([t,e])}function nv(t,e){const n=[],i=[],r=[];for(let o=0;o<t.length-1;o+=1){const[a,l]=t[o],[c,u]=t[o+1],h=(f,d,m)=>{n.push(f*m,0,d*m),i.push(0,1,0),r.push(...e(Math.hypot(f,d)*m,m))};h(0,0,0),h(a,l,.74),h(c,u,.74),h(a,l,.74),h(a,l,1),h(c,u,1),h(a,l,.74),h(c,u,1),h(c,u,.74)}const s=new Mt;return s.setAttribute("position",new Oe(n,3)),s.setAttribute("normal",new Oe(i,3)),s.setAttribute("color",new Oe(r,3)),s}function $b(){const t=[],e=[],n=[],i=s=>{for(const[o,a,l,c]of s)t.push(o,a,l),e.push(c),n.push(0,1,0)};for(const s of[-1,1])i([[0,0,.16,0],[s*.42,.02,.2,.45],[0,0,-.1,0]]),i([[0,0,-.1,0],[s*.42,.02,.2,.45],[s*.4,.02,.02,.45]]),i([[s*.42,.02,.2,.45],[s*1.02,0,-.24,1.1],[s*.4,.02,.02,.45]]),i([[0,0,-.1,0],[s*.05,0,-.12,0],[s*.17,0,-.62,0]]),i([[0,.03,.4,0],[s*.075,0,.14,0],[0,-.02,-.24,0]]);const r=new Mt;return r.setAttribute("position",new Oe(t,3)),r.setAttribute("normal",new Oe(n,3)),r.setAttribute("aBeat",new Oe(e,1)),r}class Kb{constructor(e,n){this.wall=n,this.group=new Lt,this.hum=0,this.bees=[],this.butterflies=[],this.beating={uTime:{value:0},uRate:{value:9}},this.wren=new Lt,this.wrenHead=new Lt,this.wrenAt={u:-1.5,v:0,heading:.4,hop:0,wait:1,gone:0},this.point={position:new L,normal:new L},this.matrix=new et,this.turn=new rn,this.other=new rn,this.spot=new L,this.size=new L,this.up=new L(0,1,0),this.forward=new L(0,0,1),this.onSeed=()=>{},this.onWren=()=>{};const i=w1(e);this.beeMesh=new kn(Yb(),new ln({vertexColors:!0,roughness:.85}),la),this.beeMesh.castShadow=!0;const r=nv([[.1,.32],[.5,.42],[1.1,.3],[1.3,0],[1.05,-.3],[.45,-.32],[.1,-.15]],()=>[.9,.95,1]);this.beeWings=new kn(r,new ln({color:15266559,transparent:!0,opacity:.42,side:Vt,roughness:.2,depthWrite:!1}),la*2);const s=nv([[.02,.75],[.5,1.02],[.98,.95],[.86,.4],[.66,.08],[.82,-.32],[.62,-.78],[.26,-.82],[.02,-.4]],(h,f)=>f>.9?[.1,.07,.06]:h>.55&&h<.68?[1,.78,.3]:[1,.42-h*.12,.08]);this.wings=new kn(s,new ki({vertexColors:!0,side:Vt,emissive:16777215,emissiveIntensity:0}),Qh*2),this.wings.castShadow=!0;const o=new ki({color:2107452,side:Vt});o.onBeforeCompile=h=>{h.uniforms.uTime=this.beating.uTime,h.uniforms.uRate=this.beating.uRate,h.vertexShader=`attribute float aBeat;
uniform float uTime;
uniform float uRate;
${h.vertexShader}`.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float own = float(gl_InstanceID) * 1.7;
        float glide = smoothstep(-0.2, 0.5, sin(uTime * 0.7 + own));
        transformed.y += sin(uTime * uRate + own) * aBeat * mix(0.08, 0.42, glide);`)},this.flock=new kn($b(),o,ev);for(const h of[this.beeMesh,this.beeWings,this.wings,this.flock])h.frustumCulled=!1,h.count=0,this.group.add(h);for(let h=0;h<la;h+=1)this.bees.push({at:new L,way:new L(0,0,1),goal:null,stay:0,seed:h*7.3,out:!1});for(let h=0;h<Qh;h+=1)this.butterflies.push({at:new L,heading:0,seed:h*5.1,here:0});const a=(h,f,d)=>new ln({map:i.map,bumpMap:i.bump,bumpScale:.8,color:new Ie(h,f,d),roughness:.85}),l=a(1.75,1.15,.74),c=a(4.2,3.8,3.3),u=(h,f,d)=>{const m=new wt(f,d);return m.castShadow=!0,m.receiveShadow=!0,h.add(m),m};u(this.wren,new nn(.3,22,16).scale(.88,.92,1.18).rotateX(-.3).translate(0,.42,0),l),u(this.wren,new nn(.255,20,14).scale(.86,.9,1.02).translate(0,.37,.095),c);for(const h of[-1,1]){u(this.wren,new nn(.2,14,10).scale(.3,.72,1.28).rotateX(-.35).translate(h*.235,.45,-.07),a(1.15,.7,.42));const f=u(this.wren,new gr(.012,.014,.24,5).translate(h*.09,.1,.02),a(1.6,1.2,.95));f.receiveShadow=!1}this.wrenTail=u(this.wren,new Is(.13,.03,.34).translate(0,0,-.16),a(1.15,.7,.42)),this.wrenTail.position.set(0,.52,-.28),u(this.wrenHead,new nn(.195,18,14),l);for(const h of[-1,1]){const f=u(this.wrenHead,new nn(.028,8,6).translate(h*.145,.045,.115),new ln({map:i.map,color:1182728,roughness:.1}));f.receiveShadow=!1,u(this.wrenHead,new nn(.06,8,6).scale(.5,.35,1.7).rotateX(.15).translate(h*.148,.1,.07),c)}u(this.wrenHead,new am(.03,.17,6).rotateX(Math.PI/2+.12).translate(0,0,.255),a(.8,.65,.5)),this.wrenHead.position.set(0,.66,.2),this.wren.add(this.wrenHead),this.group.add(this.wren)}clear(){for(const e of this.bees)e.out=!1,e.goal=null;for(const e of this.butterflies)e.here=0;this.wrenAt.u=-1.5,this.wrenAt.v=Et.lowerTop(-1.5)+.35,this.wrenAt.heading=.4,this.wrenAt.gone=0,this.wrenAt.hop=0,this.hum=0}sendWrenAway(){this.wrenAt.gone=1}update(e){this.updateBees(e),this.updateButterflies(e),this.updateFlock(e),this.updateWren(e)}pickFlower(e,n){const{all:i}=e.flowers;let r=null,s=1/0;for(let o=0;o<14&&i.length>0;o+=1){const a=i[Math.floor(Math.random()*i.length)];if(!a.opening||a.open<.9||a.visited||this.bees.some(u=>u!==n&&u.goal===a))continue;const l=Math.hypot(a.u-e.u,a.v-e.v),c=Math.abs(l-3.2)+n.at.distanceTo(a.at)*.35+Math.random()*2;c<s&&(s=c,r=a)}return r}updateBees(e){const{dt:n,time:i}=e,r=e.rain<.1&&e.day>.12&&e.day<.88,s=e.flowers.opened,o=r&&s>=3?He(1+Math.floor(s/35),1,la):0;let a=0,l=0;for(let c=0;c<la;c+=1){const u=this.bees[c];if(c<o&&!u.out&&(u.out=!0,u.goal=null,u.at.copy(e.focus).add(this.spot.set((c%2?1:-1)*9,5+c,6))),!u.out)continue;if(c>=o){if(u.at.y+=n*3.2,u.at.x+=n*(c%2?2.4:-2.4),u.at.y>e.focus.y+11){u.out=!1;continue}}else{(!u.goal||!e.flowers.all.includes(u.goal))&&(u.goal=this.pickFlower(e,u),u.stay=3.5+Math.random()*3),u.goal?this.spot.copy(u.goal.at):this.spot.copy(e.focus).add(this.size.set(Math.sin(i*.4+u.seed)*3.5,1.6,1.8)),this.spot.y+=.16+.05*Math.sin(i*5+u.seed);const f=u.at.distanceTo(this.spot),d=Math.min(1,f)*.9;this.spot.x+=Math.sin(i*3.1+u.seed)*d,this.spot.y+=Math.sin(i*2.3+u.seed*2)*d*.7+Math.min(.8,f*.12),this.spot.z+=.1+Math.min(1.1,f*.25),this.size.copy(this.spot).sub(u.at);const m=Math.min(this.size.length(),Math.min(4.4,.7+f*1.7)*n);this.size.lengthSq()>1e-4&&(this.size.normalize(),u.at.addScaledVector(this.size,m),this.size.y*=.3,u.way.lerp(this.size,St(4,n)).normalize()),u.goal&&f<.42&&(u.stay-=n,u.stay<=0&&(e.seeds.ripen(u.goal)?this.onSeed(u.goal):u.goal.visited=!0,u.goal=null))}this.turn.setFromUnitVectors(this.forward,u.way);const h=.135;this.matrix.compose(u.at,this.turn,this.size.set(h,h,h)),this.beeMesh.setMatrixAt(a,this.matrix);for(const f of[0,1])this.other.setFromAxisAngle(this.forward,(f?1:-1)*(.35+.3*Math.sin(i*61+c))+(f?0:Math.PI)),this.spot.copy(u.at),this.spot.y+=.075,this.matrix.compose(this.spot,this.other.premultiply(this.turn),this.size.set(h*1.15,h*1.15,h*1.15)),this.beeWings.setMatrixAt(a*2+f,this.matrix);l+=1/(1+u.at.distanceToSquared(e.focus)*.35),a+=1}this.hum=Math.min(1,l),this.beeMesh.count=a,this.beeWings.count=a*2,this.beeMesh.instanceMatrix.needsUpdate=!0,this.beeWings.instanceMatrix.needsUpdate=!0}updateButterflies(e){const{dt:n,time:i}=e,r=e.plants.grown;let s=0;for(let o=0;o<Qh;o+=1){const a=this.butterflies[o],l=o<r.length?r[o]:null,c=l!==null&&e.rain<.12&&e.day<.86;if(l&&c&&a.here<=0&&a.at.copy(l.at).add(this.spot.set(4,5,4)),a.here=He(a.here+(c?n*.8:-n*.5),0,1),a.here<=0||!l)continue;const u=Ye(.25,.6,Math.sin(i*.33+a.seed)),h=(1-u)*(1.3+.5*Math.sin(i*.21+a.seed)),f=i*.7+a.seed;this.spot.copy(l.at),this.spot.x+=Math.cos(f)*h,this.spot.y+=(l.kind==="strawberry"?.85:1.85)+(1-u)*(.35+.45*bn(i*1.7,a.seed,5))+(1-a.here)*4,this.spot.z+=Math.sin(f)*h*.7+.12;const d=this.spot.x-a.at.x,m=this.spot.z-a.at.z;if(a.at.lerp(this.spot,St(2.2,n)),Math.hypot(d,m)>.05){let p=Math.atan2(d,m)-a.heading;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;a.heading+=p*St(3,n)}const M=u>.8?.75+.55*Math.sin(i*1.6+a.seed):.35+.95*Math.sin(i*15+a.seed);this.turn.setFromAxisAngle(this.up,a.heading);const v=.23*Math.min(1,a.here*3);for(const p of[1,-1])this.other.setFromAxisAngle(this.forward,p*M),this.matrix.compose(a.at,this.other.premultiply(this.turn),this.size.set(v*p,v,v)),this.wings.setMatrixAt(s,this.matrix),s+=1}this.wings.count=s,this.wings.instanceMatrix.needsUpdate=!0}updateFlock(e){const{time:n,day:i}=e,r=Ye(.5,.56,i)*(1-Ye(.87,.9,i))*(1-e.rain*.8),s=Ye(.905,.94,i),o=s>0?Math.round(4*s):Math.round(ev*r);this.beating.uTime.value=n,this.beating.uRate.value=s>0?17:9;for(let a=0;a<o;a+=1){const l=s>0,c=a*2.7,u=l?.62:.34,h=(d,m)=>m.set(e.focus.x+Math.cos(d*u+c)*(9+a%3*4)+Math.sin(d*.9+c*3)*(l?2.4:1.2),e.focus.y+(l?4:7)+a%4*1.4+Math.sin(d*.8+c*2)*(l?1.5:2.2),-11-a%3*3+Math.sin(d*u+c)*6);h(n,this.spot),h(n+.06,this.size),this.size.sub(this.spot).normalize(),this.turn.setFromUnitVectors(this.forward,this.size),this.other.setFromAxisAngle(this.forward,.5*Math.sin(n*u+c));const f=l?.5:.85;this.matrix.compose(this.spot,this.turn.multiply(this.other),this.size.set(f,f,f)),this.flock.setMatrixAt(a,this.matrix)}this.flock.count=o,this.flock.instanceMatrix.needsUpdate=!0}updateWren(e){const{dt:n,time:i,day:r}=e,s=this.wrenAt,o=Math.hypot(s.u-e.u,s.v-e.v)<1.7||e.rain>.12||r>.17;if((s.gone>0||o)&&(s.gone=Math.min(1,s.gone+n*.55)),this.wren.visible=s.gone<1,!this.wren.visible)return;s.wait-=n,s.wait<=0&&s.gone===0&&(s.hop=1,s.wait=1.2+Math.random()*2.8,s.heading=Math.random()*Math.PI*1.1+Math.PI,Math.random()<.55&&this.onWren()),s.hop=Math.max(0,s.hop-n*3.4),s.hop>0&&(s.u=He(s.u+Math.cos(s.heading)*n*.7,-2.6,-.6)),Ms(this.wren,this.wall,s.u,s.v,s.heading,.02+Math.sin(s.hop*Math.PI)*.22);const a=Math.max(0,Math.sin(i*9))*Ye(.7,.2,Math.abs(s.wait-.6));if(this.wrenHead.rotation.set(-.15-a*.3,Math.sin(i*.9)*.5+Math.sin(i*2.3)*.2,0),this.wrenTail.rotation.x=.95+.14*Math.sin(i*6)*Ye(.2,.9,Math.sin(i*.7)+.4),s.gone>0){const l=s.gone;this.wren.position.add(this.spot.set(-l*5,l*9*l+l*2,-l*l*13)),this.wren.rotation.z=Math.sin(i*40)*.16}}}const Zb=390,iv=1.1,Jb=1.8,rv=.34,Qb=1.55,jb=9,eR=3,tR=3,nR=6,iR=3,jh=5,rR=1.05,sv=1.25,ov=7,sR=.8;function oR(t){const e=new rm,n=new ci(46,16/9,.12,420);e.environment=Db(t);const i=z3(),r=new pb,s={field:{value:r.texture},time:{value:0},wet:{value:0},wind:{value:.3},pulse:{value:new Wt(0,0,0,0)},pulseTint:{value:new Ie}},o=Nb(t,e),a=cb(t,i,s);e.add(lb(t,i,s),a.group,fb(t,i,s));const l=yb(t,s),c=new Q3(t,i),u=new rb(i,s),h=new Ub(i,s),f=new j3(t,i),d=new $3(t,i),m=new bb(t,i,s),M=new Pb,v=new Kb(t,i),p=new nb(i,d),g=new O3;e.add(l.group,c.group,u.mesh,h.group,f.group,m.group,M.mesh,v.group,p.group,d.group);const y=Z3(t),x=new Xb(n,i),w=qb(t,e,n),E={position:new L,normal:new L},_=new L,S=new L,P=new L,R=new L,U=new L(0,.6,.6),F=new Ie(.62,.85,.25),G=new Ie(.6,.85,1),D=new Ie(1,.86,.8),W=new Ie(1,.82,.4),ee=new Ie(.62,.4,.24),O=new Ie(.9,1,.35),I=new Ie(.8,.9,1);let b=0,C=1.5,B=0,te=0,Y=Math.PI/2,H=0,V=0,oe=!1,le=!1,de=.6,Re=0,Je=0,ve=0,qe=0,ke=0,We=0,it=null,dt=0,Xe=!1,ot=!1,Xt=0,At=0,It=0,zt=0,Ut=[],q={from:.34,to:.46},bt=Kn(1);const Qe=[],tt=[],Se=new Set,lt=[];let Pe=0,Ge=0,N=0,T=0,Z=0,fe=!1,ue=!1,xe="",we=0,ae=9,ce=0;const pe=(ne,Ae=5)=>{lt.length<3&&lt.push({text:ne,seconds:Ae})},k=(ne,Ae=5)=>{lt.unshift({text:ne,seconds:Ae}),lt.length=Math.min(lt.length,3),Pe=Math.min(Pe,1)},se=(ne,Ae,rt=5)=>{Se.has(ne)||(Se.add(ne),pe(Ae,rt))},re=()=>h.all.filter(ne=>ne.joined).length,Ee=()=>f.all.filter(ne=>ne.found).length,Me=()=>Math.floor(r.share*100),z=()=>Math.round(r.share*3e3)+u.opened*8+re()*150+Ee()*100+dt*200+m.setToday*120+p.count("door")*60+g.met*250,K=(ne,Ae,rt,ft=1)=>{s.pulse.value.set(ne-En,Ae,0,0),s.pulseTint.value.copy(rt),ae=0,ce=t.reducedMotion?ft*.45:ft},he=(ne,Ae)=>{const rt=g.note(ne,Ae);rt&&(y.play("aim"),K(b,C,W,1.3),i.at(b,C,E),d.puff(E.position,E.normal,30,1.3,W),pe(g.met===g.all.length?"That is every aim for today. The rest of the light is yours.":rt.line,5))};u.onOpen=(ne,Ae)=>{oe&&(y.bloom(ne),d.puff(Ae,U,3,.35,D))},v.onSeed=ne=>{oe&&(d.puff(ne.at,U,5,.3,W),se("bee","A bee has been here, and left a seed. Creep close to take it up.",6))},v.onWren=()=>{oe&&y.play("wren")},m.onGrown=ne=>{oe&&(y.play("sprout"),K(ne.u,ne.v,F,1.2),d.puff(R.copy(ne.at).addScaledVector(U,1.6),U,26,.9,D),ne.today&&se("grown",ne.kind==="wallflower"?"The wallflower is out. The snail can shelter under it now.":ne.kind==="harebell"?"The harebells are out. The snail can shelter under them now.":"The strawberry is in fruit. The snail can shelter under it now.",5))},p.onCaught=(ne,Ae)=>{y.play("light"),ve=Math.max(ve,.45),K(b,C,O,.7),d.puff(ne,U,8,.4,O),Ae===1&&se("firefly","It has settled in your cups. Take it to the snail's hollow, and any others you meet.",6)},p.onDoor=(ne,Ae)=>{y.play("door"),K(mt.u,mt.v,W,.9),d.puff(ne,U,12,.5,W),se("door","A light over the snail's door.",4),he("lights",Ae)},h.onDrip=ne=>{if(!oe)return;const Ae=R.copy(ne.at).applyMatrix4(n.matrixWorldInverse).x;y.drip(Math.hypot(ne.u-b,ne.v-C),He(Ae/7,-.9,.9))};const $=ne=>{bt=Kn(ne*7919+13);const Ae=()=>(bt()-.5)*.04,rt=.18+Ae(),ft=.52+Ae(),pt=.72+Ae()*.4;Ut=[{from:rt,to:rt+.11,strength:1},{from:ft,to:ft+.12,strength:1},{from:pt,to:pt+.07,strength:.65}],q={from:.355,to:ft-.07},r.clear(),h.lay(bt,r,jb,eR),f.lay(bt,nR),u.clear(),d.clear(),M.clear(),v.clear(),p.clear(),T=0,Z=0,Qe.length=0,We=Math.floor(bt()*6)},ge=(ne,Ae=.75)=>{let rt=0;for(let ft=0;ft<ne*5&&rt<ne;ft+=1){const pt=Math.random()*Math.PI*2,Ct=.42+Math.random()*Ae,jt=He(b+Math.cos(pt)*Ct,-jn,jn),en=He(C+Math.sin(pt)*Ct,.6,Et.farEdge(jt)-.2);r.coverAt(jt,en)>.4&&u.plant(jt,en,We)&&(rt+=1)}return rt},Ne=()=>{const ne=m.grown.map(Ae=>({u:Ae.u,v:Ae.v}));for(let Ae=0;Ae<u.all.length;Ae+=9)u.all[Ae].opening&&ne.push(u.all[Ae]);if(ne.length<8)for(const Ae of h.all)Ae.joined&&ne.push(Ae);if(ne.length<12)for(const Ae of[-9,-6,-3,3,6,9]){const rt=He(b+Ae,-jn+1,jn-1);ne.push({u:rt,v:Et.lowerTop(rt)+.4})}return ne},_e=(ne,Ae,rt)=>{H+=ne,s.time.value=H,o.update(ne,V,Ut,x.focus),Re+=(Math.min(1,o.rain*1.3)-Re)*St(o.rain>Re?.5:.06,ne),s.wet.value=Re,s.wind.value=.22+o.cloud*.35+.12*Math.sin(H*.21),r.update(ne,o.rain),Ge-=ne,Ge<=0&&(Ge=.4,a.sort(r)),u.update(ne,o.rain,b,C),h.update(ne,H),f.update(ne),m.update(ne,o.rain,r),ae+=ne,s.pulse.value.z=ae*5.2,s.pulse.value.w=ce*(1-Ye(.15,1.2,ae)),w.glow.value=Ye(.72,.88,V)*(1-Ye(.93,1,V))+(1-Ye(0,.12,V))*.7,w.quiet.value+=((oe?1-Ye(.96,.99,V):0)-w.quiet.value)*St(2,ne),t.renderer.toneMappingExposure=1.02+o.night*.65,e.environmentIntensity=.32*(1-o.night*.6),ve=Math.max(0,ve-ne*1.6),Ms(l.group,i,b,C,Y,.08,St(7,ne)),i.at(b,C,E),v.update({dt:ne,time:H,day:V,rain:o.rain,night:o.night,focus:x.focus,u:b,v:C,flowers:u,seeds:M,plants:m}),M.update(ne,H,d);const ft=V>sR&&o.rain<.1?4+Math.min(4,m.grown.length)+Math.min(3,Math.floor(u.opened/70)):0;p.update({dt:ne,time:H,most:ft,u:b,v:C,stand:E.position,normal:E.normal,perches:Ne,playing:oe}),l.update(ne,{side:rt,front:Ae,dew:de,shelter:Je,seeds:T,surge:t.reducedMotion?ve*.4:ve,time:H}),d.update(ne,x.focus,b,o.rain,1-o.night,Ye(.86,.95,V))},je=ne=>db({input:ne,day:V,rain:o.rain,need:it,awake:c.mood!=="asleep",abed:c.mood==="abed",spellDone:Xe,bedMade:ot,hasGrown:fe,drips:re(),dripsRunning:h.all.filter(Ae=>Ae.running).length,dripsInAll:h.all.length,buds:u.all.length,opened:u.opened,seeds:T,ripe:M.ripe.length,planted:m.setToday,room:m.empty(b,C)!==null,wild:p.count("wild"),riding:p.count("riding"),finds:f.all.length-Ee()}),Rt=()=>{zt=z(),le=!0,oe=!1,y.play("dusk"),It+=1,t.store.set("days",It);const ne=m.all.filter(Ct=>Ct.today).map(Ct=>Ct.id);t.store.set("garden",(ne.length>0?ne:m.all.filter(Ct=>Ct.planted).map(Ct=>Ct.id)).slice(-3).join(","));const Ae=c.mood==="abed"||c.mood==="tucked",rt=u.opened,ft=p.count("door"),pt=ft>1?`with ${ft} fireflies over its door`:ft===1?"with a firefly over its door":"and the stone is cool";t.end({won:!0,title:g.met===g.all.length?"As good a day as moss can have":Ae?"Goodnight, snail":rt>=40?"The wall is in flower":"A good day for moss",reason:Ae?`The snail is asleep, ${pt}. The wall is greener than it was at dawn.`:`The sun is down${ft>0?`, and ${ft===1?"a firefly hangs":`${ft} fireflies hang`} over the snail's hollow`:" and the stone is cool"}. The wall is greener than it was at dawn.`,results:[{label:"Aims met",value:`${g.met}/${g.all.length}`},{label:"Wall covered",value:`${Me()}%`},{label:"Drips reached",value:`${re()}/${h.all.length}`},{label:"Flowers opened",value:String(rt)},{label:"Seeds planted",value:String(m.setToday)},{label:"Snail sheltered",value:String(dt)}]})};return(()=>{$(4),b=-4.6,C=Et.lowerTop(b)+.55,V=.13;for(let ne=0;ne<46;ne+=1){const Ae=-4+(bt()-.5)*12;r.grow(Ae,He(Et.lowerTop(Ae)+.7+(bt()-.6)*4.6,.6,9),.6+bt()*1.5,1,.5+bt()*.5)}r.grow(b,C,3,1,1);for(let ne=0;ne<26;ne+=1)ge(3,2.4);for(const ne of h.all)ne.joined=r.coverAt(ne.u,ne.v)>.5,ne.age=9;for(const ne of u.all)ne.opening=!0,ne.grown=1,ne.open=1;m.lay([2,4,5,6]);for(const ne of m.all)ne.planted&&(ne.grow=.99);c.reset(b+1.35,C+.12),c.mood="roaming",c.out=1,de=.8,x.reset(),x.place(b,C,0,!0,1,0,0),Ms(l.group,i,b,C,Y,.08)})(),_e(.016,0,0),{scene:e,camera:n,start(){It=Math.max(0,Math.floor(Number(t.store.get("days"))||0)),$(It+1),b=.4,C=1.5,B=0,te=0,Y=Math.PI/2,V=0,de=.6,Re=0,Je=0,ve=0,qe=0,ke=0,it=null,dt=0,Xe=!1,ot=!1,Xt=0,Pe=0,N=0,lt.length=0,Se.clear(),le=!1,oe=!0,r.grow(b,C,1.5,1,.5),c.reset(4.4,Et.lowerTop(4.4)+.5),x.reset(),x.place(b,C,0,!0,1,0,0),Ms(l.group,i,b,C,Y,.08),y.play("dawn"),Ge=0,fe=!1,ue=!1,xe="",we=performance.now(),g.clear();const ne=t.store.get("garden"),Ae=typeof ne=="string"?ne.split(",").map(Number).filter(rt=>m.all.some(ft=>ft.id===rt)):[];m.lay(Ae.slice(0,3)),pe(It===0?"You are a patch of moss. There is no hurry. Listen for dripping water.":`Day ${It+1} on the wall. The water has moved in the night. Listen for it.`,6),pe(Ae.length>0?"What you planted yesterday has come up again. Today's five aims are on the counters.":"There are five small aims for the day, on the counters. None of them has to be met.",6)},update(ne,Ae){if(!oe)return;const rt=performance.now(),ft=(rt-we)/1e3;we=rt,V=Math.min(1,V+(ft>ne&&ft<.6?ft:ne)/Zb);const pt=Ye(.962,.997,V),Ct=Math.hypot(Ae.move.x,Ae.move.y);x.look(Ae.look.x,Ae.look.y,Ct>.1,ne),i.along(b,_),i.up(b,C,S),P.copy(x.right).multiplyScalar(Ae.move.x).addScaledVector(x.ahead,Ae.move.y);let jt=P.dot(_),en=P.dot(S);const Mn=Math.hypot(jt,en),Mr=Ae.held("secondary");if(Je=Mr?1:0,Mr&&!ue&&(y.play("shelter"),K(b,C,F,.4)),ue=Mr,Mn>.001){const j=He(r.coverAt(b+jt/Mn*.7,C+en/Mn*.7),0,1),me=(iv+(Jb-iv)*j)*Math.min(1,Ct)*(Mr?.3:1)*(1-pt);jt=jt/Mn*me,en=en/Mn*me}B+=(jt-B)*St(6,ne),te+=(en-te)*St(6,ne);const fl=b,es=C;b=He(b+B*ne,-jn,jn),C=He(C+te*ne,.75,Et.farEdge(b)-.35);const dl=Math.hypot(b-fl,C-es)/Math.max(ne,.001);if(Xt+=(Math.min(1,dl/1.8)-Xt)*St(8,ne),dl>.25){let j=Math.atan2(te,B)-Y;for(;j>Math.PI;)j-=Math.PI*2;for(;j<-Math.PI;)j+=Math.PI*2;Y+=j*St(5,ne)}if(r.grow(b,C,.95,ne*2.2,ne*.3),de=He(de+ne*(.012+r.dampAt(b,C)*.13+o.rain*.05),0,1),qe-=ne,Ae.pressed("primary")&&qe<=0){const j=de>=rv;Qe.push({u:b,v:C,reach:j?Qb:.8,age:0}),de=Math.max(0,de-rv),ve=j?1:.5,qe=.45,fe=!0,K(b,C,F,j?1:.35),y.play(j?"grow":"dry"),i.at(b,C,E),d.puff(E.position,E.normal,j?26:9,1.1,F),j||se("dry","Low on dew. Drink where the stone is dark and wet.",5)}for(let j=Qe.length-1;j>=0;j-=1){const me=Qe[j];me.age+=ne,r.grow(me.u,me.v,.5+me.reach*Ye(0,.9,me.age),ne*5,ne*.9),me.age>1.1&&Qe.splice(j,1)}if(ke-=ne,Ae.held("use")&&ke<=0){ke=.4;const j=o.rain>.25;ge(j?2:1)>0?(ve=Math.max(ve,.35),y.play("bud"),ae>.5&&K(b,C,D,.4),j||se("bud","Buds. They will wait here and open when it rains.",5)):Ae.pressed("use")&&(y.play("dry"),ve=Math.max(ve,.2),se("full","No room for more flowers here. Creep on a little.",4))}if(he("flowers",u.opened),T+Z<jh&&M.gather(b,C,rR,l.group.position,()=>{Z-=1,T+=1,ve=Math.max(ve,.5),y.play("seed"),K(b,C,W,.45),se("seed",`A seed. Look for a pocket of dark earth, and use ${ho(Ae,"Plant","Space","A")} beside it.`,6)})&&(Z+=1),Ae.pressed("jump")){const j=m.empty(b,C);if(T>0&&j&&j.distance<sv){const me=j.pocket;T-=1,me.planted=!0,me.today=!0,me.grow=0,me.grown=!1,ve=Math.max(ve,.6),y.play("light");const De=m.setToday;M.fly(l.group.position,me.at,()=>{y.play("plant"),K(me.u,me.v,W,1.1),d.puff(me.at,U,16,.6,ee),se("plant","Set. It will be grown in under a minute, sooner if it rains, and moss will close in round it.",6),he("planted",De)})}else T>0&&!j?(T-=1,ge(9,1.4),ve=Math.max(ve,.6),y.play("seed"),y.play("bud"),K(b,C,W,.8),i.at(b,C,E),d.puff(E.position,E.normal,22,.9,W),se("scatter","Every pocket of earth is full, so the seed goes to the moss. Buds will come up where it falls.",6)):(y.play("dry"),ve=Math.max(ve,.25),K(b,C,ee,.35),T===0?se("empty","No seeds yet. Bees leave them on open flowers, after the rain.",5):se("no earth","No earth just here. Follow the leaf sign to a pocket of it.",5))}N<Ut.length-1&&V>Ut[N].to-.02&&(N+=1,h.release(r,tR)>0&&pe("The rain has found new ways through the wall. Listen.",5));for(const j of h.all){if(!j.running)continue;if(j.joined){j.age<7&&r.grow(j.u,j.v-j.run*He(j.age/7,0,1),1+.4*Math.min(1,j.age),ne*1.5,ne*.5);continue}if(Math.hypot(j.u-b,j.v-C)>1.05)continue;j.joined=!0,de=Math.min(1,de+.6),ve=1,y.play("join"),K(j.u,j.v,G,1.3),d.puff(j.at,U,34,1.2,G);const me=re(),De=h.all.length-me;me===1?pe(`Water. Use ${ho(Ae,"Grow","the left mouse button or F","the right trigger")} to spread faster while you have dew.`,6):De===0?pe("That is every drip on the wall. Ferns are uncurling at all of them.",5):h.all.every($e=>$e.joined||!$e.running)?pe("A fern is uncurling here. There will be more water after the rain.",5):pe("A fern is uncurling here.",3),he("drips",me)}for(const j of f.all)j.found||Math.hypot(j.u-b,j.v-C)>.95||(j.found=!0,y.play("find"),K(j.u,j.v,W,.8),d.puff(j.object.position,U,18,.8,W),pe(j.line,5));const Go=V>.85?"night":o.rain>.35?"rain":V>q.from&&V<q.to?"sun":null;if(Go!==it&&(it=Go,c.shelter=0,Xe=!1,c.mood!=="asleep")){const j=ho(Ae,"Shelter","the right mouse button or G","the left trigger"),me=m.shade(c.u,c.v),De=me!==null&&me.distance<ov;it==="sun"&&De?k("The sun is high. The snail is making for the shade of what you planted.",6):it==="sun"&&k(`The sun is high and the snail has drawn in. Go to it and hold ${j}.`,6),it==="rain"&&!De&&!Se.has("shelter")&&k(`Every drop is as big as the snail's head. Hold ${j} beside it.`,6),it==="night"&&k(r.coverAt(mt.u,mt.v)>.5?"It is getting cool. The snail is going to its hollow.":"It is getting cool. The snail would like a bed of moss in its hollow.",6)}if(o.rain>.25){const j=u.all.length>u.opened+2;se("rain",j?"Rain. Every bud on the wall is opening.":`Rain. Hold ${ho(Ae,"Bloom","E","X")} to put out flowers.`,5)}c.mood==="asleep"&&(c.distance(b,C)<1.3||r.coverAt(c.u,c.v)>.5)&&(c.mood="roaming",y.play("wake"),pe("A snail. It will follow the moss, and it knows where things are.",5));const pl=it===null&&dt>0?f.nearest(c.u,c.v):null,Vo=m.shade(c.u,c.v),Gu=Vo&&Vo.distance<ov?Vo.pocket:null;c.update({dt:ne,time:H,playerU:b,playerV:C,sheltering:Mr,need:it,field:r,lead:pl,shade:Gu,evening:V>.85}),(c.mood==="tucked"&&c.distance(b,C)<1.1||c.mood==="shaded")&&(c.shelter+=ne,!Xe&&it!==null&&c.shelter>=iR&&(Xe=!0,dt+=1,y.play("tuck"),K(c.u,c.v,I,.9),d.puff(c.group.position,U,20,.7,W),Se.has("shelter")?c.mood==="shaded"?pe("The snail is content under what you planted.",4):pe(it==="sun"?"Cool and green under here. The snail is content.":it==="rain"?"Dry under the fronds. The snail is content.":"Warm enough. The snail is content.",4):(Se.add("shelter"),pe("The snail is content. It will leave a silver trail now, and moss will follow it.",6)))),dt>0&&c.gliding&&(r.dampen(c.u,c.v,.45,.9),r.grow(c.u,c.v,.75,ne*2,ne*.4),Math.random()<ne*9&&d.puff(c.group.position,U,1,.12,I)),he("snail",dt),!ot&&r.coverAt(mt.u,mt.v)>.55&&(ot=!0,K(mt.u,mt.v,F,.9),pe("A dry hollow, lined with moss. A good place for a snail to sleep.",5)),c.mood==="abed"&&!Xe&&(Xe=!0,ot&&(dt+=1),y.play("tuck"),pe("The snail is in bed.",4)),p.count("wild")>0&&se("evening","Fireflies are coming out over what has grown. Creep up to one.",6),_e(ne,Math.cos(Y)*B+Math.sin(Y)*te,Math.sin(Y)*B-Math.cos(Y)*te);const Wo=c.mood==="abed"||p.count("door")>0?Ye(0,.6,pt):0;if(x.place(Ve(b,mt.u,Wo),Ve(C,mt.v,Wo),ne,!1,1+pt*(Wo>0?.75:1.7),0,pt*.1),y.update(ne,{rain:o.rain,wind:s.wind.value,night:o.night,speed:Xt,green:r.share,bees:v.hum}),Pe-=ne,Pe<=0){const j=lt.shift();j&&(t.hud.say(j.text,j.seconds),Pe=j.seconds+.6)}const mi=t.hud;mi.objective(je(Ae)),mi.meter("dew","Dew",de),mi.meter("seeds","Seeds",T/jh),mi.meter("moss","Wall covered",r.share),$g(V)!==xe&&(xe=$g(V),mi.meter("day",xe,null)),mi.meter("day",xe,V);for(const j of g.all)mi.counter(j.id,j.label,`${j.count}/${j.need}`);tt.length=0;const A=c.distance(b,C),X=it!==null&&!Xe&&c.mood!=="abed"&&c.mood!=="shaded";c.mood!=="asleep"&&c.mood!=="abed"&&(A>4.5||X&&A>1.4)&&tt.push({kind:"snail",at:c.group.position,distance:A,urgent:X});const ie=p.count("riding");(V>.72&&!ot||ie>0)&&(i.at(mt.u,mt.v,E),tt.push({kind:"home",at:E.position,distance:Math.hypot(mt.u-b,mt.v-C),urgent:ie>0&&V>.92}));const J=p.nearest(b,C);J&&tt.push({kind:"light",at:J.fly.at,distance:J.distance,urgent:!1});const Q=T>0?m.empty(b,C):null;Q&&tt.push({kind:"soil",at:Q.pocket.at,distance:Q.distance,urgent:Q.distance<sv});const Te=T+Z<jh&&!J?M.nearest(b,C):null;Te&&tt.push({kind:"seed",at:Te.flower.at,distance:Te.distance,urgent:!1});const Ue=h.all.filter(j=>j.running&&!j.joined).map(j=>({s:j,d:Math.hypot(j.u-b,j.v-C)})).sort((j,me)=>j.d-me.d);for(const{s:j,d:me}of Ue.slice(0,He(5-tt.length,0,2)))tt.push({kind:"water",at:j.at,distance:me,urgent:!1});Mb(mi.canvas,mi.layout(),{camera:n,day:V,showers:Ut,signs:tt,time:H,still:t.reducedMotion,shown:1-pt}),V>=1&&!le&&Rt()},idle(ne){oe=!1,At+=ne,B=0,te=0,Je=0,_e(ne,0,0),c.settle(r,ne),c.rest(ne,H);const Ae=n.aspect>1.15,rt=t.reducedMotion?0:1;x.yaw=Math.sin(At*.07)*.32*rt+(le?0:.14),x.pitch=Math.sin(At*.05+1)*.05*rt,x.place(b,C,ne,!1,le?2.7:Ae?.92:1.05,Ae?le?3.6:1.5:0,le?.1:0),y.update(ne,{rain:o.rain,wind:s.wind.value,night:o.night,speed:0,green:r.share,bees:v.hum}),gb(t.hud.canvas)},snapshot(){const ne=oe||le;return{score:le?zt:ne?z():0,progress:ne?V:0,health:1,stats:{mossPercent:Me(),flowersOpen:u.opened,budsWaiting:u.all.length-u.opened,dripsReached:re(),thingsFound:Ee(),snailSheltered:dt,seedsCarried:T,seedsRipe:M.ripe.length,seedsPlanted:m.setToday,plantsGrown:m.grown.length,firefliesOut:p.count("wild"),firefliesCarried:p.count("riding"),lightsAtDoor:p.count("door"),aimsMet:g.met,dewPercent:Math.round(de*100),alongWall:Math.round((b+jn)*10)/10,upWall:Math.round(C*10)/10}}},render(ne){w.render(ne)}}}const aR={title:"Moss",tagline:"One slow day on an old stone wall",briefing:"You are a patch of moss. Creep toward the dripping water, set buds that open in the rain, plant the seeds the bees leave, and look after a snail until dusk.",theme:{accent:"#b9d25f",ink:"#f4f1e4",surface:"#1c2414"},actions:{primary:"Grow",use:"Bloom",jump:"Plant",secondary:"Shelter"},setup:oR},lR=["primary","secondary","jump","dash","use"],av=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],lv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},pc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},cR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},ef=56,uR=.16;class hR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,ef);this.stickVector={x:s/a*(l/ef),y:-o/a*(l/ef)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,d;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of n)pc[m]&&a.add(pc[m]);for(const m of this.tapped)pc[m]&&a.add(pc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const M=w=>Math.abs(m.axes[w]??0)>uR?m.axes[w]:0,v=M(0),p=M(1),g=M(2),y=M(3);let x=v!==0||p!==0||g!==0||y!==0;i+=v,r-=p,s+=g*2.6*e,o-=y*1.8*e;for(const[w,E]of Object.entries(cR))(f=m.buttons[Number(w)])!=null&&f.pressed&&(a.add(E),x=!0);(d=m.buttons[9])!=null&&d.pressed&&(c=!0),x&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const fR=[],tf={items:fR},cv=tf==null?void 0:tf.items,Sm=(Array.isArray(cv)?cv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),dR=new Set(Sm.map(t=>t.id)),uv=Sm.some(t=>t.kind==="coin"),mc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},pR={low:1,medium:1.5,high:2},mR={low:1e6,medium:16e5,high:16e5},qd=new Set,Vn=t=>(t&&qd.size<4e3&&qd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...qd],writable:!1,configurable:!1});function Ce(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function gR(t,e){var Me;await tM();let n={...mc},i={},r=0;try{const z=JSON.parse(Ln.loadSaved()||"{}");if(z&&typeof z=="object"){const K=z.settings||{};n={volume:typeof K.volume=="number"?Math.min(1,Math.max(0,K.volume)):mc.volume,sensitivity:typeof K.sensitivity=="number"?Math.min(3,Math.max(.2,K.sensitivity)):mc.sensitivity,invertY:K.invertY===!0,quality:["low","medium","high"].includes(K.quality)?K.quality:mc.quality,reducedMotion:typeof K.reducedMotion=="boolean"?K.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>Ln.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Ce("canvas",{id:"toki-view",tabindex:0}),u=Ce("canvas",{id:"toki-hud-canvas"}),h=Ce("div",{class:"toki-objective"}),f=Ce("div",{class:"toki-meters"}),d=Ce("div",{class:"toki-counters"}),m=Ce("div",{class:"toki-say",role:"status"}),M=Ce("div",{class:"toki-crosshair",hidden:!0}),v=Ce("div",{class:"toki-say-room"},[m]),p=Ce("div",{id:"toki-hud"},[h,f,d,v,M]),g=Ce("div",{class:"toki-safe"}),y=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),x=Ce("div",{class:"toki-touch-buttons",hidden:!0}),w=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>zt()}),E=Ce("div",{id:"toki-screen",hidden:!0}),_=Ce("div",{id:"toki-shell"},[c,u,p,y,x,w,E,g]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const S=new F3({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=bx,S.toneMapping=Du,S.info.autoReset=!1;let P=1,R=0,U=!1;const F=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),K=Math.sqrt(mR[n.quality]/z),he=Math.min(window.devicePixelRatio||1,pR[n.quality],K)*P;Math.abs(he-S.getPixelRatio())>.01&&S.setPixelRatio(he)};F();const G=new AudioContext,D=G.createGain(),W=G.createAnalyser();W.fftSize=512,D.gain.value=n.volume,D.connect(W),W.connect(G.destination);const ee=new Float32Array(W.fftSize);let O=0;const I=new Map,b=new Map;let C=0,B=null,te=!1;const Y=[],H=()=>{const z=_.getBoundingClientRect(),K=e.clientWidth||1,he=e.clientHeight||1,$=en=>{const Mn=en.getBoundingClientRect();return Mn.width<1||Mn.height<1?null:Object.freeze({left:Math.floor(Mn.left-z.left),top:Math.floor(Mn.top-z.top),right:Math.ceil(Mn.right-z.left),bottom:Math.ceil(Mn.bottom-z.top)})},ge=window.getComputedStyle(g),Ne=en=>Math.max(0,Math.round(parseFloat(en)||0)),_e=Object.freeze({top:Ne(ge.paddingTop),right:Ne(ge.paddingRight),bottom:Ne(ge.paddingBottom),left:Ne(ge.paddingLeft)}),je=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Rt=$(h),Ft=$(f),Qt=$(d),ne=$(v),Ae=$(x),rt=$(w);let ft=_e.left,pt=_e.top,Ct=K-_e.right,jt=he-_e.bottom;for(const en of[Rt,rt,Qt,Ft,ne])en&&(en.top+en.bottom<he?pt=Math.max(pt,en.bottom):jt=Math.min(jt,en.top));return Ae&&Ae.top<jt&&Ae.bottom>pt&&((Ae.left-ft)*(jt-pt)>=(Ct-ft)*(Ae.top-pt)?Ct=Math.min(Ct,Ae.left):jt=Ae.top),Ct=Math.max(ft,Ct),jt=Math.max(pt,jt),Object.freeze({width:K,height:he,shape:je==="upright"||je==="short"?je:"wide",touch:!w.hidden,inset:_e,objective:Rt,meters:Ft,counters:Qt,say:ne,actions:Ae,pause:rt,free:Object.freeze({left:ft,top:pt,right:Ct,bottom:jt})})},V={layout(){return B??(B=H())},onLayout(z){typeof z=="function"&&Y.length<8&&Y.push(z)},objective(z){h.textContent!==z&&(B=null),h.textContent=Vn(z),h.hidden=!z},meter(z,K,he){let $=I.get(z);if(he===null){$==null||$.row.remove(),I.delete(z),B=null;return}if(!$){B=null;const ge=Ce("div",{class:"toki-meter-fill"}),Ne=Ce("div",{class:"toki-meter"},[Ce("span",{text:Vn(K)}),Ce("div",{class:"toki-meter-track"},[ge])]);f.append(Ne),$={row:Ne,fill:ge},I.set(z,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(z,K,he){let $=b.get(z);if(he===null){$==null||$.row.remove(),b.delete(z),B=null;return}if(!$){B=null;const ge=Ce("strong"),Ne=Ce("div",{class:"toki-counter"},[Ce("span",{text:Vn(K)}),ge]);d.append(Ne),$={row:Ne,value:ge},b.set(z,$)}$.value.textContent!==he&&(($.value.textContent||"").length!==he.length&&(B=null),$.value.textContent=Vn(he))},say(z,K=4){m.textContent=Vn(z),m.hidden=!z,B=null,window.clearTimeout(C),z&&(C=window.setTimeout(()=>{m.hidden=!0,B=null},K*1e3))},crosshair(z){M.hidden=!z},canvas:u},oe=()=>{var z;V.objective("");for(const K of[...I.keys()])V.meter(K,"",null);for(const K of[...b.keys()])V.counter(K,"",null);V.say(""),V.crosshair(!1),(z=u.getContext("2d"))==null||z.clearRect(0,0,u.width,u.height)};let le=a?"preview":"title",de=!1,Re={title:"",reason:"",results:[],newBest:!1};const Je=(z,K)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,K):"",ve={renderer:S,audio:{ctx:G,out:D},hud:V,owns:z=>dR.has(z)&&Ln.owns(z),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(z,K){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(z))),he.height=Math.max(1,Math.min(4096,Math.floor(K))),he},end(z){if(le!=="playing")return;le="ended",de=!!(z!=null&&z.won),ke.releaseAll(),dt();const K=Math.max(0,Math.floor(Xe.snapshot().score||0)),he=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(ge=>({label:Je(ge==null?void 0:ge.label,24),value:Je(ge==null?void 0:ge.value,24)})).filter(ge=>ge.label&&ge.value),$=K>r;$&&(r=K,s()),Re={title:Je(z==null?void 0:z.title,40),reason:Je(z==null?void 0:z.reason,160),results:he,newBest:$},Ln.gameOver(K,de),fe("ended")},store:{get:z=>i[z],set(z,K){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof K=="string"?K.slice(0,120):K,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);Ln.setOwnedForPreview(z),p.hidden=!0;const K=new rm;K.background=new Ie(1645345),K.add(new r1(14673663,2105898,1.1));const he=new zd(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,K.add(he);const $=new zd(10467327,1.2);$.position.set(-4,2,-3),K.add($);const ge=new wt(new Uu(1.6,48),new ln({color:2369070,roughness:.9}));ge.rotation.x=-Math.PI/2,ge.receiveShadow=!0,K.add(ge);const Ne=t.preview?t.preview(ve,z):new Lt,_e=new jr().setFromObject(Ne),je=_e.getSize(new L),Rt=_e.getCenter(new L),Ft=1.5/Math.max(je.x,je.y,je.z,.001),Qt=new Lt;Ne.position.sub(Rt),Qt.add(Ne),Qt.scale.setScalar(Ft),Qt.position.y=je.y*Ft/2+.02,K.add(Qt);const ne=new ci(38,1,.1,50);ne.position.set(2.1,1.5,2.6),ne.lookAt(0,.7,0);const Ae=()=>{const pt=e.clientWidth||1,Ct=e.clientHeight||1;S.setSize(pt,Ct,!1),ne.aspect=pt/Ct,ne.updateProjectionMatrix()};new ResizeObserver(Ae).observe(e),Ae();let rt=0;const ft=pt=>{l||(Qt.rotation.y=pt*6e-4),S.info.reset(),S.render(K,ne),rt+=1,Ln.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:rt,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:_c,audioPeak:0,camera:[ne.position.x,ne.position.y,ne.position.z],yaw:0,pitch:0,device:"keyboard"}),rt===3&&Ln.ready(),window.requestAnimationFrame(ft)};window.requestAnimationFrame(ft);return}const qe=lR.filter(z=>typeof t.actions[z]=="string"),ke=new hR({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{le==="playing"?zt():le==="paused"&&Qe==="pause"&&Ut()},onTouch:()=>{tt=!0,Se()},onStick:z=>{y.hidden=!z,z&&(y.style.left=`${z.x}px`,y.style.top=`${z.y}px`,y.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of qe){const K=Ce("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:Vn(t.actions[z])}),he=$=>ge=>{ge.preventDefault(),ke.setTouchAction(z,$)};K.addEventListener("pointerdown",he(!0));for(const $ of["pointerup","pointercancel","pointerleave"])K.addEventListener($,he(!1));x.append(K)}let We=!1;const it=()=>{var z;if(ke.device==="keyboard")try{const K=c.requestPointerLock();(z=K==null?void 0:K.catch)==null||z.call(K,()=>{})}catch{}},dt=()=>{document.pointerLockElement&&document.exitPointerLock(),We=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?We=!0:We&&le==="playing"&&(We=!1,zt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&le==="playing"&&zt()}),c.addEventListener("pointerdown",z=>{window.focus(),le==="playing"&&z.pointerType==="mouse"&&it()});const Xe=t.setup(ve),ot={};for(const z of t.options||[])ot[z.id]=((Me=z.choices[0])==null?void 0:Me.id)??"";let Xt=0,At=0;const It=()=>{oe(),ke.releaseAll(),Xe.start({...ot}),Xt=0,At=0,O=0,le="playing",fe(null),G.resume(),Ln.gameplayStart(),it(),U=!1,R=0},zt=()=>{le==="playing"&&(le="paused",ke.releaseAll(),dt(),G.suspend(),fe("pause"))},Ut=()=>{le==="paused"&&(le="playing",fe(null),G.resume(),it())},q=()=>{oe(),le="title",G.resume(),fe("title")};Ln.onPause(()=>zt()),Ln.onContinue(()=>{le!=="ended"||de||!uv||!Xe.resume||(ke.releaseAll(),Xe.resume(),le="playing",fe(null),G.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||Qe!=="title"&&Qe!=="ended"&&Qe!=="pause"||(z.preventDefault(),Qe==="pause"?Ut():It())});const bt=z=>{var K;z&&(window.parent===window||(K=navigator.userActivation)!=null&&K.hasBeenActive)&&z.focus({preventScroll:!0})};let Qe=null,tt=!1;function Se(){const z=tt&&Qe===null;x.hidden===z&&(B=null,te=!0),x.hidden=!z,w.hidden=!z}let lt="title";const Pe=(z,K,he,$=!1)=>Ce("button",{id:z,type:"button",class:$?"toki-button toki-primary":"toki-button",text:K,onclick:he}),Ge=(z,K,he,$)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:z}),Ce("div",{class:"toki-segmented",role:"group","aria-label":z},K.map(ge=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===ge.id),text:ge.label,onclick:()=>{$(ge.id),fe(Qe)}})))]),N=(z,K,he,$,ge,Ne)=>{const _e=Ce("input",{type:"range",min:K,max:he,step:$,value:ge,"aria-label":z,oninput:()=>{Ne(Number(_e.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:z}),_e])},T=(z,K,he)=>{const $=Ce("input",{type:"checkbox","aria-label":z,oninput:()=>{he($.checked),s()}});return $.checked=K,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:z}),$])},Z=()=>Sm.length>0&&Ln.hasStore()?Pe("toki-store","Store",()=>Ln.openStore()):null;function fe(z){if(Qe=z,Se(),E.hidden=z===null,E.dataset.screen=z??"",p.hidden=le!=="playing"&&le!=="paused",B=null,z===null){E.replaceChildren(),bt(c);return}let K;if(z==="title")K=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Vn(t.title)}),Ce("p",{class:"toki-tagline",text:Vn(t.tagline)}),Ce("p",{class:"toki-briefing",text:Vn(t.briefing)}),...(t.options||[]).map(he=>Ge(Vn(he.label),he.choices.map($=>({id:$.id,label:Vn($.label)})),()=>ot[he.id],$=>{ot[he.id]=$})),Ce("div",{class:"toki-row"},[Pe("toki-play","Play",It,!0),Z(),Pe("toki-settings","Settings",()=>{lt="title",fe("settings")}),Pe("toki-controls","Controls",()=>{lt="title",fe("controls")})])]);else if(z==="pause")K=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[Pe("toki-resume","Resume",Ut,!0),Z(),Pe("toki-settings","Settings",()=>{lt="pause",fe("settings")}),Pe("toki-controls","Controls",()=>{lt="pause",fe("controls")}),Pe("toki-restart","Restart",It),Pe("toki-title","Quit to title",q)])]);else if(z==="ended"){const he=Math.max(0,Math.floor(Xe.snapshot().score||0)),$=ge=>ge.toLocaleString("en-US");K=Ce("div",{class:`toki-panel toki-ended ${de?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:de?"Run complete":"Run over"}),Ce("h2",{text:Vn(Re.title)||(de?"You made it":"Not this time")}),Re.reason?Ce("p",{class:"toki-briefing",text:Vn(Re.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:$(he)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:Re.newBest?"New best":"Best"}),Ce("strong",{text:$(Math.max(r,he))})])]),Re.results.length?Ce("dl",{class:"toki-results"},Re.results.flatMap(ge=>[Ce("dt",{text:Vn(ge.label)}),Ce("dd",{text:Vn(ge.value)})])):null,Ce("div",{class:"toki-row"},[Pe("toki-again","Play again",It,!0),!de&&uv&&Xe.resume&&Ln.hasContinue()?Pe("toki-continue","Continue",()=>Ln.offerContinue()):null,Z(),Pe("toki-title","Title",q)])])}else if(z==="settings")K=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),N("Volume",0,1,.05,n.volume,he=>{n.volume=he,D.gain.value=he}),N("Look sensitivity",.2,3,.1,n.sensitivity,he=>{n.sensitivity=he}),T("Invert look up and down",n.invertY,he=>{n.invertY=he}),Ge("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,he=>{n.quality=he,S.shadowMap.enabled=he!=="low",P=1,U=!1,R=0,F(),s()}),T("Reduce motion",n.reducedMotion,he=>{n.reducedMotion=he}),Ce("div",{class:"toki-row"},[Pe("toki-back","Back",()=>fe(lt),!0)])]);else{const he=[["Move",av[0][1],"Left stick"],["Look",av[1][1],"Right stick"],...qe.map($=>[t.actions[$],lv[$].keyboard,lv[$].controller]),["Pause","Esc or P","Start"]];K=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},he.map(([$,ge,Ne])=>Ce("tr",{},[Ce("th",{text:$}),Ce("td",{text:ge}),Ce("td",{text:Ne})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[Pe("toki-back","Back",()=>fe(lt),!0)])])}E.replaceChildren(K),E.scrollTop=0,bt(K.querySelector(".toki-primary"))}const ue=()=>{var he;const z=e.clientWidth||1,K=e.clientHeight||1;F(),S.setSize(z,K,!1),Xe.camera.aspect=z/K,Xe.camera.updateProjectionMatrix(),u.width=z,u.height=K,B=null,te=!0,(he=Xe.resize)==null||he.call(Xe,z,K)};new ResizeObserver(ue).observe(e),ue();const xe=new L,we=new L;let ae=_c;const ce=()=>{const z=Xe.scene,K={..._c,environment:z.environment!==null,fog:z.fog!==null,post:typeof Xe.render=="function"};return z.traverseVisible(he=>{if(he instanceof Ou){K.lights+=1,he.castShadow&&(K.shadowLights+=1);return}if(!(he instanceof wt))return;K.meshes+=1,he.castShadow&&(K.casters+=1);const $=Array.isArray(he.material)?he.material[0]:he.material;$&&($ instanceof ln?(K.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(K.textured+=1),($.bumpMap||$.normalMap)&&(K.relief+=1),(K.environment||$.envMap)&&(K.reflecting+=1)):$ instanceof ki||$ instanceof Uw||$ instanceof dg?(K.lit+=1,($.map||$.bumpMap||$.normalMap)&&(K.textured+=1),($.bumpMap||$.normalMap)&&(K.relief+=1),!($ instanceof dg)&&$.envMap&&(K.reflecting+=1)):$ instanceof Io?K.unlit+=1:K.custom+=1)}),K},pe=[];let k=performance.now(),se=0,re=0;const Ee=z=>{var Rt;const K=(z-k)/1e3;k=z;const he=Math.min(Math.max(K,0),1/20);if(re+=1,te){te=!1;const Ft=V.layout();for(const Qt of Y)Qt(Ft)}le==="playing"?(ke.beginFrame(he),Xe.update(he,ke),Xt+=1,At+=he):(le==="title"||le==="ended")&&((Rt=Xe.idle)==null||Rt.call(Xe,he)),S.info.reset(),Xe.render?Xe.render(S):S.render(Xe.scene,Xe.camera);const $=K>.25;le!=="paused"&&!$&&(pe.push(K),pe.length>90&&pe.shift());const ge=pe.reduce((Ft,Qt)=>Ft+Qt,0)/Math.max(1,pe.length),Ne=ge>0?1/ge:0;if(re%6===0&&G.state==="running"){W.getFloatTimeDomainData(ee);let Ft=0;for(let Qt=0;Qt<ee.length;Qt+=1)Ft+=ee[Qt]*ee[Qt];O=Math.max(O,Math.sqrt(Ft/ee.length))}if($)se=0;else if(le!=="paused"&&pe.length>=45&&!U){if(R>0)Ne<R*1.1&&(U=!0,P=1,F(),pe.length=0),R=0,se=0;else if(se=Ne<50?se+K:0,se>1.5&&P>.5){const Ft=P===1;Ft&&(R=Ne),P=Math.max(.5,P*(Ft?.7:.85)),F(),se=0,pe.length=0}}(re===2||re%60===0)&&(ae=ce());const _e=Xe.snapshot();Xe.camera.getWorldPosition(we),Xe.camera.getWorldDirection(xe);const je={phase:le,score:Math.max(0,Math.floor(_e.score||0)),progress:Math.min(1,Math.max(0,_e.progress||0)),health:Math.min(1,Math.max(0,_e.health??1)),stats:_e.stats||{},tick:Xt,runSeconds:At,fps:Ne,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ae,audioPeak:O,camera:[we.x,we.y,we.z],yaw:Math.atan2(xe.x,xe.z),pitch:Math.asin(Math.max(-1,Math.min(1,xe.y))),device:ke.device};Ln.report(je),re===2&&Ln.ready(),window.requestAnimationFrame(Ee)};fe("title"),window.requestAnimationFrame(Ee)}function vR(){const t=va.useRef(null),e=va.useRef(!1);return va.useEffect(()=>{e.current||!t.current||(e.current=!0,gR(aR,t.current))},[]),Sv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}Ax(document.getElementById("root")).render(Sv.jsx(vR,{}));
