(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var vv={exports:{}},yu={},_v={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var al=Symbol.for("react.element"),Hx=Symbol.for("react.portal"),Gx=Symbol.for("react.fragment"),Vx=Symbol.for("react.strict_mode"),Wx=Symbol.for("react.profiler"),Xx=Symbol.for("react.provider"),qx=Symbol.for("react.context"),Yx=Symbol.for("react.forward_ref"),$x=Symbol.for("react.suspense"),Kx=Symbol.for("react.memo"),Zx=Symbol.for("react.lazy"),Lm=Symbol.iterator;function Jx(t){return t===null||typeof t!="object"?null:(t=Lm&&t[Lm]||t["@@iterator"],typeof t=="function"?t:null)}var xv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Mv=Object.assign,yv={};function ko(t,e,n){this.props=t,this.context=e,this.refs=yv,this.updater=n||xv}ko.prototype.isReactComponent={};ko.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ko.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Sv(){}Sv.prototype=ko.prototype;function Kd(t,e,n){this.props=t,this.context=e,this.refs=yv,this.updater=n||xv}var Zd=Kd.prototype=new Sv;Zd.constructor=Kd;Mv(Zd,ko.prototype);Zd.isPureReactComponent=!0;var Im=Array.isArray,wv=Object.prototype.hasOwnProperty,Jd={current:null},Ev={key:!0,ref:!0,__self:!0,__source:!0};function Tv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)wv.call(e,i)&&!Ev.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:al,type:t,key:s,ref:o,props:r,_owner:Jd.current}}function Qx(t,e){return{$$typeof:al,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Qd(t){return typeof t=="object"&&t!==null&&t.$$typeof===al}function jx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Nm=/\/+/g;function Xu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?jx(""+t.key):e.toString(36)}function Mc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case al:case Hx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Xu(o,0):i,Im(r)?(n="",t!=null&&(n=t.replace(Nm,"$&/")+"/"),Mc(r,e,n,"",function(c){return c})):r!=null&&(Qd(r)&&(r=Qx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Nm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Im(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Xu(s,a);o+=Mc(s,e,n,l,r)}else if(l=Jx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Xu(s,a++),o+=Mc(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ml(t,e,n){if(t==null)return t;var i=[],r=0;return Mc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function eM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Zn={current:null},yc={transition:null},tM={ReactCurrentDispatcher:Zn,ReactCurrentBatchConfig:yc,ReactCurrentOwner:Jd};function Av(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:Ml,forEach:function(t,e,n){Ml(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ml(t,function(){e++}),e},toArray:function(t){return Ml(t,function(e){return e})||[]},only:function(t){if(!Qd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};lt.Component=ko;lt.Fragment=Gx;lt.Profiler=Wx;lt.PureComponent=Kd;lt.StrictMode=Vx;lt.Suspense=$x;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tM;lt.act=Av;lt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Mv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Jd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)wv.call(e,l)&&!Ev.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:al,type:t.type,key:r,ref:s,props:i,_owner:o}};lt.createContext=function(t){return t={$$typeof:qx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Xx,_context:t},t.Consumer=t};lt.createElement=Tv;lt.createFactory=function(t){var e=Tv.bind(null,t);return e.type=t,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(t){return{$$typeof:Yx,render:t}};lt.isValidElement=Qd;lt.lazy=function(t){return{$$typeof:Zx,_payload:{_status:-1,_result:t},_init:eM}};lt.memo=function(t,e){return{$$typeof:Kx,type:t,compare:e===void 0?null:e}};lt.startTransition=function(t){var e=yc.transition;yc.transition={};try{t()}finally{yc.transition=e}};lt.unstable_act=Av;lt.useCallback=function(t,e){return Zn.current.useCallback(t,e)};lt.useContext=function(t){return Zn.current.useContext(t)};lt.useDebugValue=function(){};lt.useDeferredValue=function(t){return Zn.current.useDeferredValue(t)};lt.useEffect=function(t,e){return Zn.current.useEffect(t,e)};lt.useId=function(){return Zn.current.useId()};lt.useImperativeHandle=function(t,e,n){return Zn.current.useImperativeHandle(t,e,n)};lt.useInsertionEffect=function(t,e){return Zn.current.useInsertionEffect(t,e)};lt.useLayoutEffect=function(t,e){return Zn.current.useLayoutEffect(t,e)};lt.useMemo=function(t,e){return Zn.current.useMemo(t,e)};lt.useReducer=function(t,e,n){return Zn.current.useReducer(t,e,n)};lt.useRef=function(t){return Zn.current.useRef(t)};lt.useState=function(t){return Zn.current.useState(t)};lt.useSyncExternalStore=function(t,e,n){return Zn.current.useSyncExternalStore(t,e,n)};lt.useTransition=function(){return Zn.current.useTransition()};lt.version="18.3.1";_v.exports=lt;var xa=_v.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nM=xa,iM=Symbol.for("react.element"),rM=Symbol.for("react.fragment"),sM=Object.prototype.hasOwnProperty,oM=nM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,aM={key:!0,ref:!0,__self:!0,__source:!0};function bv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)sM.call(e,i)&&!aM.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:iM,type:t,key:s,ref:o,props:r,_owner:oM.current}}yu.Fragment=rM;yu.jsx=bv;yu.jsxs=bv;vv.exports=yu;var Rv=vv.exports;const Sc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},lM="arcade-sdk",cM="arcade-host",Cv=2,sf=/^[a-z][a-z0-9-]{1,23}$/,Pv=4096;let wc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Sc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Dm=!1,of=new Set,af="",lf=null,Ma=!1,cf=null,ha=!1,Ec="",fa=null;function fs(t){window.parent!==window&&window.parent.postMessage({ns:lM,v:Cv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==cM||e.v!==Cv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(of=new Set(e.owned.filter(n=>typeof n=="string"&&sf.test(n))),typeof e.saved=="string"&&e.saved.length<=Pv&&(af=e.saved),ha=e.store===!0,Ec=typeof e.coin=="string"&&sf.test(e.coin)?e.coin:"",fa==null||fa(),fa=null):e.type==="continue"&&Ma&&lf?(Ma=!1,lf()):e.type==="pause"&&cf&&cf())});function uM(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);fa=()=>{window.clearTimeout(n),e()},fs({type:"hello"})})}const Ln={ready(){Dm||(Dm=!0,fs({type:"ready"}))},gameplayStart(){Ma=!1,fs({type:"gameplayStart"})},gameOver(t,e){Ma=!e,fs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){wc=t},owns(t){return of.has(t)},setOwnedForPreview(t){of=new Set(t.filter(e=>sf.test(e)))},onContinue(t){lf=t},onPause(t){cf=t},hasStore(){return ha},hasContinue(){return ha&&Ec!==""},openStore(){ha&&fs({type:"store"})},offerContinue(){ha&&Ec&&Ma&&fs({type:"store",item:Ec})},loadSaved(){return af},save(t){t.length>Pv||(af=t,fs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...wc,stats:{...wc.stats},camera:[...wc.camera]}),writable:!1,configurable:!1});var Lv={exports:{}},pi={},Iv={exports:{}},Nv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(B,P){var U=B.length;B.push(P);e:for(;0<U;){var J=U-1>>>1,q=B[J];if(0<r(q,P))B[J]=P,B[U]=q,U=J;else break e}}function n(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var P=B[0],U=B.pop();if(U!==P){B[0]=U;e:for(var J=0,q=B.length,Y=q>>>1;J<Y;){var k=2*(J+1)-1,C=B[k],$=k+1,Z=B[$];if(0>r(C,U))$<q&&0>r(Z,C)?(B[J]=Z,B[$]=U,J=$):(B[J]=C,B[k]=U,J=k);else if($<q&&0>r(Z,U))B[J]=Z,B[$]=U,J=$;else break e}}return P}function r(B,P){var U=B.sortIndex-P.sortIndex;return U!==0?U:B.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,f=null,h=3,p=!1,m=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(B){for(var P=n(c);P!==null;){if(P.callback===null)i(c);else if(P.startTime<=B)i(c),P.sortIndex=P.expirationTime,e(l,P);else break;P=n(c)}}function x(B){if(y=!1,M(B),!m)if(n(l)!==null)m=!0,ie(w);else{var P=n(c);P!==null&&F(x,P.startTime-B)}}function w(B,P){m=!1,y&&(y=!1,d(S),S=-1),p=!0;var U=h;try{for(M(P),f=n(l);f!==null&&(!(f.expirationTime>P)||B&&!D());){var J=f.callback;if(typeof J=="function"){f.callback=null,h=f.priorityLevel;var q=J(f.expirationTime<=P);P=t.unstable_now(),typeof q=="function"?f.callback=q:f===n(l)&&i(l),M(P)}else i(l);f=n(l)}if(f!==null)var Y=!0;else{var k=n(c);k!==null&&F(x,k.startTime-P),Y=!1}return Y}finally{f=null,h=U,p=!1}}var E=!1,_=null,S=-1,R=5,b=-1;function D(){return!(t.unstable_now()-b<R)}function O(){if(_!==null){var B=t.unstable_now();b=B;var P=!0;try{P=_(!0,B)}finally{P?V():(E=!1,_=null)}}else E=!1}var V;if(typeof g=="function")V=function(){g(O)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,G=N.port2;N.port1.onmessage=O,V=function(){G.postMessage(null)}}else V=function(){v(O,0)};function ie(B){_=B,E||(E=!0,V())}function F(B,P){S=v(function(){B(t.unstable_now())},P)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(B){B.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,ie(w))},t.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<B?Math.floor(1e3/B):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(B){switch(h){case 1:case 2:case 3:var P=3;break;default:P=h}var U=h;h=P;try{return B()}finally{h=U}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(B,P){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var U=h;h=B;try{return P()}finally{h=U}},t.unstable_scheduleCallback=function(B,P,U){var J=t.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?J+U:J):U=J,B){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=U+q,B={id:u++,callback:P,priorityLevel:B,startTime:U,expirationTime:q,sortIndex:-1},U>J?(B.sortIndex=U,e(c,B),n(l)===null&&B===n(c)&&(y?(d(S),S=-1):y=!0,F(x,U-J))):(B.sortIndex=q,e(l,B),m||p||(m=!0,ie(w))),B},t.unstable_shouldYield=D,t.unstable_wrapCallback=function(B){var P=h;return function(){var U=h;h=P;try{return B.apply(this,arguments)}finally{h=U}}}})(Nv);Iv.exports=Nv;var hM=Iv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fM=xa,di=hM;function Se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Dv=new Set,Na={};function Ps(t,e){Eo(t,e),Eo(t+"Capture",e)}function Eo(t,e){for(Na[t]=e,t=0;t<e.length;t++)Dv.add(e[t])}var hr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uf=Object.prototype.hasOwnProperty,dM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Um={},Fm={};function pM(t){return uf.call(Fm,t)?!0:uf.call(Um,t)?!1:dM.test(t)?Fm[t]=!0:(Um[t]=!0,!1)}function mM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function gM(t,e,n,i){if(e===null||typeof e>"u"||mM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Jn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Rn[t]=new Jn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Rn[e]=new Jn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Rn[t]=new Jn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Rn[t]=new Jn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Rn[t]=new Jn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Rn[t]=new Jn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Rn[t]=new Jn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Rn[t]=new Jn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Rn[t]=new Jn(t,5,!1,t.toLowerCase(),null,!1,!1)});var jd=/[\-:]([a-z])/g;function ep(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(jd,ep);Rn[e]=new Jn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(jd,ep);Rn[e]=new Jn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(jd,ep);Rn[e]=new Jn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Rn[t]=new Jn(t,1,!1,t.toLowerCase(),null,!1,!1)});Rn.xlinkHref=new Jn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Rn[t]=new Jn(t,1,!1,t.toLowerCase(),null,!0,!0)});function tp(t,e,n,i){var r=Rn.hasOwnProperty(e)?Rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(gM(e,n,r,i)&&(n=null),i||r===null?pM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var vr=fM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,yl=Symbol.for("react.element"),to=Symbol.for("react.portal"),no=Symbol.for("react.fragment"),np=Symbol.for("react.strict_mode"),hf=Symbol.for("react.profiler"),Uv=Symbol.for("react.provider"),Fv=Symbol.for("react.context"),ip=Symbol.for("react.forward_ref"),ff=Symbol.for("react.suspense"),df=Symbol.for("react.suspense_list"),rp=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),Ov=Symbol.for("react.offscreen"),Om=Symbol.iterator;function Yo(t){return t===null||typeof t!="object"?null:(t=Om&&t[Om]||t["@@iterator"],typeof t=="function"?t:null)}var Kt=Object.assign,qu;function da(t){if(qu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);qu=e&&e[1]||""}return`
`+qu+t}var Yu=!1;function $u(t,e){if(!t||Yu)return"";Yu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Yu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?da(t):""}function vM(t){switch(t.tag){case 5:return da(t.type);case 16:return da("Lazy");case 13:return da("Suspense");case 19:return da("SuspenseList");case 0:case 2:case 15:return t=$u(t.type,!1),t;case 11:return t=$u(t.type.render,!1),t;case 1:return t=$u(t.type,!0),t;default:return""}}function pf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case no:return"Fragment";case to:return"Portal";case hf:return"Profiler";case np:return"StrictMode";case ff:return"Suspense";case df:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Fv:return(t.displayName||"Context")+".Consumer";case Uv:return(t._context.displayName||"Context")+".Provider";case ip:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case rp:return e=t.displayName||null,e!==null?e:pf(t.type)||"Memo";case Rr:e=t._payload,t=t._init;try{return pf(t(e))}catch{}}return null}function _M(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pf(e);case 8:return e===np?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function kv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function xM(t){var e=kv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Sl(t){t._valueTracker||(t._valueTracker=xM(t))}function Bv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=kv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Gc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function mf(t,e){var n=e.checked;return Kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function km(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Yr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function zv(t,e){e=e.checked,e!=null&&tp(t,"checked",e,!1)}function gf(t,e){zv(t,e);var n=Yr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?vf(t,e.type,n):e.hasOwnProperty("defaultValue")&&vf(t,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Bm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function vf(t,e,n){(e!=="number"||Gc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var pa=Array.isArray;function mo(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Yr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function _f(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Se(91));return Kt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function zm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Se(92));if(pa(n)){if(1<n.length)throw Error(Se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Yr(n)}}function Hv(t,e){var n=Yr(e.value),i=Yr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Hm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Gv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Gv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var wl,Vv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(wl=wl||document.createElement("div"),wl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=wl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Da(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ya={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},MM=["Webkit","ms","Moz","O"];Object.keys(ya).forEach(function(t){MM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ya[e]=ya[t]})});function Wv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ya.hasOwnProperty(t)&&ya[t]?(""+e).trim():e+"px"}function Xv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Wv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var yM=Kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Mf(t,e){if(e){if(yM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Se(62))}}function yf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sf=null;function sp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var wf=null,go=null,vo=null;function Gm(t){if(t=ul(t)){if(typeof wf!="function")throw Error(Se(280));var e=t.stateNode;e&&(e=Au(e),wf(t.stateNode,t.type,e))}}function qv(t){go?vo?vo.push(t):vo=[t]:go=t}function Yv(){if(go){var t=go,e=vo;if(vo=go=null,Gm(t),e)for(t=0;t<e.length;t++)Gm(e[t])}}function $v(t,e){return t(e)}function Kv(){}var Ku=!1;function Zv(t,e,n){if(Ku)return t(e,n);Ku=!0;try{return $v(t,e,n)}finally{Ku=!1,(go!==null||vo!==null)&&(Kv(),Yv())}}function Ua(t,e){var n=t.stateNode;if(n===null)return null;var i=Au(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Se(231,e,typeof n));return n}var Ef=!1;if(hr)try{var $o={};Object.defineProperty($o,"passive",{get:function(){Ef=!0}}),window.addEventListener("test",$o,$o),window.removeEventListener("test",$o,$o)}catch{Ef=!1}function SM(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var Sa=!1,Vc=null,Wc=!1,Tf=null,wM={onError:function(t){Sa=!0,Vc=t}};function EM(t,e,n,i,r,s,o,a,l){Sa=!1,Vc=null,SM.apply(wM,arguments)}function TM(t,e,n,i,r,s,o,a,l){if(EM.apply(this,arguments),Sa){if(Sa){var c=Vc;Sa=!1,Vc=null}else throw Error(Se(198));Wc||(Wc=!0,Tf=c)}}function Ls(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Jv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Vm(t){if(Ls(t)!==t)throw Error(Se(188))}function AM(t){var e=t.alternate;if(!e){if(e=Ls(t),e===null)throw Error(Se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Vm(r),t;if(s===i)return Vm(r),e;s=s.sibling}throw Error(Se(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Se(189))}}if(n.alternate!==i)throw Error(Se(190))}if(n.tag!==3)throw Error(Se(188));return n.stateNode.current===n?t:e}function Qv(t){return t=AM(t),t!==null?jv(t):null}function jv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=jv(t);if(e!==null)return e;t=t.sibling}return null}var e_=di.unstable_scheduleCallback,Wm=di.unstable_cancelCallback,bM=di.unstable_shouldYield,RM=di.unstable_requestPaint,tn=di.unstable_now,CM=di.unstable_getCurrentPriorityLevel,op=di.unstable_ImmediatePriority,t_=di.unstable_UserBlockingPriority,Xc=di.unstable_NormalPriority,PM=di.unstable_LowPriority,n_=di.unstable_IdlePriority,Su=null,Xi=null;function LM(t){if(Xi&&typeof Xi.onCommitFiberRoot=="function")try{Xi.onCommitFiberRoot(Su,t,void 0,(t.current.flags&128)===128)}catch{}}var Fi=Math.clz32?Math.clz32:DM,IM=Math.log,NM=Math.LN2;function DM(t){return t>>>=0,t===0?32:31-(IM(t)/NM|0)|0}var El=64,Tl=4194304;function ma(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function qc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=ma(a):(s&=o,s!==0&&(i=ma(s)))}else o=n&~r,o!==0?i=ma(o):s!==0&&(i=ma(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Fi(e),r=1<<n,i|=t[n],e&=~r;return i}function UM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function FM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Fi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=UM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Af(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function i_(){var t=El;return El<<=1,!(El&4194240)&&(El=64),t}function Zu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ll(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Fi(e),t[e]=n}function OM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Fi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function ap(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Fi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var bt=0;function r_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var s_,lp,o_,a_,l_,bf=!1,Al=[],Br=null,zr=null,Hr=null,Fa=new Map,Oa=new Map,Lr=[],kM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xm(t,e){switch(t){case"focusin":case"focusout":Br=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":Fa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oa.delete(e.pointerId)}}function Ko(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ul(e),e!==null&&lp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function BM(t,e,n,i,r){switch(e){case"focusin":return Br=Ko(Br,t,e,n,i,r),!0;case"dragenter":return zr=Ko(zr,t,e,n,i,r),!0;case"mouseover":return Hr=Ko(Hr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Fa.set(s,Ko(Fa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Oa.set(s,Ko(Oa.get(s)||null,t,e,n,i,r)),!0}return!1}function c_(t){var e=ms(t.target);if(e!==null){var n=Ls(e);if(n!==null){if(e=n.tag,e===13){if(e=Jv(n),e!==null){t.blockedOn=e,l_(t.priority,function(){o_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Tc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Rf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Sf=i,n.target.dispatchEvent(i),Sf=null}else return e=ul(n),e!==null&&lp(e),t.blockedOn=n,!1;e.shift()}return!0}function qm(t,e,n){Tc(t)&&n.delete(e)}function zM(){bf=!1,Br!==null&&Tc(Br)&&(Br=null),zr!==null&&Tc(zr)&&(zr=null),Hr!==null&&Tc(Hr)&&(Hr=null),Fa.forEach(qm),Oa.forEach(qm)}function Zo(t,e){t.blockedOn===e&&(t.blockedOn=null,bf||(bf=!0,di.unstable_scheduleCallback(di.unstable_NormalPriority,zM)))}function ka(t){function e(r){return Zo(r,t)}if(0<Al.length){Zo(Al[0],t);for(var n=1;n<Al.length;n++){var i=Al[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Br!==null&&Zo(Br,t),zr!==null&&Zo(zr,t),Hr!==null&&Zo(Hr,t),Fa.forEach(e),Oa.forEach(e),n=0;n<Lr.length;n++)i=Lr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Lr.length&&(n=Lr[0],n.blockedOn===null);)c_(n),n.blockedOn===null&&Lr.shift()}var _o=vr.ReactCurrentBatchConfig,Yc=!0;function HM(t,e,n,i){var r=bt,s=_o.transition;_o.transition=null;try{bt=1,cp(t,e,n,i)}finally{bt=r,_o.transition=s}}function GM(t,e,n,i){var r=bt,s=_o.transition;_o.transition=null;try{bt=4,cp(t,e,n,i)}finally{bt=r,_o.transition=s}}function cp(t,e,n,i){if(Yc){var r=Rf(t,e,n,i);if(r===null)oh(t,e,i,$c,n),Xm(t,i);else if(BM(r,t,e,n,i))i.stopPropagation();else if(Xm(t,i),e&4&&-1<kM.indexOf(t)){for(;r!==null;){var s=ul(r);if(s!==null&&s_(s),s=Rf(t,e,n,i),s===null&&oh(t,e,i,$c,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else oh(t,e,i,null,n)}}var $c=null;function Rf(t,e,n,i){if($c=null,t=sp(i),t=ms(t),t!==null)if(e=Ls(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Jv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return $c=t,null}function u_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(CM()){case op:return 1;case t_:return 4;case Xc:case PM:return 16;case n_:return 536870912;default:return 16}default:return 16}}var Dr=null,up=null,Ac=null;function h_(){if(Ac)return Ac;var t,e=up,n=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Ac=r.slice(t,1<i?1-i:void 0)}function bc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function bl(){return!0}function Ym(){return!1}function mi(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?bl:Ym,this.isPropagationStopped=Ym,this}return Kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=bl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=bl)},persist:function(){},isPersistent:bl}),e}var Bo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hp=mi(Bo),cl=Kt({},Bo,{view:0,detail:0}),VM=mi(cl),Ju,Qu,Jo,wu=Kt({},cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Jo&&(Jo&&t.type==="mousemove"?(Ju=t.screenX-Jo.screenX,Qu=t.screenY-Jo.screenY):Qu=Ju=0,Jo=t),Ju)},movementY:function(t){return"movementY"in t?t.movementY:Qu}}),$m=mi(wu),WM=Kt({},wu,{dataTransfer:0}),XM=mi(WM),qM=Kt({},cl,{relatedTarget:0}),ju=mi(qM),YM=Kt({},Bo,{animationName:0,elapsedTime:0,pseudoElement:0}),$M=mi(YM),KM=Kt({},Bo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ZM=mi(KM),JM=Kt({},Bo,{data:0}),Km=mi(JM),QM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ey={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ty(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ey[t])?!!e[t]:!1}function fp(){return ty}var ny=Kt({},cl,{key:function(t){if(t.key){var e=QM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=bc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?jM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fp,charCode:function(t){return t.type==="keypress"?bc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?bc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),iy=mi(ny),ry=Kt({},wu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zm=mi(ry),sy=Kt({},cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fp}),oy=mi(sy),ay=Kt({},Bo,{propertyName:0,elapsedTime:0,pseudoElement:0}),ly=mi(ay),cy=Kt({},wu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),uy=mi(cy),hy=[9,13,27,32],dp=hr&&"CompositionEvent"in window,wa=null;hr&&"documentMode"in document&&(wa=document.documentMode);var fy=hr&&"TextEvent"in window&&!wa,f_=hr&&(!dp||wa&&8<wa&&11>=wa),Jm=" ",Qm=!1;function d_(t,e){switch(t){case"keyup":return hy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function p_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var io=!1;function dy(t,e){switch(t){case"compositionend":return p_(e);case"keypress":return e.which!==32?null:(Qm=!0,Jm);case"textInput":return t=e.data,t===Jm&&Qm?null:t;default:return null}}function py(t,e){if(io)return t==="compositionend"||!dp&&d_(t,e)?(t=h_(),Ac=up=Dr=null,io=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return f_&&e.locale!=="ko"?null:e.data;default:return null}}var my={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!my[t.type]:e==="textarea"}function m_(t,e,n,i){qv(i),e=Kc(e,"onChange"),0<e.length&&(n=new hp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ea=null,Ba=null;function gy(t){A_(t,0)}function Eu(t){var e=oo(t);if(Bv(e))return t}function vy(t,e){if(t==="change")return e}var g_=!1;if(hr){var eh;if(hr){var th="oninput"in document;if(!th){var e0=document.createElement("div");e0.setAttribute("oninput","return;"),th=typeof e0.oninput=="function"}eh=th}else eh=!1;g_=eh&&(!document.documentMode||9<document.documentMode)}function t0(){Ea&&(Ea.detachEvent("onpropertychange",v_),Ba=Ea=null)}function v_(t){if(t.propertyName==="value"&&Eu(Ba)){var e=[];m_(e,Ba,t,sp(t)),Zv(gy,e)}}function _y(t,e,n){t==="focusin"?(t0(),Ea=e,Ba=n,Ea.attachEvent("onpropertychange",v_)):t==="focusout"&&t0()}function xy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Eu(Ba)}function My(t,e){if(t==="click")return Eu(e)}function yy(t,e){if(t==="input"||t==="change")return Eu(e)}function Sy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ki=typeof Object.is=="function"?Object.is:Sy;function za(t,e){if(ki(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!uf.call(e,r)||!ki(t[r],e[r]))return!1}return!0}function n0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function i0(t,e){var n=n0(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=n0(n)}}function __(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?__(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function x_(){for(var t=window,e=Gc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Gc(t.document)}return e}function pp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function wy(t){var e=x_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&__(n.ownerDocument.documentElement,n)){if(i!==null&&pp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=i0(n,s);var o=i0(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ey=hr&&"documentMode"in document&&11>=document.documentMode,ro=null,Cf=null,Ta=null,Pf=!1;function r0(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Pf||ro==null||ro!==Gc(i)||(i=ro,"selectionStart"in i&&pp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ta&&za(Ta,i)||(Ta=i,i=Kc(Cf,"onSelect"),0<i.length&&(e=new hp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ro)))}function Rl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var so={animationend:Rl("Animation","AnimationEnd"),animationiteration:Rl("Animation","AnimationIteration"),animationstart:Rl("Animation","AnimationStart"),transitionend:Rl("Transition","TransitionEnd")},nh={},M_={};hr&&(M_=document.createElement("div").style,"AnimationEvent"in window||(delete so.animationend.animation,delete so.animationiteration.animation,delete so.animationstart.animation),"TransitionEvent"in window||delete so.transitionend.transition);function Tu(t){if(nh[t])return nh[t];if(!so[t])return t;var e=so[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in M_)return nh[t]=e[n];return t}var y_=Tu("animationend"),S_=Tu("animationiteration"),w_=Tu("animationstart"),E_=Tu("transitionend"),T_=new Map,s0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(t,e){T_.set(t,e),Ps(e,[t])}for(var ih=0;ih<s0.length;ih++){var rh=s0[ih],Ty=rh.toLowerCase(),Ay=rh[0].toUpperCase()+rh.slice(1);Zr(Ty,"on"+Ay)}Zr(y_,"onAnimationEnd");Zr(S_,"onAnimationIteration");Zr(w_,"onAnimationStart");Zr("dblclick","onDoubleClick");Zr("focusin","onFocus");Zr("focusout","onBlur");Zr(E_,"onTransitionEnd");Eo("onMouseEnter",["mouseout","mouseover"]);Eo("onMouseLeave",["mouseout","mouseover"]);Eo("onPointerEnter",["pointerout","pointerover"]);Eo("onPointerLeave",["pointerout","pointerover"]);Ps("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ps("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ps("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ps("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ps("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ps("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),by=new Set("cancel close invalid load scroll toggle".split(" ").concat(ga));function o0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,TM(i,e,void 0,t),t.currentTarget=null}function A_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;o0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;o0(r,a,c),s=l}}}if(Wc)throw t=Tf,Wc=!1,Tf=null,t}function kt(t,e){var n=e[Uf];n===void 0&&(n=e[Uf]=new Set);var i=t+"__bubble";n.has(i)||(b_(e,t,2,!1),n.add(i))}function sh(t,e,n){var i=0;e&&(i|=4),b_(n,t,i,e)}var Cl="_reactListening"+Math.random().toString(36).slice(2);function Ha(t){if(!t[Cl]){t[Cl]=!0,Dv.forEach(function(n){n!=="selectionchange"&&(by.has(n)||sh(n,!1,t),sh(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Cl]||(e[Cl]=!0,sh("selectionchange",!1,e))}}function b_(t,e,n,i){switch(u_(e)){case 1:var r=HM;break;case 4:r=GM;break;default:r=cp}n=r.bind(null,e,n,t),r=void 0,!Ef||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function oh(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ms(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Zv(function(){var c=s,u=sp(n),f=[];e:{var h=T_.get(t);if(h!==void 0){var p=hp,m=t;switch(t){case"keypress":if(bc(n)===0)break e;case"keydown":case"keyup":p=iy;break;case"focusin":m="focus",p=ju;break;case"focusout":m="blur",p=ju;break;case"beforeblur":case"afterblur":p=ju;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=$m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=XM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=oy;break;case y_:case S_:case w_:p=$M;break;case E_:p=ly;break;case"scroll":p=VM;break;case"wheel":p=uy;break;case"copy":case"cut":case"paste":p=ZM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Zm}var y=(e&4)!==0,v=!y&&t==="scroll",d=y?h!==null?h+"Capture":null:h;y=[];for(var g=c,M;g!==null;){M=g;var x=M.stateNode;if(M.tag===5&&x!==null&&(M=x,d!==null&&(x=Ua(g,d),x!=null&&y.push(Ga(g,x,M)))),v)break;g=g.return}0<y.length&&(h=new p(h,m,null,n,u),f.push({event:h,listeners:y}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",h&&n!==Sf&&(m=n.relatedTarget||n.fromElement)&&(ms(m)||m[fr]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=c,m=m?ms(m):null,m!==null&&(v=Ls(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(y=$m,x="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=Zm,x="onPointerLeave",d="onPointerEnter",g="pointer"),v=p==null?h:oo(p),M=m==null?h:oo(m),h=new y(x,g+"leave",p,n,u),h.target=v,h.relatedTarget=M,x=null,ms(u)===c&&(y=new y(d,g+"enter",m,n,u),y.target=M,y.relatedTarget=v,x=y),v=x,p&&m)t:{for(y=p,d=m,g=0,M=y;M;M=Fs(M))g++;for(M=0,x=d;x;x=Fs(x))M++;for(;0<g-M;)y=Fs(y),g--;for(;0<M-g;)d=Fs(d),M--;for(;g--;){if(y===d||d!==null&&y===d.alternate)break t;y=Fs(y),d=Fs(d)}y=null}else y=null;p!==null&&a0(f,h,p,y,!1),m!==null&&v!==null&&a0(f,v,m,y,!0)}}e:{if(h=c?oo(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var w=vy;else if(jm(h))if(g_)w=yy;else{w=xy;var E=_y}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=My);if(w&&(w=w(t,c))){m_(f,w,n,u);break e}E&&E(t,h,c),t==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&vf(h,"number",h.value)}switch(E=c?oo(c):window,t){case"focusin":(jm(E)||E.contentEditable==="true")&&(ro=E,Cf=c,Ta=null);break;case"focusout":Ta=Cf=ro=null;break;case"mousedown":Pf=!0;break;case"contextmenu":case"mouseup":case"dragend":Pf=!1,r0(f,n,u);break;case"selectionchange":if(Ey)break;case"keydown":case"keyup":r0(f,n,u)}var _;if(dp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else io?d_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(f_&&n.locale!=="ko"&&(io||S!=="onCompositionStart"?S==="onCompositionEnd"&&io&&(_=h_()):(Dr=u,up="value"in Dr?Dr.value:Dr.textContent,io=!0)),E=Kc(c,S),0<E.length&&(S=new Km(S,t,null,n,u),f.push({event:S,listeners:E}),_?S.data=_:(_=p_(n),_!==null&&(S.data=_)))),(_=fy?dy(t,n):py(t,n))&&(c=Kc(c,"onBeforeInput"),0<c.length&&(u=new Km("onBeforeInput","beforeinput",null,n,u),f.push({event:u,listeners:c}),u.data=_))}A_(f,e)})}function Ga(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Kc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ua(t,n),s!=null&&i.unshift(Ga(t,s,r)),s=Ua(t,e),s!=null&&i.push(Ga(t,s,r))),t=t.return}return i}function Fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function a0(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Ua(n,s),l!=null&&o.unshift(Ga(n,l,a))):r||(l=Ua(n,s),l!=null&&o.push(Ga(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Ry=/\r\n?/g,Cy=/\u0000|\uFFFD/g;function l0(t){return(typeof t=="string"?t:""+t).replace(Ry,`
`).replace(Cy,"")}function Pl(t,e,n){if(e=l0(e),l0(t)!==e&&n)throw Error(Se(425))}function Zc(){}var Lf=null,If=null;function Nf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Df=typeof setTimeout=="function"?setTimeout:void 0,Py=typeof clearTimeout=="function"?clearTimeout:void 0,c0=typeof Promise=="function"?Promise:void 0,Ly=typeof queueMicrotask=="function"?queueMicrotask:typeof c0<"u"?function(t){return c0.resolve(null).then(t).catch(Iy)}:Df;function Iy(t){setTimeout(function(){throw t})}function ah(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ka(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ka(e)}function Gr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function u0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var zo=Math.random().toString(36).slice(2),Wi="__reactFiber$"+zo,Va="__reactProps$"+zo,fr="__reactContainer$"+zo,Uf="__reactEvents$"+zo,Ny="__reactListeners$"+zo,Dy="__reactHandles$"+zo;function ms(t){var e=t[Wi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[fr]||n[Wi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=u0(t);t!==null;){if(n=t[Wi])return n;t=u0(t)}return e}t=n,n=t.parentNode}return null}function ul(t){return t=t[Wi]||t[fr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function oo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Se(33))}function Au(t){return t[Va]||null}var Ff=[],ao=-1;function Jr(t){return{current:t}}function zt(t){0>ao||(t.current=Ff[ao],Ff[ao]=null,ao--)}function Ft(t,e){ao++,Ff[ao]=t.current,t.current=e}var $r={},Hn=Jr($r),ri=Jr(!1),Ss=$r;function To(t,e){var n=t.type.contextTypes;if(!n)return $r;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function si(t){return t=t.childContextTypes,t!=null}function Jc(){zt(ri),zt(Hn)}function h0(t,e,n){if(Hn.current!==$r)throw Error(Se(168));Ft(Hn,e),Ft(ri,n)}function R_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Se(108,_M(t)||"Unknown",r));return Kt({},n,i)}function Qc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||$r,Ss=Hn.current,Ft(Hn,t),Ft(ri,ri.current),!0}function f0(t,e,n){var i=t.stateNode;if(!i)throw Error(Se(169));n?(t=R_(t,e,Ss),i.__reactInternalMemoizedMergedChildContext=t,zt(ri),zt(Hn),Ft(Hn,t)):zt(ri),Ft(ri,n)}var nr=null,bu=!1,lh=!1;function C_(t){nr===null?nr=[t]:nr.push(t)}function Uy(t){bu=!0,C_(t)}function Qr(){if(!lh&&nr!==null){lh=!0;var t=0,e=bt;try{var n=nr;for(bt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}nr=null,bu=!1}catch(r){throw nr!==null&&(nr=nr.slice(t+1)),e_(op,Qr),r}finally{bt=e,lh=!1}}return null}var lo=[],co=0,jc=null,eu=0,_i=[],xi=0,ws=null,rr=1,sr="";function ds(t,e){lo[co++]=eu,lo[co++]=jc,jc=t,eu=e}function P_(t,e,n){_i[xi++]=rr,_i[xi++]=sr,_i[xi++]=ws,ws=t;var i=rr;t=sr;var r=32-Fi(i)-1;i&=~(1<<r),n+=1;var s=32-Fi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,rr=1<<32-Fi(e)+r|n<<r|i,sr=s+t}else rr=1<<s|n<<r|i,sr=t}function mp(t){t.return!==null&&(ds(t,1),P_(t,1,0))}function gp(t){for(;t===jc;)jc=lo[--co],lo[co]=null,eu=lo[--co],lo[co]=null;for(;t===ws;)ws=_i[--xi],_i[xi]=null,sr=_i[--xi],_i[xi]=null,rr=_i[--xi],_i[xi]=null}var fi=null,hi=null,Wt=!1,Li=null;function L_(t,e){var n=Mi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function d0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,fi=t,hi=Gr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,fi=t,hi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ws!==null?{id:rr,overflow:sr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Mi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,fi=t,hi=null,!0):!1;default:return!1}}function Of(t){return(t.mode&1)!==0&&(t.flags&128)===0}function kf(t){if(Wt){var e=hi;if(e){var n=e;if(!d0(t,e)){if(Of(t))throw Error(Se(418));e=Gr(n.nextSibling);var i=fi;e&&d0(t,e)?L_(i,n):(t.flags=t.flags&-4097|2,Wt=!1,fi=t)}}else{if(Of(t))throw Error(Se(418));t.flags=t.flags&-4097|2,Wt=!1,fi=t}}}function p0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;fi=t}function Ll(t){if(t!==fi)return!1;if(!Wt)return p0(t),Wt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Nf(t.type,t.memoizedProps)),e&&(e=hi)){if(Of(t))throw I_(),Error(Se(418));for(;e;)L_(t,e),e=Gr(e.nextSibling)}if(p0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){hi=Gr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}hi=null}}else hi=fi?Gr(t.stateNode.nextSibling):null;return!0}function I_(){for(var t=hi;t;)t=Gr(t.nextSibling)}function Ao(){hi=fi=null,Wt=!1}function vp(t){Li===null?Li=[t]:Li.push(t)}var Fy=vr.ReactCurrentBatchConfig;function Qo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Se(309));var i=n.stateNode}if(!i)throw Error(Se(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Se(284));if(!n._owner)throw Error(Se(290,t))}return t}function Il(t,e){throw t=Object.prototype.toString.call(e),Error(Se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function m0(t){var e=t._init;return e(t._payload)}function N_(t){function e(d,g){if(t){var M=d.deletions;M===null?(d.deletions=[g],d.flags|=16):M.push(g)}}function n(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=qr(d,g),d.index=0,d.sibling=null,d}function s(d,g,M){return d.index=M,t?(M=d.alternate,M!==null?(M=M.index,M<g?(d.flags|=2,g):M):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,g,M,x){return g===null||g.tag!==6?(g=mh(M,d.mode,x),g.return=d,g):(g=r(g,M),g.return=d,g)}function l(d,g,M,x){var w=M.type;return w===no?u(d,g,M.props.children,x,M.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Rr&&m0(w)===g.type)?(x=r(g,M.props),x.ref=Qo(d,g,M),x.return=d,x):(x=Dc(M.type,M.key,M.props,null,d.mode,x),x.ref=Qo(d,g,M),x.return=d,x)}function c(d,g,M,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=gh(M,d.mode,x),g.return=d,g):(g=r(g,M.children||[]),g.return=d,g)}function u(d,g,M,x,w){return g===null||g.tag!==7?(g=xs(M,d.mode,x,w),g.return=d,g):(g=r(g,M),g.return=d,g)}function f(d,g,M){if(typeof g=="string"&&g!==""||typeof g=="number")return g=mh(""+g,d.mode,M),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case yl:return M=Dc(g.type,g.key,g.props,null,d.mode,M),M.ref=Qo(d,null,g),M.return=d,M;case to:return g=gh(g,d.mode,M),g.return=d,g;case Rr:var x=g._init;return f(d,x(g._payload),M)}if(pa(g)||Yo(g))return g=xs(g,d.mode,M,null),g.return=d,g;Il(d,g)}return null}function h(d,g,M,x){var w=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return w!==null?null:a(d,g,""+M,x);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case yl:return M.key===w?l(d,g,M,x):null;case to:return M.key===w?c(d,g,M,x):null;case Rr:return w=M._init,h(d,g,w(M._payload),x)}if(pa(M)||Yo(M))return w!==null?null:u(d,g,M,x,null);Il(d,M)}return null}function p(d,g,M,x,w){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(M)||null,a(g,d,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case yl:return d=d.get(x.key===null?M:x.key)||null,l(g,d,x,w);case to:return d=d.get(x.key===null?M:x.key)||null,c(g,d,x,w);case Rr:var E=x._init;return p(d,g,M,E(x._payload),w)}if(pa(x)||Yo(x))return d=d.get(M)||null,u(g,d,x,w,null);Il(g,x)}return null}function m(d,g,M,x){for(var w=null,E=null,_=g,S=g=0,R=null;_!==null&&S<M.length;S++){_.index>S?(R=_,_=null):R=_.sibling;var b=h(d,_,M[S],x);if(b===null){_===null&&(_=R);break}t&&_&&b.alternate===null&&e(d,_),g=s(b,g,S),E===null?w=b:E.sibling=b,E=b,_=R}if(S===M.length)return n(d,_),Wt&&ds(d,S),w;if(_===null){for(;S<M.length;S++)_=f(d,M[S],x),_!==null&&(g=s(_,g,S),E===null?w=_:E.sibling=_,E=_);return Wt&&ds(d,S),w}for(_=i(d,_);S<M.length;S++)R=p(_,d,S,M[S],x),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?S:R.key),g=s(R,g,S),E===null?w=R:E.sibling=R,E=R);return t&&_.forEach(function(D){return e(d,D)}),Wt&&ds(d,S),w}function y(d,g,M,x){var w=Yo(M);if(typeof w!="function")throw Error(Se(150));if(M=w.call(M),M==null)throw Error(Se(151));for(var E=w=null,_=g,S=g=0,R=null,b=M.next();_!==null&&!b.done;S++,b=M.next()){_.index>S?(R=_,_=null):R=_.sibling;var D=h(d,_,b.value,x);if(D===null){_===null&&(_=R);break}t&&_&&D.alternate===null&&e(d,_),g=s(D,g,S),E===null?w=D:E.sibling=D,E=D,_=R}if(b.done)return n(d,_),Wt&&ds(d,S),w;if(_===null){for(;!b.done;S++,b=M.next())b=f(d,b.value,x),b!==null&&(g=s(b,g,S),E===null?w=b:E.sibling=b,E=b);return Wt&&ds(d,S),w}for(_=i(d,_);!b.done;S++,b=M.next())b=p(_,d,S,b.value,x),b!==null&&(t&&b.alternate!==null&&_.delete(b.key===null?S:b.key),g=s(b,g,S),E===null?w=b:E.sibling=b,E=b);return t&&_.forEach(function(O){return e(d,O)}),Wt&&ds(d,S),w}function v(d,g,M,x){if(typeof M=="object"&&M!==null&&M.type===no&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case yl:e:{for(var w=M.key,E=g;E!==null;){if(E.key===w){if(w=M.type,w===no){if(E.tag===7){n(d,E.sibling),g=r(E,M.props.children),g.return=d,d=g;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Rr&&m0(w)===E.type){n(d,E.sibling),g=r(E,M.props),g.ref=Qo(d,E,M),g.return=d,d=g;break e}n(d,E);break}else e(d,E);E=E.sibling}M.type===no?(g=xs(M.props.children,d.mode,x,M.key),g.return=d,d=g):(x=Dc(M.type,M.key,M.props,null,d.mode,x),x.ref=Qo(d,g,M),x.return=d,d=x)}return o(d);case to:e:{for(E=M.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(d,g.sibling),g=r(g,M.children||[]),g.return=d,d=g;break e}else{n(d,g);break}else e(d,g);g=g.sibling}g=gh(M,d.mode,x),g.return=d,d=g}return o(d);case Rr:return E=M._init,v(d,g,E(M._payload),x)}if(pa(M))return m(d,g,M,x);if(Yo(M))return y(d,g,M,x);Il(d,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,g!==null&&g.tag===6?(n(d,g.sibling),g=r(g,M),g.return=d,d=g):(n(d,g),g=mh(M,d.mode,x),g.return=d,d=g),o(d)):n(d,g)}return v}var bo=N_(!0),D_=N_(!1),tu=Jr(null),nu=null,uo=null,_p=null;function xp(){_p=uo=nu=null}function Mp(t){var e=tu.current;zt(tu),t._currentValue=e}function Bf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function xo(t,e){nu=t,_p=uo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(ni=!0),t.firstContext=null)}function Si(t){var e=t._currentValue;if(_p!==t)if(t={context:t,memoizedValue:e,next:null},uo===null){if(nu===null)throw Error(Se(308));uo=t,nu.dependencies={lanes:0,firstContext:t}}else uo=uo.next=t;return e}var gs=null;function yp(t){gs===null?gs=[t]:gs.push(t)}function U_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,yp(e)):(n.next=r.next,r.next=n),e.interleaved=n,dr(t,i)}function dr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Cr=!1;function Sp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function F_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ar(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Vr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,vt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,dr(t,n)}return r=i.interleaved,r===null?(e.next=e,yp(i)):(e.next=r.next,r.next=e),i.interleaved=e,dr(t,n)}function Rc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,ap(t,n)}}function g0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function iu(t,e,n,i){var r=t.updateQueue;Cr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=t,y=a;switch(h=e,p=n,y.tag){case 1:if(m=y.payload,typeof m=="function"){f=m.call(p,f,h);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,h=typeof m=="function"?m.call(p,f,h):m,h==null)break e;f=Kt({},f,h);break e;case 2:Cr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ts|=o,t.lanes=o,t.memoizedState=f}}function v0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Se(191,r));r.call(i)}}}var hl={},qi=Jr(hl),Wa=Jr(hl),Xa=Jr(hl);function vs(t){if(t===hl)throw Error(Se(174));return t}function wp(t,e){switch(Ft(Xa,e),Ft(Wa,t),Ft(qi,hl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:xf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=xf(e,t)}zt(qi),Ft(qi,e)}function Ro(){zt(qi),zt(Wa),zt(Xa)}function O_(t){vs(Xa.current);var e=vs(qi.current),n=xf(e,t.type);e!==n&&(Ft(Wa,t),Ft(qi,n))}function Ep(t){Wa.current===t&&(zt(qi),zt(Wa))}var Yt=Jr(0);function ru(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ch=[];function Tp(){for(var t=0;t<ch.length;t++)ch[t]._workInProgressVersionPrimary=null;ch.length=0}var Cc=vr.ReactCurrentDispatcher,uh=vr.ReactCurrentBatchConfig,Es=0,$t=null,ln=null,mn=null,su=!1,Aa=!1,qa=0,Oy=0;function In(){throw Error(Se(321))}function Ap(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ki(t[n],e[n]))return!1;return!0}function bp(t,e,n,i,r,s){if(Es=s,$t=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Cc.current=t===null||t.memoizedState===null?Hy:Gy,t=n(i,r),Aa){s=0;do{if(Aa=!1,qa=0,25<=s)throw Error(Se(301));s+=1,mn=ln=null,e.updateQueue=null,Cc.current=Vy,t=n(i,r)}while(Aa)}if(Cc.current=ou,e=ln!==null&&ln.next!==null,Es=0,mn=ln=$t=null,su=!1,e)throw Error(Se(300));return t}function Rp(){var t=qa!==0;return qa=0,t}function Gi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?$t.memoizedState=mn=t:mn=mn.next=t,mn}function wi(){if(ln===null){var t=$t.alternate;t=t!==null?t.memoizedState:null}else t=ln.next;var e=mn===null?$t.memoizedState:mn.next;if(e!==null)mn=e,ln=t;else{if(t===null)throw Error(Se(310));ln=t,t={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},mn===null?$t.memoizedState=mn=t:mn=mn.next=t}return mn}function Ya(t,e){return typeof e=="function"?e(t):e}function hh(t){var e=wi(),n=e.queue;if(n===null)throw Error(Se(311));n.lastRenderedReducer=t;var i=ln,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Es&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,$t.lanes|=u,Ts|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,ki(i,e.memoizedState)||(ni=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,$t.lanes|=s,Ts|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function fh(t){var e=wi(),n=e.queue;if(n===null)throw Error(Se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);ki(s,e.memoizedState)||(ni=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function k_(){}function B_(t,e){var n=$t,i=wi(),r=e(),s=!ki(i.memoizedState,r);if(s&&(i.memoizedState=r,ni=!0),i=i.queue,Cp(G_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||mn!==null&&mn.memoizedState.tag&1){if(n.flags|=2048,$a(9,H_.bind(null,n,i,r,e),void 0,null),vn===null)throw Error(Se(349));Es&30||z_(n,e,r)}return r}function z_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=$t.updateQueue,e===null?(e={lastEffect:null,stores:null},$t.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function H_(t,e,n,i){e.value=n,e.getSnapshot=i,V_(e)&&W_(t)}function G_(t,e,n){return n(function(){V_(e)&&W_(t)})}function V_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ki(t,n)}catch{return!0}}function W_(t){var e=dr(t,1);e!==null&&Oi(e,t,1,-1)}function _0(t){var e=Gi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:t},e.queue=t,t=t.dispatch=zy.bind(null,$t,t),[e.memoizedState,t]}function $a(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=$t.updateQueue,e===null?(e={lastEffect:null,stores:null},$t.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function X_(){return wi().memoizedState}function Pc(t,e,n,i){var r=Gi();$t.flags|=t,r.memoizedState=$a(1|e,n,void 0,i===void 0?null:i)}function Ru(t,e,n,i){var r=wi();i=i===void 0?null:i;var s=void 0;if(ln!==null){var o=ln.memoizedState;if(s=o.destroy,i!==null&&Ap(i,o.deps)){r.memoizedState=$a(e,n,s,i);return}}$t.flags|=t,r.memoizedState=$a(1|e,n,s,i)}function x0(t,e){return Pc(8390656,8,t,e)}function Cp(t,e){return Ru(2048,8,t,e)}function q_(t,e){return Ru(4,2,t,e)}function Y_(t,e){return Ru(4,4,t,e)}function $_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function K_(t,e,n){return n=n!=null?n.concat([t]):null,Ru(4,4,$_.bind(null,e,t),n)}function Pp(){}function Z_(t,e){var n=wi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function J_(t,e){var n=wi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Q_(t,e,n){return Es&21?(ki(n,e)||(n=i_(),$t.lanes|=n,Ts|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,ni=!0),t.memoizedState=n)}function ky(t,e){var n=bt;bt=n!==0&&4>n?n:4,t(!0);var i=uh.transition;uh.transition={};try{t(!1),e()}finally{bt=n,uh.transition=i}}function j_(){return wi().memoizedState}function By(t,e,n){var i=Xr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},e1(t))t1(e,n);else if(n=U_(t,e,n,i),n!==null){var r=qn();Oi(n,t,i,r),n1(n,e,i)}}function zy(t,e,n){var i=Xr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(e1(t))t1(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,ki(a,o)){var l=e.interleaved;l===null?(r.next=r,yp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=U_(t,e,r,i),n!==null&&(r=qn(),Oi(n,t,i,r),n1(n,e,i))}}function e1(t){var e=t.alternate;return t===$t||e!==null&&e===$t}function t1(t,e){Aa=su=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function n1(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,ap(t,n)}}var ou={readContext:Si,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},Hy={readContext:Si,useCallback:function(t,e){return Gi().memoizedState=[t,e===void 0?null:e],t},useContext:Si,useEffect:x0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Pc(4194308,4,$_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Pc(4194308,4,t,e)},useInsertionEffect:function(t,e){return Pc(4,2,t,e)},useMemo:function(t,e){var n=Gi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Gi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=By.bind(null,$t,t),[i.memoizedState,t]},useRef:function(t){var e=Gi();return t={current:t},e.memoizedState=t},useState:_0,useDebugValue:Pp,useDeferredValue:function(t){return Gi().memoizedState=t},useTransition:function(){var t=_0(!1),e=t[0];return t=ky.bind(null,t[1]),Gi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=$t,r=Gi();if(Wt){if(n===void 0)throw Error(Se(407));n=n()}else{if(n=e(),vn===null)throw Error(Se(349));Es&30||z_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,x0(G_.bind(null,i,s,t),[t]),i.flags|=2048,$a(9,H_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Gi(),e=vn.identifierPrefix;if(Wt){var n=sr,i=rr;n=(i&~(1<<32-Fi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=qa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Oy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Gy={readContext:Si,useCallback:Z_,useContext:Si,useEffect:Cp,useImperativeHandle:K_,useInsertionEffect:q_,useLayoutEffect:Y_,useMemo:J_,useReducer:hh,useRef:X_,useState:function(){return hh(Ya)},useDebugValue:Pp,useDeferredValue:function(t){var e=wi();return Q_(e,ln.memoizedState,t)},useTransition:function(){var t=hh(Ya)[0],e=wi().memoizedState;return[t,e]},useMutableSource:k_,useSyncExternalStore:B_,useId:j_,unstable_isNewReconciler:!1},Vy={readContext:Si,useCallback:Z_,useContext:Si,useEffect:Cp,useImperativeHandle:K_,useInsertionEffect:q_,useLayoutEffect:Y_,useMemo:J_,useReducer:fh,useRef:X_,useState:function(){return fh(Ya)},useDebugValue:Pp,useDeferredValue:function(t){var e=wi();return ln===null?e.memoizedState=t:Q_(e,ln.memoizedState,t)},useTransition:function(){var t=fh(Ya)[0],e=wi().memoizedState;return[t,e]},useMutableSource:k_,useSyncExternalStore:B_,useId:j_,unstable_isNewReconciler:!1};function Ci(t,e){if(t&&t.defaultProps){e=Kt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function zf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Kt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Cu={isMounted:function(t){return(t=t._reactInternals)?Ls(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=qn(),r=Xr(t),s=ar(i,r);s.payload=e,n!=null&&(s.callback=n),e=Vr(t,s,r),e!==null&&(Oi(e,t,r,i),Rc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=qn(),r=Xr(t),s=ar(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Vr(t,s,r),e!==null&&(Oi(e,t,r,i),Rc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=qn(),i=Xr(t),r=ar(n,i);r.tag=2,e!=null&&(r.callback=e),e=Vr(t,r,i),e!==null&&(Oi(e,t,i,n),Rc(e,t,i))}};function M0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!za(n,i)||!za(r,s):!0}function i1(t,e,n){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=Si(s):(r=si(e)?Ss:Hn.current,i=e.contextTypes,s=(i=i!=null)?To(t,r):$r),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Cu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function y0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Cu.enqueueReplaceState(e,e.state,null)}function Hf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Sp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Si(s):(s=si(e)?Ss:Hn.current,r.context=To(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(zf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Cu.enqueueReplaceState(r,r.state,null),iu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Co(t,e){try{var n="",i=e;do n+=vM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function dh(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Gf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Wy=typeof WeakMap=="function"?WeakMap:Map;function r1(t,e,n){n=ar(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){lu||(lu=!0,Qf=i),Gf(t,e)},n}function s1(t,e,n){n=ar(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Gf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Gf(t,e),typeof i!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function S0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Wy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=rS.bind(null,t,e,n),e.then(t,t))}function w0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function E0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ar(-1,1),e.tag=2,Vr(n,e,1))),n.lanes|=1),t)}var Xy=vr.ReactCurrentOwner,ni=!1;function Xn(t,e,n,i){e.child=t===null?D_(e,null,n,i):bo(e,t.child,n,i)}function T0(t,e,n,i,r){n=n.render;var s=e.ref;return xo(e,r),i=bp(t,e,n,i,s,r),n=Rp(),t!==null&&!ni?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,pr(t,e,r)):(Wt&&n&&mp(e),e.flags|=1,Xn(t,e,i,r),e.child)}function A0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!kp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,o1(t,e,s,i,r)):(t=Dc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:za,n(o,i)&&t.ref===e.ref)return pr(t,e,r)}return e.flags|=1,t=qr(s,i),t.ref=e.ref,t.return=e,e.child=t}function o1(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(za(s,i)&&t.ref===e.ref)if(ni=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(ni=!0);else return e.lanes=t.lanes,pr(t,e,r)}return Vf(t,e,n,i,r)}function a1(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(fo,ci),ci|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ft(fo,ci),ci|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Ft(fo,ci),ci|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Ft(fo,ci),ci|=i;return Xn(t,e,r,n),e.child}function l1(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Vf(t,e,n,i,r){var s=si(n)?Ss:Hn.current;return s=To(e,s),xo(e,r),n=bp(t,e,n,i,s,r),i=Rp(),t!==null&&!ni?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,pr(t,e,r)):(Wt&&i&&mp(e),e.flags|=1,Xn(t,e,n,r),e.child)}function b0(t,e,n,i,r){if(si(n)){var s=!0;Qc(e)}else s=!1;if(xo(e,r),e.stateNode===null)Lc(t,e),i1(e,n,i),Hf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Si(c):(c=si(n)?Ss:Hn.current,c=To(e,c));var u=n.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&y0(e,o,i,c),Cr=!1;var h=e.memoizedState;o.state=h,iu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||ri.current||Cr?(typeof u=="function"&&(zf(e,n,u,i),l=e.memoizedState),(a=Cr||M0(e,n,a,i,h,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,F_(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ci(e.type,a),o.props=c,f=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Si(l):(l=si(n)?Ss:Hn.current,l=To(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&y0(e,o,i,l),Cr=!1,h=e.memoizedState,o.state=h,iu(e,i,o,r);var m=e.memoizedState;a!==f||h!==m||ri.current||Cr?(typeof p=="function"&&(zf(e,n,p,i),m=e.memoizedState),(c=Cr||M0(e,n,c,i,h,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Wf(t,e,n,i,s,r)}function Wf(t,e,n,i,r,s){l1(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&f0(e,n,!1),pr(t,e,s);i=e.stateNode,Xy.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=bo(e,t.child,null,s),e.child=bo(e,null,a,s)):Xn(t,e,a,s),e.memoizedState=i.state,r&&f0(e,n,!0),e.child}function c1(t){var e=t.stateNode;e.pendingContext?h0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&h0(t,e.context,!1),wp(t,e.containerInfo)}function R0(t,e,n,i,r){return Ao(),vp(r),e.flags|=256,Xn(t,e,n,i),e.child}var Xf={dehydrated:null,treeContext:null,retryLane:0};function qf(t){return{baseLanes:t,cachePool:null,transitions:null}}function u1(t,e,n){var i=e.pendingProps,r=Yt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Ft(Yt,r&1),t===null)return kf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Iu(o,i,0,null),t=xs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=qf(n),e.memoizedState=Xf,t):Lp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return qy(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=qr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=qr(a,s):(s=xs(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?qf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Xf,i}return s=t.child,t=s.sibling,i=qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Lp(t,e){return e=Iu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Nl(t,e,n,i){return i!==null&&vp(i),bo(e,t.child,null,n),t=Lp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function qy(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=dh(Error(Se(422))),Nl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Iu({mode:"visible",children:i.children},r,0,null),s=xs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&bo(e,t.child,null,o),e.child.memoizedState=qf(o),e.memoizedState=Xf,s);if(!(e.mode&1))return Nl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Se(419)),i=dh(s,i,void 0),Nl(t,e,o,i)}if(a=(o&t.childLanes)!==0,ni||a){if(i=vn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,dr(t,r),Oi(i,t,r,-1))}return Op(),i=dh(Error(Se(421))),Nl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=sS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,hi=Gr(r.nextSibling),fi=e,Wt=!0,Li=null,t!==null&&(_i[xi++]=rr,_i[xi++]=sr,_i[xi++]=ws,rr=t.id,sr=t.overflow,ws=e),e=Lp(e,i.children),e.flags|=4096,e)}function C0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Bf(t.return,e,n)}function ph(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function h1(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Xn(t,e,i.children,n),i=Yt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&C0(t,n,e);else if(t.tag===19)C0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Ft(Yt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&ru(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ph(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&ru(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ph(e,!0,n,null,s);break;case"together":ph(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Lc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function pr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ts|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Se(153));if(e.child!==null){for(t=e.child,n=qr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=qr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Yy(t,e,n){switch(e.tag){case 3:c1(e),Ao();break;case 5:O_(e);break;case 1:si(e.type)&&Qc(e);break;case 4:wp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ft(tu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ft(Yt,Yt.current&1),e.flags|=128,null):n&e.child.childLanes?u1(t,e,n):(Ft(Yt,Yt.current&1),t=pr(t,e,n),t!==null?t.sibling:null);Ft(Yt,Yt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return h1(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ft(Yt,Yt.current),i)break;return null;case 22:case 23:return e.lanes=0,a1(t,e,n)}return pr(t,e,n)}var f1,Yf,d1,p1;f1=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Yf=function(){};d1=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,vs(qi.current);var s=null;switch(n){case"input":r=mf(t,r),i=mf(t,i),s=[];break;case"select":r=Kt({},r,{value:void 0}),i=Kt({},i,{value:void 0}),s=[];break;case"textarea":r=_f(t,r),i=_f(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Zc)}Mf(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Na.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Na.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&kt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};p1=function(t,e,n,i){n!==i&&(e.flags|=4)};function jo(t,e){if(!Wt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Nn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function $y(t,e,n){var i=e.pendingProps;switch(gp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nn(e),null;case 1:return si(e.type)&&Jc(),Nn(e),null;case 3:return i=e.stateNode,Ro(),zt(ri),zt(Hn),Tp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ll(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Li!==null&&(td(Li),Li=null))),Yf(t,e),Nn(e),null;case 5:Ep(e);var r=vs(Xa.current);if(n=e.type,t!==null&&e.stateNode!=null)d1(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Se(166));return Nn(e),null}if(t=vs(qi.current),Ll(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Wi]=e,i[Va]=s,t=(e.mode&1)!==0,n){case"dialog":kt("cancel",i),kt("close",i);break;case"iframe":case"object":case"embed":kt("load",i);break;case"video":case"audio":for(r=0;r<ga.length;r++)kt(ga[r],i);break;case"source":kt("error",i);break;case"img":case"image":case"link":kt("error",i),kt("load",i);break;case"details":kt("toggle",i);break;case"input":km(i,s),kt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},kt("invalid",i);break;case"textarea":zm(i,s),kt("invalid",i)}Mf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Pl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Pl(i.textContent,a,t),r=["children",""+a]):Na.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&kt("scroll",i)}switch(n){case"input":Sl(i),Bm(i,s,!0);break;case"textarea":Sl(i),Hm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Zc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Gv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Wi]=e,t[Va]=i,f1(t,e,!1,!1),e.stateNode=t;e:{switch(o=yf(n,i),n){case"dialog":kt("cancel",t),kt("close",t),r=i;break;case"iframe":case"object":case"embed":kt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ga.length;r++)kt(ga[r],t);r=i;break;case"source":kt("error",t),r=i;break;case"img":case"image":case"link":kt("error",t),kt("load",t),r=i;break;case"details":kt("toggle",t),r=i;break;case"input":km(t,i),r=mf(t,i),kt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Kt({},i,{value:void 0}),kt("invalid",t);break;case"textarea":zm(t,i),r=_f(t,i),kt("invalid",t);break;default:r=i}Mf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Xv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Vv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Da(t,l):typeof l=="number"&&Da(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Na.hasOwnProperty(s)?l!=null&&s==="onScroll"&&kt("scroll",t):l!=null&&tp(t,s,l,o))}switch(n){case"input":Sl(t),Bm(t,i,!1);break;case"textarea":Sl(t),Hm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Yr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?mo(t,!!i.multiple,s,!1):i.defaultValue!=null&&mo(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Zc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Nn(e),null;case 6:if(t&&e.stateNode!=null)p1(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Se(166));if(n=vs(Xa.current),vs(qi.current),Ll(e)){if(i=e.stateNode,n=e.memoizedProps,i[Wi]=e,(s=i.nodeValue!==n)&&(t=fi,t!==null))switch(t.tag){case 3:Pl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Pl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Wi]=e,e.stateNode=i}return Nn(e),null;case 13:if(zt(Yt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Wt&&hi!==null&&e.mode&1&&!(e.flags&128))I_(),Ao(),e.flags|=98560,s=!1;else if(s=Ll(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Se(317));s[Wi]=e}else Ao(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Nn(e),s=!1}else Li!==null&&(td(Li),Li=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Yt.current&1?cn===0&&(cn=3):Op())),e.updateQueue!==null&&(e.flags|=4),Nn(e),null);case 4:return Ro(),Yf(t,e),t===null&&Ha(e.stateNode.containerInfo),Nn(e),null;case 10:return Mp(e.type._context),Nn(e),null;case 17:return si(e.type)&&Jc(),Nn(e),null;case 19:if(zt(Yt),s=e.memoizedState,s===null)return Nn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)jo(s,!1);else{if(cn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=ru(t),o!==null){for(e.flags|=128,jo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ft(Yt,Yt.current&1|2),e.child}t=t.sibling}s.tail!==null&&tn()>Po&&(e.flags|=128,i=!0,jo(s,!1),e.lanes=4194304)}else{if(!i)if(t=ru(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),jo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Wt)return Nn(e),null}else 2*tn()-s.renderingStartTime>Po&&n!==1073741824&&(e.flags|=128,i=!0,jo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=tn(),e.sibling=null,n=Yt.current,Ft(Yt,i?n&1|2:n&1),e):(Nn(e),null);case 22:case 23:return Fp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ci&1073741824&&(Nn(e),e.subtreeFlags&6&&(e.flags|=8192)):Nn(e),null;case 24:return null;case 25:return null}throw Error(Se(156,e.tag))}function Ky(t,e){switch(gp(e),e.tag){case 1:return si(e.type)&&Jc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ro(),zt(ri),zt(Hn),Tp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Ep(e),null;case 13:if(zt(Yt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Se(340));Ao()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return zt(Yt),null;case 4:return Ro(),null;case 10:return Mp(e.type._context),null;case 22:case 23:return Fp(),null;case 24:return null;default:return null}}var Dl=!1,Fn=!1,Zy=typeof WeakSet=="function"?WeakSet:Set,ke=null;function ho(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Zt(t,e,i)}else n.current=null}function $f(t,e,n){try{n()}catch(i){Zt(t,e,i)}}var P0=!1;function Jy(t,e){if(Lf=Yc,t=x_(),pp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=t,h=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===t)break t;if(h===n&&++c===r&&(a=o),h===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(If={focusedElem:t,selectionRange:n},Yc=!1,ke=e;ke!==null;)if(e=ke,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ke=t;else for(;ke!==null;){e=ke;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,v=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:Ci(e.type,y),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Se(163))}}catch(x){Zt(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}return m=P0,P0=!1,m}function ba(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&$f(e,n,s)}r=r.next}while(r!==i)}}function Pu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Kf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function m1(t){var e=t.alternate;e!==null&&(t.alternate=null,m1(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Wi],delete e[Va],delete e[Uf],delete e[Ny],delete e[Dy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function g1(t){return t.tag===5||t.tag===3||t.tag===4}function L0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||g1(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Zf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Zc));else if(i!==4&&(t=t.child,t!==null))for(Zf(t,e,n),t=t.sibling;t!==null;)Zf(t,e,n),t=t.sibling}function Jf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Jf(t,e,n),t=t.sibling;t!==null;)Jf(t,e,n),t=t.sibling}var Sn=null,Pi=!1;function Sr(t,e,n){for(n=n.child;n!==null;)v1(t,e,n),n=n.sibling}function v1(t,e,n){if(Xi&&typeof Xi.onCommitFiberUnmount=="function")try{Xi.onCommitFiberUnmount(Su,n)}catch{}switch(n.tag){case 5:Fn||ho(n,e);case 6:var i=Sn,r=Pi;Sn=null,Sr(t,e,n),Sn=i,Pi=r,Sn!==null&&(Pi?(t=Sn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Sn.removeChild(n.stateNode));break;case 18:Sn!==null&&(Pi?(t=Sn,n=n.stateNode,t.nodeType===8?ah(t.parentNode,n):t.nodeType===1&&ah(t,n),ka(t)):ah(Sn,n.stateNode));break;case 4:i=Sn,r=Pi,Sn=n.stateNode.containerInfo,Pi=!0,Sr(t,e,n),Sn=i,Pi=r;break;case 0:case 11:case 14:case 15:if(!Fn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&$f(n,e,o),r=r.next}while(r!==i)}Sr(t,e,n);break;case 1:if(!Fn&&(ho(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Zt(n,e,a)}Sr(t,e,n);break;case 21:Sr(t,e,n);break;case 22:n.mode&1?(Fn=(i=Fn)||n.memoizedState!==null,Sr(t,e,n),Fn=i):Sr(t,e,n);break;default:Sr(t,e,n)}}function I0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Zy),e.forEach(function(i){var r=oS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ti(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Sn=a.stateNode,Pi=!1;break e;case 3:Sn=a.stateNode.containerInfo,Pi=!0;break e;case 4:Sn=a.stateNode.containerInfo,Pi=!0;break e}a=a.return}if(Sn===null)throw Error(Se(160));v1(s,o,r),Sn=null,Pi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Zt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)_1(e,t),e=e.sibling}function _1(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ti(e,t),Bi(t),i&4){try{ba(3,t,t.return),Pu(3,t)}catch(y){Zt(t,t.return,y)}try{ba(5,t,t.return)}catch(y){Zt(t,t.return,y)}}break;case 1:Ti(e,t),Bi(t),i&512&&n!==null&&ho(n,n.return);break;case 5:if(Ti(e,t),Bi(t),i&512&&n!==null&&ho(n,n.return),t.flags&32){var r=t.stateNode;try{Da(r,"")}catch(y){Zt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&zv(r,s),yf(a,o);var c=yf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?Xv(r,f):u==="dangerouslySetInnerHTML"?Vv(r,f):u==="children"?Da(r,f):tp(r,u,f,c)}switch(a){case"input":gf(r,s);break;case"textarea":Hv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?mo(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?mo(r,!!s.multiple,s.defaultValue,!0):mo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Va]=s}catch(y){Zt(t,t.return,y)}}break;case 6:if(Ti(e,t),Bi(t),i&4){if(t.stateNode===null)throw Error(Se(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Zt(t,t.return,y)}}break;case 3:if(Ti(e,t),Bi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ka(e.containerInfo)}catch(y){Zt(t,t.return,y)}break;case 4:Ti(e,t),Bi(t);break;case 13:Ti(e,t),Bi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Dp=tn())),i&4&&I0(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(Fn=(c=Fn)||u,Ti(e,t),Fn=c):Ti(e,t),Bi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(ke=t,u=t.child;u!==null;){for(f=ke=u;ke!==null;){switch(h=ke,p=h.child,h.tag){case 0:case 11:case 14:case 15:ba(4,h,h.return);break;case 1:ho(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){Zt(i,n,y)}}break;case 5:ho(h,h.return);break;case 22:if(h.memoizedState!==null){D0(f);continue}}p!==null?(p.return=h,ke=p):D0(f)}u=u.sibling}e:for(u=null,f=t;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Wv("display",o))}catch(y){Zt(t,t.return,y)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(y){Zt(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ti(e,t),Bi(t),i&4&&I0(t);break;case 21:break;default:Ti(e,t),Bi(t)}}function Bi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(g1(n)){var i=n;break e}n=n.return}throw Error(Se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Da(r,""),i.flags&=-33);var s=L0(t);Jf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=L0(t);Zf(t,a,o);break;default:throw Error(Se(161))}}catch(l){Zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Qy(t,e,n){ke=t,x1(t)}function x1(t,e,n){for(var i=(t.mode&1)!==0;ke!==null;){var r=ke,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Dl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Fn;a=Dl;var c=Fn;if(Dl=o,(Fn=l)&&!c)for(ke=r;ke!==null;)o=ke,l=o.child,o.tag===22&&o.memoizedState!==null?U0(r):l!==null?(l.return=o,ke=l):U0(r);for(;s!==null;)ke=s,x1(s),s=s.sibling;ke=r,Dl=a,Fn=c}N0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ke=s):N0(t)}}function N0(t){for(;ke!==null;){var e=ke;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Fn||Pu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Fn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ci(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&v0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}v0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&ka(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Se(163))}Fn||e.flags&512&&Kf(e)}catch(h){Zt(e,e.return,h)}}if(e===t){ke=null;break}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}}function D0(t){for(;ke!==null;){var e=ke;if(e===t){ke=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ke=n;break}ke=e.return}}function U0(t){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Pu(4,e)}catch(l){Zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Zt(e,r,l)}}var s=e.return;try{Kf(e)}catch(l){Zt(e,s,l)}break;case 5:var o=e.return;try{Kf(e)}catch(l){Zt(e,o,l)}}}catch(l){Zt(e,e.return,l)}if(e===t){ke=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ke=a;break}ke=e.return}}var jy=Math.ceil,au=vr.ReactCurrentDispatcher,Ip=vr.ReactCurrentOwner,yi=vr.ReactCurrentBatchConfig,vt=0,vn=null,an=null,An=0,ci=0,fo=Jr(0),cn=0,Ka=null,Ts=0,Lu=0,Np=0,Ra=null,ei=null,Dp=0,Po=1/0,tr=null,lu=!1,Qf=null,Wr=null,Ul=!1,Ur=null,cu=0,Ca=0,jf=null,Ic=-1,Nc=0;function qn(){return vt&6?tn():Ic!==-1?Ic:Ic=tn()}function Xr(t){return t.mode&1?vt&2&&An!==0?An&-An:Fy.transition!==null?(Nc===0&&(Nc=i_()),Nc):(t=bt,t!==0||(t=window.event,t=t===void 0?16:u_(t.type)),t):1}function Oi(t,e,n,i){if(50<Ca)throw Ca=0,jf=null,Error(Se(185));ll(t,n,i),(!(vt&2)||t!==vn)&&(t===vn&&(!(vt&2)&&(Lu|=n),cn===4&&Ir(t,An)),oi(t,i),n===1&&vt===0&&!(e.mode&1)&&(Po=tn()+500,bu&&Qr()))}function oi(t,e){var n=t.callbackNode;FM(t,e);var i=qc(t,t===vn?An:0);if(i===0)n!==null&&Wm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Wm(n),e===1)t.tag===0?Uy(F0.bind(null,t)):C_(F0.bind(null,t)),Ly(function(){!(vt&6)&&Qr()}),n=null;else{switch(r_(i)){case 1:n=op;break;case 4:n=t_;break;case 16:n=Xc;break;case 536870912:n=n_;break;default:n=Xc}n=b1(n,M1.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function M1(t,e){if(Ic=-1,Nc=0,vt&6)throw Error(Se(327));var n=t.callbackNode;if(Mo()&&t.callbackNode!==n)return null;var i=qc(t,t===vn?An:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=uu(t,i);else{e=i;var r=vt;vt|=2;var s=S1();(vn!==t||An!==e)&&(tr=null,Po=tn()+500,_s(t,e));do try{nS();break}catch(a){y1(t,a)}while(!0);xp(),au.current=s,vt=r,an!==null?e=0:(vn=null,An=0,e=cn)}if(e!==0){if(e===2&&(r=Af(t),r!==0&&(i=r,e=ed(t,r))),e===1)throw n=Ka,_s(t,0),Ir(t,i),oi(t,tn()),n;if(e===6)Ir(t,i);else{if(r=t.current.alternate,!(i&30)&&!eS(r)&&(e=uu(t,i),e===2&&(s=Af(t),s!==0&&(i=s,e=ed(t,s))),e===1))throw n=Ka,_s(t,0),Ir(t,i),oi(t,tn()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Se(345));case 2:ps(t,ei,tr);break;case 3:if(Ir(t,i),(i&130023424)===i&&(e=Dp+500-tn(),10<e)){if(qc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){qn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Df(ps.bind(null,t,ei,tr),e);break}ps(t,ei,tr);break;case 4:if(Ir(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Fi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=tn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*jy(i/1960))-i,10<i){t.timeoutHandle=Df(ps.bind(null,t,ei,tr),i);break}ps(t,ei,tr);break;case 5:ps(t,ei,tr);break;default:throw Error(Se(329))}}}return oi(t,tn()),t.callbackNode===n?M1.bind(null,t):null}function ed(t,e){var n=Ra;return t.current.memoizedState.isDehydrated&&(_s(t,e).flags|=256),t=uu(t,e),t!==2&&(e=ei,ei=n,e!==null&&td(e)),t}function td(t){ei===null?ei=t:ei.push.apply(ei,t)}function eS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ki(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(t,e){for(e&=~Np,e&=~Lu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Fi(e),i=1<<n;t[n]=-1,e&=~i}}function F0(t){if(vt&6)throw Error(Se(327));Mo();var e=qc(t,0);if(!(e&1))return oi(t,tn()),null;var n=uu(t,e);if(t.tag!==0&&n===2){var i=Af(t);i!==0&&(e=i,n=ed(t,i))}if(n===1)throw n=Ka,_s(t,0),Ir(t,e),oi(t,tn()),n;if(n===6)throw Error(Se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ps(t,ei,tr),oi(t,tn()),null}function Up(t,e){var n=vt;vt|=1;try{return t(e)}finally{vt=n,vt===0&&(Po=tn()+500,bu&&Qr())}}function As(t){Ur!==null&&Ur.tag===0&&!(vt&6)&&Mo();var e=vt;vt|=1;var n=yi.transition,i=bt;try{if(yi.transition=null,bt=1,t)return t()}finally{bt=i,yi.transition=n,vt=e,!(vt&6)&&Qr()}}function Fp(){ci=fo.current,zt(fo)}function _s(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Py(n)),an!==null)for(n=an.return;n!==null;){var i=n;switch(gp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Jc();break;case 3:Ro(),zt(ri),zt(Hn),Tp();break;case 5:Ep(i);break;case 4:Ro();break;case 13:zt(Yt);break;case 19:zt(Yt);break;case 10:Mp(i.type._context);break;case 22:case 23:Fp()}n=n.return}if(vn=t,an=t=qr(t.current,null),An=ci=e,cn=0,Ka=null,Np=Lu=Ts=0,ei=Ra=null,gs!==null){for(e=0;e<gs.length;e++)if(n=gs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}gs=null}return t}function y1(t,e){do{var n=an;try{if(xp(),Cc.current=ou,su){for(var i=$t.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}su=!1}if(Es=0,mn=ln=$t=null,Aa=!1,qa=0,Ip.current=null,n===null||n.return===null){cn=1,Ka=e,an=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=An,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=w0(o);if(p!==null){p.flags&=-257,E0(p,o,a,s,e),p.mode&1&&S0(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){S0(s,c,e),Op();break e}l=Error(Se(426))}}else if(Wt&&a.mode&1){var v=w0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),E0(v,o,a,s,e),vp(Co(l,a));break e}}s=l=Co(l,a),cn!==4&&(cn=2),Ra===null?Ra=[s]:Ra.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=r1(s,l,e);g0(s,d);break e;case 1:a=l;var g=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Wr===null||!Wr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=s1(s,a,e);g0(s,x);break e}}s=s.return}while(s!==null)}E1(n)}catch(w){e=w,an===n&&n!==null&&(an=n=n.return);continue}break}while(!0)}function S1(){var t=au.current;return au.current=ou,t===null?ou:t}function Op(){(cn===0||cn===3||cn===2)&&(cn=4),vn===null||!(Ts&268435455)&&!(Lu&268435455)||Ir(vn,An)}function uu(t,e){var n=vt;vt|=2;var i=S1();(vn!==t||An!==e)&&(tr=null,_s(t,e));do try{tS();break}catch(r){y1(t,r)}while(!0);if(xp(),vt=n,au.current=i,an!==null)throw Error(Se(261));return vn=null,An=0,cn}function tS(){for(;an!==null;)w1(an)}function nS(){for(;an!==null&&!bM();)w1(an)}function w1(t){var e=A1(t.alternate,t,ci);t.memoizedProps=t.pendingProps,e===null?E1(t):an=e,Ip.current=null}function E1(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Ky(n,e),n!==null){n.flags&=32767,an=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{cn=6,an=null;return}}else if(n=$y(n,e,ci),n!==null){an=n;return}if(e=e.sibling,e!==null){an=e;return}an=e=t}while(e!==null);cn===0&&(cn=5)}function ps(t,e,n){var i=bt,r=yi.transition;try{yi.transition=null,bt=1,iS(t,e,n,i)}finally{yi.transition=r,bt=i}return null}function iS(t,e,n,i){do Mo();while(Ur!==null);if(vt&6)throw Error(Se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Se(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(OM(t,s),t===vn&&(an=vn=null,An=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ul||(Ul=!0,b1(Xc,function(){return Mo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=yi.transition,yi.transition=null;var o=bt;bt=1;var a=vt;vt|=4,Ip.current=null,Jy(t,n),_1(n,t),wy(If),Yc=!!Lf,If=Lf=null,t.current=n,Qy(n),RM(),vt=a,bt=o,yi.transition=s}else t.current=n;if(Ul&&(Ul=!1,Ur=t,cu=r),s=t.pendingLanes,s===0&&(Wr=null),LM(n.stateNode),oi(t,tn()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(lu)throw lu=!1,t=Qf,Qf=null,t;return cu&1&&t.tag!==0&&Mo(),s=t.pendingLanes,s&1?t===jf?Ca++:(Ca=0,jf=t):Ca=0,Qr(),null}function Mo(){if(Ur!==null){var t=r_(cu),e=yi.transition,n=bt;try{if(yi.transition=null,bt=16>t?16:t,Ur===null)var i=!1;else{if(t=Ur,Ur=null,cu=0,vt&6)throw Error(Se(331));var r=vt;for(vt|=4,ke=t.current;ke!==null;){var s=ke,o=s.child;if(ke.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ke=c;ke!==null;){var u=ke;switch(u.tag){case 0:case 11:case 15:ba(8,u,s)}var f=u.child;if(f!==null)f.return=u,ke=f;else for(;ke!==null;){u=ke;var h=u.sibling,p=u.return;if(m1(u),u===c){ke=null;break}if(h!==null){h.return=p,ke=h;break}ke=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}ke=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ke=o;else e:for(;ke!==null;){if(s=ke,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ba(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ke=d;break e}ke=s.return}}var g=t.current;for(ke=g;ke!==null;){o=ke;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,ke=M;else e:for(o=g;ke!==null;){if(a=ke,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Pu(9,a)}}catch(w){Zt(a,a.return,w)}if(a===o){ke=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,ke=x;break e}ke=a.return}}if(vt=r,Qr(),Xi&&typeof Xi.onPostCommitFiberRoot=="function")try{Xi.onPostCommitFiberRoot(Su,t)}catch{}i=!0}return i}finally{bt=n,yi.transition=e}}return!1}function O0(t,e,n){e=Co(n,e),e=r1(t,e,1),t=Vr(t,e,1),e=qn(),t!==null&&(ll(t,1,e),oi(t,e))}function Zt(t,e,n){if(t.tag===3)O0(t,t,n);else for(;e!==null;){if(e.tag===3){O0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wr===null||!Wr.has(i))){t=Co(n,t),t=s1(e,t,1),e=Vr(e,t,1),t=qn(),e!==null&&(ll(e,1,t),oi(e,t));break}}e=e.return}}function rS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=qn(),t.pingedLanes|=t.suspendedLanes&n,vn===t&&(An&n)===n&&(cn===4||cn===3&&(An&130023424)===An&&500>tn()-Dp?_s(t,0):Np|=n),oi(t,e)}function T1(t,e){e===0&&(t.mode&1?(e=Tl,Tl<<=1,!(Tl&130023424)&&(Tl=4194304)):e=1);var n=qn();t=dr(t,e),t!==null&&(ll(t,e,n),oi(t,n))}function sS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),T1(t,n)}function oS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Se(314))}i!==null&&i.delete(e),T1(t,n)}var A1;A1=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||ri.current)ni=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return ni=!1,Yy(t,e,n);ni=!!(t.flags&131072)}else ni=!1,Wt&&e.flags&1048576&&P_(e,eu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Lc(t,e),t=e.pendingProps;var r=To(e,Hn.current);xo(e,n),r=bp(null,e,i,t,r,n);var s=Rp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,si(i)?(s=!0,Qc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Sp(e),r.updater=Cu,e.stateNode=r,r._reactInternals=e,Hf(e,i,t,n),e=Wf(null,e,i,!0,s,n)):(e.tag=0,Wt&&s&&mp(e),Xn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Lc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=lS(i),t=Ci(i,t),r){case 0:e=Vf(null,e,i,t,n);break e;case 1:e=b0(null,e,i,t,n);break e;case 11:e=T0(null,e,i,t,n);break e;case 14:e=A0(null,e,i,Ci(i.type,t),n);break e}throw Error(Se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),Vf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),b0(t,e,i,r,n);case 3:e:{if(c1(e),t===null)throw Error(Se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,F_(t,e),iu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Co(Error(Se(423)),e),e=R0(t,e,i,n,r);break e}else if(i!==r){r=Co(Error(Se(424)),e),e=R0(t,e,i,n,r);break e}else for(hi=Gr(e.stateNode.containerInfo.firstChild),fi=e,Wt=!0,Li=null,n=D_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ao(),i===r){e=pr(t,e,n);break e}Xn(t,e,i,n)}e=e.child}return e;case 5:return O_(e),t===null&&kf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Nf(i,r)?o=null:s!==null&&Nf(i,s)&&(e.flags|=32),l1(t,e),Xn(t,e,o,n),e.child;case 6:return t===null&&kf(e),null;case 13:return u1(t,e,n);case 4:return wp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=bo(e,null,i,n):Xn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),T0(t,e,i,r,n);case 7:return Xn(t,e,e.pendingProps,n),e.child;case 8:return Xn(t,e,e.pendingProps.children,n),e.child;case 12:return Xn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ft(tu,i._currentValue),i._currentValue=o,s!==null)if(ki(s.value,o)){if(s.children===r.children&&!ri.current){e=pr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ar(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Bf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Se(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Bf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Xn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,xo(e,n),r=Si(r),i=i(r),e.flags|=1,Xn(t,e,i,n),e.child;case 14:return i=e.type,r=Ci(i,e.pendingProps),r=Ci(i.type,r),A0(t,e,i,r,n);case 15:return o1(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),Lc(t,e),e.tag=1,si(i)?(t=!0,Qc(e)):t=!1,xo(e,n),i1(e,i,r),Hf(e,i,r,n),Wf(null,e,i,!0,t,n);case 19:return h1(t,e,n);case 22:return a1(t,e,n)}throw Error(Se(156,e.tag))};function b1(t,e){return e_(t,e)}function aS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(t,e,n,i){return new aS(t,e,n,i)}function kp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function lS(t){if(typeof t=="function")return kp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ip)return 11;if(t===rp)return 14}return 2}function qr(t,e){var n=t.alternate;return n===null?(n=Mi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Dc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")kp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case no:return xs(n.children,r,s,e);case np:o=8,r|=8;break;case hf:return t=Mi(12,n,e,r|2),t.elementType=hf,t.lanes=s,t;case ff:return t=Mi(13,n,e,r),t.elementType=ff,t.lanes=s,t;case df:return t=Mi(19,n,e,r),t.elementType=df,t.lanes=s,t;case Ov:return Iu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Uv:o=10;break e;case Fv:o=9;break e;case ip:o=11;break e;case rp:o=14;break e;case Rr:o=16,i=null;break e}throw Error(Se(130,t==null?t:typeof t,""))}return e=Mi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function xs(t,e,n,i){return t=Mi(7,t,i,e),t.lanes=n,t}function Iu(t,e,n,i){return t=Mi(22,t,i,e),t.elementType=Ov,t.lanes=n,t.stateNode={isHidden:!1},t}function mh(t,e,n){return t=Mi(6,t,null,e),t.lanes=n,t}function gh(t,e,n){return e=Mi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function cS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zu(0),this.expirationTimes=Zu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Bp(t,e,n,i,r,s,o,a,l){return t=new cS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Mi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sp(s),t}function uS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:to,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function R1(t){if(!t)return $r;t=t._reactInternals;e:{if(Ls(t)!==t||t.tag!==1)throw Error(Se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(si(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Se(171))}if(t.tag===1){var n=t.type;if(si(n))return R_(t,n,e)}return e}function C1(t,e,n,i,r,s,o,a,l){return t=Bp(n,i,!0,t,r,s,o,a,l),t.context=R1(null),n=t.current,i=qn(),r=Xr(n),s=ar(i,r),s.callback=e??null,Vr(n,s,r),t.current.lanes=r,ll(t,r,i),oi(t,i),t}function Nu(t,e,n,i){var r=e.current,s=qn(),o=Xr(r);return n=R1(n),e.context===null?e.context=n:e.pendingContext=n,e=ar(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Vr(r,e,o),t!==null&&(Oi(t,r,o,s),Rc(t,r,o)),o}function hu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function k0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function zp(t,e){k0(t,e),(t=t.alternate)&&k0(t,e)}function hS(){return null}var P1=typeof reportError=="function"?reportError:function(t){console.error(t)};function Hp(t){this._internalRoot=t}Du.prototype.render=Hp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Se(409));Nu(t,e,null,null)};Du.prototype.unmount=Hp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;As(function(){Nu(null,t,null,null)}),e[fr]=null}};function Du(t){this._internalRoot=t}Du.prototype.unstable_scheduleHydration=function(t){if(t){var e=a_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Lr.length&&e!==0&&e<Lr[n].priority;n++);Lr.splice(n,0,t),n===0&&c_(t)}};function Gp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Uu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function B0(){}function fS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=hu(o);s.call(c)}}var o=C1(e,i,t,0,null,!1,!1,"",B0);return t._reactRootContainer=o,t[fr]=o.current,Ha(t.nodeType===8?t.parentNode:t),As(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=hu(l);a.call(c)}}var l=Bp(t,0,!1,null,null,!1,!1,"",B0);return t._reactRootContainer=l,t[fr]=l.current,Ha(t.nodeType===8?t.parentNode:t),As(function(){Nu(e,l,n,i)}),l}function Fu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=hu(o);a.call(l)}}Nu(e,o,t,r)}else o=fS(n,e,t,r,i);return hu(o)}s_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ma(e.pendingLanes);n!==0&&(ap(e,n|1),oi(e,tn()),!(vt&6)&&(Po=tn()+500,Qr()))}break;case 13:As(function(){var i=dr(t,1);if(i!==null){var r=qn();Oi(i,t,1,r)}}),zp(t,1)}};lp=function(t){if(t.tag===13){var e=dr(t,134217728);if(e!==null){var n=qn();Oi(e,t,134217728,n)}zp(t,134217728)}};o_=function(t){if(t.tag===13){var e=Xr(t),n=dr(t,e);if(n!==null){var i=qn();Oi(n,t,e,i)}zp(t,e)}};a_=function(){return bt};l_=function(t,e){var n=bt;try{return bt=t,e()}finally{bt=n}};wf=function(t,e,n){switch(e){case"input":if(gf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Au(i);if(!r)throw Error(Se(90));Bv(i),gf(i,r)}}}break;case"textarea":Hv(t,n);break;case"select":e=n.value,e!=null&&mo(t,!!n.multiple,e,!1)}};$v=Up;Kv=As;var dS={usingClientEntryPoint:!1,Events:[ul,oo,Au,qv,Yv,Up]},ea={findFiberByHostInstance:ms,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pS={bundleType:ea.bundleType,version:ea.version,rendererPackageName:ea.rendererPackageName,rendererConfig:ea.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Qv(t),t===null?null:t.stateNode},findFiberByHostInstance:ea.findFiberByHostInstance||hS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fl.isDisabled&&Fl.supportsFiber)try{Su=Fl.inject(pS),Xi=Fl}catch{}}pi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dS;pi.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gp(e))throw Error(Se(200));return uS(t,e,null,n)};pi.createRoot=function(t,e){if(!Gp(t))throw Error(Se(299));var n=!1,i="",r=P1;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Bp(t,1,!1,null,null,n,!1,i,r),t[fr]=e.current,Ha(t.nodeType===8?t.parentNode:t),new Hp(e)};pi.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Se(188)):(t=Object.keys(t).join(","),Error(Se(268,t)));return t=Qv(e),t=t===null?null:t.stateNode,t};pi.flushSync=function(t){return As(t)};pi.hydrate=function(t,e,n){if(!Uu(e))throw Error(Se(200));return Fu(null,t,e,!0,n)};pi.hydrateRoot=function(t,e,n){if(!Gp(t))throw Error(Se(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=P1;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=C1(e,null,t,1,n??null,r,!1,s,o),t[fr]=e.current,Ha(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Du(e)};pi.render=function(t,e,n){if(!Uu(e))throw Error(Se(200));return Fu(null,t,e,!1,n)};pi.unmountComponentAtNode=function(t){if(!Uu(t))throw Error(Se(40));return t._reactRootContainer?(As(function(){Fu(null,null,t,!1,function(){t._reactRootContainer=null,t[fr]=null})}),!0):!1};pi.unstable_batchedUpdates=Up;pi.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Uu(n))throw Error(Se(200));if(t==null||t._reactInternals===void 0)throw Error(Se(38));return Fu(t,e,n,!1,i)};pi.version="18.3.1-next-f1338f8080-20240426";function L1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(L1)}catch(t){console.error(t)}}L1(),Lv.exports=pi;var mS=Lv.exports,I1,z0=mS;I1=z0.createRoot,z0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="187",gS=0,H0=1,vS=2,Uc=1,N1=2,va=3,bs=0,Bn=1,En=2,Ms=0,Pa=1,fu=2,G0=3,V0=4,_S=5,eo=100,xS=101,MS=102,yS=103,SS=104,wS=200,ES=201,TS=202,AS=203,D1=204,U1=205,bS=206,RS=207,CS=208,PS=209,LS=210,IS=211,NS=212,DS=213,US=214,nd=0,id=1,rd=2,Za=3,sd=4,od=5,ad=6,ld=7,Ou=0,FS=1,OS=2,lr=0,Wp=1,Xp=2,qp=3,ku=4,Yp=5,$p=6,Kp=7,F1=300,Lo=301,Ja=302,vh=303,_h=304,Qa=1e3,or=1001,cd=1002,Tn=1003,kS=1004,Ol=1005,On=1006,xh=1007,Fr=1008,ti=1009,O1=1010,k1=1011,ja=1012,Zp=1013,Yi=1014,Ni=1015,Yn=1016,Jp=1017,Qp=1018,Io=1020,B1=35902,z1=35899,H1=1021,G1=1022,Di=1023,Kr=1026,Or=1027,jp=1028,em=1029,Rs=1030,tm=1031,nm=1033,Fc=33776,Oc=33777,kc=33778,Bc=33779,ud=35840,hd=35841,fd=35842,dd=35843,pd=36196,md=37492,gd=37496,vd=37488,_d=37489,du=37490,xd=37491,Md=37808,yd=37809,Sd=37810,wd=37811,Ed=37812,Td=37813,Ad=37814,bd=37815,Rd=37816,Cd=37817,Pd=37818,Ld=37819,Id=37820,Nd=37821,Dd=36492,Ud=36494,Fd=36495,Od=36283,kd=36284,pu=36285,Bd=36286,BS=3200,No=0,zS=1,Nr="",Qn="srgb",mu="srgb-linear",gu="linear",wt="srgb",Mh=7680,HS=519,GS=512,VS=513,WS=514,V1=515,XS=516,qS=517,W1=518,X1=519,YS=35044,q1=35048,W0="300 es",Ui=2e3,el=2001;function $S(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function vu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function KS(){const t=vu("canvas");return t.style.display="block",t}const X0={};function q0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Y1(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Je(...t){t=Y1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function xt(...t){t=Y1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function yo(...t){const e=t.join(" ");e in X0||(X0[e]=!0,Je(...t))}function ZS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const JS={[nd]:nd,[rd]:ad,[sd]:sd,[Za]:od,[id]:id,[ad]:rd,[ld]:ld,[od]:Za};class Is{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=Math.PI/180,zd=180/Math.PI;function fl(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[t&255]+Dn[t>>8&255]+Dn[t>>16&255]+Dn[t>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[n&63|128]+Dn[n>>8&255]+"-"+Dn[n>>16&255]+Dn[n>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function at(t,e,n){return Math.max(e,Math.min(n,t))}function QS(t,e){return(t%e+e)%e}function Sh(t,e,n){return(1-n)*t+n*e}function jS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function im(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ew(t,e){if(e.constructor===Float32Array)return t;const n=im(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function tw(t,e){if(e.constructor===Float32Array)return t;const n=im(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Am=class Am{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Am.prototype.isVector2=!0;let Re=Am;class rn{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(f!==y||l!==h||c!==p||u!==m){let v=l*h+c*p+u*m+f*y;v<0&&(h=-h,p=-p,m=-m,y=-y,v=-v);let d=1-a;if(v<.9995){const g=Math.acos(v),M=Math.sin(g);d=Math.sin(d*g)/M,a=Math.sin(a*g)/M,l=l*d+h*a,c=c*d+p*a,u=u*d+m*a,f=f*d+y*a}else{l=l*d+h*a,c=c*d+p*a,u=u*d+m*a,f=f*d+y*a;const g=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=g,c*=g,u*=g,f*=g}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],m=s[o+3];return e[n]=a*m+u*f+l*p-c*h,e[n+1]=l*m+u*h+c*f-a*p,e[n+2]=c*m+u*p+a*h-l*f,e[n+3]=u*m-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"YXZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"ZXY":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"ZYX":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"YZX":this._x=h*u*f+c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f-h*p*m;break;case"XZY":this._x=h*u*f-c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f+h*p*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],f=n[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const bm=class bm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Y0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Y0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bm.prototype.isVector3=!0;let L=bm;const wh=new L,Y0=new rn,Rm=class Rm{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],m=i[8],y=r[0],v=r[3],d=r[6],g=r[1],M=r[4],x=r[7],w=r[2],E=r[5],_=r[8];return s[0]=o*y+a*g+l*w,s[3]=o*v+a*M+l*E,s[6]=o*d+a*x+l*_,s[1]=c*y+u*g+f*w,s[4]=c*v+u*M+f*E,s[7]=c*d+u*x+f*_,s[2]=h*y+p*g+m*w,s[5]=h*v+p*M+m*E,s[8]=h*d+p*x+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,m=n*f+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=f*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=h*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return yo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,n)),this}rotate(e){return yo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,n){return yo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rm.prototype.isMatrix3=!0;let Qe=Rm;const Eh=new Qe,$0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nw(){const t={enabled:!0,workingColorSpace:mu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=So(r.r),r.g=So(r.g),r.b=So(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?gu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[mu]:{primaries:e,whitePoint:i,transfer:gu,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),t}const ft=nw();function cr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function So(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Os;class iw{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=vu("canvas")),Os.width=e.width,Os.height=e.height;const r=Os.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=vu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=cr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(cr(n[i]/255)*255):n[i]=cr(n[i]);return{data:n,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rw=0;class rm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rw++}),this.uuid=fl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Th(r[o].image)):s.push(Th(r[o]))}else s=Th(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Th(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?iw.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let sw=0;const Ah=new L;class zn extends Is{constructor(e=zn.DEFAULT_IMAGE,n=zn.DEFAULT_MAPPING,i=or,r=or,s=On,o=Fr,a=Di,l=ti,c=zn.DEFAULT_ANISOTROPY,u=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=fl(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=F1;zn.DEFAULT_ANISOTROPY=1;const Cm=class Cm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],m=l[9],y=l[2],v=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,x=(p+1)/2,w=(d+1)/2,E=(u+h)/4,_=(f+y)/4,S=(m+v)/4;return M>x&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=_/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-m)*(v-m)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-y)/g,this.z=(h-u)/g,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this.w=at(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this.w=at(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cm.prototype.isVector4=!0;let Xt=Cm;class ow extends Is{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Xt(0,0,e,n),this.scissorTest=!1,this.viewport=new Xt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new zn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new rm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends ow{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class $1 extends zn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aw extends zn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Mu=class Mu{constructor(e,n,i,r,s,o,a,l,c,u,f,h,p,m,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,f,h,p,m,y,v)}set(e,n,i,r,s,o,a,l,c,u,f,h,p,m,y,v){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=m,d[11]=y,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ks.setFromMatrixColumn(e,0).length(),s=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*f,m=a*u,y=a*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=p+m*c,n[5]=h-y*c,n[9]=-a*l,n[2]=y-h*c,n[6]=m+p*c,n[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,m=c*u,y=c*f;n[0]=h+y*a,n[4]=m*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*u,n[9]=-a,n[2]=p*a-m,n[6]=y+h*a,n[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,m=c*u,y=c*f;n[0]=h-y*a,n[4]=-o*f,n[8]=m+p*a,n[1]=p+m*a,n[5]=o*u,n[9]=y-h*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*f,m=a*u,y=a*f;n[0]=l*u,n[4]=m*c-p,n[8]=h*c+y,n[1]=l*f,n[5]=y*c+h,n[9]=p*c-m,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,m=a*l,y=a*c;n[0]=l*u,n[4]=y-h*f,n[8]=m*f+p,n[1]=f,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*f+m,n[10]=h-y*f}else if(e.order==="XZY"){const h=o*l,p=o*c,m=a*l,y=a*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=h*f+y,n[5]=o*u,n[9]=p*f-m,n[2]=m*f-p,n[6]=a*u,n[10]=y*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lw,e,cw)}lookAt(e,n,i){const r=this.elements;return ai.subVectors(e,n),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),wr.crossVectors(i,ai),wr.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),wr.crossVectors(i,ai)),wr.normalize(),kl.crossVectors(ai,wr),r[0]=wr.x,r[4]=kl.x,r[8]=ai.x,r[1]=wr.y,r[5]=kl.y,r[9]=ai.y,r[2]=wr.z,r[6]=kl.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],m=i[2],y=i[6],v=i[10],d=i[14],g=i[3],M=i[7],x=i[11],w=i[15],E=r[0],_=r[4],S=r[8],R=r[12],b=r[1],D=r[5],O=r[9],V=r[13],N=r[2],G=r[6],ie=r[10],F=r[14],B=r[3],P=r[7],U=r[11],J=r[15];return s[0]=o*E+a*b+l*N+c*B,s[4]=o*_+a*D+l*G+c*P,s[8]=o*S+a*O+l*ie+c*U,s[12]=o*R+a*V+l*F+c*J,s[1]=u*E+f*b+h*N+p*B,s[5]=u*_+f*D+h*G+p*P,s[9]=u*S+f*O+h*ie+p*U,s[13]=u*R+f*V+h*F+p*J,s[2]=m*E+y*b+v*N+d*B,s[6]=m*_+y*D+v*G+d*P,s[10]=m*S+y*O+v*ie+d*U,s[14]=m*R+y*V+v*F+d*J,s[3]=g*E+M*b+x*N+w*B,s[7]=g*_+M*D+x*G+w*P,s[11]=g*S+M*O+x*ie+w*U,s[15]=g*R+M*V+x*F+w*J,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],m=e[3],y=e[7],v=e[11],d=e[15],g=l*p-c*h,M=a*p-c*f,x=a*h-l*f,w=o*p-c*u,E=o*h-l*u,_=o*f-a*u;return n*(y*g-v*M+d*x)-i*(m*g-v*w+d*E)+r*(m*M-y*w+d*_)-s*(m*x-y*E+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return n*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],m=e[12],y=e[13],v=e[14],d=e[15],g=n*a-i*o,M=n*l-r*o,x=n*c-s*o,w=i*l-r*a,E=i*c-s*a,_=r*c-s*l,S=u*y-f*m,R=u*v-h*m,b=u*d-p*m,D=f*v-h*y,O=f*d-p*y,V=h*d-p*v,N=g*V-M*O+x*D+w*b-E*R+_*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/N;return e[0]=(a*V-l*O+c*D)*G,e[1]=(r*O-i*V-s*D)*G,e[2]=(y*_-v*E+d*w)*G,e[3]=(h*E-f*_-p*w)*G,e[4]=(l*b-o*V-c*R)*G,e[5]=(n*V-r*b+s*R)*G,e[6]=(v*x-m*_-d*M)*G,e[7]=(u*_-h*x+p*M)*G,e[8]=(o*O-a*b+c*S)*G,e[9]=(i*b-n*O-s*S)*G,e[10]=(m*E-y*x+d*g)*G,e[11]=(f*x-u*E-p*g)*G,e[12]=(a*R-o*D-l*S)*G,e[13]=(n*D-i*R+r*S)*G,e[14]=(y*M-m*w-v*g)*G,e[15]=(u*w-f*M+h*g)*G,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,m=s*f,y=o*u,v=o*f,d=a*f,g=l*c,M=l*u,x=l*f,w=i.x,E=i.y,_=i.z;return r[0]=(1-(y+d))*w,r[1]=(p+x)*w,r[2]=(m-M)*w,r[3]=0,r[4]=(p-x)*E,r[5]=(1-(h+d))*E,r[6]=(v+g)*E,r[7]=0,r[8]=(m+M)*_,r[9]=(v-g)*_,r[10]=(1-(h+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=ks.set(r[0],r[1],r[2]).length();const a=ks.set(r[4],r[5],r[6]).length(),l=ks.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ai.copy(this);const c=1/o,u=1/a,f=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,n.setFromRotationMatrix(Ai),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ui,l=!1){const c=this.elements,u=2*s/(n-e),f=2*s/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r);let m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===Ui)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===el)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ui,l=!1){const c=this.elements,u=2/(n-e),f=2/(i-r),h=-(n+e)/(n-e),p=-(i+r)/(i-r);let m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===Ui)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===el)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Mu.prototype.isMatrix4=!0;let it=Mu;const ks=new L,Ai=new it,lw=new L(0,0,0),cw=new L(1,1,1),wr=new L,kl=new L,ai=new L,Z0=new it,J0=new rn;class $i{constructor(e=0,n=0,i=0,r=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Z0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Z0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return J0.setFromEuler(this),this.setFromQuaternion(J0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class K1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uw=0;const Q0=new L,Bs=new rn,Zi=new it,Bl=new L,ta=new L,hw=new L,fw=new rn,j0=new L(1,0,0),eg=new L(0,1,0),tg=new L(0,0,1),ng={type:"added"},dw={type:"removed"},zs={type:"childadded",child:null},bh={type:"childremoved",child:null};class _n extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uw++}),this.uuid=fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const e=new L,n=new $i,i=new rn,r=new L(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new Qe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new K1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Bs.setFromAxisAngle(e,n),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,n){return Bs.setFromAxisAngle(e,n),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(j0,e)}rotateY(e){return this.rotateOnAxis(eg,e)}rotateZ(e){return this.rotateOnAxis(tg,e)}translateOnAxis(e,n){return Q0.copy(e).applyQuaternion(this.quaternion),this.position.add(Q0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(j0,e)}translateY(e){return this.translateOnAxis(eg,e)}translateZ(e){return this.translateOnAxis(tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Bl.copy(e):Bl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ta,Bl,this.up):Zi.lookAt(Bl,ta,this.up),this.quaternion.setFromRotationMatrix(Zi),r&&(Zi.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(Zi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ng),zs.child=e,this.dispatchEvent(zs),zs.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(dw),bh.child=e,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ng),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,hw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,fw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}_n.DEFAULT_UP=new L(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class It extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pw={type:"move"};class Rh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,i),d=this._getHandJoint(c,y);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Z1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},zl={h:0,s:0,l:0};function Ch(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ie{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ft.workingColorSpace){return this.r=e,this.g=n,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ft.workingColorSpace){if(e=QS(e,1),n=at(n,0,1),i=at(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Ch(o,s,e+1/3),this.g=Ch(o,s,e),this.b=Ch(o,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,n=Qn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Qn){const i=Z1[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return ft.workingToColorSpace(Un.copy(this),e),Math.round(at(Un.r*255,0,255))*65536+Math.round(at(Un.g*255,0,255))*256+Math.round(at(Un.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ft.workingColorSpace){ft.workingToColorSpace(Un.copy(this),n);const i=Un.r,r=Un.g,s=Un.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=ft.workingColorSpace){return ft.workingToColorSpace(Un.copy(this),n),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Qn){ft.workingToColorSpace(Un.copy(this),e);const n=Un.r,i=Un.g,r=Un.b;return e!==Qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+n,Er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Er),e.getHSL(zl);const i=Sh(Er.h,zl.h,n),r=Sh(Er.s,zl.s,n),s=Sh(Er.l,zl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Ie;Ie.NAMES=Z1;class sm{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=n}clone(){return new sm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class om extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const bi=new L,Ji=new L,Ph=new L,Qi=new L,Hs=new L,Gs=new L,ig=new L,Lh=new L,Ih=new L,Nh=new L,Dh=new Xt,Uh=new Xt,Fh=new Xt;class Ii{constructor(e=new L,n=new L,i=new L){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),bi.subVectors(e,n),r.cross(bi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){bi.subVectors(r,n),Ji.subVectors(i,n),Ph.subVectors(e,n);const o=bi.dot(bi),a=bi.dot(Ji),l=bi.dot(Ph),c=Ji.dot(Ji),u=Ji.dot(Ph),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(c*l-a*u)*h,m=(o*u-a*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Dh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Dh.fromBufferAttribute(e,n),Uh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Dh,s.x),o.addScaledVector(Uh,s.y),o.addScaledVector(Fh,s.z),o}static isFrontFacing(e,n,i,r){return bi.subVectors(i,n),Ji.subVectors(e,n),bi.cross(Ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),bi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ii.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ii.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Hs.subVectors(r,i),Gs.subVectors(s,i),Lh.subVectors(e,i);const l=Hs.dot(Lh),c=Gs.dot(Lh);if(l<=0&&c<=0)return n.copy(i);Ih.subVectors(e,r);const u=Hs.dot(Ih),f=Gs.dot(Ih);if(u>=0&&f<=u)return n.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),n.copy(i).addScaledVector(Hs,o);Nh.subVectors(e,s);const p=Hs.dot(Nh),m=Gs.dot(Nh);if(m>=0&&p<=m)return n.copy(s);const y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),n.copy(i).addScaledVector(Gs,a);const v=u*m-p*f;if(v<=0&&f-u>=0&&p-m>=0)return ig.subVectors(s,r),a=(f-u)/(f-u+(p-m)),n.copy(r).addScaledVector(ig,a);const d=1/(v+y+h);return o=y*d,a=h*d,n.copy(i).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class jr{constructor(e=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ri.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ri.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ri.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hl.copy(i.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Gl.subVectors(this.max,na),Vs.subVectors(e.a,na),Ws.subVectors(e.b,na),Xs.subVectors(e.c,na),Tr.subVectors(Ws,Vs),Ar.subVectors(Xs,Ws),rs.subVectors(Vs,Xs);let n=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-rs.z,rs.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,rs.z,0,-rs.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-rs.y,rs.x,0];return!Oh(n,Vs,Ws,Xs,Gl)||(n=[1,0,0,0,1,0,0,0,1],!Oh(n,Vs,Ws,Xs,Gl))?!1:(Vl.crossVectors(Tr,Ar),n=[Vl.x,Vl.y,Vl.z],Oh(n,Vs,Ws,Xs,Gl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new L,new L,new L,new L,new L,new L,new L,new L],Ri=new L,Hl=new jr,Vs=new L,Ws=new L,Xs=new L,Tr=new L,Ar=new L,rs=new L,na=new L,Gl=new L,Vl=new L,ss=new L;function Oh(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){ss.fromArray(t,s);const a=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),l=e.dot(ss),c=n.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const on=new L,Wl=new Re;let mw=0;class un extends Is{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=YS,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=e!==void 0?im(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Wl.fromBufferAttribute(this,n),Wl.applyMatrix3(e),this.setXY(n,Wl.x,Wl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix3(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix4(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyNormalMatrix(e),this.setXYZ(n,on.x,on.y,on.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.transformDirection(e),this.setXYZ(n,on.x,on.y,on.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):ew(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):tw(e,this.array)}}class J1 extends un{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Q1 extends un{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class De extends un{constructor(e,n,i){super(new Float32Array(e),n,i)}}const gw=new jr,ia=new L,kh=new L;class Ho{constructor(e=new L,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):gw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);const n=ia.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(kh)),this.expandByPoint(ia.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let vw=0;const vi=new it,Bh=new _n,qs=new L,li=new jr,ra=new jr,pn=new L;class Mt extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vw++}),this.uuid=fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($S(e)?Q1:J1)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,n,i){return vi.makeTranslation(e,n,i),this.applyMatrix4(vi),this}scale(e,n,i){return vi.makeScale(e,n,i),this.applyMatrix4(vi),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];li.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ho);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(li.min,ra.min),li.expandByPoint(pn),pn.addVectors(li.max,ra.max),li.expandByPoint(pn)):(li.expandByPoint(ra.min),li.expandByPoint(ra.max))}li.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),pn.add(qs)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new L,l[R]=new L;const u=new L,f=new L,h=new L,p=new Re,m=new Re,y=new Re,v=new L,d=new L;function g(R,b,D){c[R]=c[b]=c[D]=1,u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,D),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),y.fromBufferAttribute(s,D),f.sub(u),h.sub(u),m.sub(p),y.sub(p);const O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(v.copy(f).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(O),d.copy(h).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(O),a[R].add(v),a[b].add(v),a[D].add(v),l[R].add(d),l[b].add(d),l[D].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,b=M.length;R<b;++R){const D=M[R],O=D.start,V=D.count;for(let N=O,G=O+V;N<G;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new L,w=new L,E=new L,_=new L;function S(R){E.fromBufferAttribute(r,R),_.copy(E);const b=a[R];x.copy(b),x.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(_,b);const O=w.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,O)}for(let R=0,b=i.count;R<b;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new un(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,u=new L,f=new L;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),y=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,v),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)pn.fromBufferAttribute(e,n),pn.normalize(),e.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let p=0,m=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let d=0;d<u;d++)h[m++]=c[p++]}return new un(h,u,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Mt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zh=new L,_w=new L,xw=new Qe;class Pr{constructor(e=new L(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=zh.subVectors(i,n).cross(_w.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(zh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||xw.getNormalMatrix(e),r=this.coplanarPoint(zh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Mw=0;class _r extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mw++}),this.uuid=fl(),this.name="",this.type="Material",this.blending=Pa,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=D1,this.blendDst=U1,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=HS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mh,this.stencilZFail=Mh,this.stencilZPass=Mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const er=new L,Hh=new L,Xl=new L,ql=new L;class j1{constructor(e=new L,n=new L(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=er.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,n),er.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Hh.copy(e).add(n).multiplyScalar(.5),Xl.copy(n).sub(e).normalize(),ql.copy(this.origin).sub(Hh);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Xl),a=ql.dot(this.direction),l=-ql.dot(Xl),c=ql.lengthSq(),u=Math.abs(1-o*o);let f,h,p,m;if(u>0)if(f=o*l-a,h=o*a-l,m=s*u,f>=0)if(h>=-m)if(h<=m){const y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Hh).addScaledVector(Xl,h),p}intersectSphere(e,n){if(e.radius<0)return null;er.subVectors(e.center,this.origin);const i=er.dot(this.direction),r=er.dot(er)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,m=n.x-o.x,y=n.y-o.y,v=n.z-o.z,d=i.x-o.x,g=i.y-o.y,M=i.z-o.z,x=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let _,S,R,b,D,O,V,N,G,ie,F,B;if(x>=w&&x>=E?(R=l,O=f,G=m,B=d,l>=0?(_=c,S=u,b=h,D=p,V=y,N=v,ie=g,F=M):(_=u,S=c,b=p,D=h,V=v,N=y,ie=M,F=g)):w>=E?(R=c,O=h,G=y,B=g,c>=0?(_=u,S=l,b=p,D=f,V=v,N=m,ie=M,F=d):(_=l,S=u,b=f,D=p,V=m,N=v,ie=d,F=M)):(R=u,O=p,G=v,B=M,u>=0?(_=l,S=c,b=f,D=h,V=m,N=y,ie=d,F=g):(_=c,S=l,b=h,D=f,V=y,N=m,ie=g,F=d)),R===0)return null;const P=_/R,U=S/R,J=1/R,q=b-P*O,Y=D-U*O,k=V-P*G,C=N-U*G,$=ie-P*B,Z=F-U*B,re=$*C-Z*k,ge=q*Z-Y*$,He=k*Y-C*q;if(r){if(re<0||ge<0||He<0)return null}else if((re<0||ge<0||He<0)&&(re>0||ge>0||He>0))return null;const me=re+ge+He;if(me===0)return null;const qe=J*(re*O+ge*G+He*B);return(me>0?qe<0:qe>0)?null:this.at(qe/me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Do extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rg=new it,os=new j1,Yl=new Ho,sg=new L,$l=new L,Kl=new L,Zl=new L,Gh=new L,Jl=new L,og=new L,Ql=new L;class Tt extends _n{constructor(e=new Mt,n=new Do){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Jl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Gh.fromBufferAttribute(f,e),o?Jl.addScaledVector(Gh,u):Jl.addScaledVector(Gh.sub(n),u))}n.add(Jl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(s),os.copy(e.ray).recast(e.near),!(Yl.containsPoint(os.origin)===!1&&(os.intersectSphere(Yl,sg)===null||os.origin.distanceToSquared(sg)>(e.far-e.near)**2))&&(rg.copy(s).invert(),os.copy(e.ray).applyMatrix4(rg),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,os)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){const v=h[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),M=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let x=g,w=M;x<w;x+=3){const E=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);r=jl(this,d,e,i,c,u,f,E,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=m,d=y;v<d;v+=3){const g=a.getX(v),M=a.getX(v+1),x=a.getX(v+2);r=jl(this,o,e,i,c,u,f,g,M,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){const v=h[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let x=g,w=M;x<w;x+=3){const E=x,_=x+1,S=x+2;r=jl(this,d,e,i,c,u,f,E,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=m,d=y;v<d;v+=3){const g=v,M=v+1,x=v+2;r=jl(this,o,e,i,c,u,f,g,M,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function yw(t,e,n,i,r,s,o,a){let l;if(e.side===Bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===bs,a),l===null)return null;Ql.copy(a),Ql.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Ql);return c<n.near||c>n.far?null:{distance:c,point:Ql.clone(),object:t}}function jl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,$l),t.getVertexPosition(l,Kl),t.getVertexPosition(c,Zl);const u=yw(t,e,n,i,$l,Kl,Zl,og);if(u){const f=new L;Ii.getBarycoord(og,$l,Kl,Zl,f),r&&(u.uv=Ii.getInterpolatedAttribute(r,a,l,c,f,new Re)),s&&(u.uv1=Ii.getInterpolatedAttribute(s,a,l,c,f,new Re)),o&&(u.normal=Ii.getInterpolatedAttribute(o,a,l,c,f,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new L,materialIndex:0};Ii.getNormal($l,Kl,Zl,h.normal),u.face=h,u.barycoord=f}return u}class am extends zn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=Tn,u=Tn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ur extends un{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ys=new it,ag=new it,ec=[],lg=new jr,Sw=new it,sa=new Tt,oa=new Ho;class kn extends Tt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Sw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ys),lg.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(lg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ys),oa.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(oa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),e.ray.intersectsSphere(oa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ys),ag.multiplyMatrices(i,Ys),sa.matrixWorld=ag,sa.raycast(e,ec);for(let o=0,a=ec.length;o<a;o++){const l=ec[o];l.instanceId=s,l.object=this,n.push(l)}ec.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new am(new Float32Array(r*this.count),r,this.count,jp,Ni));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new Ho,ww=new Re(.5,.5),tc=new L;class tl{constructor(e=new Pr,n=new Pr,i=new Pr,r=new Pr,s=new Pr,o=new Pr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ui,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],p=s[7],m=s[8],y=s[9],v=s[10],d=s[11],g=s[12],M=s[13],x=s[14],w=s[15];if(r[0].setComponents(c-o,p-u,d-m,w-g).normalize(),r[1].setComponents(c+o,p+u,d+m,w+g).normalize(),r[2].setComponents(c+a,p+f,d+y,w+M).normalize(),r[3].setComponents(c-a,p-f,d-y,w-M).normalize(),i)r[4].setComponents(l,h,v,x).normalize(),r[5].setComponents(c-l,p-h,d-v,w-x).normalize();else if(r[4].setComponents(c-l,p-h,d-v,w-x).normalize(),n===Ui)r[5].setComponents(c+l,p+h,d+v,w+x).normalize();else if(n===el)r[5].setComponents(l,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const n=ww.distanceTo(e.center);return as.radius=.7071067811865476+n,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const cg=new it;class lm{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];cg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new tl),i[r].setFromProjectionMatrix(cg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new tl),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new lm().copy(this)}}class Ew extends _r{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ug=new it,Hd=new j1,nc=new Ho,ic=new L;class Tw extends _n{constructor(e=new Mt,n=new Ew){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),nc.radius+=s,e.ray.intersectsSphere(nc)===!1)return;ug.copy(r).invert(),Hd.copy(e.ray).applyMatrix4(ug);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=h,y=p;m<y;m++){const v=c.getX(m);ic.fromBufferAttribute(f,v),hg(ic,v,l,r,e,n,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=h,y=p;m<y;m++)ic.fromBufferAttribute(f,m),hg(ic,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function hg(t,e,n,i,r,s,o){const a=Hd.distanceSqToPoint(t);if(a<n){const l=new L;Hd.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ex extends zn{constructor(e=[],n=Lo,i,r,s,o,a,l,c,u){super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tx extends zn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uo extends zn{constructor(e,n,i=Yi,r,s,o,a=Tn,l=Tn,c,u=Kr,f=1){if(u!==Kr&&u!==Or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class nx extends Uo{constructor(e,n=Yi,i=Lo,r,s,o=Tn,a=Tn,l,c=Kr){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,n,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ix extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ns extends Mt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,p=0;m("z","y","x",-1,-1,i,n,e,o,s,0),m("z","y","x",1,-1,i,n,-e,o,s,1),m("x","z","y",1,1,e,i,n,r,o,2),m("x","z","y",1,-1,e,i,-n,r,o,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(f,2));function m(y,v,d,g,M,x,w,E,_,S,R){const b=x/_,D=w/S,O=x/2,V=w/2,N=E/2,G=_+1,ie=S+1;let F=0,B=0;const P=new L;for(let U=0;U<ie;U++){const J=U*D-V;for(let q=0;q<G;q++){const Y=q*b-O;P[y]=Y*g,P[v]=J*M,P[d]=N,c.push(P.x,P.y,P.z),P[y]=0,P[v]=0,P[d]=E>0?1:-1,u.push(P.x,P.y,P.z),f.push(q/_),f.push(1-U/S),F+=1}}for(let U=0;U<S;U++)for(let J=0;J<_;J++){const q=h+J+G*U,Y=h+J+G*(U+1),k=h+(J+1)+G*(U+1),C=h+(J+1)+G*U;l.push(q,Y,C),l.push(Y,k,C),B+=6}a.addGroup(p,B,R),p+=B,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Bu extends Mt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new L,u=new Re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=n;f++,h+=3){const p=i+f/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mr extends Mt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],p=[];let m=0;const y=[],v=i/2;let d=0;g(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(p,2));function g(){const x=new L,w=new L;let E=0;const _=(n-e)/i;for(let S=0;S<=s;S++){const R=[],b=S/s,D=b*(n-e)+e;for(let O=0;O<=r;O++){const V=O/r,N=V*l+a,G=Math.sin(N),ie=Math.cos(N);w.x=D*G,w.y=-b*i+v,w.z=D*ie,f.push(w.x,w.y,w.z),x.set(G,_,ie).normalize(),h.push(x.x,x.y,x.z),p.push(V,1-b),R.push(m++)}y.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const b=y[R][S],D=y[R+1][S],O=y[R+1][S+1],V=y[R][S+1];(e>0||R!==0)&&(u.push(b,D,V),E+=3),(n>0||R!==s-1)&&(u.push(D,O,V),E+=3)}c.addGroup(d,E,0),d+=E}function M(x){const w=m,E=new Re,_=new L;let S=0;const R=x===!0?e:n,b=x===!0?1:-1;for(let O=1;O<=r;O++)f.push(0,v*b,0),h.push(0,b,0),p.push(.5,.5),m++;const D=m;for(let O=0;O<=r;O++){const N=O/r*l+a,G=Math.cos(N),ie=Math.sin(N);_.x=R*ie,_.y=v*b,_.z=R*G,f.push(_.x,_.y,_.z),h.push(0,b,0),E.x=G*.5+.5,E.y=ie*.5*b+.5,p.push(E.x,E.y),m++}for(let O=0;O<r;O++){const V=w+O,N=D+O;x===!0?u.push(N,N+1,V):u.push(N+1,N,V),S+=3}c.addGroup(d,S,x===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cm extends mr{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new cm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class um extends Mt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const M=new L,x=new L,w=new L;for(let E=0;E<n.length;E+=3)p(n[E+0],M),p(n[E+1],x),p(n[E+2],w),l(M,x,w,g)}function l(g,M,x,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const R=g.clone().lerp(x,S/E),b=M.clone().lerp(x,S/E),D=E-S;for(let O=0;O<=D;O++)O===0&&S===E?_[S][O]=R:_[S][O]=R.clone().lerp(b,O/D)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const b=Math.floor(R/2);R%2===0?(h(_[S][b+1]),h(_[S+1][b]),h(_[S][b])):(h(_[S][b+1]),h(_[S+1][b+1]),h(_[S+1][b]))}}function c(g){const M=new L;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(g),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function u(){const g=new L;for(let M=0;M<s.length;M+=3){g.x=s[M+0],g.y=s[M+1],g.z=s[M+2];const x=v(g)/2/Math.PI+.5,w=d(g)/Math.PI+.5;o.push(x,1-w)}m(),f()}function f(){for(let g=0;g<o.length;g+=6){const M=o[g+0],x=o[g+2],w=o[g+4],E=Math.max(M,x,w),_=Math.min(M,x,w);E>.9&&_<.1&&(M<.2&&(o[g+0]+=1),x<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function h(g){s.push(g.x,g.y,g.z)}function p(g,M){const x=g*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function m(){const g=new L,M=new L,x=new L,w=new L,E=new Re,_=new Re,S=new Re;for(let R=0,b=0;R<s.length;R+=9,b+=6){g.set(s[R+0],s[R+1],s[R+2]),M.set(s[R+3],s[R+4],s[R+5]),x.set(s[R+6],s[R+7],s[R+8]),E.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(g).add(M).add(x).divideScalar(3);const D=v(w);y(E,b+0,g,D),y(_,b+2,M,D),y(S,b+4,x,D)}}function y(g,M,x,w){w<0&&g.x===1&&(o[M]=g.x-1),x.x===0&&x.z===0&&(o[M]=w/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.vertices,e.indices,e.radius,e.detail)}}class xr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new Re:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new L,r=[],s=[],o=[],a=new L,l=new it;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(at(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(at(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class rx extends xr{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new Re){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Aw extends rx{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hm(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const fg=new L,dg=new L,Vh=new hm,Wh=new hm,Xh=new hm;class sx extends xr{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new L){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(dg.subVectors(r[0],r[1]).add(r[0]),c=dg);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(fg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=fg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),v<1e-4&&(v=y),Vh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,y,v),Wh.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,y,v),Xh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,y,v)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Wh.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Xh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Vh.calc(l),Wh.calc(l),Xh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pg(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function bw(t,e){const n=1-t;return n*n*e}function Rw(t,e){return 2*(1-t)*t*e}function Cw(t,e){return t*t*e}function La(t,e,n,i){return bw(t,e)+Rw(t,n)+Cw(t,i)}function Pw(t,e){const n=1-t;return n*n*n*e}function Lw(t,e){const n=1-t;return 3*n*n*t*e}function Iw(t,e){return 3*(1-t)*t*t*e}function Nw(t,e){return t*t*t*e}function Ia(t,e,n,i,r){return Pw(t,e)+Lw(t,n)+Iw(t,i)+Nw(t,r)}class Dw extends xr{constructor(e=new Re,n=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Re){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ia(e,r.x,s.x,o.x,a.x),Ia(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Uw extends xr{constructor(e=new L,n=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new L){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ia(e,r.x,s.x,o.x,a.x),Ia(e,r.y,s.y,o.y,a.y),Ia(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fw extends xr{constructor(e=new Re,n=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Re){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Re){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ow extends xr{constructor(e=new L,n=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new L){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new L){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kw extends xr{constructor(e=new Re,n=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Re){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(La(e,r.x,s.x,o.x),La(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ox extends xr{constructor(e=new L,n=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new L){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(La(e,r.x,s.x,o.x),La(e,r.y,s.y,o.y),La(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bw extends xr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Re){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(pg(a,l.x,c.x,u.x,f.x),pg(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Re().fromArray(r))}return this}}var zw=Object.freeze({__proto__:null,ArcCurve:Aw,CatmullRomCurve3:sx,CubicBezierCurve:Dw,CubicBezierCurve3:Uw,EllipseCurve:rx,LineCurve:Fw,LineCurve3:Ow,QuadraticBezierCurve:kw,QuadraticBezierCurve3:ox,SplineCurve:Bw});class Cs extends um{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Cs(e.radius,e.detail)}}class zu extends Mt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=at(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/n,f=new L,h=new Re,p=new L,m=new L,y=new L;let v=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let g=0;g<=n;g++){const M=i+g*u*r,x=Math.sin(M),w=Math.cos(M);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*x,f.y=e[E].y,f.z=e[E].x*w,o.push(f.x,f.y,f.z),h.x=g/n,h.y=E/(e.length-1),a.push(h.x,h.y);const _=l[3*E+0]*x,S=l[3*E+1],R=l[3*E+0]*w;c.push(_,S,R)}}for(let g=0;g<n;g++)for(let M=0;M<e.length-1;M++){const x=M+g*e.length,w=x,E=x+e.length,_=x+e.length+1,S=x+1;s.push(w,E,S),s.push(_,S,E)}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.points,e.segments,e.phiStart,e.phiLength)}}class Ds extends Mt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=n/l,p=[],m=[],y=[],v=[];for(let d=0;d<u;d++){const g=d*h-o;for(let M=0;M<c;M++){const x=M*f-s;m.push(x,-g,0),y.push(0,0,1),v.push(M/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const M=g+c*d,x=g+c*(d+1),w=g+1+c*(d+1),E=g+1+c*d;p.push(M,x,E),p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(y,3)),this.setAttribute("uv",new De(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.width,e.height,e.widthSegments,e.heightSegments)}}class fm extends Mt{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const h=(n-e)/r,p=new L,m=new Re;for(let y=0;y<=r;y++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,u.push(m.x,m.y)}f+=h}for(let y=0;y<r;y++){const v=y*(i+1);for(let d=0;d<i;d++){const g=d+v,M=g,x=g+i+1,w=g+i+2,E=g+1;a.push(M,x,E),a.push(x,w,E)}}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class nn extends Mt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new L,h=new L,p=[],m=[],y=[],v=[];for(let d=0;d<=i;d++){const g=[],M=d/i,x=o+M*a,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w);let _=0;d===0&&o===0?_=.5/n:d===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){const R=S/n,b=r+R*s;f.x=-E*Math.cos(b),f.y=w,f.z=E*Math.sin(b),m.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),v.push(R+_,1-M),g.push(c++)}u.push(g)}for(let d=0;d<i;d++)for(let g=0;g<n;g++){const M=u[d][g+1],x=u[d][g],w=u[d+1][g],E=u[d+1][g+1];(d!==0||o>0)&&p.push(M,x,E),(d!==i-1||l<Math.PI)&&p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(y,3)),this.setAttribute("uv",new De(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dm extends Mt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],f=[],h=new L,p=new L,m=new L;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let d=0;d<=r;d++){const g=d/r*s;p.x=(e+n*Math.cos(v))*Math.cos(g),p.y=(e+n*Math.cos(v))*Math.sin(g),p.z=n*Math.sin(v),c.push(p.x,p.y,p.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(p,h).normalize(),u.push(m.x,m.y,m.z),f.push(d/r),f.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const d=(r+1)*y+v-1,g=(r+1)*(y-1)+v-1,M=(r+1)*(y-1)+v,x=(r+1)*y+v;l.push(d,g,x),l.push(g,M,x)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class pm extends Mt{constructor(e=new ox(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new Re;let u=new L;const f=[],h=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(p,2));function y(){for(let M=0;M<n;M++)v(M);v(s===!1?n:0),g(),d()}function v(M){u=e.getPointAt(M/n,u);const x=o.normals[M],w=o.binormals[M];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,S=Math.sin(_),R=-Math.cos(_);l.x=R*x.x+S*w.x,l.y=R*x.y+S*w.y,l.z=R*x.z+S*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=n;M++)for(let x=1;x<=r;x++){const w=(r+1)*(M-1)+(x-1),E=(r+1)*M+(x-1),_=(r+1)*M+x,S=(r+1)*(M-1)+x;m.push(w,E,S),m.push(E,_,S)}}function g(){for(let M=0;M<=n;M++)for(let x=0;x<=r;x++)c.x=M/n,c.y=x/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new pm(new zw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Fo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(mg(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(mg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Wn(t){const e={};for(let n=0;n<t.length;n++){const i=Fo(t[n]);for(const r in i)e[r]=i[r]}return e}function mg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Hw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ax(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const nl={clone:Fo,merge:Wn};var Gw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gw,this.fragmentShader=Vw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fo(e.uniforms),this.uniformsGroups=Hw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(r.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new L().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new it().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class lx extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jt extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class il extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ww extends _r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Ou,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gg extends _r{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class cx extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Ou,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ux extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=BS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xw extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hu extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class hx extends Hu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const qh=new it,vg=new L,_g=new L;class fx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;vg.setFromMatrixPosition(e.matrixWorld),n.position.copy(vg),_g.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(_g),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===el||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rc=new L,sc=new rn,zi=new L;class dx extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,sc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,zi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(rc,sc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const br=new L,xg=new Re,Mg=new Re;class ui extends dx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=zd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zd*2*Math.atan(Math.tan(yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,n){return this.getViewBounds(e,xg,Mg),n.subVectors(Mg,xg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(yh*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class qw extends fx{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}}class yg extends Hu{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new qw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class mm extends dx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Yw extends fx{constructor(){super(new mm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gd extends Hu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Yw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class $w extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const $s=-90,Ks=1;class Vd extends _n{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ui($s,Ks,e,n);r.layers=this.layers,this.add(r);const s=new ui($s,Ks,e,n);s.layers=this.layers,this.add(s);const o=new ui($s,Ks,e,n);o.layers=this.layers,this.add(o);const a=new ui($s,Ks,e,n);a.layers=this.layers,this.add(a);const l=new ui($s,Ks,e,n);l.layers=this.layers,this.add(l);const c=new ui($s,Ks,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===el)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(f,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Kw extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Zw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Jw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Jw(){this._document.hidden===!1&&this.reset()}function Sg(t,e,n,i){const r=Qw(i);switch(n){case H1:return t*e;case jp:return t*e/r.components*r.byteLength;case em:return t*e/r.components*r.byteLength;case Rs:return t*e*2/r.components*r.byteLength;case tm:return t*e*2/r.components*r.byteLength;case G1:return t*e*3/r.components*r.byteLength;case Di:return t*e*4/r.components*r.byteLength;case nm:return t*e*4/r.components*r.byteLength;case Fc:case Oc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case kc:case Bc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hd:case dd:return Math.max(t,16)*Math.max(e,8)/4;case ud:case fd:return Math.max(t,8)*Math.max(e,8)/2;case pd:case md:case vd:case _d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gd:case du:case xd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case wd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Td:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Id:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Nd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Dd:case Ud:case Fd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Od:case kd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case pu:case Bd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Qw(t){switch(t){case ti:case O1:return{byteLength:1,components:1};case ja:case k1:case Yn:return{byteLength:2,components:1};case Jp:case Qp:return{byteLength:2,components:4};case Yi:case Zp:case Ni:return{byteLength:4,components:1};case B1:case z1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function px(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function jw(t){const e=new WeakMap;function n(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,u);else{f.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<f.length;p++){const m=f[h],y=f[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,m=f.length;p<m;p++){const y=f[p];t.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var eE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tE=`#ifdef USE_ALPHAHASH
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
#endif`,nE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oE=`#ifdef USE_AOMAP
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
#endif`,aE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lE=`#ifdef USE_BATCHING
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
#endif`,cE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dE=`#ifdef USE_IRIDESCENCE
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
#endif`,pE=`#ifdef USE_BUMPMAP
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
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_E=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ME=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,SE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wE=`#define PI 3.141592653589793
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
} // validated`,EE=`vec3 transformedNormal = objectNormal;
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
#endif`,TE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,AE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CE="gl_FragColor = linearToOutputTexel( gl_FragColor );",PE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LE=`#ifdef USE_ENVMAP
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
#endif`,IE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,NE=`#ifdef USE_ENVMAP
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
#endif`,DE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,UE=`#ifdef USE_ENVMAP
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
#endif`,FE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zE=`#ifdef USE_GRADIENTMAP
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
}`,HE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,XE=`#ifdef USE_ENVMAP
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
#endif`,qE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$E=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,KE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZE=`PhysicalMaterial material;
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
#endif`,JE=`uniform sampler2D dfgLUT;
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
}`,QE=`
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
#endif`,jE=`#if defined( RE_IndirectDiffuse )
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
#endif`,e2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c2=`#if defined( USE_POINTS_UV )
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
#endif`,u2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d2=`#if defined( USE_MORPHCOLORS )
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
#endif`,p2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m2=`#ifdef USE_MORPHTARGETS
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
#endif`,g2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S2=`#ifdef USE_NORMALMAP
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
#endif`,w2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k2=`float getShadowMask() {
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
}`,B2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z2=`#ifdef USE_SKINNING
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
#endif`,H2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G2=`#ifdef USE_SKINNING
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
#endif`,V2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y2=`#ifdef USE_TRANSMISSION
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
#endif`,$2=`#ifdef USE_TRANSMISSION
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
#endif`,K2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eT=`uniform sampler2D t2D;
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
}`,tT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nT=`uniform float backgroundBlurriness;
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
}`,iT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sT=`#include <common>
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
}`,oT=`#if DEPTH_PACKING == 3200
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
}`,aT=`#define DISTANCE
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
}`,lT=`#define DISTANCE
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
}`,cT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hT=`uniform float scale;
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
}`,fT=`uniform vec3 diffuse;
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
}`,dT=`#include <common>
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
}`,pT=`uniform vec3 diffuse;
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
}`,mT=`#define LAMBERT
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
}`,gT=`#define LAMBERT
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
}`,vT=`#define MATCAP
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
}`,_T=`#define MATCAP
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
}`,xT=`#define NORMAL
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
}`,MT=`#define NORMAL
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
}`,yT=`#define PHONG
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
}`,ST=`#define PHONG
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
}`,wT=`#define STANDARD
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
}`,ET=`#define STANDARD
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
}`,TT=`#define TOON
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
}`,AT=`#define TOON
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
}`,bT=`uniform float size;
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
}`,RT=`uniform vec3 diffuse;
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
}`,CT=`#include <common>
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
}`,PT=`uniform vec3 color;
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
}`,LT=`uniform float rotation;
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
}`,IT=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:eE,alphahash_pars_fragment:tE,alphamap_fragment:nE,alphamap_pars_fragment:iE,alphatest_fragment:rE,alphatest_pars_fragment:sE,aomap_fragment:oE,aomap_pars_fragment:aE,batching_pars_vertex:lE,batching_vertex:cE,begin_vertex:uE,beginnormal_vertex:hE,bsdfs:fE,iridescence_fragment:dE,bumpmap_pars_fragment:pE,clipping_planes_fragment:mE,clipping_planes_pars_fragment:gE,clipping_planes_pars_vertex:vE,clipping_planes_vertex:_E,color_fragment:xE,color_pars_fragment:ME,color_pars_vertex:yE,color_vertex:SE,common:wE,defaultnormal_vertex:EE,displacementmap_pars_vertex:TE,displacementmap_vertex:AE,emissivemap_fragment:bE,emissivemap_pars_fragment:RE,colorspace_fragment:CE,colorspace_pars_fragment:PE,envmap_fragment:LE,envmap_common_pars_fragment:IE,envmap_pars_fragment:NE,envmap_pars_vertex:DE,envmap_physical_pars_fragment:XE,envmap_vertex:UE,fog_vertex:FE,fog_pars_vertex:OE,fog_fragment:kE,fog_pars_fragment:BE,gradientmap_pars_fragment:zE,lightmap_pars_fragment:HE,lights_lambert_fragment:GE,lights_lambert_pars_fragment:VE,lights_pars_begin:WE,lights_toon_fragment:qE,lights_toon_pars_fragment:YE,lights_phong_fragment:$E,lights_phong_pars_fragment:KE,lights_physical_fragment:ZE,lights_physical_pars_fragment:JE,lights_fragment_begin:QE,lights_fragment_maps:jE,lights_fragment_end:e2,lightprobes_pars_fragment:t2,logdepthbuf_fragment:n2,logdepthbuf_pars_fragment:i2,logdepthbuf_pars_vertex:r2,logdepthbuf_vertex:s2,map_fragment:o2,map_pars_fragment:a2,map_particle_fragment:l2,map_particle_pars_fragment:c2,metalnessmap_fragment:u2,metalnessmap_pars_fragment:h2,morphinstance_vertex:f2,morphcolor_vertex:d2,morphnormal_vertex:p2,morphtarget_pars_vertex:m2,morphtarget_vertex:g2,normal_fragment_begin:v2,normal_fragment_maps:_2,normal_pars_fragment:x2,normal_pars_vertex:M2,normal_vertex:y2,normalmap_pars_fragment:S2,clearcoat_normal_fragment_begin:w2,clearcoat_normal_fragment_maps:E2,clearcoat_pars_fragment:T2,iridescence_pars_fragment:A2,opaque_fragment:b2,packing:R2,premultiplied_alpha_fragment:C2,project_vertex:P2,dithering_fragment:L2,dithering_pars_fragment:I2,roughnessmap_fragment:N2,roughnessmap_pars_fragment:D2,shadowmap_pars_fragment:U2,shadowmap_pars_vertex:F2,shadowmap_vertex:O2,shadowmask_pars_fragment:k2,skinbase_vertex:B2,skinning_pars_vertex:z2,skinning_vertex:H2,skinnormal_vertex:G2,specularmap_fragment:V2,specularmap_pars_fragment:W2,tonemapping_fragment:X2,tonemapping_pars_fragment:q2,transmission_fragment:Y2,transmission_pars_fragment:$2,uv_pars_fragment:K2,uv_pars_vertex:Z2,uv_vertex:J2,worldpos_vertex:Q2,background_vert:j2,background_frag:eT,backgroundCube_vert:tT,backgroundCube_frag:nT,cube_vert:iT,cube_frag:rT,depth_vert:sT,depth_frag:oT,distance_vert:aT,distance_frag:lT,equirect_vert:cT,equirect_frag:uT,linedashed_vert:hT,linedashed_frag:fT,meshbasic_vert:dT,meshbasic_frag:pT,meshlambert_vert:mT,meshlambert_frag:gT,meshmatcap_vert:vT,meshmatcap_frag:_T,meshnormal_vert:xT,meshnormal_frag:MT,meshphong_vert:yT,meshphong_frag:ST,meshphysical_vert:wT,meshphysical_frag:ET,meshtoon_vert:TT,meshtoon_frag:AT,points_vert:bT,points_frag:RT,shadow_vert:CT,shadow_frag:PT,sprite_vert:LT,sprite_frag:IT},Le={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Vi={basic:{uniforms:Wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Wn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Wn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Wn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Wn([Le.points,Le.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Wn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Wn([Le.common,Le.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Wn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Wn([Le.sprite,Le.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Wn([Le.common,Le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Wn([Le.lights,Le.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Vi.physical={uniforms:Wn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const oc={r:0,b:0,g:0},NT=new it,mx=new Qe;mx.set(-1,0,0,0,1,0,0,0,1);function DT(t,e,n,i,r,s){const o=new Ie(0);let a=r===!0?0:1,l,c,u=null,f=0,h=null;function p(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const x=g.backgroundBlurriness>0;M=e.get(M,x)}return M}function m(g){let M=!1;const x=p(g);x===null?v(o,a):x&&x.isColor&&(v(x,1),M=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(g,M){const x=p(M);x&&x.isCubeTexture?(c===void 0&&(c=new Tt(new Ns(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Fo(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(NT.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mx),c.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,(u!==x||f!==x.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tt(new Ds(2,2),new gn({name:"BackgroundMaterial",uniforms:Fo(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,M){g.getRGB(oc,ax(t)),n.buffers.color.setClear(oc.r,oc.g,oc.b,M,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:y,dispose:d}}function UT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(D,O,V,N,G){let ie=!1;const F=f(D,N,V,O);s!==F&&(s=F,c(s.object)),ie=p(D,N,V,G),ie&&m(D,N,V,G),G!==null&&e.update(G,t.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,x(D,O,V,N),G!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return t.createVertexArray()}function c(D){return t.bindVertexArray(D)}function u(D){return t.deleteVertexArray(D)}function f(D,O,V,N){const G=N.wireframe===!0;let ie=i[O.id];ie===void 0&&(ie={},i[O.id]=ie);const F=D.isInstancedMesh===!0?D.id:0;let B=ie[F];B===void 0&&(B={},ie[F]=B);let P=B[V.id];P===void 0&&(P={},B[V.id]=P);let U=P[G];return U===void 0&&(U=h(l()),P[G]=U),U}function h(D){const O=[],V=[],N=[];for(let G=0;G<n;G++)O[G]=0,V[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:N,object:D,attributes:{},index:null}}function p(D,O,V,N){const G=s.attributes,ie=O.attributes;let F=0;const B=V.getAttributes();for(const P in B)if(B[P].location>=0){const J=G[P];let q=ie[P];if(q===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),J===void 0||J.attribute!==q||q&&J.data!==q.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function m(D,O,V,N){const G={},ie=O.attributes;let F=0;const B=V.getAttributes();for(const P in B)if(B[P].location>=0){let J=ie[P];J===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));const q={};q.attribute=J,J&&J.data&&(q.data=J.data),G[P]=q,F++}s.attributes=G,s.attributesNum=F,s.index=N}function y(){const D=s.newAttributes;for(let O=0,V=D.length;O<V;O++)D[O]=0}function v(D){d(D,0)}function d(D,O){const V=s.newAttributes,N=s.enabledAttributes,G=s.attributeDivisors;V[D]=1,N[D]===0&&(t.enableVertexAttribArray(D),N[D]=1),G[D]!==O&&(t.vertexAttribDivisor(D,O),G[D]=O)}function g(){const D=s.newAttributes,O=s.enabledAttributes;for(let V=0,N=O.length;V<N;V++)O[V]!==D[V]&&(t.disableVertexAttribArray(V),O[V]=0)}function M(D,O,V,N,G,ie,F){F===!0?t.vertexAttribIPointer(D,O,V,G,ie):t.vertexAttribPointer(D,O,V,N,G,ie)}function x(D,O,V,N){y();const G=N.attributes,ie=V.getAttributes(),F=O.defaultAttributeValues;for(const B in ie){const P=ie[B];if(P.location>=0){let U=G[B];if(U===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(U=D.instanceColor)),U!==void 0){const J=U.normalized,q=U.itemSize,Y=e.get(U);if(Y===void 0)continue;const k=Y.buffer,C=Y.type,$=Y.bytesPerElement,Z=C===t.INT||C===t.UNSIGNED_INT||U.gpuType===Zp;if(U.isInterleavedBufferAttribute){const re=U.data,ge=re.isInterleavedBuffer===!0?re.stride:re.itemSize,He=U.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let me=0;me<P.locationSize;me++)d(P.location+me,re.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let me=0;me<P.locationSize;me++)v(P.location+me);t.bindBuffer(t.ARRAY_BUFFER,k);for(let me=0;me<P.locationSize;me++)M(P.location+me,q/P.locationSize,C,J,ge*$,(He+q/P.locationSize*me)*$,Z)}else{if(U.isInstancedBufferAttribute){for(let re=0;re<P.locationSize;re++)d(P.location+re,U.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let re=0;re<P.locationSize;re++)v(P.location+re);t.bindBuffer(t.ARRAY_BUFFER,k);for(let re=0;re<P.locationSize;re++)M(P.location+re,q/P.locationSize,C,J,q*$,q/P.locationSize*re*$,Z)}}else if(F!==void 0){const J=F[B];if(J!==void 0)switch(J.length){case 2:t.vertexAttrib2fv(P.location,J);break;case 3:t.vertexAttrib3fv(P.location,J);break;case 4:t.vertexAttrib4fv(P.location,J);break;default:t.vertexAttrib1fv(P.location,J)}}}}g()}function w(){R();for(const D in i){const O=i[D];for(const V in O){const N=O[V];for(const G in N){const ie=N[G];for(const F in ie)u(ie[F].object),delete ie[F];delete N[G]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;const O=i[D.id];for(const V in O){const N=O[V];for(const G in N){const ie=N[G];for(const F in ie)u(ie[F].object),delete ie[F];delete N[G]}}delete i[D.id]}function _(D){for(const O in i){const V=i[O];for(const N in V){const G=V[N];if(G[D.id]===void 0)continue;const ie=G[D.id];for(const F in ie)u(ie[F].object),delete ie[F];delete G[D.id]}}}function S(D){for(const O in i){const V=i[O],N=D.isInstancedMesh===!0?D.id:0,G=V[N];if(G!==void 0){for(const ie in G){const F=G[ie];for(const B in F)u(F[B].object),delete F[B];delete G[ie]}delete V[N],Object.keys(V).length===0&&delete i[O]}}}function R(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:g}}function FT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function OT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Di&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ti&&_!==Ni&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:x,maxSamples:w,samples:E}}function kT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Pr,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,p){const m=f.clippingPlanes,y=f.clipIntersection,v=f.clipShadows,d=t.get(f);if(!r||m===null||m.length===0||s&&!v)s?u(null):c();else{const g=s?0:i,M=g*4;let x=d.clippingState||null;l.value=x,x=u(m,h,M,p);for(let w=0;w!==M;++w)x[w]=n[w];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,m){const y=f!==null?f.length:0;let v=null;if(y!==0){if(v=l.value,m!==!0||v===null){const d=p+y*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let M=0,x=p;M!==y;++M,x+=4)o.copy(f[M]).applyMatrix4(g,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class gm extends $n{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ex(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ns(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:Fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Ms});s.uniforms.tEquirect.value=n;const o=new Tt(r,s),a=n.minFilter;return n.minFilter===Fr&&(n.minFilter=On),new Vd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const wg=256,BT=3,zT=20,gx=256,vx=16,HT=3,GT=new L,VT=new Ie;class rl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vd(1,10,null),this._boxMesh=new Tt(new Ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=GT}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(VT));const v=new Vd(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(wg,jS(e))}_fromTexture(e,n){e.mapping===Lo||e.mapping===Ja?this._setSize(e.image.length===0?wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Eg(e,!1,!1),i=Math.log2(e)-BT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Lo||e.mapping===Ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ag()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=WT(),this._integrationMaterial=XT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/vx);for(let o=0;o<=i;o++){const a=rl.lodToRoughness(o,i);if(o>i-HT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(gx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=qT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Eg(t,e,n){return new gm(t,{minFilter:Fr,generateMipmaps:e,type:Yn,colorSpace:mu,depthBuffer:n})}function dl(t,e,n){return new gn({name:t,uniforms:e,vertexShader:st.cube_vert,fragmentShader:n,side:Bn,blending:Ms,depthTest:!1,depthWrite:!1})}function WT(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gx}u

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
	`)}function XT(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vx}},`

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
	`)}function qT(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zT}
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
	`)}function Tg(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ag(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function YT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===vh||p===_h)if(e.has(h)){const m=e.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const y=new gm(m.height);return y.fromEquirectangularTexture(t,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,m=p===vh||p===_h,y=p===Lo||p===Ja;if(m||y){let v=n.get(h);const d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new rl(t)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,n.set(h,v),v.texture;if(v!==void 0)return v.texture;{const g=h.image;return m&&g&&g.height>0||y&&g&&l(g)?(i===null&&(i=new rl(t)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,n.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function a(h,p){return p===vh?h.mapping=Lo:p===_h&&(h.mapping=Ja),h}function l(h){let p=0;const m=6;for(let y=0;y<m;y++)h[y]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function $T(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&yo("WebGLRenderer: "+i+" extension not supported."),r}}}function KT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),n.memory.geometries++),y}function u(m){const y=m.attributes;for(const v in y)e.update(y[v],t.ARRAY_BUFFER)}function f(m){const y=m.index,v=m.attributes.position;let d=0;if(v===void 0)return;const g=y!==null?y.array.length:v.array.length/3-1,M=v.count>=65535?Q1:J1,x=new M(Math.ceil(g/3)*6,1),w=x.array;if(y!==null){const _=y.array;d=y.version;for(let S=0,R=0;S<g;S+=3){const b=_[S+0],D=_[S+1],O=_[S+2];w[R++]=b,w[R++]=D,w[R++]=D,w[R++]=O,w[R++]=O,w[R++]=b}}else{d=v.version;for(let _=0,S=0;_<g;_+=3){const R=_+0,b=_+1,D=_+2;w[S++]=R,w[S++]=b,w[S++]=b,w[S++]=D,w[S++]=D,w[S++]=R}}x.version=d;const E=s.get(m);E&&e.remove(E),s.set(m,x)}function h(m){const y=s.get(m);if(y){const v=m.index;v!==null&&y.version<v.version&&f(m)}else f(m);return s.get(m)}function p(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function ZT(t,e,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){t.drawElements(i,h,s,f*o),n.update(h,i,1)}function c(f,h,p){p!==0&&(t.drawElementsInstanced(i,h,s,f*o,p),n.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,p);let y=0;for(let v=0;v<p;v++)y+=h[v];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function JT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function QT(t,e,n){const i=new WeakMap,r=new Xt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),y===!0&&(x=2),v===!0&&(x=3);let w=a.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*f),S=new $1(_,w,E,f);S.type=Ni,S.needsUpdate=!0;const R=x*4;for(let D=0;D<f;D++){const O=d[D],V=g[D],N=M[D],G=w*E*4*D;for(let ie=0;ie<O.count;ie++){const F=ie*R;m===!0&&(r.fromBufferAttribute(O,ie),_[G+F+0]=r.x,_[G+F+1]=r.y,_[G+F+2]=r.z,_[G+F+3]=0),y===!0&&(r.fromBufferAttribute(V,ie),_[G+F+4]=r.x,_[G+F+5]=r.y,_[G+F+6]=r.z,_[G+F+7]=0),v===!0&&(r.fromBufferAttribute(N,ie),_[G+F+8]=r.x,_[G+F+9]=r.y,_[G+F+10]=r.z,_[G+F+11]=N.itemSize===4?r.w:1)}}h={count:f,texture:S,size:new Re(w,E)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function jT(t,e,n,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:o,dispose:a}}const eA={[Wp]:"LINEAR_TONE_MAPPING",[Xp]:"REINHARD_TONE_MAPPING",[qp]:"CINEON_TONE_MAPPING",[ku]:"ACES_FILMIC_TONE_MAPPING",[$p]:"AGX_TONE_MAPPING",[Kp]:"NEUTRAL_TONE_MAPPING",[Yp]:"CUSTOM_TONE_MAPPING"};function tA(t,e,n,i,r,s){const o=new $n(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Mt;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));const f=new lx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Tt(u,f),p=new mm(-1,1,1,-1,0,1);let m=null,y=null,v=!1,d,g=null,M=[],x=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<M.length;_++){const S=M[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){M=w,x=M.length>0&&M[0].isRenderPass===!0;const E=o.width,_=o.height;M.length>0&&a===null&&(a=new $n(E,_,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new $n(E,_,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Uo(E,_),s===!0&&(c.format=Or,c.type=Io)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){const b=M[R];b.setSize&&b.setSize(E,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===lr&&M.length===0)return!1;if(g=E,E!==null){const _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return x===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=lr,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=d,v=!0;let _=o,S=a;for(let R=0;R<M.length;R++){const b=M[R];b.enabled!==!1&&(b.render(w,S,_,E),b.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,f.defines={},ft.getTransfer(m)===wt&&(f.defines.SRGB_TRANSFER="");const R=eA[y];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(g),w.render(h,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const _x=new zn,xx=new Uo(1,1),Mx=new nx(1),yx=new $1,Sx=new aw,wx=new ex,bg=[],Rg=[],Cg=new Float32Array(16),Pg=new Float32Array(9),Lg=new Float32Array(4);function Go(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=bg[r];if(s===void 0&&(s=new Float32Array(r),bg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function hn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Gu(t,e){let n=Rg[e];n===void 0&&(n=new Int32Array(e),Rg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function nA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function iA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2fv(this.addr,e),fn(n,e)}}function rA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(hn(n,e))return;t.uniform3fv(this.addr,e),fn(n,e)}}function sA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4fv(this.addr,e),fn(n,e)}}function oA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),fn(n,e)}else{if(hn(n,i))return;Lg.set(i),t.uniformMatrix2fv(this.addr,!1,Lg),fn(n,i)}}function aA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),fn(n,e)}else{if(hn(n,i))return;Pg.set(i),t.uniformMatrix3fv(this.addr,!1,Pg),fn(n,i)}}function lA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),fn(n,e)}else{if(hn(n,i))return;Cg.set(i),t.uniformMatrix4fv(this.addr,!1,Cg),fn(n,i)}}function cA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function uA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2iv(this.addr,e),fn(n,e)}}function hA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(hn(n,e))return;t.uniform3iv(this.addr,e),fn(n,e)}}function fA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4iv(this.addr,e),fn(n,e)}}function dA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function pA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2uiv(this.addr,e),fn(n,e)}}function mA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(hn(n,e))return;t.uniform3uiv(this.addr,e),fn(n,e)}}function gA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4uiv(this.addr,e),fn(n,e)}}function Vu(t){return t.version===0&&(t.compareFunction=X1,t.needsUpdate=!0),t}function vA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Vu(xx):s=_x,n.setTexture2D(e||s,r)}function _A(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Sx,r)}function xA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Vu(Mx):s=wx,n.setTextureCube(e||s,r)}function MA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||yx,r)}function yA(t){switch(t){case 5126:return nA;case 35664:return iA;case 35665:return rA;case 35666:return sA;case 35674:return oA;case 35675:return aA;case 35676:return lA;case 5124:case 35670:return cA;case 35667:case 35671:return uA;case 35668:case 35672:return hA;case 35669:case 35673:return fA;case 5125:return dA;case 36294:return pA;case 36295:return mA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return vA;case 35679:case 36299:case 36307:return _A;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return MA}}function SA(t,e){t.uniform1fv(this.addr,e)}function wA(t,e){const n=Go(e,this.size,2);t.uniform2fv(this.addr,n)}function EA(t,e){const n=Go(e,this.size,3);t.uniform3fv(this.addr,n)}function TA(t,e){const n=Go(e,this.size,4);t.uniform4fv(this.addr,n)}function AA(t,e){const n=Go(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function bA(t,e){const n=Go(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function RA(t,e){const n=Go(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function CA(t,e){t.uniform1iv(this.addr,e)}function PA(t,e){t.uniform2iv(this.addr,e)}function LA(t,e){t.uniform3iv(this.addr,e)}function IA(t,e){t.uniform4iv(this.addr,e)}function NA(t,e){t.uniform1uiv(this.addr,e)}function DA(t,e){t.uniform2uiv(this.addr,e)}function UA(t,e){t.uniform3uiv(this.addr,e)}function FA(t,e){t.uniform4uiv(this.addr,e)}function OA(t,e,n){const i=this.cache,r=e.length,s=Gu(n,r);hn(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Vu(xx):o=_x;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function kA(t,e,n){const i=this.cache,r=e.length,s=Gu(n,r);hn(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Sx,s[o])}function BA(t,e,n){const i=this.cache,r=e.length,s=Gu(n,r);hn(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Vu(Mx):o=wx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function zA(t,e,n){const i=this.cache,r=e.length,s=Gu(n,r);hn(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||yx,s[o])}function HA(t){switch(t){case 5126:return SA;case 35664:return wA;case 35665:return EA;case 35666:return TA;case 35674:return AA;case 35675:return bA;case 35676:return RA;case 5124:case 35670:return CA;case 35667:case 35671:return PA;case 35668:case 35672:return LA;case 35669:case 35673:return IA;case 5125:return NA;case 36294:return DA;case 36295:return UA;case 36296:return FA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return kA;case 35680:case 36300:case 36308:case 36293:return BA;case 36289:case 36303:case 36311:case 36292:return zA}}class GA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=yA(n.type)}}class VA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=HA(n.type)}}class WA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Yh=/(\w+)(\])?(\[|\.)?/g;function Ig(t,e){t.seq.push(e),t.map[e.id]=e}function XA(t,e,n){const i=t.name,r=i.length;for(Yh.lastIndex=0;;){const s=Yh.exec(i),o=Yh.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ig(n,c===void 0?new GA(a,t,e):new VA(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new WA(a),Ig(n,f)),n=f}}}class zc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);XA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Ng(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const qA=37297;let YA=0;function $A(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Dg=new Qe;function KA(t){ft._getMatrix(Dg,ft.workingColorSpace,t);const e=`mat3( ${Dg.elements.map(n=>n.toFixed(4))} )`;switch(ft.getTransfer(t)){case gu:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ug(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+$A(t.getShaderSource(e),a)}else return s}function ZA(t,e){const n=KA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const JA={[Wp]:"Linear",[Xp]:"Reinhard",[qp]:"Cineon",[ku]:"ACESFilmic",[$p]:"AgX",[Kp]:"Neutral",[Yp]:"Custom"};function QA(t,e){const n=JA[e];return n===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ac=new L;function jA(){ft.getLuminanceCoefficients(ac);const t=ac.x.toFixed(4),e=ac.y.toFixed(4),n=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function t3(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function n3(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function _a(t){return t!==""}function Fg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Og(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(t){return t.replace(i3,r3)}function r3(t,e){const n=st[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wd(n)}const s3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kg(t){return t.replace(s3,o3)}function o3(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const a3={[Uc]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function l3(t){return a3[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const c3={[Ja]:"ENVMAP_MODE_REFRACTION"};function u3(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":c3[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h3={[Ou]:"ENVMAP_BLENDING_MULTIPLY",[FS]:"ENVMAP_BLENDING_MIX",[OS]:"ENVMAP_BLENDING_ADD"};function f3(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":h3[t.combine]||"ENVMAP_BLENDING_NONE"}function d3(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=l3(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u3(n),f=f3(n),h=e3(n),p=t3(s),m=r.createProgram();let y,v,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(_a).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(_a).join(`
`),v.length>0&&(v+=`
`)):(y=[Bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),v=[Bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==lr?"#define TONE_MAPPING":"",n.toneMapping!==lr?st.tonemapping_pars_fragment:"",n.toneMapping!==lr?QA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,ZA("linearToOutputTexel",n.outputColorSpace),jA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(_a).join(`
`)),o=Wd(o),o=Fg(o,n),o=Og(o,n),a=Wd(a),a=Fg(a,n),a=Og(a,n),o=kg(o),a=kg(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",n.glslVersion===W0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===W0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+y+o,M=d+v+a,x=Ng(r,r.VERTEX_SHADER,g),w=Ng(r,r.FRAGMENT_SHADER,M);r.attachShader(m,x),r.attachShader(m,w),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(b){if(t.debug.checkShaderErrors){const D=r.getProgramInfoLog(m)||"",O=r.getShaderInfoLog(x)||"",V=r.getShaderInfoLog(w)||"",N=D.trim(),G=O.trim(),ie=V.trim();let F=!0,B=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,x,w);else{const P=Ug(r,x,"vertex"),U=Ug(r,w,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+P+`
`+U)}else N!==""?Je("WebGLProgram: Program Info Log:",N):(G===""||ie==="")&&(B=!1);B&&(b.diagnostics={runnable:F,programLog:N,vertexShader:{log:G,prefix:y},fragmentShader:{log:ie,prefix:v}})}r.deleteShader(x),r.deleteShader(w),_=new zc(r,m),S=n3(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,qA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=YA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}let p3=0;class m3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new g3(e),n.set(e,i)),i}}class g3{constructor(e){this.id=p3++,this.code=e,this.usedTimes=0}}function v3(t){return t===Rs||t===du||t===pu}function _3(t,e,n,i,r,s){const o=new K1,a=new m3,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,R,b,D,O){const V=b.fog,N=D.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,ie=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||G,ie),B=h[_.type];let P=i.precision;_.precision!==null&&(P=i.getMaxPrecision(_.precision),P!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",P,"instead."));const U=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=U!==void 0?U.length:0;let q=0;N.morphAttributes.position!==void 0&&(q=1),N.morphAttributes.normal!==void 0&&(q=2),N.morphAttributes.color!==void 0&&(q=3);let Y,k,C,$;if(B){const xe=Vi[B];Y=xe.vertexShader,k=xe.fragmentShader}else{Y=_.vertexShader,k=_.fragmentShader;const xe=a.getVertexShaderStage(_),et=a.getFragmentShaderStage(_);a.update(_,xe,et),C=xe.id,$=et.id}const Z=t.getRenderTarget(),re=t.state.buffers.depth.getReversed(),ge=D.isInstancedMesh===!0,He=D.isBatchedMesh===!0,me=!!_.map,qe=!!_.matcap,Ne=!!F,Ve=Ne&&F.isPMREMTexture===!0,Ke=!!_.aoMap,tt=!!_.lightMap,Ye=!!_.bumpMap&&_.wireframe===!1,nt=!!_.normalMap,Nt=!!_.displacementMap,yt=!!_.emissiveMap,St=!!_.metalnessMap,Ht=!!_.roughnessMap,Dt=_.anisotropy>0,X=_.clearcoat>0,Rt=_.diffuseRoughness>0,je=_.dispersion>0,rt=_.retroreflectivity>0,we=_.iridescence>0,ct=_.sheen>0,Pe=_.transmission>0,We=Dt&&!!_.anisotropyMap,I=X&&!!_.clearcoatMap,T=X&&!!_.clearcoatNormalMap,j=X&&!!_.clearcoatRoughnessMap,de=Rt&&!!_.diffuseRoughnessMap,he=we&&!!_.iridescenceMap,Me=we&&!!_.iridescenceThicknessMap,Ee=ct&&!!_.sheenColorMap,ce=ct&&!!_.sheenRoughnessMap,ue=!!_.specularMap,pe=!!_.specularColorMap,z=!!_.specularIntensityMap,le=Pe&&!!_.transmissionMap,ae=Pe&&!!_.thicknessMap,Te=!!_.gradientMap,ye=!!_.alphaMap,H=_.alphaTest>0,Q=!!_.alphaHash,fe=!!_.extensions;let K=lr;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(K=t.toneMapping);const _e=Ve?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ue={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:k,defines:_.defines,customVertexShaderID:C,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:P,batching:He,batchingColor:He&&D._colorsTexture!==null,instancing:ge,instancingColor:ge&&D.instanceColor!==null,instancingMorph:ge&&D.morphTexture!==null,outputColorSpace:Z===null?t.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:me,matcap:qe,envMap:Ne,envMapMode:Ne&&F.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?_e.length-1:null,envMapSize:Ve?_e[0].width:null,aoMap:Ke,lightMap:tt,bumpMap:Ye,normalMap:nt,displacementMap:Nt,emissiveMap:yt,normalMapObjectSpace:nt&&_.normalMapType===zS,normalMapTangentSpace:nt&&_.normalMapType===No,packedNormalMap:nt&&_.normalMapType===No&&v3(_.normalMap.format),metalnessMap:St,roughnessMap:Ht,anisotropy:Dt,anisotropyMap:We,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Rt,diffuseRoughnessMap:de,dispersion:je,retroreflection:rt,iridescence:we,iridescenceMap:he,iridescenceThicknessMap:Me,sheen:ct,sheenColorMap:Ee,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:pe,specularIntensityMap:z,transmission:Pe,transmissionMap:le,thicknessMap:ae,gradientMap:Te,opaque:_.transparent===!1&&_.blending===Pa&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:H,alphaHash:Q,combine:_.combine,mapUv:me&&p(_.map.channel),aoMapUv:Ke&&p(_.aoMap.channel),lightMapUv:tt&&p(_.lightMap.channel),bumpMapUv:Ye&&p(_.bumpMap.channel),normalMapUv:nt&&p(_.normalMap.channel),displacementMapUv:Nt&&p(_.displacementMap.channel),emissiveMapUv:yt&&p(_.emissiveMap.channel),metalnessMapUv:St&&p(_.metalnessMap.channel),roughnessMapUv:Ht&&p(_.roughnessMap.channel),anisotropyMapUv:We&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&p(_.sheenRoughnessMap.channel),specularMapUv:ue&&p(_.specularMap.channel),specularColorMapUv:pe&&p(_.specularColorMap.channel),specularIntensityMapUv:z&&p(_.specularIntensityMap.channel),transmissionMapUv:le&&p(_.transmissionMap.channel),thicknessMapUv:ae&&p(_.thicknessMap.channel),alphaMapUv:ye&&p(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(nt||Dt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(me||ye),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:K,decodeVideoTexture:me&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===En,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:fe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&_.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function y(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(S,_),d(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const S=h[_.type];let R;if(S){const b=Vi[S];R=nl.clone(b.uniforms)}else R=_.uniforms;return R}function M(_,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new d3(t,S,_,r),c.push(R),u.set(S,R)),R}function x(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:g,acquireProgram:M,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:E}}function x3(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function M3(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function zg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Hg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,m,y,v,d){let g=t[e];return g===void 0?(g={id:h.id,object:h,geometry:p,material:m,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:v,group:d},t[e]=g):(g.id=h.id,g.object=h,g.geometry=p,g.material=m,g.materialVariant=o(h),g.groupOrder=y,g.renderOrder=h.renderOrder,g.z=v,g.group=d),e++,g}function l(h,p,m,y,v,d,g){g.reversedDepth===!0&&(v=-v);const M=a(h,p,m,y,v,d);m.transmission>0?i.push(M):m.transparent===!0?r.push(M):n.push(M)}function c(h,p,m,y,v,d){const g=a(h,p,m,y,v,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):n.unshift(g)}function u(h,p){n.length>1&&n.sort(h||M3),i.length>1&&i.sort(p||zg),r.length>1&&r.sort(p||zg)}function f(){for(let h=e,p=t.length;h<p;h++){const m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function y3(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Hg,t.set(i,[o])):r>=s.length?(o=new Hg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function S3(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new L,color:new Ie};break;case"SpotLight":n={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return t[e.id]=n,n}}}function w3(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let E3=0;function T3(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function A3(t){const e=new S3,n=w3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const r=new L,s=new it,o=new it;function a(c){let u=0,f=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,m=0,y=0,v=0,d=0,g=0,M=0,x=0,w=0,E=0,_=0,S=0,R=0,b=0;c.sort(T3);for(let O=0,V=c.length;O<V;O++){const N=c[O],G=N.color,ie=N.intensity,F=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Rs?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=G.r*ie,f+=G.g*ie,h+=G.b*ie;else if(N.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(N.sh.coefficients[P],ie);b++}else if(N.isSunLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const U=N.shadow,J=n.get(N);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=J,i.sunShadowMap[m]=B;const q=U.getViewportCount();for(let Y=0;Y<q;Y++)i.sunShadowMatrix[y+Y]=U.getMatrix(Y),i.sunShadowCascade[y+Y]=U._cascadeData[Y];y+=q,m++}i.sun[p]=P,p++}else if(N.isDirectionalLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const U=N.shadow,J=n.get(N);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,i.directionalShadow[v]=J,i.directionalShadowMap[v]=B,i.directionalShadowMatrix[v]=N.shadow.matrix,w++}i.directional[v]=P,v++}else if(N.isSpotLight){const P=e.get(N);P.position.setFromMatrixPosition(N.matrixWorld),P.color.copy(G).multiplyScalar(ie),P.distance=F,P.coneCos=Math.cos(N.angle),P.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),P.decay=N.decay,i.spot[g]=P;const U=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,U.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[g]=U.matrix,N.castShadow){const J=n.get(N);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,i.spotShadow[g]=J,i.spotShadowMap[g]=B,_++}g++}else if(N.isRectAreaLight){const P=e.get(N);P.color.copy(G).multiplyScalar(ie),P.halfWidth.set(N.width*.5,0,0),P.halfHeight.set(0,N.height*.5,0),i.rectArea[M]=P,M++}else if(N.isPointLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),P.distance=N.distance,P.decay=N.decay,N.castShadow){const U=N.shadow,J=n.get(N);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,J.shadowCameraNear=U.camera.near,J.shadowCameraFar=U.camera.far,i.pointShadow[d]=J,i.pointShadowMap[d]=B,i.pointShadowMatrix[d]=N.shadow.matrix,E++}i.point[d]=P,d++}else if(N.isHemisphereLight){const P=e.get(N);P.skyColor.copy(N.color).multiplyScalar(ie),P.groundColor.copy(N.groundColor).multiplyScalar(ie),i.hemi[x]=P,x++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const D=i.hash;(D.sunLength!==p||D.directionalLength!==v||D.pointLength!==d||D.spotLength!==g||D.rectAreaLength!==M||D.hemiLength!==x||D.numSunShadows!==m||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=M,i.point.length=d,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,D.sunLength=p,D.directionalLength=v,D.pointLength=d,D.spotLength=g,D.rectAreaLength=M,D.hemiLength=x,D.numSunShadows=m,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=b,i.version=E3++)}function l(c,u){let f=0,h=0,p=0,m=0,y=0,v=0;const d=u.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){const x=c[g];if(x.isSunLight){const w=i.sun[f];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(d),f++}else if(x.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),h++}else if(x.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),m++}else if(x.isRectAreaLight){const w=i.rectArea[y];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Gg(t){const e=new A3(t),n=[],i=[],r=[];function s(f){u.camera=f,n.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):n.push(f)}function a(f){i.push(f)}function l(){e.setup(n),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(n,f)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function b3(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Gg(t),e.set(r,[a])):s>=o.length?(a=new Gg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const R3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C3=`uniform sampler2D shadow_pass;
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
}`,P3=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],L3=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Vg=new it,aa=new L,$h=new L;function I3(t,e,n){let i=new tl;const r=new Re,s=new Re,o=new Xt,a=new ux,l=new Xw,c={},u=n.maxTextureSize,f={[bs]:Bn,[Bn]:bs,[En]:En},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:R3,fragmentShader:C3}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new Mt;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Tt(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let d=this.type;this.render=function(E,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===N1&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uc);const R=t.getRenderTarget(),b=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Ms),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=d!==this.type;V&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=E.length;N<G;N++){const ie=E[N],F=ie.shadow;if(F===void 0){Je("WebGLShadowMap:",ie,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const B=F.getFrameExtents();r.multiply(B),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/B.x),r.x=s.x*B.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/B.y),r.y=s.y*B.y,F.mapSize.y=s.y));const P=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=P,F.map===null||V===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===va){if(ie.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new $n(r.x,r.y,{format:Rs,type:Yn,minFilter:On,magFilter:On,generateMipmaps:!1}),F.map.texture.name=ie.name+".shadowMap",F.map.depthTexture=new Uo(r.x,r.y,Ni),F.map.depthTexture.name=ie.name+".shadowMapDepth",F.map.depthTexture.format=Kr,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Tn,F.map.depthTexture.magFilter=Tn}else ie.isPointLight?(F.map=new gm(r.x),F.map.depthTexture=new nx(r.x,Yi)):(F.map=new $n(r.x,r.y),F.map.depthTexture=new Uo(r.x,r.y,Yi)),F.map.depthTexture.name=ie.name+".shadowMap",F.map.depthTexture.format=Kr,this.type===Uc?(F.map.depthTexture.compareFunction=P?W1:V1,F.map.depthTexture.minFilter=On,F.map.depthTexture.magFilter=On):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Tn,F.map.depthTexture.magFilter=Tn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const U=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();ie.isPointLight!==!0&&F.updateMatrices(ie,S);const J=F.camera.layers.mask&4294967294?F.camera.layers:S.layers;for(let q=0;q<U;q++){const Y=F.getCamera(q);if(ie.isPointLight){const k=F.camera,C=F.matrix,$=ie.distance||k.far;$!==k.far&&(k.far=$,k.updateProjectionMatrix()),aa.setFromMatrixPosition(ie.matrixWorld),k.position.copy(aa),$h.copy(k.position),$h.add(P3[q]),k.up.copy(L3[q]),k.lookAt($h),k.updateMatrixWorld(),C.makeTranslation(-aa.x,-aa.y,-aa.z),Vg.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Vg,k.coordinateSystem,k.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,q),t.clear();else{q===0&&(t.setRenderTarget(F.map),t.clear());const k=F.getViewport(q);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),O.viewport(o)}i=F.getFrustum(q),x(_,S,Y,ie,J,this.type)}F.isPointLightShadow!==!0&&this.type===va&&g(F,S),F.needsUpdate=!1}d=this.type,v.needsUpdate=!1,t.setRenderTarget(R,b,D)};function g(E,_){const S=e.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new $n(r.x,r.y,{format:Rs,type:Yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,S,h,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,S,p,y,null)}function M(E,_,S,R){let b=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)b=D;else if(b=S.isPointLight===!0?l:a,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=b.uuid,V=_.uuid;let N=c[O];N===void 0&&(N={},c[O]=N);let G=N[V];G===void 0&&(G=b.clone(),N[V]=G,_.addEventListener("dispose",w)),b=G}if(b.visible=_.visible,b.wireframe=_.wireframe,R===va?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:f[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=t.properties.get(b);O.light=S}return b}function x(E,_,S,R,b,D){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===va)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const N=e.update(E),G=E.material;if(Array.isArray(G)){const ie=N.groups;for(let F=0,B=ie.length;F<B;F++){const P=ie[F],U=G[P.materialIndex];if(U&&U.visible){const J=M(E,U,R,D);E.onBeforeShadow(t,E,_,S,N,J,P),t.renderBufferDirect(S,null,N,J,E,P),E.onAfterShadow(t,E,_,S,N,J,P)}}}else if(G.visible){const ie=M(E,G,R,D);E.onBeforeShadow(t,E,_,S,N,ie,null),t.renderBufferDirect(S,null,N,ie,E,null),E.onAfterShadow(t,E,_,S,N,ie,null)}}const V=E.children;for(let N=0,G=V.length;N<G;N++)x(V[N],_,S,R,b,D)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],b=E.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function N3(t,e){function n(){let z=!1;const le=new Xt;let ae=null;const Te=new Xt(0,0,0,0);return{setMask:function(ye){ae!==ye&&!z&&(t.colorMask(ye,ye,ye,ye),ae=ye)},setLocked:function(ye){z=ye},setClear:function(ye,H,Q,fe,K){K===!0&&(ye*=fe,H*=fe,Q*=fe),le.set(ye,H,Q,fe),Te.equals(le)===!1&&(t.clearColor(ye,H,Q,fe),Te.copy(le))},reset:function(){z=!1,ae=null,Te.set(-1,0,0,0)}}}function i(){let z=!1,le=!1,ae=null,Te=null,ye=null;return{setReversed:function(H){if(le!==H){const Q=e.get("EXT_clip_control");H?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),le=H;const fe=ye;ye=null,this.setClear(fe)}},getReversed:function(){return le},setTest:function(H){H?re(t.DEPTH_TEST):ge(t.DEPTH_TEST)},setMask:function(H){ae!==H&&!z&&(t.depthMask(H),ae=H)},setFunc:function(H){if(le&&(H=JS[H]),Te!==H){switch(H){case nd:t.depthFunc(t.NEVER);break;case id:t.depthFunc(t.ALWAYS);break;case rd:t.depthFunc(t.LESS);break;case Za:t.depthFunc(t.LEQUAL);break;case sd:t.depthFunc(t.EQUAL);break;case od:t.depthFunc(t.GEQUAL);break;case ad:t.depthFunc(t.GREATER);break;case ld:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Te=H}},setLocked:function(H){z=H},setClear:function(H){ye!==H&&(ye=H,le&&(H=1-H),t.clearDepth(H))},reset:function(){z=!1,ae=null,Te=null,ye=null,le=!1}}}function r(){let z=!1,le=null,ae=null,Te=null,ye=null,H=null,Q=null,fe=null,K=null;return{setTest:function(_e){z||(_e?re(t.STENCIL_TEST):ge(t.STENCIL_TEST))},setMask:function(_e){le!==_e&&!z&&(t.stencilMask(_e),le=_e)},setFunc:function(_e,Ue,xe){(ae!==_e||Te!==Ue||ye!==xe)&&(t.stencilFunc(_e,Ue,xe),ae=_e,Te=Ue,ye=xe)},setOp:function(_e,Ue,xe){(H!==_e||Q!==Ue||fe!==xe)&&(t.stencilOp(_e,Ue,xe),H=_e,Q=Ue,fe=xe)},setLocked:function(_e){z=_e},setClear:function(_e){K!==_e&&(t.clearStencil(_e),K=_e)},reset:function(){z=!1,le=null,ae=null,Te=null,ye=null,H=null,Q=null,fe=null,K=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let u={},f={},h={},p=new WeakMap,m=[],y=null,v=!1,d=null,g=null,M=null,x=null,w=null,E=null,_=null,S=new Ie(0,0,0),R=0,b=!1,D=null,O=null,V=null,N=null,G=null;const ie=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,B=0;const P=t.getParameter(t.VERSION);P.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(P)[1]),F=B>=1):P.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),F=B>=2);let U=null,J={};const q=t.getParameter(t.SCISSOR_BOX),Y=t.getParameter(t.VIEWPORT),k=new Xt().fromArray(q),C=new Xt().fromArray(Y);function $(z,le,ae,Te){const ye=new Uint8Array(4),H=t.createTexture();t.bindTexture(z,H),t.texParameteri(z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Q=0;Q<ae;Q++)z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY?t.texImage3D(le,0,t.RGBA,1,1,Te,0,t.RGBA,t.UNSIGNED_BYTE,ye):t.texImage2D(le+Q,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ye);return H}const Z={};Z[t.TEXTURE_2D]=$(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=$(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=$(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=$(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(t.DEPTH_TEST),o.setFunc(Za),Ye(!1),nt(H0),re(t.CULL_FACE),Ke(Ms);function re(z){u[z]!==!0&&(t.enable(z),u[z]=!0)}function ge(z){u[z]!==!1&&(t.disable(z),u[z]=!1)}function He(z,le){return h[z]!==le?(t.bindFramebuffer(z,le),h[z]=le,z===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=le),z===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=le),!0):!1}function me(z,le){let ae=m,Te=!1;if(z){ae=p.get(le),ae===void 0&&(ae=[],p.set(le,ae));const ye=z.textures;if(ae.length!==ye.length||ae[0]!==t.COLOR_ATTACHMENT0){for(let H=0,Q=ye.length;H<Q;H++)ae[H]=t.COLOR_ATTACHMENT0+H;ae.length=ye.length,Te=!0}}else ae[0]!==t.BACK&&(ae[0]=t.BACK,Te=!0);Te&&t.drawBuffers(ae)}function qe(z){return y!==z?(t.useProgram(z),y=z,!0):!1}const Ne={[eo]:t.FUNC_ADD,[xS]:t.FUNC_SUBTRACT,[MS]:t.FUNC_REVERSE_SUBTRACT};Ne[yS]=t.MIN,Ne[SS]=t.MAX;const Ve={[wS]:t.ZERO,[ES]:t.ONE,[TS]:t.SRC_COLOR,[D1]:t.SRC_ALPHA,[LS]:t.SRC_ALPHA_SATURATE,[CS]:t.DST_COLOR,[bS]:t.DST_ALPHA,[AS]:t.ONE_MINUS_SRC_COLOR,[U1]:t.ONE_MINUS_SRC_ALPHA,[PS]:t.ONE_MINUS_DST_COLOR,[RS]:t.ONE_MINUS_DST_ALPHA,[IS]:t.CONSTANT_COLOR,[NS]:t.ONE_MINUS_CONSTANT_COLOR,[DS]:t.CONSTANT_ALPHA,[US]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(z,le,ae,Te,ye,H,Q,fe,K,_e){if(z===Ms){v===!0&&(ge(t.BLEND),v=!1);return}if(v===!1&&(re(t.BLEND),v=!0),z!==_S){if(z!==d||_e!==b){if((g!==eo||w!==eo)&&(t.blendEquation(t.FUNC_ADD),g=eo,w=eo),_e)switch(z){case Pa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case fu:t.blendFunc(t.ONE,t.ONE);break;case G0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case V0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:xt("WebGLState: Invalid blending: ",z);break}else switch(z){case Pa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case fu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case G0:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case V0:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",z);break}M=null,x=null,E=null,_=null,S.set(0,0,0),R=0,d=z,b=_e}return}ye=ye||le,H=H||ae,Q=Q||Te,(le!==g||ye!==w)&&(t.blendEquationSeparate(Ne[le],Ne[ye]),g=le,w=ye),(ae!==M||Te!==x||H!==E||Q!==_)&&(t.blendFuncSeparate(Ve[ae],Ve[Te],Ve[H],Ve[Q]),M=ae,x=Te,E=H,_=Q),(fe.equals(S)===!1||K!==R)&&(t.blendColor(fe.r,fe.g,fe.b,K),S.copy(fe),R=K),d=z,b=!1}function tt(z,le){z.side===En?ge(t.CULL_FACE):re(t.CULL_FACE);let ae=z.side===Bn;le&&(ae=!ae),Ye(ae),z.blending===Pa&&z.transparent===!1?Ke(Ms):Ke(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Te=z.stencilWrite;a.setTest(Te),Te&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),yt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?re(t.SAMPLE_ALPHA_TO_COVERAGE):ge(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(z){D!==z&&(z?t.frontFace(t.CW):t.frontFace(t.CCW),D=z)}function nt(z){z!==gS?(re(t.CULL_FACE),z!==O&&(z===H0?t.cullFace(t.BACK):z===vS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ge(t.CULL_FACE),O=z}function Nt(z){z!==V&&(F&&t.lineWidth(z),V=z)}function yt(z,le,ae){z?(re(t.POLYGON_OFFSET_FILL),(N!==le||G!==ae)&&(N=le,G=ae,o.getReversed()&&(le=-le,ae=-ae),t.polygonOffset(le,ae))):ge(t.POLYGON_OFFSET_FILL)}function St(z){z?re(t.SCISSOR_TEST):ge(t.SCISSOR_TEST)}function Ht(z){z===void 0&&(z=t.TEXTURE0+ie-1),U!==z&&(t.activeTexture(z),U=z)}function Dt(z,le,ae){ae===void 0&&(U===null?ae=t.TEXTURE0+ie-1:ae=U);let Te=J[ae];Te===void 0&&(Te={type:void 0,texture:void 0},J[ae]=Te),(Te.type!==z||Te.texture!==le)&&(U!==ae&&(t.activeTexture(ae),U=ae),t.bindTexture(z,le||Z[z]),Te.type=z,Te.texture=le)}function X(){const z=J[U];z!==void 0&&z.type!==void 0&&(t.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Rt(){try{t.compressedTexImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function je(){try{t.compressedTexImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function rt(){try{t.texSubImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function we(){try{t.texSubImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function ct(){try{t.compressedTexSubImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function Pe(){try{t.compressedTexSubImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function We(){try{t.texStorage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function I(){try{t.texStorage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function T(){try{t.texImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function j(){try{t.texImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function de(z){return f[z]!==void 0?f[z]:t.getParameter(z)}function he(z,le){f[z]!==le&&(t.pixelStorei(z,le),f[z]=le)}function Me(z){k.equals(z)===!1&&(t.scissor(z.x,z.y,z.z,z.w),k.copy(z))}function Ee(z){C.equals(z)===!1&&(t.viewport(z.x,z.y,z.z,z.w),C.copy(z))}function ce(z,le){let ae=c.get(le);ae===void 0&&(ae=new WeakMap,c.set(le,ae));let Te=ae.get(z);Te===void 0&&(Te=t.getUniformBlockIndex(le,z.name),t.uniformBlockBinding(le,Te,Te),ae.set(z,Te))}function ue(z,le,ae){const ye=c.get(le).get(z);l[ye]!==ae&&(t.bindBufferBase(t.UNIFORM_BUFFER,ye,ae),l[ye]=ae)}function pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},f={},U=null,J={},h={},l={},p=new WeakMap,m=[],y=null,v=!1,d=null,g=null,M=null,x=null,w=null,E=null,_=null,S=new Ie(0,0,0),R=0,b=!1,D=null,O=null,V=null,N=null,G=null,k.set(0,0,t.canvas.width,t.canvas.height),C.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:ge,bindFramebuffer:He,drawBuffers:me,useProgram:qe,setBlending:Ke,setMaterial:tt,setFlipSided:Ye,setCullFace:nt,setLineWidth:Nt,setPolygonOffset:yt,setScissorTest:St,activeTexture:Ht,bindTexture:Dt,unbindTexture:X,compressedTexImage2D:Rt,compressedTexImage3D:je,texImage2D:T,texImage3D:j,pixelStorei:he,getParameter:de,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:We,texStorage3D:I,texSubImage2D:rt,texSubImage3D:we,compressedTexSubImage2D:ct,compressedTexSubImage3D:Pe,scissor:Me,viewport:Ee,reset:pe}}function D3(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,f=new Set;let h;const p=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,T){return v?new OffscreenCanvas(I,T):vu("canvas")}function g(I,T,j){let de=1;const he=We(I);if((he.width>j||he.height>j)&&(de=j/Math.max(he.width,he.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Me=Math.floor(de*he.width),Ee=Math.floor(de*he.height);h===void 0&&(h=d(Me,Ee));const ce=T?d(Me,Ee):h;return ce.width=Me,ce.height=Ee,ce.getContext("2d").drawImage(I,0,0,Me,Ee),Je("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Me+"x"+Ee+")."),ce}else return"data"in I&&Je("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function M(I){return I.generateMipmaps}function x(I){t.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(I,T,j,de,he,Me=!1){if(I!==null){if(t[I]!==void 0)return t[I];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ee;de&&(Ee=e.get("EXT_texture_norm16"),Ee||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=T;if(T===t.RED&&(j===t.FLOAT&&(ce=t.R32F),j===t.HALF_FLOAT&&(ce=t.R16F),j===t.UNSIGNED_BYTE&&(ce=t.R8),j===t.UNSIGNED_SHORT&&Ee&&(ce=Ee.R16_EXT),j===t.SHORT&&Ee&&(ce=Ee.R16_SNORM_EXT)),T===t.RED_INTEGER&&(j===t.UNSIGNED_BYTE&&(ce=t.R8UI),j===t.UNSIGNED_SHORT&&(ce=t.R16UI),j===t.UNSIGNED_INT&&(ce=t.R32UI),j===t.BYTE&&(ce=t.R8I),j===t.SHORT&&(ce=t.R16I),j===t.INT&&(ce=t.R32I)),T===t.RG&&(j===t.FLOAT&&(ce=t.RG32F),j===t.HALF_FLOAT&&(ce=t.RG16F),j===t.UNSIGNED_BYTE&&(ce=t.RG8),j===t.UNSIGNED_SHORT&&Ee&&(ce=Ee.RG16_EXT),j===t.SHORT&&Ee&&(ce=Ee.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(j===t.UNSIGNED_BYTE&&(ce=t.RG8UI),j===t.UNSIGNED_SHORT&&(ce=t.RG16UI),j===t.UNSIGNED_INT&&(ce=t.RG32UI),j===t.BYTE&&(ce=t.RG8I),j===t.SHORT&&(ce=t.RG16I),j===t.INT&&(ce=t.RG32I)),T===t.RGB_INTEGER&&(j===t.UNSIGNED_BYTE&&(ce=t.RGB8UI),j===t.UNSIGNED_SHORT&&(ce=t.RGB16UI),j===t.UNSIGNED_INT&&(ce=t.RGB32UI),j===t.BYTE&&(ce=t.RGB8I),j===t.SHORT&&(ce=t.RGB16I),j===t.INT&&(ce=t.RGB32I)),T===t.RGBA_INTEGER&&(j===t.UNSIGNED_BYTE&&(ce=t.RGBA8UI),j===t.UNSIGNED_SHORT&&(ce=t.RGBA16UI),j===t.UNSIGNED_INT&&(ce=t.RGBA32UI),j===t.BYTE&&(ce=t.RGBA8I),j===t.SHORT&&(ce=t.RGBA16I),j===t.INT&&(ce=t.RGBA32I)),T===t.RGB&&(j===t.UNSIGNED_SHORT&&Ee&&(ce=Ee.RGB16_EXT),j===t.SHORT&&Ee&&(ce=Ee.RGB16_SNORM_EXT),j===t.UNSIGNED_INT_5_9_9_9_REV&&(ce=t.RGB9_E5),j===t.UNSIGNED_INT_10F_11F_11F_REV&&(ce=t.R11F_G11F_B10F)),T===t.RGBA){const ue=Me?gu:ft.getTransfer(he);j===t.FLOAT&&(ce=t.RGBA32F),j===t.HALF_FLOAT&&(ce=t.RGBA16F),j===t.UNSIGNED_BYTE&&(ce=ue===wt?t.SRGB8_ALPHA8:t.RGBA8),j===t.UNSIGNED_SHORT&&Ee&&(ce=Ee.RGBA16_EXT),j===t.SHORT&&Ee&&(ce=Ee.RGBA16_SNORM_EXT),j===t.UNSIGNED_SHORT_4_4_4_4&&(ce=t.RGBA4),j===t.UNSIGNED_SHORT_5_5_5_1&&(ce=t.RGB5_A1)}return(ce===t.R16F||ce===t.R32F||ce===t.RG16F||ce===t.RG32F||ce===t.RGBA16F||ce===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(I,T){let j;return I?T===null||T===Yi||T===Io?j=t.DEPTH24_STENCIL8:T===Ni?j=t.DEPTH32F_STENCIL8:T===ja&&(j=t.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===Io?j=t.DEPTH_COMPONENT24:T===Ni?j=t.DEPTH_COMPONENT32F:T===ja&&(j=t.DEPTH_COMPONENT16),j}function S(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Tn&&I.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){const T=new WeakRef(I);i.get(I).__ref=T,m.add(T),y.register(I,T,T)}function b(I){const T=i.get(I).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function D(I){V(I.target)}function O(I){N(I.target)}function V(I){I.removeEventListener("dispose",D),b(I),ie(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function N(I){I.removeEventListener("dispose",O),b(I),B(I)}function G(){for(const I of m){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):V(T))}m.clear(),f.clear()}function ie(I){const T=i.get(I);if(T.__webglInit===void 0)return;const j=I.source,de=p.get(j);if(de){const he=de[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&F(I),Object.keys(de).length===0&&p.delete(j)}i.remove(I)}function F(I){const T=i.get(I);t.deleteTexture(T.__webglTexture);const j=I.source,de=p.get(j);delete de[T.__cacheKey],o.memory.textures--}function B(I){const T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const j=I.depthTexture;if(j&&j.renderTarget===I&&V(j),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let Me=0;Me<T.__webglFramebuffer[he].length;Me++)t.deleteFramebuffer(T.__webglFramebuffer[he][Me]);else t.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)t.deleteFramebuffer(T.__webglFramebuffer[he]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const de=I.textures;for(let he=0,Me=de.length;he<Me;he++){const Ee=i.get(de[he]);Ee.__webglTexture&&(t.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(de[he])}i.remove(I)}let P=0;function U(){P=0}function J(){return P}function q(I){P=I}function Y(){const I=P;return I>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),P+=1,I}function k(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function C(I,T){const j=i.get(I);if(I.isVideoTexture&&ct(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){const de=I.image;if(de===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(j,I,T);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,j.__webglTexture,t.TEXTURE0+T)}function $(I,T){const j=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){tt(j,I,T);return}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,j.__webglTexture,t.TEXTURE0+T)}function Z(I,T){const j=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){tt(j,I,T);return}n.bindTexture(t.TEXTURE_3D,j.__webglTexture,t.TEXTURE0+T)}function re(I,T){const j=i.get(I);if(I.version>0&&j.__version!==I.version){Ye(j,I,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture,t.TEXTURE0+T)}const ge={[Qa]:t.REPEAT,[or]:t.CLAMP_TO_EDGE,[cd]:t.MIRRORED_REPEAT},He={[Tn]:t.NEAREST,[kS]:t.NEAREST_MIPMAP_NEAREST,[Ol]:t.NEAREST_MIPMAP_LINEAR,[On]:t.LINEAR,[xh]:t.LINEAR_MIPMAP_NEAREST,[Fr]:t.LINEAR_MIPMAP_LINEAR},me={[GS]:t.NEVER,[X1]:t.ALWAYS,[VS]:t.LESS,[V1]:t.LEQUAL,[WS]:t.EQUAL,[W1]:t.GEQUAL,[XS]:t.GREATER,[qS]:t.NOTEQUAL};function qe(I,T){if(T.type===Ni&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===xh||T.magFilter===Ol||T.magFilter===Fr||T.minFilter===On||T.minFilter===xh||T.minFilter===Ol||T.minFilter===Fr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,ge[T.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,ge[T.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,ge[T.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,He[T.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,He[T.minFilter]),T.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==Ol&&T.minFilter!==Fr||T.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(I,T){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",D),R(T));const de=T.source;let he=p.get(de);he===void 0&&(he={},p.set(de,he));const Me=k(T);if(Me!==I.__cacheKey){he[Me]===void 0&&(he[Me]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,j=!0),he[Me].usedTimes++;const Ee=he[I.__cacheKey];Ee!==void 0&&(he[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&F(T)),I.__cacheKey=Me,I.__webglTexture=he[Me].texture}return j}function Ve(I,T,j){return Math.floor(Math.floor(I/j)/T)}function Ke(I,T,j,de){const Me=I.updateRanges;if(Me.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,j,de,T.data);else{Me.sort((z,le)=>z.start-le.start);let Ee=0;for(let z=1;z<Me.length;z++){const le=Me[Ee],ae=Me[z],Te=le.start+le.count,ye=Ve(ae.start,T.width,4),H=Ve(le.start,T.width,4);ae.start<=Te+1&&ye===H&&Ve(ae.start+ae.count-1,T.width,4)===ye?le.count=Math.max(le.count,ae.start+ae.count-le.start):(++Ee,Me[Ee]=ae)}Me.length=Ee+1;const ce=n.getParameter(t.UNPACK_ROW_LENGTH),ue=n.getParameter(t.UNPACK_SKIP_PIXELS),pe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let z=0,le=Me.length;z<le;z++){const ae=Me[z],Te=Math.floor(ae.start/4),ye=Math.ceil(ae.count/4),H=Te%T.width,Q=Math.floor(Te/T.width),fe=ye,K=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,H),n.pixelStorei(t.UNPACK_SKIP_ROWS,Q),n.texSubImage2D(t.TEXTURE_2D,0,H,Q,fe,K,j,de,T.data)}I.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ce),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ue),n.pixelStorei(t.UNPACK_SKIP_ROWS,pe)}}function tt(I,T,j){let de=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=t.TEXTURE_3D);const he=Ne(I,T),Me=T.source;n.bindTexture(de,I.__webglTexture,t.TEXTURE0+j);const Ee=i.get(Me);if(Me.version!==Ee.__version||he===!0){if(n.activeTexture(t.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const K=ft.getPrimaries(ft.workingColorSpace),_e=T.colorSpace===Nr?null:ft.getPrimaries(T.colorSpace),Ue=T.colorSpace===Nr||K===_e?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ue=g(T.image,!1,r.maxTextureSize);ue=Pe(T,ue);const pe=s.convert(T.format,T.colorSpace),z=s.convert(T.type);let le=E(T.internalFormat,pe,z,T.normalized,T.colorSpace,T.isVideoTexture);qe(de,T);let ae;const Te=T.mipmaps,ye=T.isVideoTexture!==!0,H=Ee.__version===void 0||he===!0,Q=Me.dataReady,fe=S(T,ue);if(T.isDepthTexture)le=_(T.format===Or,T.type),H&&(ye?n.texStorage2D(t.TEXTURE_2D,1,le,ue.width,ue.height):n.texImage2D(t.TEXTURE_2D,0,le,ue.width,ue.height,0,pe,z,null));else if(T.isDataTexture)if(Te.length>0){ye&&H&&n.texStorage2D(t.TEXTURE_2D,fe,le,Te[0].width,Te[0].height);for(let K=0,_e=Te.length;K<_e;K++)ae=Te[K],ye?Q&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,ae.width,ae.height,pe,z,ae.data):n.texImage2D(t.TEXTURE_2D,K,le,ae.width,ae.height,0,pe,z,ae.data);T.generateMipmaps=!1}else ye?(H&&n.texStorage2D(t.TEXTURE_2D,fe,le,ue.width,ue.height),Q&&Ke(T,ue,pe,z)):n.texImage2D(t.TEXTURE_2D,0,le,ue.width,ue.height,0,pe,z,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&H&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,le,Te[0].width,Te[0].height,ue.depth);for(let K=0,_e=Te.length;K<_e;K++)if(ae=Te[K],T.format!==Di)if(pe!==null)if(ye){if(Q)if(T.layerUpdates.size>0){const Ue=Sg(ae.width,ae.height,T.format,T.type);for(const xe of T.layerUpdates){const et=ae.data.subarray(xe*Ue/ae.data.BYTES_PER_ELEMENT,(xe+1)*Ue/ae.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,xe,ae.width,ae.height,1,pe,et)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,ae.width,ae.height,ue.depth,pe,ae.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,K,le,ae.width,ae.height,ue.depth,0,ae.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Q&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,ae.width,ae.height,ue.depth,pe,z,ae.data):n.texImage3D(t.TEXTURE_2D_ARRAY,K,le,ae.width,ae.height,ue.depth,0,pe,z,ae.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&H&&n.texStorage2D(t.TEXTURE_2D,fe,le,Te[0].width,Te[0].height);for(let K=0,_e=Te.length;K<_e;K++)ae=Te[K],T.format!==Di?pe!==null?ye?Q&&n.compressedTexSubImage2D(t.TEXTURE_2D,K,0,0,ae.width,ae.height,pe,ae.data):n.compressedTexImage2D(t.TEXTURE_2D,K,le,ae.width,ae.height,0,ae.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Q&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,ae.width,ae.height,pe,z,ae.data):n.texImage2D(t.TEXTURE_2D,K,le,ae.width,ae.height,0,pe,z,ae.data)}else if(T.isDataArrayTexture)if(ye){if(H&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,le,ue.width,ue.height,ue.depth),Q)if(T.layerUpdates.size>0){const K=Sg(ue.width,ue.height,T.format,T.type);for(const _e of T.layerUpdates){const Ue=ue.data.subarray(_e*K/ue.data.BYTES_PER_ELEMENT,(_e+1)*K/ue.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,_e,ue.width,ue.height,1,pe,z,Ue)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,pe,z,ue.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,le,ue.width,ue.height,ue.depth,0,pe,z,ue.data);else if(T.isData3DTexture)ye?(H&&n.texStorage3D(t.TEXTURE_3D,fe,le,ue.width,ue.height,ue.depth),Q&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,pe,z,ue.data)):n.texImage3D(t.TEXTURE_3D,0,le,ue.width,ue.height,ue.depth,0,pe,z,ue.data);else if(T.isFramebufferTexture){if(H)if(ye)n.texStorage2D(t.TEXTURE_2D,fe,le,ue.width,ue.height);else{let K=ue.width,_e=ue.height;for(let Ue=0;Ue<fe;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,le,K,_e,0,pe,z,null),K>>=1,_e>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const K=t.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),ue.parentNode!==K){K.appendChild(ue),f.add(T),K.onpaint=_e=>{const Ue=_e.changedElements;for(const xe of f)Ue.includes(xe.image)&&(xe.needsUpdate=!0)},K.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ue);else{const Ue=t.RGBA,xe=t.RGBA,et=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ue,xe,et,ue)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Te.length>0){if(ye&&H){const K=We(Te[0]);n.texStorage2D(t.TEXTURE_2D,fe,le,K.width,K.height)}for(let K=0,_e=Te.length;K<_e;K++)ae=Te[K],ye?Q&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,pe,z,ae):n.texImage2D(t.TEXTURE_2D,K,le,pe,z,ae);T.generateMipmaps=!1}else if(ye){if(H){const K=We(ue);n.texStorage2D(t.TEXTURE_2D,fe,le,K.width,K.height)}Q&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,z,ue)}else n.texImage2D(t.TEXTURE_2D,0,le,pe,z,ue);M(T)&&T.mipmapsAutoUpdate===!0&&x(de),Ee.__version=Me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ye(I,T,j){if(T.image.length!==6)return;const de=Ne(I,T),he=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+j);const Me=i.get(he);if(he.version!==Me.__version||de===!0){n.activeTexture(t.TEXTURE0+j);const Ee=ft.getPrimaries(ft.workingColorSpace),ce=T.colorSpace===Nr?null:ft.getPrimaries(T.colorSpace),ue=T.colorSpace===Nr||Ee===ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,le=[];for(let xe=0;xe<6;xe++)!pe&&!z?le[xe]=g(T.image[xe],!0,r.maxCubemapSize):le[xe]=z?T.image[xe].image:T.image[xe],le[xe]=Pe(T,le[xe]);const ae=le[0],Te=s.convert(T.format,T.colorSpace),ye=s.convert(T.type);let H=E(T.internalFormat,Te,ye,T.normalized,T.colorSpace);const Q=T.isVideoTexture!==!0,fe=Me.__version===void 0||de===!0,K=he.dataReady;let _e=S(T,ae);qe(t.TEXTURE_CUBE_MAP,T);let Ue;if(T.isDepthTexture){if(H=_(T.format===Or,T.type),fe)if(Q)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,H,ae.width,ae.height);else for(let xe=0;xe<6;xe++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,ae.width,ae.height,0,Te,ye,null)}else if(pe){Q&&fe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,_e,H,ae.width,ae.height);for(let xe=0;xe<6;xe++){Ue=le[xe].mipmaps;for(let et=0;et<Ue.length;et++){const Ct=Ue[et];T.format!==Di?Te!==null?Q?K&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et,0,0,Ct.width,Ct.height,Te,Ct.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et,H,Ct.width,Ct.height,0,Ct.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et,0,0,Ct.width,Ct.height,Te,ye,Ct.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et,H,Ct.width,Ct.height,0,Te,ye,Ct.data)}}}else{if(Ue=T.mipmaps,Q&&fe){Ue.length>0&&_e++;const xe=We(le[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,_e,H,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(z){Q?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,le[xe].width,le[xe].height,Te,ye,le[xe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,le[xe].width,le[xe].height,0,Te,ye,le[xe].data);for(let et=0;et<Ue.length;et++){const Ot=Ue[et].image[xe].image;Q?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et+1,0,0,Ot.width,Ot.height,Te,ye,Ot.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et+1,H,Ot.width,Ot.height,0,Te,ye,Ot.data)}}else{Q?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Te,ye,le[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,Te,ye,le[xe]);for(let et=0;et<Ue.length;et++){const Ct=Ue[et];Q?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et+1,0,0,Te,ye,Ct.image[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,et+1,H,Te,ye,Ct.image[xe])}}}M(T)&&T.mipmapsAutoUpdate===!0&&x(t.TEXTURE_CUBE_MAP),Me.__version=he.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function nt(I,T,j,de,he,Me){const Ee=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),ue=E(j.internalFormat,Ee,ce,j.normalized,j.colorSpace),pe=i.get(T),z=i.get(j);if(z.__renderTarget=T,!pe.__hasExternalTextures){const le=Math.max(1,T.width>>Me),ae=Math.max(1,T.height>>Me);he===t.TEXTURE_3D||he===t.TEXTURE_2D_ARRAY?n.texImage3D(he,Me,ue,le,ae,T.depth,0,Ee,ce,null):n.texImage2D(he,Me,ue,le,ae,0,Ee,ce,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),we(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,he,z.__webglTexture,0,rt(T)):(he===t.TEXTURE_2D||he>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,de,he,z.__webglTexture,Me),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Nt(I,T,j){if(t.bindRenderbuffer(t.RENDERBUFFER,I),T.depthBuffer){const de=T.depthTexture,he=de&&de.isDepthTexture?de.type:null,Me=_(T.stencilBuffer,he),Ee=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;we(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,rt(T),Me,T.width,T.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,rt(T),Me,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Me,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,I)}else{const de=T.textures;for(let he=0;he<de.length;he++){const Me=de[he],Ee=s.convert(Me.format,Me.colorSpace),ce=s.convert(Me.type),ue=E(Me.internalFormat,Ee,ce,Me.normalized,Me.colorSpace);we(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,rt(T),ue,T.width,T.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,rt(T),ue,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ue,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function yt(I,T,j){const de=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(T.depthTexture);he.__renderTarget=T;const Me=de?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),de?re(T.depthTexture,0):C(T.depthTexture,0);const Ee=he.__webglTexture,ce=rt(T),ue=de?t.TEXTURE_CUBE_MAP_POSITIVE_X+j:t.TEXTURE_2D,pe=T.depthTexture.format===Or?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Kr)we(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,ue,Ee,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,pe,ue,Ee,0);else if(T.depthTexture.format===Or)we(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,ue,Ee,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,pe,ue,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(I){const T=i.get(I),j=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const de=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",he)};de.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=de}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let de=0;de<6;de++)yt(T.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?yt(T.__webglFramebuffer[0],I,0):yt(T.__webglFramebuffer,I,0);else if(j){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=t.createRenderbuffer(),Nt(T.__webglDepthbuffer[de],I,!1);else{const he=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[de];t.bindRenderbuffer(t.RENDERBUFFER,Me),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,Me)}}else if(I.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Nt(T.__webglDepthbuffer,I,!1);else{const he=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Me),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,Me)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ht(I,T,j){const de=i.get(I);T!==void 0&&nt(de.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),j!==void 0&&St(I)}function Dt(I){const T=I.texture,j=i.get(I),de=i.get(T);I.addEventListener("dispose",O),R(I);const he=I.textures,Me=I.isWebGLCubeRenderTarget===!0,Ee=he.length>1;if(Ee||(de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture()),de.__version=T.version,o.memory.textures++),Me){j.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0){j.__webglFramebuffer[ce]=[];for(let ue=0;ue<T.mipmaps.length;ue++)j.__webglFramebuffer[ce][ue]=t.createFramebuffer()}else j.__webglFramebuffer[ce]=t.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let ce=0;ce<T.mipmaps.length;ce++)j.__webglFramebuffer[ce]=t.createFramebuffer()}else j.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let ce=0,ue=he.length;ce<ue;ce++){const pe=i.get(he[ce]);pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture(),o.memory.textures++)}if(I.samples>0&&we(I)===!1){j.__webglMultisampledFramebuffer=t.createFramebuffer(),j.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ce=0;ce<he.length;ce++){const ue=he[ce];j.__webglColorRenderbuffer[ce]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,j.__webglColorRenderbuffer[ce]);const pe=s.convert(ue.format,ue.colorSpace),z=s.convert(ue.type),le=E(ue.internalFormat,pe,z,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),ae=rt(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,le,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,j.__webglColorRenderbuffer[ce])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=t.createRenderbuffer(),Nt(j.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Me){n.bindTexture(t.TEXTURE_CUBE_MAP,de.__webglTexture),qe(t.TEXTURE_CUBE_MAP,T);for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)nt(j.__webglFramebuffer[ce][ue],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else nt(j.__webglFramebuffer[ce],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);M(T)?x(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(Ee){for(let ce=0,ue=he.length;ce<ue;ce++){const pe=he[ce],z=i.get(pe);let le=t.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(le,z.__webglTexture),qe(le,pe),nt(j.__webglFramebuffer,I,pe,t.COLOR_ATTACHMENT0+ce,le,0),M(pe)&&x(le)}n.unbindTexture()}else{let ce=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ce,de.__webglTexture),qe(ce,T),T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)nt(j.__webglFramebuffer[ue],I,T,t.COLOR_ATTACHMENT0,ce,ue);else nt(j.__webglFramebuffer,I,T,t.COLOR_ATTACHMENT0,ce,0);M(T)?x(ce):T.mipmaps.length>0&&t.texParameteri(ce,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}I.depthBuffer&&St(I)}function X(I){const T=I.textures;for(let j=0,de=T.length;j<de;j++){const he=T[j];if(M(he)&&he.mipmapsAutoUpdate===!0){const Me=w(I),Ee=i.get(he).__webglTexture;n.bindTexture(Me,Ee),x(Me),n.unbindTexture()}}}const Rt=[];function je(I){if(I.samples>0){if(we(I)===!1){const T=I.textures,j=I.width,de=I.height;let he=t.COLOR_BUFFER_BIT;const Me=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=i.get(I),ce=T.length>1;if(ce)for(let pe=0;pe<T.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=t.STENCIL_BUFFER_BIT)),ce){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[pe]);const z=i.get(T[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,z,0)}t.blitFramebuffer(0,0,j,de,0,0,j,de,he,t.NEAREST),l===!0&&(Rt.length=0,Rt.push(t.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Rt.push(Me),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Rt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<T.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[pe]);const z=i.get(T[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,z,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const T=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function rt(I){return Math.min(r.maxSamples,I.samples)}function we(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(I){const T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Pe(I,T){const j=I.colorSpace,de=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==mu&&j!==Nr&&(ft.getTransfer(j)===wt?(de!==Di||he!==ti)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",j)),T}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=U,this.getTextureUnits=J,this.setTextureUnits=q,this.setTexture2D=C,this.setTexture2DArray=$,this.setTexture3D=Z,this.setTextureCube=re,this.rebindTextures=Ht,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=we,this.dispose=G}function U3(t,e){function n(i,r=Nr){let s;const o=ft.getTransfer(r);if(i===ti)return t.UNSIGNED_BYTE;if(i===Jp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Qp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===B1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===z1)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===O1)return t.BYTE;if(i===k1)return t.SHORT;if(i===ja)return t.UNSIGNED_SHORT;if(i===Zp)return t.INT;if(i===Yi)return t.UNSIGNED_INT;if(i===Ni)return t.FLOAT;if(i===Yn)return t.HALF_FLOAT;if(i===H1)return t.ALPHA;if(i===G1)return t.RGB;if(i===Di)return t.RGBA;if(i===Kr)return t.DEPTH_COMPONENT;if(i===Or)return t.DEPTH_STENCIL;if(i===jp)return t.RED;if(i===em)return t.RED_INTEGER;if(i===Rs)return t.RG;if(i===tm)return t.RG_INTEGER;if(i===nm)return t.RGBA_INTEGER;if(i===Fc||i===Oc||i===kc||i===Bc)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ud||i===hd||i===fd||i===dd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pd||i===md||i===gd||i===vd||i===_d||i===du||i===xd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pd||i===md)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vd)return s.COMPRESSED_R11_EAC;if(i===_d)return s.COMPRESSED_SIGNED_R11_EAC;if(i===du)return s.COMPRESSED_RG11_EAC;if(i===xd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Md||i===yd||i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Nd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Md)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ed)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Td)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ad)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ld)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Id)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nd)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dd||i===Ud||i===Fd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Dd)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ud)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===kd||i===pu||i===Bd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Od)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Io?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const F3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O3=`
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

}`;class k3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new ix(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new gn({vertexShader:F3,fragmentShader:O3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Tt(new Ds(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B3 extends Is{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,m=null;const y=typeof XRWebGLBinding<"u",v=new k3,d={},g=n.getContextAttributes();let M=null,x=null;const w=[],E=[],_=new Re;let S=null,R=null;const b=new ui;b.viewport=new Xt;const D=new ui;D.viewport=new Xt;const O=[b,D],V=new Kw;let N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let C=w[k];return C===void 0&&(C=new Rh,w[k]=C),C.getTargetRaySpace()},this.getControllerGrip=function(k){let C=w[k];return C===void 0&&(C=new Rh,w[k]=C),C.getGripSpace()},this.getHand=function(k){let C=w[k];return C===void 0&&(C=new Rh,w[k]=C),C.getHandSpace()};function ie(k){const C=E.indexOf(k.inputSource);if(C===-1)return;const $=w[C];$!==void 0&&($.update(k.inputSource,k.frame,c||o),$.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){r.removeEventListener("select",ie),r.removeEventListener("selectstart",ie),r.removeEventListener("selectend",ie),r.removeEventListener("squeeze",ie),r.removeEventListener("squeezestart",ie),r.removeEventListener("squeezeend",ie),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",B);for(let k=0;k<w.length;k++){const C=E[k];C!==null&&(E[k]=null,w[k].disconnect(C))}N=null,G=null,v.reset();for(const k in d)delete d[k];if(e.setRenderTarget(M),p=null,h=null,f=null,r=null,x=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){const k=R.camera;k.fov=R.fov,k.zoom=R.zoom,k.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",ie),r.addEventListener("selectstart",ie),r.addEventListener("selectend",ie),r.addEventListener("squeeze",ie),r.addEventListener("squeezestart",ie),r.addEventListener("squeezeend",ie),r.addEventListener("end",F),r.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Z=null,re=null;g.depth&&(re=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,$=g.stencil?Or:Kr,Z=g.stencil?Io:Yi);const ge={colorFormat:n.RGBA8,depthFormat:re,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ge),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new $n(h.textureWidth,h.textureHeight,{format:Di,type:ti,depthTexture:new Uo(h.textureWidth,h.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new $n(p.framebufferWidth,p.framebufferHeight,{format:Di,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Y.setContext(r),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(k){for(let C=0;C<k.removed.length;C++){const $=k.removed[C],Z=E.indexOf($);Z>=0&&(E[Z]=null,w[Z].disconnect($))}for(let C=0;C<k.added.length;C++){const $=k.added[C];let Z=E.indexOf($);if(Z===-1){for(let ge=0;ge<w.length;ge++)if(ge>=E.length){E.push($),Z=ge;break}else if(E[ge]===null){E[ge]=$,Z=ge;break}if(Z===-1)break}const re=w[Z];re&&re.connect($)}}function P(k,C){C===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(C.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let C=k.near,$=k.far;v.texture!==null&&(v.depthNear>0&&(C=v.depthNear),v.depthFar>0&&($=v.depthFar)),V.near=D.near=b.near=C,V.far=D.far=b.far=$,(N!==V.near||G!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,G=V.far),V.layers.mask=k.layers.mask|6,b.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;const Z=k.parent,re=V.cameras;P(V,Z);for(let ge=0;ge<re.length;ge++)P(re[ge],Z);V.projectionMatrix.copy(b.projectionMatrix),V.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&k.isPerspectiveCamera&&(R={camera:k,fov:k.fov,zoom:k.zoom}),U(k,V,Z)};function U(k,C,$){$===null?k.matrix.copy(C.matrixWorld):(k.matrix.copy($.matrixWorld),k.matrix.invert(),k.matrix.multiply(C.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=zd*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(k){return d[k]};let J=null;function q(k,C){if(u=C.getViewerPose(c||o),m=C,u!==null){const $=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Z=!1;$.length!==V.cameras.length&&(V.cameras.length=0,Z=!0);for(let me=0;me<$.length;me++){const qe=$[me];let Ne=null;if(p!==null)Ne=p.getViewport(qe);else{const Ke=f.getViewSubImage(h,qe);Ne=Ke.viewport,me===0&&(e.setRenderTargetTextures(x,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(x))}let Ve=O[me];Ve===void 0&&(Ve=new ui,Ve.layers.enable(me),Ve.viewport=new Xt,O[me]=Ve),Ve.matrix.fromArray(qe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(qe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),me===0&&(V.matrix.copy(Ve.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Z===!0&&V.cameras.push(Ve)}const re=r.enabledFeatures;if(re&&re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();const me=f.getDepthInformation($[0]);me&&me.isValid&&me.texture&&v.init(me,r.renderState)}if(re&&re.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let me=0;me<$.length;me++){const qe=$[me].camera;if(qe){let Ne=d[qe];Ne||(Ne=new ix,d[qe]=Ne);const Ve=f.getCameraImage(qe);Ne.sourceTexture=Ve}}}}for(let $=0;$<w.length;$++){const Z=E[$],re=w[$];Z!==null&&re!==void 0&&re.update(Z,C,c||o)}J&&J(k,C),C.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:C}),m=null}const Y=new px;Y.setAnimationLoop(q),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}}const z3=new it,Ex=new Qe;Ex.set(-1,0,0,0,1,0,0,0,1);function H3(t,e){function n(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,ax(t)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,M,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),h(v,d),d.isMeshPhysicalMaterial&&p(v,d,x)):d.isMeshMatcapMaterial?(s(v,d),m(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),y(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,M):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,n(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Bn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,n(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Bn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,n(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,n(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),M=g.envMap,x=g.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(z3.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Ex),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,M){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=M*.5,d.map&&(v.map.value=d.map,n(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function y(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function G3(t,e,n,i){let r={},s={};function o(g,M){const x=M.program;i.uniformBlockBinding(g,x,r[g.id])}function a(g,M){let x=r[g.id];x===void 0&&(m(g),x=l(g),r[g.id]=x,g.addEventListener("dispose",v));const w=M.program;i.updateUBOMapping(g,w);const E=e.render.frame;s[g.id]!==E&&(c(g),s[g.id]=E)}function l(g){const M=t.createBuffer(),x=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,x,w),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(g){const M=r[g.id],x=g.uniforms,w=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let E=0,_=x.length;E<_;E++){const S=x[E];if(Array.isArray(S))for(let R=0,b=S.length;R<b;R++)u(S[R],E,R,w);else u(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(g,M,x,w){if(h(g,M,x,w)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const b=_[R],D=y(b,!0);f(b,g.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,g.__data)}}function f(g,M,x){typeof g=="number"||typeof g=="boolean"?M[x]=g:g.isMatrix3?(M[x]=g.elements[0],M[x+1]=g.elements[1],M[x+2]=g.elements[2],M[x+3]=0,M[x+4]=g.elements[3],M[x+5]=g.elements[4],M[x+6]=g.elements[5],M[x+7]=0,M[x+8]=g.elements[6],M[x+9]=g.elements[7],M[x+10]=g.elements[8],M[x+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-x),x):g.toArray(M,x)}function h(g,M,x,w){const E=g.value,_=M+"_"+x;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let R=!1;for(let b=0;b<E.length;b++)p(E[b],S,b)===!0&&(R=!0);return R}return p(E,w,_)}function p(g,M,x){if(M[x]===void 0)return typeof g=="number"||typeof g=="boolean"?M[x]=g:ArrayBuffer.isView(g)?M[x]=g.slice():M[x]=g.clone(),!0;{const w=M[x];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return M[x]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function m(g){const M=g.uniforms;let x=0;const w=16;for(let _=0,S=M.length;_<S;_++){const R=Array.isArray(M[_])?M[_]:[M[_]];for(let b=0,D=R.length;b<D;b++){const O=R[b],V=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(M[_])||Array.isArray(O.value);let G=x;for(let F=0,B=V.length;F<B;F++){const P=V[F],U=y(P,N),J=x%w,q=J%U.boundary,Y=J+q;x+=q,Y!==0&&w-Y<U.storage&&(x+=w-Y),F===0&&(G=x),x+=U.storage}const ie=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new ie((x-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}const E=x%w;return E>0&&(x+=w-E),g.__size=x,g.__cache={},this}function y(g,M){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=16,x.storage=48):g.isMatrix4?(x.boundary=16,x.storage=64):g.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(g){const M=g.target;M.removeEventListener("dispose",v),t.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const V3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function W3(){return Hi===null&&(Hi=new am(V3,16,16,Rs,Yn),Hi.name="DFG_LUT",Hi.minFilter=On,Hi.magFilter=On,Hi.wrapS=or,Hi.wrapT=or,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class X3{constructor(e={}){const{canvas:n=KS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=ti}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const y=p,v=new Set([nm,tm,em]),d=new Set([ti,Yi,ja,Io,Jp,Qp]),g=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let D=!1,O=null,V=null,N=null,G=null;this._outputColorSpace=Qn;let ie=0,F=0,B=null,P=-1,U=null;const J=new Xt,q=new Xt;let Y=null;const k=new Ie(0);let C=0,$=n.width,Z=n.height,re=1,ge=null,He=null;const me=new Xt(0,0,$,Z),qe=new Xt(0,0,$,Z);let Ne=!1;const Ve=new tl,Ke=new lm;let tt=!1,Ye=!1;const nt=new it,Nt=new L,yt=new Xt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function Dt(){return B===null?re:1}let X=i;function Rt(A,W){return n.getContext(A,W)}let je,rt,we,ct,Pe,We,I,T,j,de,he,Me,Ee,ce,ue,pe,z,le,ae,Te,ye,H,Q;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Vp}`),n.addEventListener("webglcontextlost",_e,!1),n.addEventListener("webglcontextrestored",Ue,!1),n.addEventListener("webglcontextcreationerror",xe,!1),X===null){const W="webgl2";if(X=Rt(W,A),X===null)throw Rt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(A){throw n.removeEventListener("webglcontextlost",_e,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),xt("WebGLRenderer: "+A.message),A}function fe(){je=new $T(X),je.init(),ye=new U3(X,je),rt=new OT(X,je,e,ye),we=new N3(X,je),rt.reversedDepthBuffer&&h&&we.buffers.depth.setReversed(!0),V=X.createFramebuffer(),N=X.createFramebuffer(),G=X.createFramebuffer(),ct=new JT(X),Pe=new x3,We=new D3(X,je,we,Pe,rt,ye,ct),I=new YT(b),T=new jw(X),H=new UT(X,T),j=new KT(X,T,ct,H),de=new jT(X,j,T,H,ct),le=new QT(X,rt,We),ue=new kT(Pe),he=new _3(b,I,je,rt,H,ue),Me=new H3(b,Pe),Ee=new y3,ce=new b3(je),z=new DT(b,I,we,de,m,l),pe=new I3(b,de,rt),Q=new G3(X,ct,rt,we),ae=new FT(X,je,ct),Te=new ZT(X,je,ct),ct.programs=he.programs,b.capabilities=rt,b.extensions=je,b.properties=Pe,b.renderLists=Ee,b.shadowMap=pe,b.state=we,b.info=ct}y!==ti&&(R=new tA(y,n.width,n.height,a,r,s));const K=new B3(b,X);this.xr=K,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(A){A!==void 0&&(re=A,this.setSize($,Z,!1))},this.getSize=function(A){return A.set($,Z)},this.setSize=function(A,W,oe=!0){if(K.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,Z=W,n.width=Math.floor(A*re),n.height=Math.floor(W*re),oe===!0&&(n.style.width=A+"px",n.style.height=W+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set($*re,Z*re).floor()},this.setDrawingBufferSize=function(A,W,oe){$=A,Z=W,re=oe,n.width=Math.floor(A*oe),n.height=Math.floor(W*oe),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(y===ti){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(me)},this.setViewport=function(A,W,oe,ee){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,W,oe,ee),we.viewport(J.copy(me).multiplyScalar(Dt()).round())},this.getScissor=function(A){return A.copy(qe)},this.setScissor=function(A,W,oe,ee){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,W,oe,ee),we.scissor(q.copy(qe).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(A){we.setScissorTest(Ne=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){He=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,oe=!0){let ee=0;if(A){let te=!1;if(B!==null){const Ae=B.texture.format;te=v.has(Ae)}if(te){const Ae=B.texture.type,Oe=d.has(Ae),ne=z.getClearColor(),ve=z.getClearAlpha(),Fe=ne.r,Ze=ne.g,ut=ne.b;Oe?(g[0]=Fe,g[1]=Ze,g[2]=ut,g[3]=ve,X.clearBufferuiv(X.COLOR,0,g)):(M[0]=Fe,M[1]=Ze,M[2]=ut,M[3]=ve,X.clearBufferiv(X.COLOR,0,M))}else ee|=X.COLOR_BUFFER_BIT}W&&(ee|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ee|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&X.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){n.removeEventListener("webglcontextlost",_e,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),z.dispose(),Ee.dispose(),ce.dispose(),We.dispose(),Pe.dispose(),I.dispose(),de.dispose(),j.dispose(),H.dispose(),Q.dispose(),he.dispose(),K.dispose(),K.removeEventListener("sessionstart",ot),K.removeEventListener("sessionend",dt),pt.stop()};function _e(A){A.preventDefault(),q0("WebGLRenderer: Context Lost."),D=!0}function Ue(){q0("WebGLRenderer: Context Restored."),D=!1;const A=ct.autoReset,W=pe.enabled,oe=pe.autoUpdate,ee=pe.needsUpdate,te=pe.type;fe(),ct.autoReset=A,pe.enabled=W,pe.autoUpdate=oe,pe.needsUpdate=ee,pe.type=te}function xe(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const W=A.target;W.removeEventListener("dispose",et),Ct(W)}function Ct(A){Ot(A),Pe.remove(A)}function Ot(A){const W=Pe.get(A).programs;W!==void 0&&(W.forEach(function(oe){he.releaseProgram(oe)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,oe,ee,te,Ae){W===null&&(W=St);const Oe=te.isMesh&&te.matrixWorld.determinantAffine()<0,ne=Xo(A,W,oe,ee,te);we.setMaterial(ee,Oe);let ve=oe.index,Fe=1;if(ee.wireframe===!0){if(ve=j.getWireframeAttribute(oe),ve===void 0)return;Fe=2}const Ze=oe.drawRange,ut=oe.attributes.position;let Be=Ze.start*Fe,ht=(Ze.start+Ze.count)*Fe;Ae!==null&&(Be=Math.max(Be,Ae.start*Fe),ht=Math.min(ht,(Ae.start+Ae.count)*Fe)),ve!==null?(Be=Math.max(Be,0),ht=Math.min(ht,ve.count)):ut!=null&&(Be=Math.max(Be,0),ht=Math.min(ht,ut.count));const sn=ht-Be;if(sn<0||sn===1/0)return;H.setup(te,ee,ne,oe,ve);let Ut,Lt=ae;if(ve!==null&&(Ut=T.get(ve),Lt=Te,Lt.setIndex(Ut)),te.isMesh)ee.wireframe===!0?(we.setLineWidth(ee.wireframeLinewidth*Dt()),Lt.setMode(X.LINES)):Lt.setMode(X.TRIANGLES);else if(te.isLine){let Cn=ee.linewidth;Cn===void 0&&(Cn=1),we.setLineWidth(Cn*Dt()),te.isLineSegments?Lt.setMode(X.LINES):te.isLineLoop?Lt.setMode(X.LINE_LOOP):Lt.setMode(X.LINE_STRIP)}else te.isPoints?Lt.setMode(X.POINTS):te.isSprite&&Lt.setMode(X.TRIANGLES);if(te.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Lt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Cn=te._multiDrawStarts,ze=te._multiDrawCounts,Gn=te._multiDrawCount,_t=ve?T.get(ve).bytesPerElement:1,ns=Pe.get(ee).currentProgram.getUniforms();for(let Pn=0;Pn<Gn;Pn++)ns.setValue(X,"_gl_DrawID",Pn),Lt.render(Cn[Pn]/_t,ze[Pn])}else if(te.isInstancedMesh)Lt.renderInstances(Be,sn,te.count);else if(oe.isInstancedBufferGeometry){const Cn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ze=Math.min(oe.instanceCount,Cn);Lt.renderInstances(Be,sn,ze)}else Lt.render(Be,sn)};function Qt(A,W,oe,ee){O!==null&&A.isNodeMaterial&&O.setObject(ee,A),tt===!0&&ue.setState(A,oe,!1),A.transparent===!0&&A.side===En&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,ts(A,W,ee),A.side=bs,A.needsUpdate=!0,ts(A,W,ee),A.side=En):ts(A,W,ee)}this.compile=function(A,W,oe=null){oe===null&&(oe=A),O!==null&&O.renderStart(A,W,oe),E=ce.get(oe),E.init(W),S.push(E),oe.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),A!==oe&&A.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Ye=this.localClippingEnabled,tt=ue.init(this.clippingPlanes,Ye),tt===!0&&ue.setGlobalState(this.clippingPlanes,W),O!==null&&pe.render(E.state.shadowsArray,oe,W);const ee=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ae=te.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){const ne=Ae[Oe];Qt(ne,oe,W,te),ee.add(ne)}else Qt(Ae,oe,W,te),ee.add(Ae)}),E=S.pop(),O!==null&&O.renderEnd(),ee},this.compileAsync=function(A,W,oe=null){const ee=this.compile(A,W,oe);return new Promise(te=>{function Ae(){if(ee.forEach(function(Oe){const ve=Pe.get(Oe).currentProgram;(ve===void 0||ve.isReady())&&ee.delete(Oe)}),ee.size===0){te(A);return}setTimeout(Ae,10)}je.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let se=null;function be(A){se&&se(A)}function ot(){pt.stop()}function dt(){pt.start()}const pt=new px;pt.setAnimationLoop(be),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(A){se=A,K.setAnimationLoop(A),A===null?pt.stop():pt.start()},K.addEventListener("sessionstart",ot),K.addEventListener("sessionend",dt),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,W);const oe=K.enabled===!0&&K.isPresenting===!0,ee=R!==null&&(B===null||oe)&&R.begin(b,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(W),W=K.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,W,B),E=ce.get(A,S.length),E.init(W),E.state.textureUnits=We.getTextureUnits(),S.push(E),nt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ke.setFromArrayCamera(W):Ve.setFromProjectionMatrix(nt,Ui,W.reversedDepth),Ye=this.localClippingEnabled,tt=ue.init(this.clippingPlanes,Ye),w=Ee.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const Oe=b.xr.getDepthSensingMesh();Oe!==null&&Pt(Oe,W,-1/0,b.sortObjects)}Pt(A,W,0,b.sortObjects),w.finish(),O!==null&&O.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(ge,He),Ht=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ht&&z.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),tt===!0&&ue.beginShadows();const te=E.state.shadowsArray;if(pe.render(te,A,W),tt===!0&&ue.endShadows(),(ee&&R.hasRenderPass())===!1){const Oe=w.opaque,ne=w.transmissive;if(E.setupLights(),W.isArrayCamera){const ve=W.cameras;if(ne.length>0)for(let Fe=0,Ze=ve.length;Fe<Ze;Fe++){const ut=ve[Fe];en(Oe,ne,A,ut)}Ht&&z.render(A);for(let Fe=0,Ze=ve.length;Fe<Ze;Fe++){const ut=ve[Fe];jt(w,A,ut,ut.viewport)}}else ne.length>0&&en(Oe,ne,A,W),Ht&&z.render(A),jt(w,A,W)}B!==null&&F===0&&(We.updateMultisampleRenderTarget(B),We.updateRenderTargetMipmap(B)),ee&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,W),H.resetDefaultState(),P=-1,U=null,S.pop(),S.length>0?(E=S[S.length-1],We.setTextureUnits(E.state.textureUnits),tt===!0&&ue.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function Pt(A,W,oe,ee){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Oe=W.isArrayCamera?Ke:Ve;if(!A.frustumCulled||A.intersectsFrustum(Oe)){ee&&yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);const ne=de.update(A),ve=A.material;ve.visible&&w.push(A,ne,ve,oe,yt.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){const Oe=W.isArrayCamera?Ke:Ve;if(!A.frustumCulled||A.intersectsFrustum(Oe)){const ne=de.update(A),ve=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),yt.copy(A.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),yt.copy(ne.boundingSphere.center)),yt.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(ve)){const Fe=ne.groups;for(let Ze=0,ut=Fe.length;Ze<ut;Ze++){const Be=Fe[Ze],ht=ve[Be.materialIndex];ht&&ht.visible&&w.push(A,ne,ht,oe,yt.z,Be,W)}}else ve.visible&&w.push(A,ne,ve,oe,yt.z,null,W)}}}const Ae=A.children;for(let Oe=0,ne=Ae.length;Oe<ne;Oe++)Pt(Ae[Oe],W,oe,ee)}function jt(A,W,oe,ee){const{opaque:te,transmissive:Ae,transparent:Oe}=A;E.setupLightsView(oe),tt===!0&&ue.setGlobalState(b.clippingPlanes,oe),ee&&we.viewport(J.copy(ee)),te.length>0&&xn(te,W,oe),Ae.length>0&&xn(Ae,W,oe),Oe.length>0&&xn(Oe,W,oe),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function en(A,W,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ee.id]===void 0){const Be=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ee.id]=new $n(1,1,{generateMipmaps:!0,type:Be?Yn:ti,minFilter:Fr,samples:Math.max(4,rt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Ae=E.state.transmissionRenderTarget[ee.id],Oe=ee.viewport||J;Ae.setSize(Oe.z*b.transmissionResolutionScale,Oe.w*b.transmissionResolutionScale);const ne=b.getRenderTarget(),ve=b.getActiveCubeFace(),Fe=b.getActiveMipmapLevel();b.setRenderTarget(Ae),b.getClearColor(k),C=b.getClearAlpha(),C<1&&b.setClearColor(16777215,.5),b.clear(),Ht&&z.render(oe);const Ze=b.toneMapping;b.toneMapping=lr;const ut=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),E.setupLightsView(ee),tt===!0&&ue.setGlobalState(b.clippingPlanes,ee),xn(A,oe,ee),We.updateMultisampleRenderTarget(Ae),We.updateRenderTargetMipmap(Ae),je.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ht=0,sn=W.length;ht<sn;ht++){const Ut=W[ht],{object:Lt,geometry:Cn,material:ze,group:Gn}=Ut;if(ze.side===En&&Lt.layers.test(ee.layers)){const _t=ze.side;ze.side=Bn,ze.needsUpdate=!0,Mr(Lt,oe,ee,Cn,ze,Gn),ze.side=_t,ze.needsUpdate=!0,Be=!0}}Be===!0&&(We.updateMultisampleRenderTarget(Ae),We.updateRenderTargetMipmap(Ae))}b.setRenderTarget(ne,ve,Fe),b.setClearColor(k,C),ut!==void 0&&(ee.viewport=ut),b.toneMapping=Ze}function xn(A,W,oe){const ee=W.isScene===!0?W.overrideMaterial:null;for(let te=0,Ae=A.length;te<Ae;te++){const Oe=A[te],{object:ne,geometry:ve,group:Fe}=Oe;let Ze=Oe.material;Ze.allowOverride===!0&&ee!==null&&(Ze=ee),ne.layers.test(oe.layers)&&Mr(ne,W,oe,ve,Ze,Fe)}}function Mr(A,W,oe,ee,te,Ae){O!==null&&te.isNodeMaterial&&O.setObject(A,te),A.onBeforeRender(b,W,oe,ee,te,Ae),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(b,W,oe,ee,A,Ae),te.transparent===!0&&te.side===En&&te.forceSinglePass===!1?(te.side=Bn,te.needsUpdate=!0,b.renderBufferDirect(oe,W,ee,te,A,Ae),te.side=bs,te.needsUpdate=!0,b.renderBufferDirect(oe,W,ee,te,A,Ae),te.side=En):b.renderBufferDirect(oe,W,ee,te,A,Ae),A.onAfterRender(b,W,oe,ee,te,Ae)}function gl(A){let W=0;for(const oe of A)oe.texture!==null&&W++;return W}function ts(A,W,oe){W.isScene!==!0&&(W=St);const ee=Pe.get(A),te=E.state.lights,Ae=E.state.shadowsArray,Oe=te.state.version,ne=he.getParameters(A,te.state,Ae,W,oe,E.state.lightProbeGridArray),ve=he.getProgramCacheKey(ne);let Fe=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;const Ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=I.get(A.envMap||ee.environment,Ze),ee.envMapRotation=ee.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",et),Fe=new Map,ee.programs=Fe,ee.programVariants=new Map);let ut=Fe.get(ve);if(ut!==void 0){if(ee.currentProgram===ut&&ee.lightsStateVersion===Oe)return _l(A,ne),ut}else ne.uniforms=he.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,oe,ne),A.onBeforeCompile(ne,b),ut=he.acquireProgram(ne,ve),Fe.set(ve,ut),ee.uniforms=ne.uniforms;const Be=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=ue.uniform),_l(A,ne),ee.needsLights=qo(A),ee.lightsStateVersion=Oe,ee.needsLights&&(Be.ambientLightColor.value=te.state.ambient,Be.lightProbe.value=te.state.probe,Be.sunLights.value=te.state.sun,Be.sunLightShadows.value=te.state.sunShadow,Be.directionalLights.value=te.state.directional,Be.directionalLightShadows.value=te.state.directionalShadow,Be.spotLights.value=te.state.spot,Be.spotLightShadows.value=te.state.spotShadow,Be.rectAreaLights.value=te.state.rectArea,Be.ltc_1.value=te.state.rectAreaLTC1,Be.ltc_2.value=te.state.rectAreaLTC2,Be.pointLights.value=te.state.point,Be.pointLightShadows.value=te.state.pointShadow,Be.hemisphereLights.value=te.state.hemi,Be.sunShadowMatrix.value=te.state.sunShadowMatrix,Be.sunShadowCascade.value=te.state.sunShadowCascade,Be.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Be.spotLightMatrix.value=te.state.spotLightMatrix,Be.spotLightMap.value=te.state.spotLightMap,Be.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=gl(E.state.lightProbeGridArray),ee.currentProgram=ut,ee.uniformsList=null,ut}function vl(A,W,oe,ee,te){const Ae=Pe.get(A),Oe=Ae.currentProgram.id+","+ee+","+te;let ne=Ae.programVariants.get(Oe);return ne===void 0?(ne=ts(A,W,oe),Ae.programVariants.set(Oe,ne)):(Ae.currentProgram=ne,Ae.uniformsList=null,Ae.outputColorSpace=ee,Ae.toneMapping=te),ne}function Wo(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=zc.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function _l(A,W){const oe=Pe.get(A);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function Xo(A,W,oe,ee,te){W.isScene!==!0&&(W=St),We.resetTextureUnits();const Ae=W.fog,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,ne=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ft.workingColorSpace,ve=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Fe=I.get(ee.envMap||Oe,ve),Ze=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ut=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Be=!!oe.morphAttributes.position,ht=!!oe.morphAttributes.normal,sn=!!oe.morphAttributes.color;let Ut=lr;ee.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ut=b.toneMapping);const Lt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Cn=Lt!==void 0?Lt.length:0,ze=Pe.get(ee),Gn=E.state.lights;if(tt===!0&&(Ye===!0||A!==U)){const qt=A===U&&ee.id===P;ue.setState(ee,A,qt)}let _t=!1,ns=!1;ee.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Gn.state.version||te.isBatchedMesh&&ze.batching===!1||!te.isBatchedMesh&&ze.batching===!0||te.isBatchedMesh&&ze.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&ze.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&ze.instancing===!1||!te.isInstancedMesh&&ze.instancing===!0||te.isSkinnedMesh&&ze.skinning===!1||!te.isSkinnedMesh&&ze.skinning===!0||te.isInstancedMesh&&ze.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ze.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ze.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ze.instancingMorph===!1&&te.morphTexture!==null||ze.envMap!==Fe||ee.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ue.numPlanes||ze.numIntersection!==ue.numIntersection)||ze.vertexAlphas!==Ze||ze.vertexTangents!==ut||ze.morphTargets!==Be||ze.morphNormals!==ht||ze.morphColors!==sn||ze.morphTargetsCount!==Cn||ze.numLightProbeGrids!==gl(E.state.lightProbeGridArray)?_t=!0:(ze.outputColorSpace!==ne||ze.toneMapping!==Ut)&&(ns=!0):(_t=!0,ze.__version=ee.version);let Pn=ze.currentProgram;(_t===!0||ns===!0)&&(Pn=ns===!0?vl(ee,W,te,ne,Ut):ts(ee,W,te),O&&ee.isNodeMaterial&&O.onUpdateProgram(ee,Pn,ze));let xl=!1,yr=!1,is=!1;const gt=Pn.getUniforms(),Mn=ze.uniforms;if(we.useProgram(Pn.program)&&(xl=!0,yr=!0,is=!0),ee.id!==P&&(P=ee.id,yr=!0),xl||U!==A){we.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(X,"projectionMatrix",A.projectionMatrix),gt.setValue(X,"viewMatrix",A.matrixWorldInverse);const dn=gt.map.cameraPosition;dn!==void 0&&dn.setValue(X,Nt.setFromMatrixPosition(A.matrixWorld)),rt.logarithmicDepthBuffer&&gt.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&gt.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,yr=!0,is=!0)}if(ze.needsLights&&(Gn.state.sunShadowMap.length>0&&gt.setValue(X,"sunShadowMap",Gn.state.sunShadowMap,We),Gn.state.directionalShadowMap.length>0&&gt.setValue(X,"directionalShadowMap",Gn.state.directionalShadowMap,We),Gn.state.spotShadowMap.length>0&&gt.setValue(X,"spotShadowMap",Gn.state.spotShadowMap,We),Gn.state.pointShadowMap.length>0&&gt.setValue(X,"pointShadowMap",Gn.state.pointShadowMap,We)),te.isSkinnedMesh){gt.setOptional(X,te,"bindMatrix"),gt.setOptional(X,te,"bindMatrixInverse");const qt=te.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),gt.setValue(X,"boneTexture",qt.boneTexture,We))}te.isBatchedMesh&&(gt.setOptional(X,te,"batchingTexture"),gt.setValue(X,"batchingTexture",te._matricesTexture,We),gt.setOptional(X,te,"batchingIdTexture"),gt.setValue(X,"batchingIdTexture",te._indirectTexture,We),gt.setOptional(X,te,"batchingColorTexture"),te._colorsTexture!==null&&gt.setValue(X,"batchingColorTexture",te._colorsTexture,We));const Ei=oe.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&le.update(te,oe,Pn),(yr||ze.receiveShadow!==te.receiveShadow)&&(ze.receiveShadow=te.receiveShadow,gt.setValue(X,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(Mn.envMapIntensity.value=W.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=W3()),yr){if(gt.setValue(X,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&Wu(Mn,is),Ae&&ee.fog===!0&&Me.refreshFogUniforms(Mn,Ae),Me.refreshMaterialUniforms(Mn,ee,re,Z,E.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){const qt=x;let dn=0;for(const Ki of E.state.lightProbeGridArray)Ki.texture!==null&&(qt.textures[dn]=Ki.texture,qt.min[dn]=Ki.boundingBox.min,qt.max[dn]=Ki.boundingBox.max,qt.resolution[dn]=Ki.resolution,dn++);for(const Ki in qt)qt[Ki].length=dn;Mn.probesSH.value=qt.textures,Mn.probesMin.value=qt.min,Mn.probesMax.value=qt.max,Mn.probesResolution.value=qt.resolution}zc.upload(X,Wo(ze),Mn,We)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(zc.upload(X,Wo(ze),Mn,We),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&gt.setValue(X,"center",te.center),gt.setValue(X,"modelViewMatrix",te.modelViewMatrix),gt.setValue(X,"normalMatrix",te.normalMatrix),gt.setValue(X,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){const qt=ee.uniformsGroups;for(let dn=0,Ki=qt.length;dn<Ki;dn++){const Pm=qt[dn];Q.update(Pm,Pn),Q.bind(Pm,Pn)}}return Pn}function Wu(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function qo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,W,oe){const ee=Pe.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Pe.get(A.texture).__webglTexture=W,Pe.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const oe=Pe.get(A);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,oe=0){B=A,ie=W,F=oe;let ee=null,te=!1,Ae=!1;if(A){const ne=Pe.get(A);if(ne.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(X.FRAMEBUFFER,ne.__webglFramebuffer),J.copy(A.viewport),q.copy(A.scissor),Y=A.scissorTest,we.viewport(J),we.scissor(q),we.setScissorTest(Y),P=-1;return}else if(ne.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(ne.__hasExternalTextures)We.rebindTextures(A,Pe.get(A.texture).__webglTexture,Pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ze=A.depthTexture;if(ne.__boundDepthTexture!==Ze){if(Ze!==null&&Pe.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}const ve=A.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Ae=!0);const Fe=Pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[W])?ee=Fe[W][oe]:ee=Fe[W],te=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?ee=Pe.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?ee=Fe[oe]:ee=Fe,J.copy(A.viewport),q.copy(A.scissor),Y=A.scissorTest}else J.copy(me).multiplyScalar(re).floor(),q.copy(qe).multiplyScalar(re).floor(),Y=Ne;if(oe!==0&&(ee=V),we.bindFramebuffer(X.FRAMEBUFFER,ee)&&we.drawBuffers(A,ee),we.viewport(J),we.scissor(q),we.setScissorTest(Y),te){const ne=Pe.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,ne.__webglTexture,oe)}else if(Ae){const ne=W;for(let ve=0;ve<A.textures.length;ve++){const Fe=Pe.get(A.textures[ve]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ve,Fe.__webglTexture,oe,ne)}}else if(A!==null&&oe!==0){const ne=Pe.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ne.__webglTexture,oe)}P=-1};function gi(A){const W=Pe.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=rt.textureFormatReadable(A.format),W.__typeReadable=rt.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,oe,ee,te,Ae,Oe,ne=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(ve=ve[Oe],Array.isArray(ve)&&(ve=ve[0])),ve){we.bindFramebuffer(X.FRAMEBUFFER,ve);try{const Fe=A.textures[ne],Ze=Fe.format,ut=Fe.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ne);const Be=gi(Fe);if(Be.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-ee&&oe>=0&&oe<=A.height-te&&X.readPixels(W,oe,ee,te,ye.convert(Ze),ye.convert(ut),Ae)}finally{const Fe=B!==null?Pe.get(B).__webglFramebuffer:null;we.bindFramebuffer(X.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,W,oe,ee,te,Ae,Oe,ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(ve=ve[Oe],Array.isArray(ve)&&(ve=ve[0])),ve)if(W>=0&&W<=A.width-ee&&oe>=0&&oe<=A.height-te){we.bindFramebuffer(X.FRAMEBUFFER,ve);const Fe=A.textures[ne],Ze=Fe.format,ut=Fe.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ne);const Be=gi(Fe);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ht),X.bufferData(X.PIXEL_PACK_BUFFER,Ae.byteLength,X.STREAM_READ),X.readPixels(W,oe,ee,te,ye.convert(Ze),ye.convert(ut),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const sn=B!==null?Pe.get(B).__webglFramebuffer:null;we.bindFramebuffer(X.FRAMEBUFFER,sn);const Ut=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ZS(X,Ut,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ht),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ae),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ht),X.deleteSync(Ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,oe=0){const ee=Math.pow(2,-oe),te=Math.floor(A.image.width*ee),Ae=Math.floor(A.image.height*ee),Oe=W!==null?W.x:0,ne=W!==null?W.y:0;We.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,oe,0,0,Oe,ne,te,Ae),we.unbindTexture()},this.copyTextureToTexture=function(A,W,oe=null,ee=null,te=0,Ae=0){let Oe,ne,ve,Fe,Ze,ut,Be,ht,sn;const Ut=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(oe!==null)Oe=oe.max.x-oe.min.x,ne=oe.max.y-oe.min.y,ve=oe.isBox3?oe.max.z-oe.min.z:1,Fe=oe.min.x,Ze=oe.min.y,ut=oe.isBox3?oe.min.z:0;else{const gt=Math.pow(2,-te);Oe=Math.floor(Ut.width*gt),ne=Math.floor(Ut.height*gt),A.isDataArrayTexture?ve=Ut.depth:A.isData3DTexture?ve=Math.floor(Ut.depth*gt):ve=1,Fe=0,Ze=0,ut=0}ee!==null?(Be=ee.x,ht=ee.y,sn=ee.z):(Be=0,ht=0,sn=0);const Lt=ye.convert(W.format),Cn=ye.convert(W.type);let ze;W.isData3DTexture?(We.setTexture3D(W,0),ze=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(We.setTexture2DArray(W,0),ze=X.TEXTURE_2D_ARRAY):(We.setTexture2D(W,0),ze=X.TEXTURE_2D),we.activeTexture(X.TEXTURE0),we.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),we.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),we.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);const Gn=we.getParameter(X.UNPACK_ROW_LENGTH),_t=we.getParameter(X.UNPACK_IMAGE_HEIGHT),ns=we.getParameter(X.UNPACK_SKIP_PIXELS),Pn=we.getParameter(X.UNPACK_SKIP_ROWS),xl=we.getParameter(X.UNPACK_SKIP_IMAGES);we.pixelStorei(X.UNPACK_ROW_LENGTH,Ut.width),we.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ut.height),we.pixelStorei(X.UNPACK_SKIP_PIXELS,Fe),we.pixelStorei(X.UNPACK_SKIP_ROWS,Ze),we.pixelStorei(X.UNPACK_SKIP_IMAGES,ut);const yr=A.isDataArrayTexture||A.isData3DTexture,is=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const gt=Pe.get(A),Mn=Pe.get(W),Ei=Pe.get(gt.__renderTarget),qt=Pe.get(Mn.__renderTarget);we.bindFramebuffer(X.READ_FRAMEBUFFER,Ei.__webglFramebuffer),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let dn=0;dn<ve;dn++)yr&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,te,ut+dn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pe.get(W).__webglTexture,Ae,sn+dn)),X.blitFramebuffer(Fe,Ze,Fe+Oe,Ze+ne,Be,ht,Be+Oe,ht+ne,X.DEPTH_BUFFER_BIT,X.NEAREST);we.bindFramebuffer(X.READ_FRAMEBUFFER,null),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||Pe.has(A)){const gt=Pe.get(A),Mn=Pe.get(W);we.bindFramebuffer(X.READ_FRAMEBUFFER,N),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,G);for(let Ei=0;Ei<ve;Ei++)yr?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,gt.__webglTexture,te,ut+Ei):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,gt.__webglTexture,te),is?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Mn.__webglTexture,Ae,sn+Ei):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Mn.__webglTexture,Ae),te!==0?X.blitFramebuffer(Fe,Ze,Fe+Oe,Ze+ne,Be,ht,Be+Oe,ht+ne,X.COLOR_BUFFER_BIT,X.NEAREST):is?X.copyTexSubImage3D(ze,Ae,Be,ht,sn+Ei,Fe,Ze,Oe,ne):X.copyTexSubImage2D(ze,Ae,Be,ht,Fe,Ze,Oe,ne);we.bindFramebuffer(X.READ_FRAMEBUFFER,null),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else is?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(ze,Ae,Be,ht,sn,Oe,ne,ve,Lt,Cn,Ut.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(ze,Ae,Be,ht,sn,Oe,ne,ve,Lt,Ut.data):X.texSubImage3D(ze,Ae,Be,ht,sn,Oe,ne,ve,Lt,Cn,Ut):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ae,Be,ht,Oe,ne,Lt,Cn,Ut.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ae,Be,ht,Ut.width,Ut.height,Lt,Ut.data):X.texSubImage2D(X.TEXTURE_2D,Ae,Be,ht,Oe,ne,Lt,Cn,Ut);we.pixelStorei(X.UNPACK_ROW_LENGTH,Gn),we.pixelStorei(X.UNPACK_IMAGE_HEIGHT,_t),we.pixelStorei(X.UNPACK_SKIP_PIXELS,ns),we.pixelStorei(X.UNPACK_SKIP_ROWS,Pn),we.pixelStorei(X.UNPACK_SKIP_IMAGES,xl),Ae===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(ze),we.unbindTexture()},this.initRenderTarget=function(A){Pe.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),we.unbindTexture()},this.resetState=function(){ie=0,F=0,B=null,we.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),n.unpackColorSpace=ft._getUnpackColorSpace()}}class q3{constructor(){this.all=[{id:"drips",label:"Drips",need:5,line:"Aim met: five drips reached. The wall is well watered.",count:0,met:!1},{id:"flowers",label:"Flowers",need:60,line:"Aim met: sixty flowers open.",count:0,met:!1},{id:"planted",label:"Planted",need:3,line:"Aim met: three seeds in the ground. They will be back tomorrow.",count:0,met:!1},{id:"snail",label:"Snail",need:2,line:"Aim met: the snail has been sheltered twice.",count:0,met:!1},{id:"lights",label:"Lights",need:3,line:"Aim met: three lights at the snail's door.",count:0,met:!1}]}clear(){for(const e of this.all)e.count=0,e.met=!1}note(e,n){const i=this.all.find(r=>r.id===e);return!i||(i.count=n,i.met||n<i.need)?null:(i.met=!0,i)}get met(){return this.all.filter(e=>e.met).length}}function Kn(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Ge=(t,e,n)=>Math.max(e,Math.min(n,t)),Xe=(t,e,n)=>t+(e-t)*n,$e=(t,e,n)=>{const i=Ge((n-t)/(e-t),0,1);return i*i*(3-2*i)},Et=(t,e)=>1-Math.exp(-t*e);function lc(t,e,n){let i=Math.imul(t,374761393)^Math.imul(e,668265263)^Math.imul(n,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function bn(t,e,n){const i=Math.floor(t),r=Math.floor(e);let s=t-i,o=e-r;s=s*s*(3-2*s),o=o*o*(3-2*o);const a=Xe(lc(i,r,n),lc(i+1,r,n),s),l=Xe(lc(i,r+1,n),lc(i+1,r+1,n),s);return Xe(a,l,o)}function kr(t,e,n,i){let r=0,s=.5,o=0;for(let a=0;a<n;a+=1)r+=s*bn(t,e,i+a*17),o+=s,s*=.5,t*=2,e*=2;return r/o}function ii(t,e,n,i){const r=new Float32Array(t*t),s=Kn(i);let o=.5,a=0,l=e;for(let c=0;c<n;c+=1){const u=new Float32Array(l*l);for(let h=0;h<u.length;h+=1)u[h]=s();const f=t/l;for(let h=0;h<t;h+=1){const p=h/f,m=Math.floor(p)%l,y=(m+1)%l;let v=p-Math.floor(p);v=v*v*(3-2*v);for(let d=0;d<t;d+=1){const g=d/f,M=Math.floor(g)%l,x=(M+1)%l;let w=g-Math.floor(g);w=w*w*(3-2*w);const E=u[m*l+M],_=u[m*l+x],S=u[y*l+M],R=u[y*l+x];r[h*t+d]+=o*(E+(_-E)*w+(S-E)*v+(E-_-S+R)*w*v)}}a+=o,o*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=a;return r}const wn=-21,Tx=21,ir=12,wo=Tx-wn,jn=16.8,ls=608,cs=174,us=480,Ax=(t,e,n)=>Math.exp(-(((t-e)/n)**2)),bx=t=>1.35*$e(-12.6,-11.5,t)*(1-$e(-7.6,-6.4,t))+.6*Ax(t,12.5,2.2),vm=t=>3.05+.28*Math.sin(t*.31+1),_u=t=>vm(t)+.8+.35*bn(t*.4,3,5)+bx(t),xu=t=>_u(t)+3+.45*Math.sin(t*.22+.6)-1.55*Ax(t,5.6,2.8),Rx=t=>xu(t)+2.55,la=t=>1.5*Math.sin(t*.17)+.8*Math.sin(t*.071+2),At={lowerTop:vm,ledgeBack:_u,crest:xu,farEdge:Rx},Y3=[[5,-3.4],[1,9.6],[5,14.5],[1,-15.6]],mt={u:-3.4,v:0},Wg=[11840924,12563613,10855323,13220767,11317163,12166792,10197650,13616299];function $3(){const t=Kn(4107),e=[];for(let n=0;n<12;n+=1){const i=n===3||n>=7,r={joints:[],push:[],tiltU:[],tiltV:[],tone:[],hollow:[]};let s=wn-t()*1.5;for(;s<Tx+.1;){r.joints.push(s);const o=i?1.5+t()*1.6:.85+t()*t()*2.4+t()*.4,a=s+o/2;r.hollow.push(Y3.some(([l,c])=>l===n&&c>=s&&c<s+o)),r.push.push((t()-.42)*(i?.16:.3)),r.tiltU.push((t()-.5)*.18),r.tiltV.push((t()-.5)*.2),r.tone.push(new Ie(Wg[Math.floor(t()*Wg.length)]).multiplyScalar(.82+t()*.32+.04*Math.sin(a))),s+=o}r.joints.push(s),e.push(r)}return e}function K3(){const t=$3(),e=ls+1,n=cs+1,i=new Float32Array(e*n*3),r=new Float32Array(e*n*3),s=new Float32Array(e*n*3),o=new Float32Array(e*n),a=t[5].joints.findIndex((x,w)=>x<=mt.u&&t[5].joints[w+1]>mt.u);mt.u=(t[5].joints[a]+t[5].joints[a+1])/2,mt.v=Xe(_u(mt.u),xu(mt.u),.5);const l=new Ie,c=new Float32Array(us+1),u=new Float32Array(us+1),f=new Float32Array(us+1);for(let x=0;x<e;x+=1){const w=wn+wo*x/ls,E=vm(w),_=_u(w),S=xu(w),R=Rx(w),b=(la(w+.05)-la(w-.05))/.1,D=Math.hypot(1,b),O=-b/D,V=1/D;let N=-.45,G=bx(w);const ie=ir/us;for(let F=0;F<=us;F+=1){const B=F*ie,P=.2,U=$e(E-P,E+P,B)*(1-$e(_-P,_+P,B)),J=$e(S-P*1.6,S+P*1.6,B),q=$e(R-.35,R+.35,B);let Y=Xe(1.44,.08,U);Y=Xe(Y,.05,J),Y=Xe(Y,-1.45,q),c[F]=N,u[F]=G,f[F]=Y,N+=Math.sin(Y)*ie,G-=Math.cos(Y)*ie}for(let F=0;F<n;F+=1){const B=ir*F/cs,P=B/ir*us,U=Math.min(us-1,Math.floor(P)),J=P-U,q=Xe(f[U],f[U+1],J),Y=Xe(c[U],c[U+1],J),k=Xe(u[U],u[U+1],J),C=F*e+x;let $,Z;B<E?($=B/E*3,Z=E/3):B<_?($=3+(B-E)/(_-E),Z=_-E):B<S?($=4+(B-_)/(S-_)*3,Z=(S-_)/3):B<R?($=7+(B-S)/(R-S)*2,Z=(R-S)/2):($=9+(B-R)/.9,Z=.9);const re=$<3?Math.sin($/3*Math.PI):$>4&&$<7?Math.sin(($-4)/3*Math.PI):0;$+=(bn(w*.55,1.5,31)-.5)*.75*re;const ge=Ge(Math.floor($),0,t.length-1),He=$-ge,me=t[ge],qe=w+(bn(B*1.7,ge*3.1,77)-.5)*.3;let Ne=0;for(;Ne<me.push.length-1&&me.joints[Ne+1]<=qe;)Ne+=1;const Ve=qe-me.joints[Ne],Ke=me.joints[Ne+1]-qe,tt=Ve+Ke,Ye=Math.min(Ve,Ke),nt=Math.min(He,1-He)*Z,Nt=.24,yt=(kr(w*2.6,B*2.6,2,9)-.5)*.12,St=Nt-Math.hypot(Math.max(Nt-Ye,0),Math.max(Nt-nt,0))+yt,Ht=Ge(St/.19,0,1),Dt=1-(1-Ht)*(1-Ht),X=kr(w*1.3+ge*7,B*1.3,4,21)-.5;let Rt=me.push[Ne]+me.tiltU[Ne]*(Ve/tt-.5)+me.tiltV[Ne]*(He-.5)+X*.24;me.hollow[Ne]&&(Rt=-.85+X*.2);const je=Xe(me.hollow[Ne]?-.3:-.24,Rt,Dt),rt=Math.cos(q),we=Math.sin(q),ct=la(w),Pe=w+O*k,We=ct+V*k;r[C*3]=O*we,r[C*3+1]=rt,r[C*3+2]=V*we,o[C]=q,i[C*3]=Pe+r[C*3]*je,i[C*3+1]=Y+rt*je,i[C*3+2]=We+r[C*3+2]*je;const I=Xe(.34,1,Dt)*(me.hollow[Ne]?.42:1)*(.86+X*.5);l.copy(me.tone[Ne]).multiplyScalar(I*Xe(.7,1,$e(0,1.3,B))),s[C*3]=l.r,s[C*3+1]=l.g,s[C*3+2]=l.b}}const h=new Float32Array(e*n*3),p=new L,m=new L;for(let x=0;x<n;x+=1)for(let w=0;w<e;w+=1){const E=x*e+Math.max(0,w-1),_=x*e+Math.min(e-1,w+1),S=Math.max(0,x-1)*e+w,R=Math.min(n-1,x+1)*e+w;p.set(i[_*3]-i[E*3],i[_*3+1]-i[E*3+1],i[_*3+2]-i[E*3+2]),m.set(i[R*3]-i[S*3],i[R*3+1]-i[S*3+1],i[R*3+2]-i[S*3+2]),p.cross(m).normalize();const b=x*e+w;h[b*3]=p.x,h[b*3+1]=p.y,h[b*3+2]=p.z}const y=[],v=8,d=ls/v;for(let x=0;x<v;x+=1){const w=d+1,E=new Float32Array(w*n*3),_=new Float32Array(w*n*3),S=new Float32Array(w*n*3),R=new Float32Array(w*n*2);for(let O=0;O<n;O+=1){const V=O*e+x*d;E.set(i.subarray(V*3,(V+w)*3),O*w*3),_.set(h.subarray(V*3,(V+w)*3),O*w*3),S.set(s.subarray(V*3,(V+w)*3),O*w*3);for(let N=0;N<w;N+=1)R[(O*w+N)*2]=(x*d+N)/ls,R[(O*w+N)*2+1]=O/cs}const b=[];for(let O=0;O<cs;O+=1)for(let V=0;V<d;V+=1){const N=O*w+V;b.push(N,N+1,N+w,N+1,N+w+1,N+w)}const D=new Mt;D.setAttribute("position",new un(E,3)),D.setAttribute("normal",new un(_,3)),D.setAttribute("color",new un(S,3)),D.setAttribute("uv",new un(R,2)),D.setIndex(b),y.push(D)}const g=(x,w,E,_)=>{const S=Ge((w-wn)/wo,0,1)*ls,R=Ge(E/ir,0,1)*cs,b=Math.min(ls-1,Math.floor(S)),D=Math.min(cs-1,Math.floor(R)),O=S-b,V=R-D,N=(D*e+b)*3,G=N+e*3;_.set(Xe(Xe(x[N],x[N+3],O),Xe(x[G],x[G+3],O),V),Xe(Xe(x[N+1],x[N+4],O),Xe(x[G+1],x[G+4],O),V),Xe(Xe(x[N+2],x[N+5],O),Xe(x[G+2],x[G+5],O),V))},M=x=>Math.atan2(-(la(x+.05)-la(x-.05))/.1,1);return{at(x,w,E){g(i,x,w,E.position),g(r,x,w,E.normal),E.normal.normalize()},up(x,w,E){const _=Math.round(Ge((x-wn)/wo,0,1)*ls),S=Math.round(Ge(w/ir,0,1)*cs),R=o[S*e+_],b=M(x);E.set(-Math.sin(b)*Math.cos(R),Math.sin(R),-Math.cos(b)*Math.cos(R))},along(x,w){const E=M(x);w.set(Math.cos(E),0,-Math.sin(E))},facing:M,geometry:y}}function sl(t,e,n){const i=new tx(t);return e&&(i.wrapS=Qa,i.wrapT=Qa),n&&(i.colorSpace=Qn),i.anisotropy=8,i}function ol(t){return t.getContext("2d")}const Xg=new Map;function es(t,e){let n=Xg.get(t);return n||(n=e(),Xg.set(t,n)),{map:n.map.clone(),bump:n.bump.clone()}}function Us(t,e,n){const i=t.canvas2d(e,e),r=t.canvas2d(e,e),s=ol(i),o=ol(r),a=s.createImageData(e,e),l=o.createImageData(e,e),c=[0,0,0,0];for(let u=0;u<e;u+=1)for(let f=0;f<e;f+=1){const h=u*e+f;n(h,f,u,c),a.data[h*4]=Ge(c[0],0,1)*255,a.data[h*4+1]=Ge(c[1],0,1)*255,a.data[h*4+2]=Ge(c[2],0,1)*255,a.data[h*4+3]=255;const p=Ge(c[3],0,1)*255;l.data[h*4]=p,l.data[h*4+1]=p,l.data[h*4+2]=p,l.data[h*4+3]=255}return s.putImageData(a,0,0),o.putImageData(l,0,0),{map:sl(i,!0,!0),bump:sl(r,!0,!1)}}const _m=t=>es("stone",()=>Z3(t));function Z3(t){const n=ii(512,5,6,12),i=ii(512,64,3,29),r=ii(512,9,4,44),s=ii(512,40,2,71);return Us(t,512,(o,a,l,c)=>{const u=.62+(n[o]-.5)*.9+(i[o]-.5)*.55,f=Math.max(0,s[o]-.66)*3,h=Ge((r[o]-.6)*9,0,1)*(.55+i[o]*.7),p=Ge((r[o]-.68)*14,0,1)*Ge((n[o]-.45)*8,0,1),m=u-f*.5;c[0]=m+h*.24+p*.2,c[1]=m*.985+h*.27+p*.08,c[2]=m*.94+h*.18-p*.16,c[3]=.35+(n[o]-.5)*.8+(i[o]-.5)*.5-f*.6+h*.16})}const Cx=t=>es("turf",()=>J3(t));function J3(t){const n=ii(256,5,5,91),i=ii(256,48,2,93);return Us(t,256,(r,s,o,a)=>{const l=.5+(n[r]-.5)*.9+(i[r]-.5)*.8,c=Ge((.42-n[r])*6,0,1);a[0]=.26*l+c*.1,a[1]=.36*l+c*.02,a[2]=.13*l+c*.02,a[3]=l})}const Px=t=>es("bark",()=>Q3(t));function Q3(t){const n=ii(256,6,5,131),i=ii(256,3,3,137);return Us(t,256,(r,s,o,a)=>{const c=.25+Math.abs(Math.sin(s/256*Math.PI*14+(i[r]-.5)*9))*.45+(n[r]-.5)*.6;a[0]=.5*c,a[1]=.42*c,a[2]=.33*c,a[3]=c})}const xm=t=>es("leaf",()=>j3(t));function j3(t){const n=t.canvas2d(256,256),i=t.canvas2d(256,256),r=ol(n),s=ol(i);r.fillStyle="#1c2c14",r.fillRect(0,0,256,256),s.fillStyle="#000",s.fillRect(0,0,256,256);const o=Kn(5);for(let a=0;a<1500;a+=1){const l=o()*256,c=o()*256,u=6+o()*9,f=o()*Math.PI*2,h=a/1500,p=24+h*26+o()*9;for(const m of[-256,0,256])for(const y of[-256,0,256])if(!(l+m<-16||l+m>272||c+y<-16||c+y>272))for(const[v,d]of[[r,`hsl(${82+o()*26}, ${34+o()*16}%, ${p}%)`],[s,`rgb(${60+h*190}, ${60+h*190}, ${60+h*190})`]])v.fillStyle=d,v.beginPath(),v.ellipse(l+m,c+y,u,u*.42,f,0,Math.PI*2),v.fill()}return{map:sl(n,!0,!0),bump:sl(i,!0,!1)}}const Lx=t=>es("blade",()=>eb(t));function eb(t){const n=ii(128,7,4,310),i=ii(128,32,2,311);return Us(t,128,(r,s,o,a)=>{const l=Math.abs(s/128-.5)*2,c=Math.exp(-((l/.09)**2)),u=.5+.5*Math.cos((o/128+l*.28)*Math.PI*22),f=$e(.75,1,l),h=.8+c*.16+u**5*.12+(n[r]-.5)*.36+(i[r]-.5)*.16-f*.12;a[0]=h*1.02,a[1]=h,a[2]=h*.94,a[3]=.4+c*.45+u**3*.22+(n[r]-.5)*.4})}const Mm=t=>es("petal",()=>tb(t));function tb(t){const n=ii(128,5,4,320);return Us(t,128,(i,r,s,o)=>{const a=r/128-.5,l=s/128,c=.5+.5*Math.cos(a/(.35+l*.65)*Math.PI*17+(n[i]-.5)*2),u=.86+l*.1-c**4*.13*(1-l*.6)+(n[i]-.5)*.16;o[0]=u*1.01,o[1]=u*(.95+l*.05),o[2]=u*(.96+l*.04),o[3]=.6-c**3*.4+n[i]*.2})}const Ix=t=>es("down",()=>nb(t));function nb(t){const n=ii(128,32,2,330),i=ii(128,6,3,331);return Us(t,128,(r,s,o,a)=>{const l=.84+(n[r]-.5)*.5+(i[r]-.5)*.24;a[0]=l,a[1]=l*.985,a[2]=l*.96,a[3]=n[r]})}const ib=t=>es("shell",()=>rb(t));function rb(t){const n=ii(256,8,4,210);return Us(t,256,(i,r,s,o)=>{const a=s/256,l=Math.exp(-(((a-.3)/.05)**2))+.8*Math.exp(-(((a-.62)/.035)**2)),c=.5+.5*Math.sin(r/256*Math.PI*60+n[i]*5),u=.82+(n[i]-.5)*.4+c*.12,f=Ge(l,0,1)*.72;o[0]=.86*u*(1-f*.72),o[1]=.62*u*(1-f*.86),o[2]=.36*u*(1-f*.9),o[3]=.35+c*.4+n[i]*.2})}function sb(t){const e=t.canvas2d(128,128),n=ol(e),i=n.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.35,"rgba(255, 255, 255, 0.45)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128),sl(e,!1,!0)}const ob=new L(26,16,22),ab=`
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
  }`,lb=`
  uniform vec3 uTint;
  varying float vAlpha;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(uTint, vAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,cb=`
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
  }`,ub=`
  uniform sampler2D uMap;
  varying vec4 vLook;
  void main() {
    float soft = texture2D(uMap, gl_PointCoord).a;
    float a = soft * soft * vLook.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vLook.rgb, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;class hb{constructor(e,n){this.kit=e,this.wall=n,this.group=new It,this.rain={uCentre:{value:new L},uBox:{value:ob},uTime:{value:0},uRain:{value:0},uTint:{value:new Ie(.75,.82,.88)}},this.motes=[],this.scale={value:600},this.lamps=[],this.ringAge=[],this.ringAt=[],this.nextRing=0,this.point={position:new L,normal:new L},this.size=new Re;const i=e.quality==="low"?700:e.quality==="medium"?2600:5200,r=new $w;r.setAttribute("position",new De([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);const s=new Float32Array(i*4);for(let c=0;c<s.length;c+=1)s[c]=Math.random();r.setAttribute("aDrop",new ur(s,4)),r.instanceCount=i,this.rainMesh=new Tt(r,new gn({uniforms:this.rain,vertexShader:ab,fragmentShader:lb,transparent:!0,depthWrite:!1})),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,this.most=e.quality==="low"?240:620;const o=this.most+60;this.places=new Float32Array(o*3),this.looks=new Float32Array(o*4),this.sizes=new Float32Array(o);const a=new Mt;a.setAttribute("position",new un(this.places,3)),a.setAttribute("aLook",new un(this.looks,4)),a.setAttribute("aSize",new un(this.sizes,1)),this.points=new Tw(a,new gn({uniforms:{uMap:{value:sb(e)},uScale:this.scale},vertexShader:cb,fragmentShader:ub,transparent:!0,depthWrite:!1,blending:fu})),this.points.frustumCulled=!1,this.rings=new kn(new fm(.78,1,18).rotateX(-Math.PI/2),new Do({color:13623526,transparent:!0,opacity:.34,depthWrite:!1}),90),this.rings.frustumCulled=!1;const l=new it().makeScale(0,0,0);for(let c=0;c<90;c+=1)this.ringAge.push(9),this.ringAt.push(new it),this.rings.setMatrixAt(c,l);this.group.add(this.rainMesh,this.points,this.rings)}mote(e){if(this.motes.length>=this.most)return;const n=e.span??1;this.motes.push({x:e.x,y:e.y,z:e.z,vx:e.vx??0,vy:e.vy??0,vz:e.vz??0,life:n,span:n,size:e.size??.08,r:e.r??1,g:e.g??1,b:e.b??1,lift:e.lift??0})}lamp(e,n,i,r,s,o,a,l){this.lamps.length<60*8&&this.lamps.push(e,n,i,r,s,o,a,l)}puff(e,n,i,r,s){for(let o=0;o<i;o+=1)this.mote({x:e.x+(Math.random()-.5)*.7,y:e.y+(Math.random()-.5)*.7,z:e.z+(Math.random()-.5)*.7,vx:n.x*r+(Math.random()-.5)*r,vy:n.y*r+(Math.random()-.3)*r,vz:n.z*r+(Math.random()-.5)*r,span:.9+Math.random()*1.3,size:.05+Math.random()*.07,r:s.r*1.5,g:s.g*1.5,b:s.b*1.5,lift:.12})}update(e,n,i,r,s,o){if(this.rain.uTime.value=(this.rain.uTime.value+e)%600,this.rain.uRain.value=r,this.rain.uCentre.value.copy(n),this.rainMesh.visible=r>.01,r>.05&&Math.random()<r*e*70){const u=Math.max(-jn,Math.min(jn,i+(Math.random()-.5)*12)),f=Math.random()<.45,h=f?At.lowerTop(u):At.crest(u),p=f?At.ledgeBack(u):At.farEdge(u);this.wall.at(u,h+.15+Math.random()*(p-h-.3),this.point);const m=this.nextRing;this.nextRing=(m+1)%this.ringAge.length,this.ringAge[m]=0,this.ringAt[m].makeTranslation(this.point.position.x,this.point.position.y+.09,this.point.position.z)}const a=new it;for(let u=0;u<this.ringAge.length;u+=1){this.ringAge[u]+=e;const f=this.ringAge[u]/.45,h=f<1?.03+f*.14:0;a.copy(this.ringAt[u]).scale(new L(h,h,h)),this.rings.setMatrixAt(u,a)}this.rings.instanceMatrix.needsUpdate=!0,Math.random()<e*9*s*(1-r)&&this.mote({x:n.x+(Math.random()-.5)*11,y:n.y+(Math.random()-.4)*6,z:n.z+Math.random()*4,vx:.12+Math.random()*.2,vy:.04,vz:(Math.random()-.5)*.15,span:4+Math.random()*3,size:.02,r:1.3,g:1.1,b:.7}),Math.random()<e*7*o*(1-r)&&this.mote({x:n.x+(Math.random()-.5)*30,y:Math.max(.6,n.y+(Math.random()-.5)*8),z:n.z-7-Math.random()*10,vx:(Math.random()-.5)*.5,vy:.12+Math.random()*.2,vz:(Math.random()-.5)*.5,span:3.5+Math.random()*3,size:.085,r:2.4,g:2.6,b:.7}),this.kit.renderer.getDrawingBufferSize(this.size),this.scale.value=this.size.y*1.15;let l=0;for(let u=this.motes.length-1;u>=0;u-=1){const f=this.motes[u];f.life-=e,f.life<=0&&(this.motes[u]=this.motes[this.motes.length-1],this.motes.pop())}for(const u of this.motes){const f=1-Math.min(1,e*.8);u.vy+=u.lift*e,u.span<3&&(u.vx*=f,u.vy*=f,u.vz*=f),u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e;const h=u.life/u.span;this.places.set([u.x,u.y,u.z],l*3),this.looks.set([u.r,u.g,u.b,Math.min(1,(1-h)*6)*Math.min(1,h*2.5)*.75],l*4),this.sizes[l]=u.size*2,l+=1}for(let u=0;u<this.lamps.length;u+=8)this.places.set([this.lamps[u],this.lamps[u+1],this.lamps[u+2]],l*3),this.looks.set([this.lamps[u+4],this.lamps[u+5],this.lamps[u+6],this.lamps[u+7]],l*4),this.sizes[l]=this.lamps[u+3]*2,l+=1;this.lamps.length=0;const c=this.points.geometry;c.setDrawRange(0,l),c.getAttribute("position").needsUpdate=!0,c.getAttribute("aLook").needsUpdate=!0,c.getAttribute("aSize").needsUpdate=!0}clear(){this.motes.length=0,this.lamps.length=0}}const Xd=196,fb=[0,2,4,7,9],Gt=t=>{const e=Math.floor(t/5);return Xd*Math.pow(2,e+fb[(t%5+5)%5]/12)},Kh=[[-12,7,11,14],[-15,4,9,12],[-8,4,7,14],[-7,5,9,12]],db=[[-15,0,7,11],[-7,0,4,9],[-12,4,7,14],[-17,2,7,9]],qg=[[[0,0],[2,1],[1,2]],[[2,0],[1,1],[0,2],[-1,3.5]],[[0,0],[1,.5],[3,1.5]],[[4,0],[2,1.5]],[[0,0],[3,1],[2,1.5],[0,3]],[[1,0],[0,2]],[[-1,0],[0,1],[2,2],[4,3],[3,5]]];function pb(t){const{ctx:e,out:n}=t.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=12,i.ratio.value=4,i.attack.value=.005,i.release.value=.3,i.connect(n);const r=e.createGain();r.gain.value=.9,r.connect(i);const s=Math.floor(e.sampleRate*2.4),o=e.createBuffer(2,s,e.sampleRate);for(let q=0;q<2;q+=1){const Y=o.getChannelData(q);for(let k=0;k<s;k+=1)Y[k]=(Math.random()*2-1)*Math.pow(1-k/s,3.4)}const a=e.createConvolver();a.buffer=o;const l=e.createGain();l.gain.value=.42,l.connect(a),a.connect(i);const c=e.createBuffer(1,e.sampleRate*4,e.sampleRate),u=c.getChannelData(0);for(let q=0;q<u.length;q+=1)u[q]=Math.random()*2-1;const f=(q,Y,k)=>{const C=e.createBufferSource();C.buffer=c,C.loop=!0,C.playbackRate.value=.8+Math.random()*.4;const $=e.createBiquadFilter();$.type=q,$.frequency.value=Y,$.Q.value=k;const Z=e.createGain();return Z.gain.value=0,C.connect($),$.connect(Z),Z.connect(r),C.start(),{gain:Z,filter:$}},h=f("lowpass",380,.4),p=f("bandpass",2600,.5),m=f("highpass",2400,.3),y=f("bandpass",620,.6),v=f("bandpass",1500,1.1),d=e.createGain();d.gain.value=0,d.connect(r);for(const[q,Y]of[[4300,17],[4720,21]]){const k=e.createOscillator();k.frequency.value=q;const C=e.createGain();C.gain.value=.5;const $=e.createOscillator();$.type="square",$.frequency.value=Y;const Z=e.createGain();Z.gain.value=.5,$.connect(Z),Z.connect(C.gain),k.connect(C),C.connect(d),k.start(),$.start()}const g=e.createGain();g.gain.value=0;const M=e.createBiquadFilter();M.type="lowpass",M.frequency.value=720,g.connect(M),M.connect(r);const x=[168,187].map(q=>{const Y=e.createOscillator();return Y.type="sawtooth",Y.frequency.value=q,Y.connect(g),Y.start(),Y}),w=e.createGain();w.gain.value=0;const E=e.createBiquadFilter();E.type="lowpass",E.frequency.value=620,w.connect(E),E.connect(r),E.connect(l);const _=Kh[0].map((q,Y)=>{const k=e.createOscillator();k.type=Y===0?"sine":"triangle",k.frequency.value=Xd*Math.pow(2,q/12),k.detune.value=(Y-1.5)*5;const C=e.createGain();return C.gain.value=Y===0?.42:.2,k.connect(C),C.connect(w),k.start(),k}),S=(q,Y,k,C,$={})=>{const Z=e.createOscillator();Z.type=$.type??"sine",Z.frequency.setValueAtTime(q,Y),$.to&&Z.frequency.exponentialRampToValueAtTime($.to,Y+($.glide??k));const re=e.createGain();re.gain.setValueAtTime(1e-4,Y),re.gain.exponentialRampToValueAtTime(Math.max(2e-4,C),Y+($.attack??.006)),re.gain.exponentialRampToValueAtTime(1e-4,Y+k);const ge=e.createStereoPanner();ge.pan.value=Math.max(-1,Math.min(1,$.side??0)),Z.connect(re),re.connect(ge),ge.connect(r);const He=e.createGain();He.gain.value=$.echo??.6,ge.connect(He),He.connect(l),Z.start(Y),Z.stop(Y+k+.05)},R=(q,Y,k,C=0)=>{S(q,Y,1.5,k,{side:C,echo:.9}),S(q*2.76,Y,.28,k*.22,{side:C,echo:.5})},b=(q,Y,k,C,$)=>{const Z=e.createBufferSource();Z.buffer=c;const re=e.createBiquadFilter();re.type="bandpass",re.Q.value=1.1,re.frequency.setValueAtTime(k,q),re.frequency.exponentialRampToValueAtTime(C,q+Y);const ge=e.createGain();ge.gain.setValueAtTime(1e-4,q),ge.gain.exponentialRampToValueAtTime($,q+Y*.3),ge.gain.exponentialRampToValueAtTime(1e-4,q+Y),Z.connect(re),re.connect(ge),ge.connect(r),ge.connect(l),Z.start(q,Math.random()*2,Y+.1)},D=q=>{const Y=Math.random()*1.8-.9,k=2300+Math.random()*1900,C=Math.floor(Math.random()*3),$=C===0?2:3+Math.floor(Math.random()*5),Z=.008+Math.random()*.018;for(let re=0;re<$;re+=1){const ge=q+re*(C===1?.09:.2)+Math.random()*.02,He=k*(C===2?1+.13*(re%3):1-re*.03);S(He,ge,C===0?.24:.09,Z,{to:He*(C===0?.76:1.22),side:Y,echo:1.3,attack:.012})}},O=(q,Y)=>{const k=Math.random()*1.6-.8;if(Math.random()<.6)S(1900+Math.random()*2600,q,.035+Math.random()*.03,Y,{side:k,echo:.4,attack:.002});else{const C=420+Math.random()*380;S(C,q,.09,Y*1.7,{to:C*.72,side:k,echo:.5,attack:.003})}},V=q=>{b(q,4.6,120,48,.2),b(q+1.5,3.4,90,60,.13)};let N=0,G=!1,ie=9,F=1.5,B=4,P=0,U=0,J=6;return{update(q,Y){if(e.state!=="running")return;const k=e.currentTime;N+=q;const C=.5+.3*Math.sin(N*.31)+.2*Math.sin(N*.83+1),$=(Z,re,ge=.4)=>Z.gain.setTargetAtTime(re,k,ge);if($(h.gain,.05+.07*C*(.5+Y.wind)),h.filter.frequency.setTargetAtTime(260+260*C,k,.6),$(p.gain,.006+.012*C*(.4+Y.wind)),$(m.gain,Y.rain*.052),$(y.gain,Y.rain*.14),$(v.gain,Math.min(1,Y.speed)*.014,.12),$(d,Math.max(0,Y.night-.15)*.0065,1.5),$(g,Y.bees*.011,.5),x.forEach((Z,re)=>Z.frequency.setTargetAtTime((re?187:168)*(1+.07*Math.sin(N*(2.3+re))+.04*Math.sin(N*5.7)),k,.1)),$(w,.03+Y.green*.025,2),E.frequency.setTargetAtTime(420+520*(1-Y.night)*(1-Y.rain*.5),k,2),!G&&Y.rain>.12&&(G=!0,Math.random()<.7&&V(k+1.2)),G&&Y.rain<.05&&(G=!1,[4,7,9,11,14].forEach((Z,re)=>R(Gt(Z),k+.3+re*.34,.022,(re-2)*.22))),Math.random()<q*15*Y.rain&&O(k+Math.random()*.04,.005+Math.random()*.014),F-=q*(1-Y.rain*.92)*(1-Math.min(1,Y.night*1.3)),F<=0&&(D(k+.02),F=.7+Math.random()*4.5),ie-=q*Y.night,ie<=0){ie=9+Math.random()*8;const Z=Math.random()*1.6-.8;[0,.62,.86,1.06].forEach((re,ge)=>S(392,k+re,ge===3?.8:ge===0?.42:.17,.016,{to:372,side:Z,echo:1.6,attack:.05}))}if(P-=q,P<=0){P=15,U=(U+1)%Kh.length;const Z=(Y.day>.8?db:Kh)[U];_.forEach((re,ge)=>re.frequency.setTargetAtTime(Xd*Math.pow(2,Z[ge]/12),k,1.6))}if(B-=q,B<=0){const Z=Y.day>.8;J=Math.max(Z?0:3,Math.min(Z?7:11,J+Math.round((Math.random()-.5)*4)));const re=qg[Math.floor(Math.random()*qg.length)],ge=(Z?.62:.44)+Y.rain*.12,He=Math.random()*.8-.4;let me=0;for(const[qe,Ne]of re)R(Gt(J+qe),k+.02+Ne*ge,.027*(Ne===0?1:.76),He+qe*.06),me=Ne*ge;Math.random()<.35&&R(Gt(J-5),k+.02,.02,-He),B=me+2.8+Math.random()*4.6*(1.2-Math.min(.7,Y.green*1.4))}},play(q){const Y=e.currentTime+.01;if(q==="grow")b(Y,.95,500,2600,.07),S(98,Y,1,.1,{to:147,attack:.12,echo:.3}),[5,7,9].forEach((k,C)=>R(Gt(k),Y+.08+C*.09,.034));else if(q==="dry")b(Y,.5,700,1500,.035),R(Gt(4),Y+.04,.03);else if(q==="bud")S(Gt(9),Y,.22,.028,{to:Gt(10),glide:.1});else if(q==="join")S(420,Y,.28,.12,{to:980,glide:.14}),[2,5,7,9,12].forEach((k,C)=>R(Gt(k),Y+.16+C*.13,.055,(C-2)*.2)),b(Y+.2,1.6,700,3200,.03);else if(q==="find")[10,12,14].forEach((k,C)=>{R(Gt(k),Y+C*.11,.04),S(Gt(k)*3,Y+C*.11,.7,.005,{echo:1.4})});else if(q==="wake")S(300,Y,.34,.05,{to:470,glide:.25,attack:.05}),S(360,Y+.38,.4,.045,{to:620,glide:.2,attack:.05});else if(q==="tuck")[7,5,4,2].forEach((k,C)=>R(Gt(k),Y+C*.17,.045)),b(Y,1.1,1400,500,.03);else if(q==="shelter")b(Y,.42,900,2400,.045),S(Gt(4),Y,.5,.03,{to:Gt(5),glide:.18,attack:.03});else if(q==="seed")[11,13].forEach((k,C)=>R(Gt(k),Y+C*.07,.036,.2));else if(q==="plant")S(150,Y,.24,.13,{to:82,glide:.12,echo:.3}),b(Y,.35,420,900,.05),[4,7].forEach((k,C)=>R(Gt(k),Y+.16+C*.12,.04));else if(q==="sprout")[2,4,7,9,11].forEach((k,C)=>R(Gt(k),Y+C*.15,.036,(C-2)*.25));else if(q==="aim")[5,7,9,12,14].forEach((k,C)=>{R(Gt(k),Y+C*.09,.044,(C-2)*.2),R(Gt(k-5),Y+C*.09,.02)});else if(q==="light")S(Gt(12),Y,1.1,.026,{to:Gt(14),glide:.3,attack:.04,echo:1.3});else if(q==="door")[9,12].forEach((k,C)=>R(Gt(k),Y+C*.14,.04,C*.4-.2));else if(q==="wren")for(let k=0;k<22;k+=1){const C=4200+900*Math.sin(k*1.9)+(k>9&&k<17?700:0);S(C,Y+k*.062,.05,.011,{to:C*(k%2?1.18:.86),side:-.35,echo:.9,attack:.006})}else q==="dusk"?[0,4,7,9].forEach((k,C)=>R(Gt(k),Y+C*.42,.055)):[5,7,10].forEach((k,C)=>R(Gt(k),Y+C*.3,.045))},bloom(q){if(e.state!=="running")return;const Y=8+[0,2,4,1,3,6,5][q%7];R(Gt(Y),e.currentTime+.01,.026,Math.sin(q*1.7)*.6)},drip(q,Y){if(e.state!=="running")return;const k=.13/(1+q*q*.09);if(k<.003)return;const C=760+Math.random()*520;S(C,e.currentTime+.01,.16,k,{to:C*1.75,glide:.07,side:Y,echo:1.2,attack:.003})}}}const Zs={position:new L,normal:new L},Yg=new L,$g=new L,cc=new L,Zh=new L,Kg=new it,Jh=new rn;function ys(t,e,n,i,r,s,o=1){e.at(n,i,Zs),e.along(n,Yg),e.up(n,i,$g),cc.copy(Yg).multiplyScalar(Math.cos(r)).addScaledVector($g,Math.sin(r)),Zh.crossVectors(Zs.normal,cc).normalize(),cc.crossVectors(Zh,Zs.normal).normalize(),Kg.makeBasis(Zh,Zs.normal,cc),Jh.setFromRotationMatrix(Kg),t.position.copy(Zs.position).addScaledVector(Zs.normal,s),o>=1?t.quaternion.copy(Jh):t.quaternion.slerp(Jh,o)}const mb=2.6;function Nx(t){const i=[],r=[],s=[];for(let a=0;a<=92;a+=1){const l=a/92,c=l*mb*Math.PI*2,u=Math.exp((l-1)*2.15),f=.2*u,h=.155*u;for(let p=0;p<=16;p+=1){const m=p/16*Math.PI*2,y=f+Math.cos(m)*h;if(i.push(Math.sin(m)*h*1.12+(1-u)*t,Math.cos(c)*y,Math.sin(c)*y),r.push(l*6,p/16),a<92&&p<16){const v=a*17+p;s.push(v,v+1,v+16+1,v+1,v+16+2,v+16+1)}}}const o=new Mt;return o.setAttribute("position",new De(i,3)),o.setAttribute("uv",new De(r,2)),o.setIndex(s),o.computeVertexNormals(),o}class gb{constructor(e,n){this.wall=n,this.group=new It,this.u=0,this.v=0,this.mood="asleep",this.shelter=0,this.out=0,this.heading=0,this.speed=0,this.stretch=0,this.ride=0,this.stalks=[],this.head=new It;const i=_m(e);i.map.repeat.set(2,2),i.bump.repeat.set(2,2);const r=new il({map:i.map,bumpMap:i.bump,bumpScale:.5,color:16769204,roughness:.38,clearcoat:.5,clearcoatRoughness:.35}),s=new nn(1,28,16),o=s.getAttribute("position");for(let u=0;u<o.count;u+=1){const f=o.getZ(u),h=o.getY(u),p=f<0?1-.62*f*f:1-.32*f*f,m=Math.max(0,f-.35);o.setXYZ(u,o.getX(u)*.115*p*(h<-.2?1.25:1),Math.max(-.02,h*.09*p+.05)+m*m*.22,f*.44)}s.computeVertexNormals(),this.foot=new Tt(s,r),this.foot.castShadow=!0,this.footRest=new Float32Array(o.array),this.group.add(this.foot);const a=new Jt({map:i.map,color:2760987,roughness:.15});for(const[u,f,h,p]of[[-.045,.2,.0085,-.28],[.045,.2,.0085,.28],[-.035,.07,.006,-.5],[.035,.07,.006,.5]]){const m=new It,y=new Tt(new mr(h*.75,h*1.7,f,8).translate(0,f/2,0),r);y.castShadow=!0,m.add(y);const v=new Tt(new nn(f>.1?.018:.009,10,8),f>.1?a:r);v.position.y=f,m.add(v),m.position.set(u,f>.1?.03:-.02,f>.1?0:.05),m.rotation.set(f>.1?.42:1.35,0,-p),this.stalks.push(m),this.head.add(m)}this.group.add(this.head);const l=ib(e),c=new Tt(Nx(.19),new il({map:l.map,bumpMap:l.bump,bumpScale:1.4,roughness:.34,clearcoat:.7,clearcoatRoughness:.25,side:En}));c.castShadow=!0,c.receiveShadow=!0,c.rotation.set(2.5,0,.16),this.shell=new It,this.shell.add(c),this.shell.position.set(-.045,.31,-.07),this.group.add(this.shell),this.group.scale.setScalar(1.35)}reset(e,n){this.u=e,this.v=n,this.mood="asleep",this.heading=.4,this.speed=0,this.out=0,this.shelter=0,this.pose(0,1)}settle(e,n){this.ride+=(e.heightAt(this.u,this.v)*.85-this.ride)*Et(4,n)}get gliding(){return this.speed>.15&&this.out>.4}distance(e,n){return Math.hypot(this.u-e,this.v-n)}update(e){const{dt:n}=e,i=this.distance(e.playerU,e.playerV),r=Math.hypot(mt.u-this.u,mt.v-this.v);let s=this.u,o=this.v,a=.1,l=0,c=1;if(this.mood==="asleep")c=0;else if(this.mood==="abed")c=.08;else if(e.sheltering&&i<2.4)this.mood="tucked",s=e.playerU,o=e.playerV,a=.62,l=1.3,c=.62;else if(e.need==="night"||e.evening)this.mood="roaming",s=mt.u,o=mt.v,a=.12,l=1.15,r<.2&&(this.mood="abed");else if(e.need!==null&&e.shade){s=e.shade.u+.35,o=e.shade.v-.15,a=.3,l=1.25;const v=Math.hypot(s-this.u,o-this.v)<.45;this.mood=v?"shaded":"roaming",c=v?.4:.8}else e.need!==null?(this.mood="hiding",c=.06):(this.mood="roaming",e.lead&&i<5?(s=e.lead.u,o=e.lead.v,a=.7,l=.8):i>1.25&&(s=e.playerU,o=e.playerV,a=1.2,l=i<9?1:.6));const u=s-this.u,f=o-this.v,h=Math.hypot(u,f),p=Xe(.42,1,Ge(e.field.coverAt(this.u,this.v)*1.3,0,1)),m=h>a&&this.out>.5?l*p:0;if(this.speed+=(m-this.speed)*Et(2.2,n),h>a){let v=Math.atan2(f,u)+(bn(e.time*.4,0,3)-.5)*.7-this.heading;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;this.heading+=v*Et(1.8,n)}const y=h>a*.8?this.speed:this.speed*.2;this.u=Ge(this.u+Math.cos(this.heading)*y*n,-jn,jn),this.v=Ge(this.v+Math.sin(this.heading)*y*n,.7,At.farEdge(this.u)-.3),this.out+=(c-this.out)*Et(c>this.out?1.5:3,n),this.settle(e.field,n),this.stretch=(this.stretch+this.speed*n*5)%(Math.PI*200),this.pose(e.time,Et(6,n))}rest(e,n){const i=this.mood==="asleep"||this.mood==="abed"?.06:.85;this.out+=(i-this.out)*Et(1,e),this.speed=0,this.pose(n,1)}pose(e,n){ys(this.group,this.wall,this.u,this.v,this.heading,.07+this.ride,n);const i=this.foot.geometry.getAttribute("position"),r=Xe(.42,1,this.out),s=.03*Math.min(1,this.speed*2);for(let o=0;o<i.count;o+=1){const a=this.footRest[o*3+2],l=1+Math.sin(a*26-this.stretch)*s;i.setXYZ(o,this.footRest[o*3]*Xe(.8,1,this.out),this.footRest[o*3+1]*l*Xe(.7,1,this.out),a*r*(1+Math.sin(this.stretch*.5)*s*1.4))}i.needsUpdate=!0,this.head.position.set(0,.125*Xe(.6,1,this.out),.4*r),this.head.scale.setScalar(Math.max(.001,Ge((this.out-.12)*1.6,0,1)));for(let o=0;o<this.stalks.length;o+=1){const a=o<2;this.stalks[o].rotation.x=(a?.42:1.35)+Math.sin(e*1.3+o*2)*.14,this.stalks[o].scale.y=1+Math.sin(e*.9+o*1.7)*.08}this.shell.position.y=Xe(.24,.31,this.out)+Math.sin(this.stretch)*.006,this.shell.rotation.z=Math.sin(this.stretch*.5)*.05,this.shell.rotation.x=Math.sin(e*.8)*.02}}const uc=(t,e=28)=>new zu(t.map(([n,i])=>new Re(n,i)),e);class vb{constructor(e,n){this.wall=n,this.group=new It,this.all=[],this.stock=[];const i=_m(e),r=xm(e),s=(_,S,R=0)=>new Jt({map:i.map,bumpMap:i.bump,bumpScale:1,color:_,roughness:S,metalness:R,side:En}),o=(_,S)=>{const R=new Tt(_,S);return R.castShadow=!0,R.receiveShadow=!0,R},a=(_,S,R,b,D,...O)=>{const V=new It;V.add(...O),V.scale.setScalar(D),V.visible=!1,this.group.add(V),this.stock.push({name:_,line:S,u:R,v:b,found:!1,age:0,object:V})},l=o(Nx(0).scale(.45,1,1).rotateZ(Math.PI/2),s(13285268,.8));a("Ammonite","An ammonite. This stone was sea floor once.",-11.8,At.crest(-11.8)-1.1,1.25,l);const c=o(uc([[0,0],[.09,.03],[.12,.12],[.1,.24],[.03,.31],[0,.34]]),s(12880453,.4)),u=o(uc([[.02,0],[.11,.02],[.145,.08],[.12,.13],[.1,.13]]),new Jt({map:r.map,bumpMap:r.bump,bumpScale:4,color:13674616,roughness:.9,side:En}));u.position.y=-.03;const f=new It;f.add(c,u),f.rotation.set(1.35,.3,.2),f.position.y=.13,a("Acorn","An acorn a jay hid and forgot.",-14.4,At.crest(-14.4)+1.5,1.2,f);const h=new Ds(.22,1,10,24).rotateX(-Math.PI/2),p=h.getAttribute("position");for(let _=0;_<p.count;_+=1){const S=p.getZ(_)+.5,R=p.getX(_),b=Math.sin(Math.min(1,S*1.15+.06)*Math.PI)**.6;p.setXYZ(_,R*b+.09*S*S,.03+.22*(S-.45)**2+Math.abs(R)*.5,p.getZ(_)+Math.abs(R)*.5)}h.computeVertexNormals();const m=o(h,s(8366560,.55)),y=o(new mr(.006,.012,1.15,6).rotateX(Math.PI/2).translate(.02,.05,0),s(16051416,.5));a("Feather","A jay's feather, blue at the edge.",.9,At.crest(.9)+1.3,.95,m,y);const v=o(new nn(.2,28,14,0,Math.PI*2,0,Math.PI*.52),s(10476768,.45));v.rotation.x=2.5,v.scale.set(1,1.2,1),v.position.y=.17,a("Eggshell","Half a thrush's egg. Whoever was in it has flown.",6.1,At.lowerTop(6.1)+.55,1.15,v);const d=o(uc([[0,.03],[.07,.03],[.17,.035],[.2,.07],[.23,.06],[.235,.02],[.2,0],[0,0]]),s(15777378,.32,.85)),g=[[-.05,-.05],[.05,-.05],[-.05,.05],[.05,.05]].map(([_,S])=>{const R=o(new mr(.02,.02,.012,10),s(2760724,1));return R.position.set(_,.036,S),R});a("Brass button","A brass button from somebody's good coat.",-8.7,At.lowerTop(-8.7)+.9,1.15,d,...g);const M=o(uc([[.15,0],[.165,.02],[.145,.04],[.13,.2],[.1,.29],[.04,.32],[0,.325]]),s(14673646,.28,.9));M.rotation.z=.5,M.position.y=.05,a("Thimble","A thimble. A wren has been using it as a bath.",13.2,At.lowerTop(13.2)+.7,1.2,M);const x=o(new nn(.17,28,20),new il({map:r.map,color:10481880,roughness:.04,clearcoat:1,envMapIntensity:3,emissive:3116920,emissiveIntensity:.4}));x.position.y=.16,a("Marble","A green glass marble, warm from the sun.",9.7,1.55,1.1,x);const w=[[0,.24,0],[0,.24,Math.PI/3],[0,.24,-Math.PI/3]].map(([,_,S])=>{const R=o(new Ns(.03,.02,_*2),s(3814443,1));return R.rotation.y=S,R}),E=o(new dm(.27,.014,6,40).rotateX(Math.PI/2),s(3814443,1));a("Mason's mark","A mason's mark. Somebody was proud of this stone.",14.6,At.crest(14.6)-1,.8,...w,E)}lay(e,n){const i=this.stock.map(r=>({find:r,key:e()})).sort((r,s)=>r.key-s.key);this.all=[],i.forEach(({find:r},s)=>{r.found=!1,r.age=0,r.object.visible=s<n,!(s>=n)&&(Math.hypot(r.u-mt.u,r.v-mt.v)<1&&(r.u+=1.4),ys(r.object,this.wall,r.u,r.v,e()*1.2+.4,.05),this.all.push(r))})}nearest(e,n){let i=null,r=1/0;for(const s of this.all){const o=Math.hypot(s.u-e,s.v-n);!s.found&&o<r&&(r=o,i=s)}return i}update(e){for(const n of this.all)n.found&&(n.age+=e,ys(n.object,this.wall,n.u,n.v,.8+.5*Math.exp(-n.age*1.5)*Math.sin(n.age*5),.05+.27*(1-Math.exp(-n.age*1.8))))}}const _b=1.35,xb=1.7;class Mb{constructor(e,n){this.wall=e,this.air=n,this.group=new It,this.all=[],this.wait=0,this.carried=new yg(14411882,0,7,1.6),this.porch=new yg(16765562,0,8,1.5),this.goal=new L,this.point={position:new L,normal:new L},this.onCaught=()=>{},this.onDoor=()=>{},this.wall.at(mt.u,mt.v,this.point),this.porch.position.copy(this.point.position).addScaledVector(this.point.normal,1.5),this.group.add(this.carried,this.porch)}clear(){this.all.length=0,this.wait=0,this.carried.intensity=0,this.porch.intensity=0}count(e){let n=0;for(const i of this.all)i.where===e&&(n+=1);return n}nearest(e,n){let i=null;for(const r of this.all){if(r.where!=="wild")continue;const s=Math.hypot(r.u-e,r.v-n);(!i||s<i.distance)&&(i={fly:r,distance:s})}return i}wake(e){const n=e.perches().filter(s=>Math.hypot(s.u-e.u,s.v-e.v)>3.2&&Math.hypot(s.u-mt.u,s.v-mt.v)>2.4&&this.all.every(o=>Math.hypot(o.u-s.u,o.v-s.v)>1.9)).sort((s,o)=>Math.hypot(s.u-e.u,s.v-e.v)-Math.hypot(o.u-e.u,o.v-e.v));if(n.length===0)return;const{u:i,v:r}=n[0];this.wall.at(i,r,this.point),this.all.push({u:i,v:r,at:this.point.position.clone().addScaledVector(this.point.normal,.4),seed:Math.random()*40,where:"wild",age:0,place:0})}update(e){const{dt:n,time:i}=e;this.wait-=n,this.wait<=0&&this.all.length<e.most&&(this.wait=3.2,this.wake(e));const r=Math.hypot(e.u-mt.u,e.v-mt.v)<xb;let s=0;for(const o of this.all){o.age+=n;const a=o.seed;if(o.where==="wild")this.wall.at(o.u+Math.sin(i*.5+a)*.5,o.v+Math.sin(i*.37+a*2)*.35,this.point),this.goal.copy(this.point.position).addScaledVector(this.point.normal,.75+.2*Math.sin(i*.8+a)),this.goal.y+=.25,o.at.lerp(this.goal,Et(1.6,n)),e.playing&&o.age>.8&&Math.hypot(o.u-e.u,o.v-e.v)<_b&&(o.where="riding",o.age=0,this.onCaught(o.at,this.count("riding")));else if(o.where==="riding"){const f=i*1.1+s*2.4+a;this.goal.copy(e.stand).addScaledVector(e.normal,.95+.14*Math.sin(i*1.7+a)),this.goal.x+=Math.cos(f)*.46,this.goal.y+=.3+Math.sin(f*1.3)*.16,this.goal.z+=Math.sin(f)*.3,o.at.lerp(this.goal,Et(5,n)),s+=1,e.playing&&r&&o.age>.6+s*.35&&(o.where="door",o.age=0,o.place=this.count("door")-1,this.onDoor(o.at,o.place+1))}else{const h=Math.ceil(o.place/2)*(o.place%2===0?1:-1)*.42;this.wall.at(mt.u+Math.sin(h)*1.15,mt.v+Math.cos(h)*.95,this.point),this.goal.copy(this.point.position).addScaledVector(this.point.normal,.42+.06*Math.sin(i*1.2+a)),this.goal.y+=.05*Math.sin(i*.9+a),o.at.lerp(this.goal,Et(2.4,n))}const l=o.where==="wild"?.55+.45*Math.max(0,Math.sin(i*2.1+a)):.82+.18*Math.sin(i*2.1+a),c=Math.min(1,o.age*1.5+(o.where==="wild"?0:1)),u=o.where==="door"?1:0;this.air.lamp(o.at.x,o.at.y,o.at.z,.62,1.5+u*.5,1.7-u*.2,.42,.55*l*c),this.air.lamp(o.at.x,o.at.y,o.at.z,.16,3.2,3.2,1.6,l*c)}this.carried.position.copy(e.stand).addScaledVector(e.normal,1.1),this.carried.intensity+=(Math.min(5,s)*1.5-this.carried.intensity)*Et(3,n),this.porch.intensity+=(Math.min(6,this.count("door"))*1-this.porch.intensity)*Et(2,n)}}const yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`,Sb=`
#if NUM_DIR_LIGHTS > 0
  vec3 sunward = directionalLights[ 0 ].direction;
  float through = pow(max(dot(normalize(vViewPosition), -sunward), 0.0), 2.5) * 0.55 + max(-dot(normal, sunward), 0.0) * 0.12;
  outgoingLight += diffuseColor.rgb * directionalLights[ 0 ].color * through * 0.3;
#endif
#include <opaque_fragment>`;function pl(t){return t.replace("#include <normal_fragment_begin>",yb).replace("#include <opaque_fragment>",Sb)}const wb={blade:Lx,petal:Mm,down:Ix};function gr(t,e,n){const{map:i,bump:r}=wb[e](t),s=n.emissive??0,o=n.emissiveIntensity??0;if(t.quality==="low")return new cx({map:i,vertexColors:!0,side:En,emissive:s,emissiveIntensity:o});const a=new Jt({map:i,vertexColors:!0,side:En,roughness:n.roughness,emissive:s,emissiveIntensity:o});return n.relief&&(a.bumpMap=r,a.bumpScale=n.relief),a}const Eb=[.5,0,1,.6,0,.6,0,.6,1,.6,.5,1];function ml(t,e){const n=t.getAttribute("position"),i=new Float32Array(n.count*2);for(let r=0;r<n.count;r+=1)i[r*2]=n.getX(r)*e,i[r*2+1]=(n.getZ(r)+n.getY(r)*.7)*e;return t.setAttribute("uv",new un(i,2)),t}const hc=560,Zg=[16777215,16767466,16773288,14275327,16759241,13626111];function Tb(){const t=[],e=[],n=[],i=[],r=(l,c,u,f)=>{for(let h=0;h<3;h+=1)t.push(...l[h]),i.push(l[h][0]*2,.9,l[h][2]*2),e.push(...f>0?[c[h],c[h],c[h]]:[.36,.5,.16]),n.push(u[h],f)};for(const l of[0,2.1,4.2]){const c=Math.cos(l)*.03,u=Math.sin(l)*.03;r([[c,0,u],[-c,0,-u],[0,1,0]],[1,1,1],[0,0,0],0)}for(const l of[.4,3.4])r([[0,.3,0],[Math.cos(l)*.2,.5,Math.sin(l)*.2],[Math.cos(l+.5)*.12,.44,Math.sin(l+.5)*.12]],[1,1,1],[0,0,0],0);for(let l=0;l<6;l+=1){const c=l/6*Math.PI*2,u=(M,x,w)=>[Math.cos(c+M)*x,1+w,Math.sin(c+M)*x],f=u(0,.03,0),h=u(-.36,.17,.03),p=u(.36,.17,.03),m=u(-.43,.36,.06),y=u(.43,.36,.06),v=u(-.2,.49,.03),d=u(.2,.49,.03),g=u(0,.52,.015);r([f,p,h],[.7,.86,.86],[0,.17,.17],1),r([h,p,y],[.86,.86,.97],[.17,.17,.36],1),r([h,y,m],[.86,.97,.97],[.17,.36,.36],1),r([m,y,d],[.97,.97,1.04],[.36,.36,.49],1),r([m,d,v],[.97,1.04,1.04],[.36,.49,.49],1),r([v,d,g],[1.04,1.04,1.06],[.49,.49,.5],1)}const s=new Mt,a=new Cs(.085,1).scale(1,.7,1).translate(0,1.03,0).getAttribute("position");for(let l=0;l<a.count;l+=1)t.push(a.getX(l),a.getY(l),a.getZ(l)),i.push(0,1,0),e.push(1,.72,.16),n.push(0,0);return s.setAttribute("position",new De(t,3)),s.setAttribute("normal",new De(i,3)),s.setAttribute("color",new De(e,3)),s.setAttribute("aFold",new De(n,2)),ml(s,1.6)}class Ab{constructor(e,n,i){this.wall=n,this.all=[],this.rand=Kn(17),this.point={position:new L,normal:new L},this.onOpen=()=>{};const r=Tb();this.state=new ur(new Float32Array(hc*2),2),this.state.setUsage(q1),this.hue=new ur(new Float32Array(hc*3),3),r.setAttribute("aState",this.state),r.setAttribute("aHue",this.hue);const s=gr(e,"petal",{roughness:.55});s.onBeforeCompile=o=>{o.uniforms.uTime=i.time,o.uniforms.uWind=i.wind,o.vertexShader=`attribute vec2 aFold;
attribute vec2 aState;
attribute vec3 aHue;
uniform float uTime;
uniform float uWind;
varying vec3 vHue;
${o.vertexShader}`.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float open = aState.y;
        vHue = mix(vec3(1.0), mix(aHue * vec3(0.62, 0.78, 0.5), aHue, open), aFold.y);
        transformed.xz *= mix(1.0, mix(0.2, 1.0, open), step(0.01, aFold.x));
        transformed.y += (1.0 - open) * aFold.x * 0.85 - open * open * aFold.x * 0.1;
        transformed *= aState.x;
        transformed.x += sin(uTime * 1.9 + instanceMatrix[3].x * 5.0 + instanceMatrix[3].y * 3.0) * (0.04 + uWind * 0.14) * position.y * aState.x;`),o.fragmentShader=`varying vec3 vHue;
${pl(o.fragmentShader)}`.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vHue;`)},this.mesh=new kn(r,s,hc),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}clear(){this.all.length=0,this.mesh.count=0}get opened(){let e=0;for(const n of this.all)n.opening&&(e+=1);return e}clearOf(e,n,i){for(const r of this.all)if(Math.abs(r.u-e)<i&&Math.hypot(r.u-e,r.v-n)<i)return!1;return this.all.length<hc}plant(e,n,i){if(!this.clearOf(e,n,.2))return!1;const r=this.all.length;this.wall.at(e,n,this.point);const s=this.point.normal.clone();s.y+=.55,s.x+=(this.rand()-.5)*.5,s.z+=(this.rand()-.5)*.3,s.normalize();const o=new rn().setFromUnitVectors(new L(0,1,0),s).multiply(new rn().setFromAxisAngle(new L(0,1,0),this.rand()*6.3)),a=.24+this.rand()*.12;this.mesh.setMatrixAt(r,new it().compose(this.point.position.clone().addScaledVector(this.point.normal,.16),o,new L(a,a,a))),this.mesh.instanceMatrix.needsUpdate=!0;const l=new Ie(Zg[(i+Math.floor(this.rand()*2.6))%Zg.length]);this.hue.setXYZ(r,l.r,l.g,l.b),this.hue.needsUpdate=!0;const c=this.point.position.clone().addScaledVector(this.point.normal,.16).addScaledVector(s,a);return this.all.push({u:e,v:n,grown:0,open:0,wait:0,opening:!1,at:c,visited:!1}),this.mesh.count=this.all.length,!0}update(e,n,i,r){const s=n>.25;for(let o=0;o<this.all.length;o+=1){const a=this.all[o];a.grown+=(1-a.grown)*bb(e),!a.opening&&s&&(a.wait<=0&&(a.wait=.25+Math.min(9,Math.hypot(a.u-i,a.v-r)*.45)+this.rand()*.7),a.wait-=e,a.wait<=0&&a.grown>.5&&(a.opening=!0,this.wall.at(a.u,a.v,this.point),this.onOpen(o,this.point.position))),a.opening&&(a.open=Math.min(1,a.open+e*.9));const l=a.open,c=l*l*(3-2*l)+Math.sin(l*Math.PI)*.22;this.state.setXY(o,a.grown,c)}this.all.length&&(this.state.needsUpdate=!0)}}const bb=t=>1-Math.exp(-3*t);function Dx(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<t.length;++u){const f=t[u];let h=0,p=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==t[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(n)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(n){let u=0;const f=[];for(let h=0;h<t.length;++h){const p=t[h].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+u);u+=t[h].attributes.position.count}l.setIndex(f)}for(const u in s){const f=Jg(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][h]);const m=Jg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Jg(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const u=t[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*n}const o=new e(s),a=new un(o,n,i);let l=0;for(let c=0;c<t.length;++c){const u=t[c];if(u.isInterleavedBufferAttribute){const f=l/n;for(let h=0,p=u.count;h<p;h++)for(let m=0;m<n;m++){const y=u.getComponent(h,m);a.setComponent(h+f,m,y)}}else o.set(u.array,l);l+=u.count*n}return r!==void 0&&(a.gpuType=r),a}const Js=new L(0,1,0);function hs(t,e){const n=Math.max(0,Math.abs(e)-6);return(kr(t*.12,e*.12,3,51)-.5)*(.5+Math.min(5,n*.08))+Math.min(9,n*n*.0016)}function qd(t,e,n){t.onBeforeCompile=i=>{i.uniforms.uTime=e.time,i.uniforms.uWind=e.wind,i.vertexShader=`uniform float uTime;
uniform float uWind;
${i.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz;
      float gust = sin(uTime * 1.1 + root.x * 0.35 + root.z * 0.2) + 0.4 * sin(uTime * 2.7 + root.x * 1.3);
      transformed.x += gust * (0.25 + uWind) * ${n.toFixed(3)} * position.y * position.y;
      transformed.z += gust * 0.5 * uWind * ${n.toFixed(3)} * position.y * position.y;`),i.fragmentShader=pl(i.fragmentShader)}}function Qs(t,e,n,i){const r=new kn(t,e,n),s=new it,o=new Ie;let a=0;for(let l=0;l<n;l+=1)o.set(1,1,1),i(l,s,o)&&(r.setMatrixAt(a,s),r.setColorAt(a,o),a+=1);return r.count=a,r.computeBoundingSphere(),r}function Rb(){const t=Kn(77),e=[],n=[],i=[],r=[];for(let o=0;o<6;o+=1){const a=t()*Math.PI*2,l=.1+t()*.42,c=.65+t()*.5,u=(t()-.5)*.4,f=(t()-.5)*.4,h=.035,p=-Math.sin(a)*h,m=Math.cos(a)*h,y=(v,d)=>{const g=d*(1-v*.9);e.push(u+Math.cos(a)*l*v*v+p*g,c*v,f+Math.sin(a)*l*v*v+m*g),n.push(Math.cos(a)*.3,.9,Math.sin(a)*.3),i.push(.22+v*.75,.3+v*.75,.16+v*.4),r.push(.5+d*.5,v)};for(const[v,d]of[[0,.5],[.5,1]])y(v,-1),y(v,1),y(d,-1),y(d,-1),y(v,1),y(d,1)}const s=new Mt;return s.setAttribute("position",new De(e,3)),s.setAttribute("normal",new De(n,3)),s.setAttribute("color",new De(i,3)),s.setAttribute("uv",new De(r,2)),s}function ym(){const t=[],e=[],n=[],i=[],r=l=>[Math.sin(l*1.75)*.62,l*.86],s=(l,c,u,f)=>{t.push(...l,...c,...u),i.push(.5,0,.5,1,1,.25);for(let h=0;h<3;h+=1)e.push(0,.94,.34),n.push(.5*f,.72*f,.28*f)};for(let l=0;l<15;l+=1){const c=.1+l/15*.9,[u,f]=r(c),[h,p]=r(Math.min(1,c+.055)),m=.27*Math.sin(Math.min(1,(1.06-c)*1.25)*Math.PI*.5)*(.55+.45*$e(0,.3,c));for(const y of[-1,1])s([0,u,f],[y*m,u-m*.22,f+m*.42],[0,h,p],.75+c*.6)}for(let l=0;l<6;l+=1){const[c,u]=r(l/6),[f,h]=r((l+1)/6);s([-.012,c,u],[.012,c,u],[0,f,h],.5)}const a=new Mt;return a.setAttribute("position",new De(t,3)),a.setAttribute("normal",new De(e,3)),a.setAttribute("color",new De(n,3)),a.setAttribute("uv",new De(i,2)),a}function Sm(t,e){const n=gr(t,"blade",{roughness:.62,relief:.8});return qd(n,e,.07),n}function Qg(t,e,n){const i=new Cs(1,e),r=i.getAttribute("position"),s=i.getAttribute("uv"),o=new L;for(let a=0;a<r.count;a+=1){o.fromBufferAttribute(r,a).normalize();const l=.74+.5*bn(o.x*2.4+9,o.y*2.4+o.z*2.1,t)+.2*bn(o.x*7,o.y*7+o.z*6,t+3);r.setXYZ(a,o.x*l,o.y*l*.82,o.z*l),s.setXY(a,s.getX(a)*4*n,s.getY(a)*2.4*n)}return i.computeVertexNormals(),i}function Cb(t,e,n){const i=new It,r=t.quality==="low"?.35:t.quality==="medium"?.65:1,s=Kn(3003),o=Cx(t);o.map.repeat.set(46,46),o.bump.repeat.set(46,46);const a=new Ds(260,260,90,90).rotateX(-Math.PI/2),l=a.getAttribute("position");for(let C=0;C<l.count;C+=1)l.setY(C,hs(l.getX(C),l.getZ(C)));a.computeVertexNormals();const c=new Tt(a,new Jt({map:o.map,bumpMap:o.bump,bumpScale:4,roughness:1}));c.receiveShadow=!0,i.add(c);const u=Rb(),f=gr(t,"blade",{roughness:.7});qd(f,n,.09);const h=new rn,p=new L,m=new L,y={position:new L,normal:new L},v=(C,$,Z,re,ge)=>Qs(u,f,Math.floor(C*r),(He,me,qe)=>{const Ne=(s()-.5)*ge;e.at(Math.max(-21,Math.min(21,Ne)),.45,y);const Ve=y.position.z+$+(Z-$)*Math.pow(s(),1.35);if(kr(Ne*.3,Ve*.3,2,66)<.36)return!1;const Ke=re*(.6+s()*.8);m.set(Ne,hs(Ne,Ve)-.05,Ve),h.setFromAxisAngle(Js,s()*Math.PI*2),me.compose(m,h,p.set(Ke*1.1,Ke,Ke*1.1));const tt=bn(Ne*.2,Ve*.2,4);return qe.setHSL(.17+tt*.08,.42+s()*.12,.27+s()*.1),!0}),d=v(3800,.1,5.6,.42,50);d.receiveShadow=!0,i.add(d,v(2600,7.5,24,1,90),v(5200,-4.6,-34,2.7,110));const g=new mr(.008,.014,1,4,1,!0).translate(0,.5,0).toNonIndexed(),M=new Cs(.03,0).scale(1,.7,1).translate(0,1.02,0),x=Array.from({length:9},(C,$)=>new Bu(.055,6).scale(.55,1,1).translate(0,.075,0).rotateX(-Math.PI/2+.35).rotateY($/9*Math.PI*2).translate(0,1,0).toNonIndexed()),w=Dx([g,M,...x]),E=new Float32Array(w.getAttribute("position").count*3);for(let C=0;C<E.length/3;C+=1){const $=C>=g.getAttribute("position").count+M.getAttribute("position").count,Z=!$&&C>=g.getAttribute("position").count;E[C*3]=$?1:Z?.95:.2,E[C*3+1]=$?1:Z?.6:.32,E[C*3+2]=$?1:Z?.12:.1}w.setAttribute("color",new un(E,3));const _=gr(t,"petal",{roughness:.66});qd(_,n,.09);const S=[16052194,15321162,13073328,14708826,9408470];i.add(Qs(w,_,Math.floor(1100*r),(C,$,Z)=>{const re=(s()-.5)*90,ge=-6-s()*32,He=bn(re*.09,ge*.12,90);m.set(re,hs(re,ge),ge);const me=1.9+s()*1.6;return h.setFromAxisAngle(Js,s()*6),$.compose(m,h,p.set(me,me,me)),Z.setHex(S[Math.floor(He*S.length*.999)]),!0}));const R=Qs(ym(),Sm(t,n),22*9,(C,$,Z)=>{const re=Math.floor(C/9),ge=Kn(700+re),He=re%3===0?1:-1,me=-20+ge()*40;if(He>0&&Math.abs(me)<13)return!1;const qe=He>0?3.4+ge()*2:-4.6-ge()*4,Ne=(He>0?2.1:3.2)*(.8+ge()*.5);return m.set(me,hs(me,qe),qe),h.setFromAxisAngle(Js,C%9*.698+ge()),$.compose(m,h,p.set(Ne,Ne*(.8+.3*bn(C,1,2)),Ne)),Z.setHSL(.24,.5,.42),!0});R.castShadow=!0,i.add(R);const b=Px(t);b.map.repeat.set(3,7),b.bump.repeat.set(3,7);const D=new Jt({map:b.map,bumpMap:b.bump,bumpScale:6,roughness:.95}),O=xm(t),V=new Jt({map:O.map,bumpMap:O.bump,bumpScale:5,roughness:.8}),N=new mr(.62,1,1,18,14,!0).translate(0,.5,0),G=N.getAttribute("position");for(let C=0;C<G.count;C+=1){const $=G.getY(C),Z=Math.atan2(G.getZ(C),G.getX(C)),re=1+.9*Math.exp(-$*13)*(.6+.4*Math.sin(Z*5))+.05*Math.sin(Z*7+$*5);G.setXYZ(C,G.getX(C)*re+.25*Math.sin($*2.4),$,G.getZ(C)*re)}N.computeVertexNormals();const ie=Qg(12,5,1),F=[[-24.6,-1.6,2.5,34],[24.4,-2.6,2.1,30]];for(let C=0;C<12;C+=1){const $=Math.PI*(1.02+C/11*.96),Z=48+s()*34;F.push([Math.cos($)*Z*1.25,Math.sin($)*Z,1+s()*1.1,17+s()*13])}for(let C=0;C<9;C+=1)F.push([-60+C*15+s()*6,52+s()*24,1.2+s(),18+s()*12]);const B=2,P=Qs(N,D,F.length,(C,$)=>{const[Z,re,ge,He]=F[C];return m.set(Z,hs(Z,re)-.6,re),h.setFromAxisAngle(Js,C*1.7),$.compose(m,h,p.set(ge,He,ge)),!0});P.castShadow=!0,P.receiveShadow=!0;const U=(C,$,Z)=>Qs(C,V,(Z-$)*7,(re,ge,He)=>{const me=$*7+re,[qe,Ne,Ve,Ke]=F[Math.floor(me/7)],tt=me%7,Ye=tt*2.4+me,nt=$<B,Nt=tt===0?0:Ke*(nt?.25:.17),yt=nt?.82+tt%3*.12:.54+tt%4*.11;m.set(qe+Math.cos(Ye)*Nt,hs(qe,Ne)+Ke*yt,Ne+Math.sin(Ye)*Nt),Math.abs(qe)<26&&Math.abs(Ne)<4&&(m.y+=3);const St=nt?Ke*(.2+.09*s())+Ve:Ke*(.14+.05*s());return h.setFromAxisAngle(Js,s()*6),ge.compose(m,h,p.set(St,St*.85,St)),He.setHSL(.12+s()*.07,.24,.5+s()*.2),!0}),J=U(ie,0,B);J.castShadow=!0,i.add(P,J,U(Qg(12,4,4),B,F.length));const q=[[-20.6,1.2,1.4,2.2],[-21.8,3.7,.2,2.8],[-20.9,6.2,-1.6,2.2],[-22.6,1.4,3,2.6],[-22,7.6,-2.8,2.4],[20.9,1.1,1.6,2.3],[21.9,3.9,0,2.7],[21.2,6.4,-1.9,2.2],[22.8,1.3,3.2,2.7],[22,7.8,-3,2.5]];for(let C=0;C<26;C+=1){const $=-52+s()*104,Z=-20-s()*26;q.push([$,hs($,Z)+.5,Z,1.7+s()*2.2])}const Y=Qs(ie,V,q.length,(C,$,Z)=>{const[re,ge,He,me]=q[C];return e.at(Math.max(-21,Math.min(21,re)),.45,y),m.set(re,ge,C<10?He+y.position.z-.6:He),h.setFromAxisAngle(Js,C*1.3),$.compose(m,h,p.set(me,me,me)),Z.setHSL(.13,.2,.38+s()*.16),!0});Y.castShadow=!0,Y.receiveShadow=!0,i.add(Y);const k=new Jt({map:o.map,color:11124114,roughness:1});for(let C=0;C<9;C+=1){const $=new Tt(new nn(1,32,12,0,Math.PI*2,0,Math.PI/2),k),Z=105+C%3*26,re=Math.PI*(1.05+C/8*.9);$.position.set(Math.cos(re)*Z*1.2,-3,Math.sin(re)*Z),$.scale.set(46+C%4*10,15+C*7%5*5,30),$.rotation.y=C,i.add($)}return i}function po(t,e,n,i){return t.device==="touch"?e:t.device==="gamepad"?i:n}function Pb(t){return t.day>.955?"The stars are coming out":t.riding>=3||t.riding>0&&t.day>.92?"Carry the lights to the snail's hollow":t.riding>0?`Gather fireflies: ${t.riding} with you`:t.need==="night"&&!t.bedMade?"Line the snail's hollow with moss":t.wild>0?"Creep up to a firefly":t.need==="night"?t.abed?"The snail is in bed. Watch the light go":"The snail is going to bed":t.need==="sun"&&t.awake&&!t.spellDone?"Shelter the snail from the sun":t.rain>.3?t.need==="rain"&&t.awake&&!t.spellDone&&t.opened>11?"Shelter the snail from the rain":"It is raining: bloom":t.drips===0?"Creep toward the dripping water":t.hasGrown?t.awake?t.seeds>0&&t.room?"Plant a seed in dark earth":t.opened===0&&t.buds<12?`Set buds for the rain: ${po(t.input,"hold Bloom","hold E","hold X")}`:t.ripe>0&&t.room?"Gather a seed the bees have left":t.dripsRunning>t.drips?`Follow the drips: ${t.drips} of ${t.dripsInAll}`:t.buds-t.opened<24&&t.day<.7?"Set buds, ready for the rain":t.finds>0?"Look for things left on the wall":"Green the last of the stone":"Wake the snail on the ledge":`Grow: ${po(t.input,"tap Grow","press F or click","pull the right trigger")}`}function jg(t){return t<.09?"Dawn":t<.34?"Morning":t<.5?"Midday":t<.78?"Afternoon":t<.93?"Evening":"Dusk"}const Lb=`
  vec4 threeSides(sampler2D from, vec3 at) {
    vec3 share = pow(abs(normalize(vSide)), vec3(5.0));
    share /= share.x + share.y + share.z;
    return texture2D(from, at.xy) * share.z + texture2D(from, at.zy + 0.37) * share.x + texture2D(from, at.xz + 0.61) * share.y;
  }`,Ib=`
  uniform sampler2D bumpMap;
  uniform float bumpScale;
  float heightAt(vec3 at) { return threeSides(bumpMap, at).x + threeSides(bumpMap, at * 4.3).x * mix(0.3, 0.6, mossy); }
  vec2 dHdxy_fwd() {
    float here = heightAt(vSolid);
    float fade = 1.0 - mossy * 0.35;
    return bumpScale * fade * vec2(heightAt(vSolid + dFdx(vSolid)) - here, heightAt(vSolid + dFdy(vSolid)) - here);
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
  }`,Ux=`
uniform vec4 uPulse;
float wave(vec2 place) {
  vec2 from = place * vec2(${wo.toFixed(1)}, ${ir.toFixed(1)}) - uPulse.xy;
  float off = (length(from) - uPulse.z) / (0.28 + uPulse.z * 0.1);
  return exp(-off * off) * uPulse.w;
}`;function Nb(t,e,n){const i=_m(t),r=new Jt({map:i.map,bumpMap:i.bump,bumpScale:2.6,roughness:.94,metalness:0,vertexColors:!0});r.onBeforeCompile=o=>{o.uniforms.uField=n.field,o.uniforms.uWet=n.wet,o.uniforms.uPulse=n.pulse,o.uniforms.uPulseTint=n.pulseTint,o.vertexShader=`uniform sampler2D uField;
varying vec2 vPlace;
varying vec3 vSolid;
varying vec3 vSide;
${o.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vPlace = uv;
      vSolid = position * 0.238;
      vSide = normal;
      vec4 growth = texture2D(uField, uv);
      transformed += objectNormal * smoothstep(0.25, 0.9, growth.r) * (0.03 + 0.1 * growth.g);`),o.fragmentShader=`${Ux}
uniform vec3 uPulseTint;
uniform sampler2D uField;
uniform float uWet;
varying vec2 vPlace;
varying vec3 vSolid;
varying vec3 vSide;
float mossy;
float damp;
${Lb}
${o.fragmentShader}`.replace("#include <map_fragment>","diffuseColor.rgb *= threeSides(map, vSolid).rgb * 1.25;").replace("#include <bumpmap_pars_fragment>",Ib).replace("#include <color_fragment>",`
      float grain = diffuseColor.r;
      #include <color_fragment>
      vec4 growth = texture2D(uField, vPlace);
      mossy = smoothstep(0.42, 0.74, growth.r + (grain - 0.6) * 0.5);
      float fine = threeSides(map, vSolid * 3.1).g;
      damp = clamp(max(growth.b, uWet * 0.75), 0.0, 1.0);
      // Grain close to, so the stone holds up when the view comes near it.
      diffuseColor.rgb *= 0.62 + 0.62 * fine;
      diffuseColor.rgb *= mix(1.0, 0.5, damp);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.8, 1.0, 0.72), growth.b * 0.6);
      float pile = threeSides(map, vSolid * 9.7).g;
      vec3 cushion = mix(vec3(0.032, 0.058, 0.012), vec3(0.15, 0.25, 0.045), smoothstep(0.42, 0.95, pile) * (0.4 + fine));
      cushion = mix(cushion, vec3(0.2, 0.31, 0.045) * (0.25 + pile * pile * 1.3), growth.a * 0.5);
      diffuseColor.rgb = mix(diffuseColor.rgb, cushion, mossy);`).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor = mix(mix(roughnessFactor, 0.2, damp), 0.95, mossy);`).replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance += uPulseTint * wave(vPlace) * (0.05 + 0.34 * mossy);`)};const s=new It;for(const o of e.geometry){const a=new Tt(o,r);a.castShadow=!0,a.receiveShadow=!0,s.add(a)}return s}function Fx(t,e){const n=[],i=[],r=[],s=[],o=(l,c,u,f,h,p,m,y)=>{n.push(l,c,u);const v=Math.hypot(f*.55,1,h*.55);i.push(f*.55/v,1/v,h*.55/v),r.push(p,m,y)};for(let l=0;l<t;l+=1){const c=l%2===0,u=l/t*Math.PI*2,f=Math.cos(u),h=Math.sin(u),p=c?.42:.95,m=c?e:e*.62,y=.125,v=f*p*.5,d=h*p*.5,g=[0,-.1,0],M=[v-h*y,m*.62,d+f*y],x=[v+h*y,m*.62,d-f*y],w=[f*p,m,h*p];o(...g,f,h,.1,.17,.05),o(...x,f,h,.42,.56,.17),o(...M,f,h,.42,.56,.17),o(...M,f,h,.42,.56,.17),o(...x,f,h,.42,.56,.17),o(...w,f,h,.95,1.05,.42),s.push(...Eb)}const a=new Mt;return a.setAttribute("position",new De(n,3)),a.setAttribute("normal",new De(i,3)),a.setAttribute("color",new De(r,3)),a.setAttribute("uv",new De(s,2)),a}const ev=16,js=[.42,2.9,5.2,7.6,ir-.4];function Db(t,e,n){const i=new It,r=[],s=t.quality==="low"?24:t.quality==="medium"?48:76,o=1/Math.sqrt(s),a=Kn(808),l=gr(t,"blade",{roughness:.78});l.onBeforeCompile=w=>{w.uniforms.uField=n.field,w.uniforms.uTime=n.time,w.uniforms.uWind=n.wind,w.uniforms.uWet=n.wet,w.uniforms.uPulse=n.pulse,w.uniforms.uPulseTint=n.pulseTint,w.vertexShader=`${Ux}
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
${pl(w.fragmentShader)}`.replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.35, 0.9), vFresh * 0.7);
      diffuseColor.rgb *= mix(1.0, 0.8, uWet);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uPulseTint * vWave * diffuseColor.rgb * 1.1;`)};const c=Fx(t.quality==="low"?6:8,1),u={position:new L,normal:new L},f=new L,h=new L,p=new L,m=new L(0,1,0),y=new rn,v=new rn,d=new L,g=new it,M=new Ie,x=(jn*2+1.4)/ev;for(let w=0;w<ev*(js.length-1);w+=1){const E=-jn-.7+Math.floor(w/(js.length-1))*x,_=js[w%(js.length-1)],S=js[w%(js.length-1)+1],R=[],b=[],D=[];for(let F=_;F<S;F+=o)for(let B=E;B<E+x;B+=o){const P=B+(a()-.5)*o*1.5,U=F+(a()-.5)*o*1.5;if(U>At.farEdge(P)+.1)continue;e.at(P,U,u),e.along(P,f),e.up(P,U,h),p.copy(u.normal);const J=u.position.clone();e.at(P+.12,U,u);const q=u.position.clone().sub(J).dot(p);e.at(P,U+.12,u);const Y=u.position.clone().sub(J).dot(p);p.addScaledVector(f,-q*5).addScaledVector(h,-Y*5),p.y+=.25,p.normalize(),y.setFromUnitVectors(m,p),v.setFromAxisAngle(m,a()*Math.PI*2);const k=o*(.78+a()*.5);d.set(k,k*(.8+a()*.6),k),g.compose(J,y.multiply(v),d);for(const Z of g.elements)R.push(Z);b.push((P-wn)/wo,U/ir,a());const C=bn(P*.55,U*.55,15),$=bn(P*1.9,U*1.9,19);M.setHSL(.2+C*.085,.52+$*.14,.27+$*.1+a()*.06),D.push(M.r,M.g,M.b)}const O=b.length/3,V=Array.from({length:O},(F,B)=>B);for(let F=O-1;F>0;F-=1){const B=Math.floor(a()*(F+1)),P=V[F];V[F]=V[B],V[B]=P}const N=(F,B)=>{const P=new Float32Array(F.length);return V.forEach((U,J)=>{for(let q=0;q<B;q+=1)P[J*B+q]=F[U*B+q]}),P},G=new Mt;G.setAttribute("position",c.getAttribute("position")),G.setAttribute("normal",c.getAttribute("normal")),G.setAttribute("color",c.getAttribute("color")),G.setAttribute("uv",c.getAttribute("uv")),G.setAttribute("aPlace",new ur(N(b,3),3));const ie=new kn(G,l,O);ie.instanceMatrix=new ur(N(R,16),16),ie.instanceColor=new ur(N(D,3),3),ie.receiveShadow=!0,ie.computeBoundingSphere(),i.add(ie),r.push({mesh:ie,all:O,u0:E,u1:E+x,v0:_,v1:S})}return{group:i,sort(w,E){for(const _ of r)_.mesh.visible=w.any(_.u0,_.u1,_.v0,_.v1),_.mesh.count=Math.floor(_.all*Xe(1,.34,$e(4,12,Math.max(_.u0-E,E-_.u1))))}}}const Bt=8,Vt=wo*Bt,yn=ir*Bt;class Ub{constructor(){this.cover=new Float32Array(Vt*yn),this.depth=new Float32Array(Vt*yn),this.damp=new Float32Array(Vt*yn),this.soak=new Float32Array(Vt*yn),this.fresh=new Float32Array(Vt*yn),this.open=new Uint8Array(Vt*yn),this.bytes=new Uint8Array(Vt*yn*4),this.room=0,this.covered=0,this.line=0,this.due=0,this.texture=new am(this.bytes,Vt,yn,Di,ti),this.texture.magFilter=On,this.texture.minFilter=On;for(let e=0;e<yn;e+=1)for(let n=0;n<Vt;n+=1){const i=wn+(n+.5)/Bt,r=(e+.5)/Bt,s=Math.abs(i)<jn+.6&&r>.45&&r<At.farEdge(i);this.open[e*Vt+n]=s?1:0,s&&(this.room+=1)}}clear(){this.cover.fill(0),this.depth.fill(0),this.fresh.fill(0),this.damp.fill(0),this.covered=0;for(let e=0;e<yn;e+=1)for(let n=0;n<Vt;n+=1){const i=(e+.5)/Bt;this.soak[e*Vt+n]=.5*(1-$e(.2,1.7,i+kr(n*.12,0,2,3)-.5))}}soakNow(){this.damp.set(this.soak)}seep(e,n,i,r){const s=Math.ceil((r+.8)*Bt),o=(e-wn)*Bt;for(let a=Math.max(0,Math.floor((n-i)*Bt));a<Math.min(yn,(n+.7)*Bt);a+=1){const l=(a+.5)/Bt,c=(n-l)/i,u=(kr(l*.8,e,2,41)-.5)*1.3*Ge(c*3,0,1);for(let f=Math.max(0,Math.floor(o-s-8));f<Math.min(Vt,o+s+8);f+=1){const h=wn+(f+.5)/Bt,p=Math.abs(h-e-u)/(r*(.55+.7*Ge(c,0,1))),m=$e(-.7/i,.02,c)*(1-$e(.65,1,c)),y=(1-$e(.45,1.25,p+(kr(h*3,l*3,2,8)-.5)*.5))*m,v=a*Vt+f;this.soak[v]=Math.max(this.soak[v],y)}}}dampen(e,n,i,r){const s=Math.max(0,Math.floor((e-i-wn)*Bt)),o=Math.min(Vt-1,Math.ceil((e+i-wn)*Bt)),a=Math.max(0,Math.floor((n-i)*Bt)),l=Math.min(yn-1,Math.ceil((n+i)*Bt));for(let c=a;c<=l;c+=1)for(let u=s;u<=o;u+=1){const f=c*Vt+u,h=r*(1-$e(.45,1,Math.hypot(wn+(u+.5)/Bt-e,(c+.5)/Bt-n)/i));this.open[f]&&h>this.soak[f]&&(this.soak[f]=h)}}index(e,n){const i=Ge(Math.floor((e-wn)*Bt),0,Vt-1);return Ge(Math.floor(n*Bt),0,yn-1)*Vt+i}coverAt(e,n){return this.cover[this.index(e,n)]}heightAt(e,n){const i=this.index(e,n);return $e(.3,.9,this.cover[i])*(.1+.17*this.depth[i])}any(e,n,i,r){for(let s=i-.1;s<=r+.1;s+=.12)for(let o=e-.1;o<=n+.1;o+=.12)if(this.cover[this.index(o,s)]>.2)return!0;return!1}dampAt(e,n){return this.damp[this.index(e,n)]}raise(e,n,i,r){const s=this.cover[e];n>s&&(this.cover[e]=n,this.fresh[e]=Math.min(1,this.fresh[e]+(n-s)*1.6*r),s<.5&&n>=.5&&(this.covered+=1)),i>this.depth[e]&&(this.depth[e]=i)}grow(e,n,i,r,s){const o=Math.max(0,Math.floor((e-i-wn)*Bt)),a=Math.min(Vt-1,Math.ceil((e+i-wn)*Bt)),l=Math.max(0,Math.floor((n-i)*Bt)),c=Math.min(yn-1,Math.ceil((n+i)*Bt));for(let u=l;u<=c;u+=1)for(let f=o;f<=a;f+=1){const h=u*Vt+f;if(!this.open[h])continue;const p=wn+(f+.5)/Bt,m=(u+.5)/Bt,y=(kr(p*1.7,m*1.7,3,61)-.5)*.7,v=Math.hypot(p-e,m-n)/i+y;if(v>=1)continue;const d=1-$e(.35,1,v);this.raise(h,Math.min(1,this.cover[h]+r*d),Math.min(1,this.depth[h]+s*d),1)}}update(e,n){for(this.due+=e*40;this.due>=1;){this.due-=1,this.line=(this.line+1)%yn;const i=this.line,r=yn/40;for(let s=1;s<Vt-1;s+=1){const o=i*Vt+s,a=this.cover[o];if(this.fresh[o]=Math.max(0,this.fresh[o]-r*.13),this.damp[o]+=(this.soak[o]-this.damp[o])*Math.min(1,r*.22),!this.open[o]||a>=1){a>=1&&this.depth[o]<1&&(this.depth[o]=Math.min(1,this.depth[o]+r*(.002+.02*this.damp[o]+n*.006)));continue}if(Math.max(this.cover[o-1],this.cover[o+1],i>0?this.cover[o-Vt]:0,i<yn-1?this.cover[o+Vt]:0)<.62)continue;const c=Ge(this.damp[o]+n*.45,0,1);this.raise(o,Math.min(1,a+r*(.003+c*.075)),this.depth[o],.5)}}for(let i=0;i<this.cover.length;i+=1){const r=i*4;this.bytes[r]=this.cover[i]*255,this.bytes[r+1]=this.depth[i]*255,this.bytes[r+2]=this.damp[i]*255,this.bytes[r+3]=this.fresh[i]*255}this.texture.needsUpdate=!0}get share(){return this.covered/this.room}}const ca=new L,Fb="rgba(247, 243, 230, 0.96)",Ox="rgba(17, 22, 14, 0.62)",kx="rgba(190, 228, 250, 0.98)";let Yd=!1;function Ob(t){if(!Yd)return;Yd=!1;const{width:e}=t;t.width=e}function Bx(t,e,n,i){t.beginPath(),t.moveTo(e,n-i*1.5),t.bezierCurveTo(e+i*.4,n-i*.7,e+i,n-i*.2,e+i,n+i*.35),t.arc(e,n+i*.35,i,0,Math.PI),t.bezierCurveTo(e-i,n-i*.2,e-i*.4,n-i*.7,e,n-i*1.5)}function kb(t,e,n,i,r){const s=r/2;t.beginPath(),t.arc(e+s,n+s,s,Math.PI/2,Math.PI*1.5),t.arc(e+i-s,n+s,s,-Math.PI/2,Math.PI/2),t.closePath()}function Bb(t,e,n,i){const{free:r,inset:s,width:o,height:a}=e,l=e.shape!=="wide",c=l?128:172,u=l?36:44;let f=o-s.right;for(const S of[e.pause,e.counters])S&&S.top+S.bottom<a&&(f=Math.min(f,S.left));const h=e.objective?e.objective.right:s.left,p=f-h>=c+28,m=p?Ge(o/2-c/2,h+14,f-14-c):(r.left+r.right)/2-c/2,y=p?s.top+12:r.top+8;t.fillStyle=Ox,kb(t,m,y,c,u),t.fill();const v=m+u*.5,d=m+c-u*.5,g=y+u-11,M=u-24,x=S=>[v+(d-v)*S,g-Math.sin(S*Math.PI)*M],w=(S,R)=>{t.beginPath();for(let b=0;b<=24;b+=1){const[D,O]=x(S+(R-S)*b/24);b===0?t.moveTo(D,O):t.lineTo(D,O)}t.stroke()};t.lineCap="round",t.lineWidth=2,t.strokeStyle="rgba(247, 243, 230, 0.34)",w(0,1),t.strokeStyle="rgba(247, 222, 150, 0.95)",w(0,Math.max(.004,n));for(const S of i){const[R,b]=x((S.from+S.to)/2);t.fillStyle=n>S.to?"rgba(190, 222, 240, 0.4)":kx,Bx(t,R,b+8,3),t.fill()}const[E,_]=x(n);return t.fillStyle="rgba(17, 22, 14, 0.6)",t.beginPath(),t.arc(E,_,7.5,0,Math.PI*2),t.fill(),t.fillStyle="#ffd873",t.beginPath(),t.arc(E,_,5.5,0,Math.PI*2),t.fill(),y+u}function zb(t,e,n,i,r,s){if(t.fillStyle=Ox,t.beginPath(),t.arc(n,i,r,0,Math.PI*2),t.fill(),s!==null&&(t.save(),t.translate(n,i),t.rotate(s),t.beginPath(),t.moveTo(r+7,0),t.lineTo(r+.5,-5),t.lineTo(r+.5,5),t.closePath(),t.fillStyle=Fb,t.fill(),t.restore()),t.lineWidth=1.8,t.lineCap="round",e==="water")t.fillStyle=kx,Bx(t,n,i+r*.08,r*.4),t.fill();else if(e==="snail"){t.strokeStyle="rgba(255, 205, 140, 0.98)",t.beginPath();for(let o=0;o<=40;o+=1){const a=o/40,l=a*Math.PI*4.2+1.2,c=r*.62*a;o===0?t.moveTo(n,i):t.lineTo(n+Math.cos(l)*c,i+Math.sin(l)*c)}t.stroke()}else if(e==="seed"){t.strokeStyle="rgba(255, 221, 138, 0.98)",t.beginPath();for(const o of[-.95,-.48,0,.48,.95])t.moveTo(n,i+r*.28),t.lineTo(n+Math.sin(o)*r*.68,i+r*.28-Math.cos(o)*r*.8);t.stroke(),t.fillStyle="rgba(255, 221, 138, 0.98)",t.beginPath(),t.ellipse(n,i+r*.42,r*.13,r*.24,0,0,Math.PI*2),t.fill()}else if(e==="soil"){t.strokeStyle="rgba(222, 178, 138, 0.98)",t.beginPath(),t.moveTo(n-r*.55,i+r*.48),t.lineTo(n+r*.55,i+r*.48),t.stroke(),t.strokeStyle="rgba(206, 228, 140, 0.98)",t.fillStyle="rgba(206, 228, 140, 0.98)",t.beginPath(),t.moveTo(n,i+r*.44),t.lineTo(n,i-r*.05),t.stroke();for(const o of[-1,1])t.beginPath(),t.moveTo(n,i),t.quadraticCurveTo(n+o*r*.12,i-r*.55,n+o*r*.62,i-r*.5),t.quadraticCurveTo(n+o*r*.5,i,n,i),t.fill()}else if(e==="light"){t.fillStyle="rgba(232, 246, 130, 0.98)",t.strokeStyle="rgba(232, 246, 130, 0.98)",t.beginPath(),t.arc(n,i,r*.24,0,Math.PI*2),t.fill(),t.beginPath();for(let o=0;o<6;o+=1){const a=o/6*Math.PI*2;t.moveTo(n+Math.cos(a)*r*.44,i+Math.sin(a)*r*.44),t.lineTo(n+Math.cos(a)*r*.66,i+Math.sin(a)*r*.66)}t.stroke()}else t.strokeStyle="rgba(206, 228, 140, 0.98)",t.beginPath(),t.arc(n,i+r*.3,r*.52,Math.PI,0),t.lineTo(n-r*.52,i+r*.3),t.stroke()}function Hb(t,e,n){const i=t.getContext("2d");if(!i||(i.clearRect(0,0,t.width,t.height),n.shown<.02))return;Yd=!0,i.globalAlpha=n.shown;const r=Bb(i,e,n.day,n.showers),{camera:s}=n,{free:o,width:a,height:l}=e,c=13,u=c+12,f=o.left+u,h=o.right-u,p=Math.max(o.top,r)+u,m=o.bottom-u;if(h-f<60||m-p<24){i.globalAlpha=1;return}const y=Math.tan(s.fov*Math.PI/360),v=[];for(const d of n.signs){ca.copy(d.at).applyMatrix4(s.matrixWorldInverse);const g=-ca.z;let M=g>.1?a/2+ca.x/(g*y*s.aspect)*(a/2):ca.x>=0?a*2:-a,x=g>.1?l/2-ca.y/(g*y)*(l/2)-30:l*.5,w=null;if(M<f||M>h||x<p||x>m){const S=Ge(a/2,f,h),R=Ge(l/2,p,m),b=M-S,D=x-R,O=b>0?(h-S)/b:b<0?(f-S)/b:1,V=D>0?(m-R)/D:D<0?(p-R)/D:1,N=Math.min(O,V,1);M=S+b*N,x=R+D*N,w=Math.atan2(D,b)}const E=c*2+11;for(let S=0;S<6;S+=1){const R=v.find(([b,D])=>Math.hypot(b-M,D-x)<E-1);if(!R)break;x=R[1]+(x>=R[1]&&R[1]+E<m?E:-E)}if(x<p||x>m)continue;v.push([M,x]);const _=d.urgent?n.still?1.1:1+.12*Math.sin(n.time*4):1;i.globalAlpha=n.shown*(d.urgent?1:Ge(1.15-d.distance/42,.5,.95)),zb(i,d.kind,M,x,c*_,w)}i.globalAlpha=1}const fc=9,tv=9,dc=11;function Gb(t,e){const n=new It,i=new It;n.add(i);const r=Kn(99),s=xm(t),o=new nn(1,40,18,0,Math.PI*2,0,Math.PI*.56),a=o.getAttribute("position");for(let F=0;F<a.count;F+=1){const B=a.getX(F),P=a.getZ(F),U=.86+.34*bn(B*1.9+4,P*1.9+4,6);a.setXYZ(F,B*.6*U,a.getY(F)*.33*U-.02,P*.6*U)}o.computeVertexNormals();const l=new Tt(o,new Jt({map:s.map,bumpMap:s.bump,bumpScale:3,color:10138962,roughness:.95}));l.castShadow=!0,l.receiveShadow=!0,i.add(l);const c=t.quality==="low"?170:340,u=gr(t,"blade",{roughness:.66,emissive:3955216,emissiveIntensity:.35});u.onBeforeCompile=F=>{F.uniforms.uTime=e.time,F.vertexShader=`uniform float uTime;
${F.vertexShader}`.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.xz += vec2(sin(uTime * 2.1 + instanceMatrix[3].x * 9.0), cos(uTime * 1.7 + instanceMatrix[3].z * 9.0)) * 0.09 * position.y;`),F.fragmentShader=pl(F.fragmentShader)};const f=new kn(Fx(8,1),u,c),h=new it,p=new rn,m=new rn,y=new L(0,1,0),v=new L,d=new L,g=new L,M=new Ie;for(let F=0;F<c;F+=1){const B=1-(F+.5)/c*.98,P=F*2.39996,U=Math.sqrt(1-B*B),J=Math.cos(P)*U,q=Math.sin(P)*U,Y=.86+.34*bn(J*1.9+4,q*1.9+4,6);d.set(J*.6*Y,B*.33*Y-.01,q*.6*Y),v.set(J*.9,B*1.1+.15,q*.9).normalize(),p.setFromUnitVectors(y,v),m.setFromAxisAngle(y,r()*6.3);const k=.078+r()*.035;h.compose(d,p.multiply(m),g.set(k,k*1.15,k)),f.setMatrixAt(F,h),M.setHSL(.205+r()*.045,.62,.43+r()*.12),f.setColorAt(F,M)}f.receiveShadow=!0,i.add(f);const x=new sx([new L(0,0,0),new L(.012,.3,.01),new L(.035,.56,.02),new L(.095,.66,.03)]),w=new pm(x,12,.0085,5,!1),E=new zu([[0,0],[.026,.012],[.036,.05],[.031,.095],[.035,.1],[.014,.128],[0,.136]].map(([F,B])=>new Re(F,B)),10);E.rotateZ(-1.9).translate(.095,.655,.03);const _=new Jt({map:s.map,color:14182458,roughness:.6}),S=new Jt({map:s.map,bumpMap:s.bump,color:15773776,roughness:.5,emissive:8014352,emissiveIntensity:.35}),R=new Jt({map:s.map,bumpMap:s.bump,color:16767370,roughness:.4,emissive:14719528,emissiveIntensity:1.1}),b=[];for(let F=0;F<tv;F+=1){const B=new It,P=F*2.39996+.7,U=.09+.27*Math.sqrt(F/tv);B.position.set(Math.cos(P)*U,.24-U*.24,Math.sin(P)*U);const J=new It;J.rotation.y=r()*6.3,J.scale.setScalar(.72+r()*.55);const q=new Tt(w,_),Y=new Tt(E,S);q.castShadow=!0,Y.castShadow=!0,J.add(q,Y),B.add(J),i.add(B),b.push({pivot:B,cup:Y,full:0,x:0,z:0,vx:0,vz:0,loose:.8+r()*.5,restX:Math.cos(P)*U*.9,restZ:Math.sin(P)*U*.9})}const D=new il({bumpMap:Mm(t).bump,bumpScale:.15,color:12573924,roughness:.03,metalness:0,transparent:!0,opacity:.45,envMapIntensity:4,clearcoat:1,emissive:8368317,emissiveIntensity:.06}),O=new nn(1,16,12),V=[];for(let F=0;F<fc;F+=1){const B=new Tt(O,D),P=F*2.39996+2,U=.14+.36*Math.sqrt((F+.4)/fc);B.position.set(Math.cos(P)*U,.37-U*U*.72,Math.sin(P)*U),V.push(B),i.add(B)}const N=new kn(ym(),Sm(t,e),dc);N.castShadow=!0,N.frustumCulled=!1;for(let F=0;F<dc;F+=1)N.setColorAt(F,M.setHSL(.22,.6,.62));i.add(N);let G=0,ie=0;return{group:n,update(F,B){const P=B.time;G+=(B.shelter-G)*Et(5,F);const U=Math.hypot(B.side,B.front);ie+=(Math.min(1,U/3)-ie)*Et(6,F);const J=Math.sin(P*7)*.05*ie,q=Math.sin(P*1.4)*.018,Y=1+B.surge*.28,k=(1+q*2+G*.25-ie*.14)*(1+B.surge*.5);l.scale.set((1-ie*.06+q)*Y,k,(1+ie*.16+J)*Y),f.scale.copy(l.scale),b.forEach((C,$)=>{const Z=$<B.seeds;C.full+=((Z?1:0)-C.full)*Et(7,F),C.cup.material=Z?R:S;const re=34*C.loose;C.vx+=(-(C.x-C.restX*(1+G))*re-C.vx*3.6-B.side*5.2+Math.sin(P*1.3+C.loose*9)*(.6+e.wind.value*3))*F,C.vz+=(-(C.z-C.restZ*(1+G))*re-C.vz*3.6-B.front*5.2+Math.cos(P*1.1+C.loose*7)*(.6+e.wind.value*3))*F,C.x=Ge(C.x+C.vx*F,-1,1),C.z=Ge(C.z+C.vz*F,-1,1),C.pivot.rotation.set(C.z,0,-C.x),C.pivot.scale.setScalar(1+B.surge*.25+C.full*.22)});for(let C=0;C<fc;C+=1){const Z=Ge(B.dew*fc-C,0,1)*(.05+.022*Math.sin(C*2.3))*(1+.05*Math.sin(P*3+C));V[C].visible=Z>.004,V[C].scale.set(Z,Z*.82,Z)}if(N.visible=G>.02,N.visible){for(let C=0;C<dc;C+=1){const $=C/dc*Math.PI*2+.2;m.setFromAxisAngle(y,$),v.set(1,0,0),p.setFromAxisAngle(v,Xe(-1.1,.12,G)),d.set(Math.sin($)*.16,.12,Math.cos($)*.16);const Z=G*(1.12+.16*Math.sin(C*2.7));h.compose(d,m.multiply(p),g.set(Z,Z,Z)),N.setMatrixAt(C,h)}N.instanceMatrix.needsUpdate=!0}}}}const Qh=[[-14.9,"ledge"],[-12.1,"coping"],[-10.3,"ledge"],[-7.4,"lower"],[-5.3,"ledge"],[-5,"coping"],[1.9,"ledge"],[3.3,"lower"],[5.9,"coping"],[8.5,"ledge"],[11.9,"coping"]],Vb=["wallflower","harebell","strawberry"],Wb=48;class wm{constructor(){this.position=[],this.normal=[],this.colour=[],this.anchor=[],this.born=[]}tri(e,n,i,r,s,o,a,l,c=[0,.9,.42]){this.position.push(...e,...n,...i),this.colour.push(...r,...s,...o);for(let u=0;u<3;u+=1)this.normal.push(...c),this.anchor.push(...a),this.born.push(l)}stem(e,n,i,r,s,o){for(let a=0;a<n;a+=1){const l=e(a/n),c=e((a+1)/n),u=i*(1-.55*(a/n)),f=Xe(s,o,a/n);for(const[h,p]of[[u,0],[0,u]]){const m=[l[0]-h,l[1],l[2]-p],y=[l[0]+h,l[1],l[2]+p],v=[c[0]-h*.9,c[1],c[2]-p*.9],d=[c[0]+h*.9,c[1],c[2]+p*.9];this.tri(m,y,d,r,r,r,l,f),this.tri(m,d,v,r,r,r,l,f)}}}leaf(e,n,i,r,s,o,a,l=e){const c=Math.cos(n),u=Math.sin(n),f=[e[0]+c*i*.5,e[1]+s,e[2]+u*i*.5],h=[f[0]-u*r,f[1]+r*.45,f[2]+c*r],p=[f[0]+u*r,f[1]+r*.45,f[2]-c*r],m=[e[0]+c*i,e[1]+s*.55,e[2]+u*i],y=[o[0]*.6,o[1]*.66,o[2]*.6],v=[o[0]*1.2,o[1]*1.15,o[2]];this.tri(e,p,f,y,o,y,l,a),this.tri(e,f,h,y,y,v,l,a),this.tri(f,p,m,y,o,v,l,a),this.tri(f,m,h,y,v,v,l,a)}flower(e,n,i,r,s,o,a){const l=new L(1,0,.3).cross(n).normalize(),c=n.clone().cross(l),u=(m,y,v)=>{const d=Math.cos(m)*y*i,g=Math.sin(m)*y*i;return[e[0]+l.x*d+c.x*g+n.x*v*i,e[1]+l.y*d+c.y*g+n.y*v*i,e[2]+l.z*d+c.z*g+n.z*v*i]},f=[n.x*.7,.5+n.y*.5,n.z*.7+.2],h=[s[0]*.72,s[1]*.62,s[2]*.6],p=Math.PI/r*1.08;for(let m=0;m<r;m+=1){const y=m/r*Math.PI*2,v=u(y,.08,0),d=[[-.86,.58,.17],[-.66,.88,.2],[-.2,1,.15],[.2,1,.15],[.66,.88,.2],[.86,.58,.17]].map(([g,M,x])=>u(y+p*g,M,x));for(let g=0;g<d.length-1;g+=1)this.tri(v,d[g],d[g+1],h,s,s,e,a,f)}for(let m=0;m<5;m+=1)this.tri(u(m/5*6.283,.2,.1),u((m+1)/5*6.283,.2,.1),u(0,0,.26),o,o,o,e,a,f)}hung(e,n,i,r,s,o=0){const a=(l,c)=>{const[u,f]=n[l],h=c/i*Math.PI*2;return[e[0]+Math.cos(h)*u,e[1]-f-(l===n.length-1?c%2*o:0),e[2]+Math.sin(h)*u]};for(let l=0;l<n.length-1;l+=1)for(let c=0;c<i;c+=1){const u=(c+.5)/i*Math.PI*2,f=[Math.cos(u)*.8,.45,Math.sin(u)*.8];this.tri(a(l,c),a(l+1,c),a(l,c+1),r(l,c),r(l+1,c),r(l,c+1),e,s,f),this.tri(a(l,c+1),a(l+1,c),a(l+1,c+1),r(l,c+1),r(l+1,c),r(l+1,c+1),e,s,f)}}finish(){const e=new Mt;return e.setAttribute("position",new De(this.position,3)),e.setAttribute("normal",new De(this.normal,3)),e.setAttribute("color",new De(this.colour,3)),e.setAttribute("aAnchor",new De(this.anchor,3)),e.setAttribute("aBorn",new De(this.born,1)),ml(e,3.4)}}function Xb(){const t=new wm,e=Kn(61),n=[.2,.36,.12];for(let i=0;i<7;i+=1){const r=i*2.4,s=i===0?.1:.42+e()*.36,o=i===0?1.95:1.2+e()*.6,a=f=>[Math.cos(r)*s*f**1.4,o*f,Math.sin(r)*s*f**1.4];t.stem(a,7,.026,[.3,.34,.14],.02+i*.025,.5);for(let f=0;f<11;f+=1){const h=.1+f*.075;t.leaf(a(h),f*2.2+i,.46*(1.15-h*.6),.055,.17,n,.14+h*.42)}const[l,c,u]=a(1);for(let f=0;f<9;f+=1){const h=f*2.4,p=f===0?0:.1+.1*Math.sqrt(f/9),m=new L(Math.cos(h)*p*4.6,.75-f*.05,Math.sin(h)*p*4.6+.12).normalize(),y=e();t.flower([l+Math.cos(h)*p,c+.1-f*.018,u+Math.sin(h)*p],m,.125,4,[1.05,Xe(.4,.72,y),Xe(.04,.12,y)],[.5,.24,.04],.6+f*.022+i*.008)}}return t.finish()}function qb(){const t=new wm,e=Kn(62),n=[.24,.42,.16];for(let i=0;i<16;i+=1)t.leaf([0,.02,0],i*2.4,.3+e()*.25,.075,.14,n,.04+i*.012);for(let i=0;i<9;i+=1){const r=i*2.4+.5,s=.28+e()*.42,o=1.15+e()*.75,a=l=>[Math.cos(r)*s*l*l*1.3,o*(l-.12*l**4),Math.sin(r)*s*l*l*1.3];t.stem(a,9,.014,[.28,.4,.2],.05+i*.02,.54);for(let l=0;l<5;l+=1)t.leaf(a(.2+l*.13),l*2.6+i,.34,.022,.12,n,.26+l*.06);for(let l=0;l<3;l+=1){const[c,u,f]=a(1-l*.13),h=r+(l-1)*1.5,p=[c+Math.cos(h)*.15*(l>0?1:.5),u-.03,f+Math.sin(h)*.15*(l>0?1:.5)];t.stem(y=>[Xe(c,p[0],y),u+.05*Math.sin(y*3.1)-.03*y,Xe(f,p[2],y)],3,.009,[.3,.38,.26],.55,.64);const m=.86+e()*.3;t.hung(p,[[.012,0],[.085,.03],[.105,.13],[.17,.235]],10,y=>[Xe(.2,.52,y/3)*m,Xe(.2,.5,y/3)*m,Xe(.62,1.08,y/3)*m],.64+l*.05+i*.01,.045)}}return t.finish()}function Yb(){const t=new wm,e=Kn(63),n=[.2,.42,.11];for(let i=0;i<14;i+=1){const r=i*2.4,s=.22+.62*Math.sqrt(i/14),o=.75-.4*(i/14)+e()*.15,a=c=>[Math.cos(r)*s*c,o*Math.sin(c*1.6),Math.sin(r)*s*c];t.stem(a,5,.015,[.4,.34,.16],.02+i*.02,.26+i*.02);const l=a(1);for(const c of[-1.15,0,1.15])t.leaf(l,r+c,.36,.145,.07,n,.28+i*.02)}for(let i=0;i<6;i+=1){const r=i*1.05+.3,s=o=>[Math.cos(r)*.55*o,.85*Math.sin(o*1.9),Math.sin(r)*.55*o];t.stem(s,6,.012,[.36,.4,.18],.4,.56),t.flower(s(1),new L(Math.cos(r)*.5,.8,Math.sin(r)*.5+.35).normalize(),.12,5,[1,1,.96],[.95,.7,.12],.56+i*.015)}for(let i=0;i<8;i+=1){const r=i*.79+.1,s=.62+e()*.24,o=a=>[Math.cos(r)*s*a,.62*Math.sin(a*2.45),Math.sin(r)*s*a];t.stem(o,7,.01,[.42,.36,.16],.46,.64),t.hung(o(1),[[.01,-.01],[.085,.025],[.09,.08],[.055,.15],[.004,.19]],9,(a,l)=>a===0?[.3,.45,.12]:(a+l)%3===0?[1,.3,.12]:[.86,.05,.05],.7+i*.015)}return t.finish()}const nv=`
  float awake = smoothstep(aBorn, aBorn + 0.15, aGrow);
  transformed = aAnchor + (transformed - aAnchor) * awake * (1.0 + 0.18 * sin(awake * 3.1416));
  float breeze = sin(uTime * 1.5 + instanceMatrix[3].x * 2.0) + 0.5 * sin(uTime * 3.1 + instanceMatrix[3].x + transformed.y * 2.0);
  transformed.xz += vec2(breeze, breeze * 0.4) * (0.012 + uWind * 0.035) * transformed.y * transformed.y;`;class $b{constructor(e,n,i){this.shared=i,this.group=new It,this.all=[],this.meshes=[],this.frame=0,this.onGrown=()=>{};const r={position:new L,normal:new L},s=new L(0,1,0),o=new L,a=new rn,l=new rn,c=new it,u=new L(1,1,1),f=new Cs(1,4),h=f.getAttribute("position");for(let w=0;w<h.count;w+=1){const E=h.getX(w),_=h.getZ(w),S=.8+.36*bn(E*2.6+5,_*2.6+5,8)+.16*bn(E*9+5,_*9+h.getY(w)*7,9);h.setXYZ(w,E*.44*S,h.getY(w)*.1*S+.01,_*.34*S)}const p=f.getAttribute("uv");for(let w=0;w<h.count;w+=1)p.setXY(w,h.getX(w)*1.1,h.getZ(w)*1.1);f.computeVertexNormals();const m=Cx(e),y=new kn(f,new Jt({map:m.map,bumpMap:m.bump,bumpScale:2,color:new Ie(2.3,1.2,1.7),roughness:1}),Qh.length);y.castShadow=!0,y.receiveShadow=!0;const v=new kn(new Cs(.05,0),y.material,Qh.length*9);v.castShadow=!0;const d=Kn(640),g=new L,M=new L,x=new Map;Qh.forEach(([w,E],_)=>{const S=E==="lower"?At.lowerTop(w)*.52:E==="ledge"?Xe(At.lowerTop(w),At.ledgeBack(w),.62):At.crest(w)+.75;n.at(w,S,r),a.setFromUnitVectors(s,r.normal),y.setMatrixAt(_,c.compose(g.copy(r.position).addScaledVector(r.normal,.05),a,M.set(1,1,1)));for(let b=0;b<9;b+=1){const D=d()*6.3;n.at(w+Math.cos(D)*(.42+d()*.3),S+Math.sin(D)*(.34+d()*.22),r);const O=.5+d()*1.1;l.setFromAxisAngle(o.set(d()+.01,d(),d()).normalize(),d()*6),v.setMatrixAt(_*9+b,c.compose(g.copy(r.position).addScaledVector(r.normal,.05),l,M.set(O,O*.8,O)))}n.at(w,S,r),o.copy(r.normal).multiplyScalar(.6),o.y+=.8,a.setFromUnitVectors(s,o.normalize()),l.setFromAxisAngle(s,_*1.9);const R=r.position.clone().addScaledVector(r.normal,.16);x.set(_,new it().compose(R,a.clone().multiply(l),u)),this.all.push({id:_,u:w,v:S,kind:E==="ledge"?"wallflower":E==="coping"?"harebell":"strawberry",planted:!1,today:!1,grow:0,grown:!1,at:R})}),this.group.add(y,v);for(const w of Vb){const E=this.all.filter(V=>V.kind===w).map(V=>V.id),_=w==="wallflower"?Xb():w==="harebell"?qb():Yb(),S=new ur(new Float32Array(E.length),1);S.setUsage(q1),_.setAttribute("aGrow",S);const R=gr(e,w==="strawberry"?"blade":"petal",{roughness:w==="strawberry"?.5:.6,relief:.7}),b=new ux({side:En}),D=`attribute vec3 aAnchor;
attribute float aBorn;
attribute float aGrow;
uniform float uTime;
uniform float uWind;
`;R.onBeforeCompile=V=>{V.uniforms.uTime=this.shared.time,V.uniforms.uWind=this.shared.wind,V.vertexShader=D+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${nv}`),V.fragmentShader=pl(V.fragmentShader)},b.onBeforeCompile=V=>{V.uniforms.uTime=this.shared.time,V.uniforms.uWind=this.shared.wind,V.vertexShader=D+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${nv}`)};const O=new kn(_,R,E.length);O.customDepthMaterial=b,E.forEach((V,N)=>{const G=x.get(V);G&&O.setMatrixAt(N,G)}),O.castShadow=!0,O.receiveShadow=!0,O.frustumCulled=!1,O.visible=!1,this.group.add(O),this.meshes.push({kind:w,mesh:O,grow:S,ids:E})}}lay(e){for(const n of this.all)n.planted=e.includes(n.id),n.today=!1,n.grow=n.planted?.3:0,n.grown=!1}empty(e,n){return this.nearest(e,n,i=>!i.planted)}shade(e,n){return this.nearest(e,n,i=>i.grown)}nearest(e,n,i){let r=null;for(const s of this.all){if(!i(s))continue;const o=Math.hypot(s.u-e,s.v-n);(!r||o<r.distance)&&(r={pocket:s,distance:o})}return r}get grown(){return this.all.filter(e=>e.grown)}get setToday(){return this.all.filter(e=>e.today).length}update(e,n,i){this.frame+=1;for(const r of this.all)if(r.planted&&(r.grow<1&&(r.grow=Math.min(1,r.grow+e/Wb*(1+n*1.4)),r.grow>=.94&&!r.grown&&(r.grown=!0,this.onGrown(r))),e>0&&(this.frame+r.id)%8===0)){const s=.4+1.7*$e(0,1,r.grow);i.dampen(r.u,r.v-.1,s*.8,.85),i.grow(r.u,r.v,s,e*4,e*1.6)}for(const r of this.meshes){let s=!1;r.ids.forEach((o,a)=>{const l=this.all[o];s=s||l.planted,r.grow.setX(a,Ge(l.grow,0,1))}),r.mesh.visible=s,r.grow.needsUpdate=!0}}}const iv=24,Kb=5;function Zb(){const t=[],e=[],n=[],i=(s,o,a,l)=>{t.push(...s,...o,...a);for(let c=0;c<3;c+=1)e.push(0,.9,.4),n.push(...l)};for(let s=0;s<15;s+=1){const o=s*2.4,a=.25+.95*(s/15),l=Math.cos(o)*Math.sin(a),c=Math.sin(o)*Math.sin(a),u=Math.cos(a),f=.035;i([-Math.sin(o)*f,.1,Math.cos(o)*f],[Math.sin(o)*f,.1,-Math.cos(o)*f],[l*.75,.1+u*.75,c*.75],[1,.82,.42]),i([l*.62-Math.sin(o)*.09,.1+u*.72,c*.62+Math.cos(o)*.09],[l*.62+Math.sin(o)*.09,.1+u*.72,c*.62-Math.cos(o)*.09],[l*.86,.1+u*.86,c*.86],[1,.95,.75])}for(let s=0;s<6;s+=1){const o=s/6*6.283,a=(s+1)/6*6.283;i([Math.cos(o)*.1,.02,Math.sin(o)*.1],[Math.cos(a)*.1,.02,Math.sin(a)*.1],[0,.18,0],[.7,.42,.14]),i([Math.cos(a)*.1,.02,Math.sin(a)*.1],[Math.cos(o)*.1,.02,Math.sin(o)*.1],[0,-.3,0],[.5,.28,.1])}const r=new Mt;return r.setAttribute("position",new De(t,3)),r.setAttribute("normal",new De(e,3)),r.setAttribute("color",new De(n,3)),ml(r,2)}class Jb{constructor(e){this.ripe=[],this.flights=[],this.matrix=new it,this.spot=new L,this.size=new L,this.turn=new rn,this.up=new L(0,1,0),this.mesh=new kn(Zb(),gr(e,"down",{roughness:.9,emissive:13142568,emissiveIntensity:.6}),iv),this.mesh.frustumCulled=!1,this.mesh.count=0}clear(){this.ripe.length=0,this.flights.length=0}ripen(e){return this.ripe.length>=Kb||e.visited?!1:(e.visited=!0,this.ripe.push({flower:e,age:0}),!0)}nearest(e,n){let i=null;for(const{flower:r}of this.ripe){const s=Math.hypot(r.u-e,r.v-n);(!i||s<i.distance)&&(i={flower:r,distance:s})}return i}gather(e,n,i,r,s){const o=this.ripe.findIndex(a=>a.age>.3&&Math.hypot(a.flower.u-e,a.flower.v-n)<i);return o<0?!1:(this.fly(this.ripe[o].flower.at,r,s),this.ripe.splice(o,1),!0)}fly(e,n,i){this.flights.push({from:e.clone(),to:n,age:0,land:i})}update(e,n,i){let r=0;const s=(o,a)=>{r>=iv||(this.turn.setFromAxisAngle(this.up,a),this.matrix.compose(this.spot,this.turn,this.size.set(o,o,o)),this.mesh.setMatrixAt(r,this.matrix),r+=1)};for(const o of this.ripe){o.age+=e,this.spot.copy(o.flower.at),this.spot.y+=.17+.035*Math.sin(n*1.8+o.flower.u*7);const a=1-Math.exp(-o.age*3);s(.2*a*(1+.5*Math.exp(-o.age*3)*Math.sin(o.age*12)),n*.5+o.flower.u),i.lamp(this.spot.x,this.spot.y+.05,this.spot.z,.34*a,1.1,.72,.25,.4+.12*Math.sin(n*2.4+o.flower.v*5))}for(let o=this.flights.length-1;o>=0;o-=1){const a=this.flights[o];a.age+=e/.62;const l=$e(0,1,a.age);this.spot.lerpVectors(a.from,a.to,l),this.spot.y+=Math.sin(l*Math.PI)*.75,this.spot.z+=Math.sin(l*Math.PI)*.35,s(.22*(1-.4*Et(3,l)),n*6),i.lamp(this.spot.x,this.spot.y,this.spot.z,.5,1.3,.85,.3,.7),Math.random()<e*40&&i.mote({x:this.spot.x,y:this.spot.y,z:this.spot.z,vy:-.1,span:.7,size:.035,r:1.6,g:1.1,b:.4}),a.age>=1&&(this.flights.splice(o,1),a.land())}this.mesh.count=r,r>0&&(this.mesh.instanceMatrix.needsUpdate=!0)}}const pc=[{at:0,sun:16756858,sunPower:2.4,high:6259885,low:16171162,hemi:11847388,ground:7037004,fill:1.25,stars:.12},{at:.09,sun:16761994,sunPower:3.1,high:6263750,low:16045740,hemi:12177638,ground:7037256,fill:1.12,stars:0},{at:.28,sun:16771528,sunPower:3.2,high:5017552,low:12180206,hemi:12901616,ground:7301708,fill:1.05,stars:0},{at:.48,sun:16774108,sunPower:3.3,high:4163279,low:11720172,hemi:13230322,ground:7827535,fill:1.05,stars:0},{at:.72,sun:16768166,sunPower:3.3,high:5080765,low:15522224,hemi:12571362,ground:7825992,fill:1,stars:0},{at:.86,sun:16754014,sunPower:3.5,high:5008283,low:16168056,hemi:11121871,ground:8021072,fill:1.3,stars:0},{at:.94,sun:16742984,sunPower:2.2,high:3359343,low:14845022,hemi:8688314,ground:6049864,fill:1.5,stars:.35},{at:1,sun:10991336,sunPower:.85,high:1844808,low:8020086,hemi:7307438,ground:4210762,fill:1.55,stars:1}],Qb=`
  varying vec3 vWay;
  void main() {
    vWay = normalize(position);
    vec4 at = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
    gl_Position = at.xyww;
  }`,jb=`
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
    float arc = acos(clamp(dot(way, normalize(vec3(0.24, -0.2, -1.0))), -1.0, 1.0));
    float band = (arc - 0.40) / 0.05;
    if (band > 0.0 && band < 1.0) {
      vec3 hue = clamp(abs(fract(vec3(0.78 - band * 0.78) + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
      color += hue * uRainbow * 0.42 * smoothstep(0.0, 0.25, band) * smoothstep(1.0, 0.75, band) * smoothstep(-0.02, 0.1, way.y);
    }
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function eR(t,e){const n={uHigh:{value:new Ie},uLow:{value:new Ie},uSunColor:{value:new Ie},uSun:{value:new L(0,1,0)},uCloud:{value:0},uStars:{value:0},uRainbow:{value:0},uTime:{value:0}},i=new gn({uniforms:n,vertexShader:Qb,fragmentShader:jb,side:Bn,depthWrite:!1,fog:!1}),r=new Tt(new nn(60,40,24),i);r.frustumCulled=!1,r.renderOrder=-1;const s=new Gd(16777215,3);s.castShadow=!0;const o=t.quality==="high"?2048:1024;s.shadow.mapSize.set(o,o),s.shadow.camera.left=-11,s.shadow.camera.right=11,s.shadow.camera.top=11,s.shadow.camera.bottom=-11,s.shadow.camera.near=4,s.shadow.camera.far=90,s.shadow.bias=-6e-4,s.shadow.normalBias=.045,s.shadow.radius=3;const a=new hx(16777215,7829367,1),l=new sm(16777215,.012);e.fog=l,e.add(r,s,s.target,a);const c=new L(-.35,.75,.6),u=new Ie,f=new Ie,h=(m,y,v,d)=>m.setHex(y).lerp(f.setHex(v),d),p={dome:r,sun:s,hemisphere:a,fog:l,rain:0,cloud:0,rainbow:0,night:0,update(m,y,v,d){let g=0;for(;g<pc.length-2&&y>pc[g+1].at;)g+=1;const M=pc[g],x=pc[g+1],w=$e(M.at,x.at,y);let E=0,_=0,S=0;for(const G of v)E=Math.max(E,$e(G.from,G.from+.025,y)*(1-$e(G.to-.03,G.to,y))*G.strength),_=Math.max(_,$e(G.from-.05,G.from+.01,y)*(1-$e(G.to-.03,G.to+.05,y))*Xe(.5,1,G.strength)),S=Math.max(S,$e(G.to-.035,G.to+.005,y)*(1-$e(G.to+.035,G.to+.075,y)));p.rain=E,p.cloud=_,p.rainbow=S*$e(.1,.3,y),p.night=Xe(M.stars,x.stars,w),h(n.uHigh.value,M.high,x.high,w),h(n.uLow.value,M.low,x.low,w),h(n.uSunColor.value,M.sun,x.sun,w),s.color.copy(n.uSunColor.value),s.intensity=Xe(M.sunPower,x.sunPower,w)*Xe(1,.2,_),h(a.color,M.hemi,x.hemi,w),h(a.groundColor,M.ground,x.ground,w),a.intensity=Xe(M.fill,x.fill,w)*Xe(1,1.25,_)*1.25,u.setRGB(.5,.56,.6).multiplyScalar(Xe(.95,.35,p.night)),n.uHigh.value.lerp(u,_*.72),u.multiplyScalar(1.25),n.uLow.value.lerp(u,_*.6),n.uCloud.value=Ge(.18+_*.82,0,1),n.uStars.value=p.night,n.uRainbow.value=p.rainbow,n.uTime.value+=m,l.color.copy(n.uLow.value).lerp(n.uHigh.value,.22),l.density=Xe(.0062,.0135,_)+.009*(1-$e(0,.14,y));const R=Xe(-.32,1.12,y)*Math.PI,b=Math.max(.1,Math.sin(Ge(.05+y,0,1)*Math.PI)),D=Math.cos(Ge(R/1.44+.32,0,Math.PI)),O=Xe(.62,.95,Math.sin(y*Math.PI))-$e(.8,.985,y)*1.15;n.uSun.value.set(D*1.15,b*1.05,O).normalize();const V=$e(.955,.985,y);s.position.copy(n.uSun.value),V>0&&s.position.lerp(c,V).normalize();const N=22/o;s.target.position.set(Math.round(d.x/N)*N,Math.round(d.y/N)*N,Math.round(d.z/N)*N),s.position.multiplyScalar(42).add(s.target.position)}};return p}function tR(t){const e=new om,n=t.canvas2d(16,128),i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,128);r.addColorStop(0,"#7fa6cf"),r.addColorStop(.46,"#e6ecdf"),r.addColorStop(.52,"#7b8655"),r.addColorStop(1,"#3b4128"),i.fillStyle=r,i.fillRect(0,0,16,128);const s=new tx(n);s.colorSpace=Qn;const o=new Tt(new nn(10,24,16),new Do({map:s,side:Bn})),a=new Tt(new nn(1.3,16,12),new Do({color:new Ie(9,8,6.4)}));a.position.set(4,6,5),e.add(o,a);const l=new rl(t.renderer),c=l.fromScene(e,.03).texture;return l.dispose(),c}const mc=[[-15.4,"upper",.8],[-13.2,"lower",.72],[-9.2,"coping",.35],[-6.4,"upper",.62],[-.6,"lower",.8],[2.6,"coping",.3],[5.4,"upper",.7],[9.2,"upper",.86],[12.6,"lower",.7],[15.6,"upper",.66]],gc=6,jh=7;class nR{constructor(e,n,i){this.wall=n,this.group=new It,this.all=[],this.falls=[],this.point={position:new L,normal:new L},this.onDrip=()=>{};const r=mc.length*gc,s=new il({bumpMap:Mm(e).bump,bumpScale:.15,color:12179942,roughness:.04,transparent:!0,opacity:.42,envMapIntensity:6,clearcoat:1,emissive:8828616,emissiveIntensity:.1});this.drops=new kn(new nn(1,12,9),s,r),this.drops.frustumCulled=!1,this.ferns=new kn(ym(),Sm(e,i),mc.length*jh),this.ferns.frustumCulled=!1,this.ferns.castShadow=!0;const o=new Ie;for(let a=0;a<mc.length*jh;a+=1)this.ferns.setColorAt(a,o.setHSL(.23+a%3*.012,.55,.5));for(let a=0;a<r;a+=1)this.falls.push(0);this.group.add(this.drops,this.ferns)}lay(e,n,i,r){const s=mc.map(a=>({place:a,key:e()})).sort((a,l)=>a.key-l.key).map(a=>a.place),o=s.findIndex(a=>Math.abs(a[0])<6);s.unshift(...s.splice(o,1)),s.length=i,this.all=s.map(([a,l,c])=>{const u=At.lowerTop(a),f=At.ledgeBack(a),h=At.crest(a),p=l==="lower"?u*c:l==="upper"?f+(h-f)*c:h+(At.farEdge(a)-h)*c,m=l==="lower"?Math.min(p-.3,2.1):l==="upper"?p-u+.5:2.8;return this.wall.at(a,p,this.point),{u:a,v:p,run:m,running:!1,joined:!1,age:0,at:this.point.position.clone().addScaledVector(this.point.normal,.25),ferns:0}});for(let a=0;a<this.falls.length;a+=1)this.falls[a]=-(a%gc)*.9-e();this.release(n,r),n.soakNow(),this.update(0,0)}release(e,n){let i=0;for(const r of this.all)r.running||i>=n||(r.running=!0,i+=1,e.seep(r.u,r.v,r.run+1.1,.5));return i}update(e,n){const i=new it,r=new rn,s=new rn,o=new L,a=new L(0,1,0),l=new L(1,0,0),c=new L;let u=0,f=0;this.all.forEach((h,p)=>{if(h.running){h.joined&&(h.age+=e);for(let m=0;m<gc;m+=1){const y=p*gc+m;this.falls[y]+=e*(h.joined?.62:.45);const v=this.falls[y];if(v>=1&&(this.falls[y]=-.4-(m*37+p*11)%10*.13,m%2===0&&this.onDrip(h)),v<=0)continue;const d=$e(.25,1,v)**1.6,g=h.v-d*h.run,M=h.u+Math.sin(g*2.6+h.u+m*.4)*.12*Ge(d*4,0,1)+(m-2.5)*.045;this.wall.at(M,g,this.point),c.copy(this.point.position).addScaledVector(this.point.normal,.045+.12*.5),r.setFromUnitVectors(a,this.point.normal);const w=.04*($e(0,.22,v)*(1-$e(.93,1,v)))*(1+.25*Math.sin(m*1.9));i.compose(c,r,o.set(w*.85,w*.62,w*(1.1+d*1.6))),this.drops.setMatrixAt(u,i),u+=1}if(h.ferns=$e(.2,5.5,h.age),h.ferns>0)for(let m=0;m<jh;m+=1){const y=Ge(h.ferns*1.6-m*.085,0,1);this.wall.at(h.u+.62+.1*Math.sin(m*2.1),h.v+.12,this.point);const v=this.point.normal.clone().multiplyScalar(.8);v.y+=.75,r.setFromUnitVectors(a,v.normalize()),s.setFromAxisAngle(a,m*.9+h.u),r.multiply(s),s.setFromAxisAngle(l,-.9*(1-y)+Math.sin(n*.7+m)*.02),r.multiply(s);const d=y*(1.05+.35*Math.sin(m*1.7+h.u));i.compose(this.point.position,r,o.set(d,d,d)),this.ferns.setMatrixAt(f,i),f+=1}}}),this.drops.count=u,this.drops.instanceMatrix.needsUpdate=!0,this.ferns.count=f,this.ferns.instanceMatrix.needsUpdate=!0}}const Hc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const iR=new mm(-1,1,1,-1,0,1);class rR extends Mt{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}}const sR=new rR;class Em{constructor(e){this._mesh=new Tt(sR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class zx extends Vo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nl.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Em(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class rv extends Vo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class oR extends Vo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class aR{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Re);this._width=i.width,this._height=i.height,n=new $n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zx(Hc),this.copyPass.material.blending=Ms,this.timer=new Zw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}rv!==void 0&&(o instanceof rv?i=!0:o instanceof oR&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lR extends Vo{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const cR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Oo extends Vo{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $n(s,o,{type:Yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new $n(s,o,{type:Yn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new $n(s,o,{type:Yn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=cR;this.highPassUniforms=nl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nl.clone(Hc.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:Hc.vertexShader,fragmentShader:Hc.fragmentShader,premultipliedAlpha:!0,blending:fu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new Do,this._fsQuad=new Em(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Re(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Oo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Oo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new gn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Oo.BlurDirectionX=new Re(1,0);Oo.BlurDirectionY=new Re(0,1);const vc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class uR extends Vo{constructor(){super(),this.isOutputPass=!0,this.uniforms=nl.clone(vc.uniforms),this.material=new lx({name:vc.name,uniforms:this.uniforms,vertexShader:vc.vertexShader,fragmentShader:vc.fragmentShader}),this._fsQuad=new Em(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ku?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const hR=new L(0,1,0);class fR{constructor(e,n){this.camera=e,this.wall=n,this.yaw=0,this.pitch=0,this.bearing=0,this.lie=0,this.quiet=0,this.focus=new L,this.point={position:new L,normal:new L},this.goal=new L,this.right=new L(1,0,0),this.ahead=new L(0,1,0)}reset(){this.yaw=0,this.pitch=0,this.quiet=0}look(e,n,i,r){this.yaw=Ge(this.yaw-e,-1.2,1.2),this.pitch=Ge(this.pitch-n,-.75,.95),this.quiet=Math.abs(e)+Math.abs(n)>4e-4?0:this.quiet+r,i&&this.quiet>4&&(this.yaw*=1-Et(.35,r),this.pitch*=1-Et(.35,r))}place(e,n,i,r,s,o,a){this.wall.at(e,n,this.point),this.goal.copy(this.point.position).addScaledVector(this.point.normal,.35);const l=$e(.1,.95,this.point.normal.y);r?(this.focus.copy(this.goal),this.bearing=this.wall.facing(e),this.lie=l):(this.focus.lerp(this.goal,Et(4.5,i)),this.bearing+=(this.wall.facing(e)-this.bearing)*Et(1.6,i),this.lie+=(l-this.lie)*Et(1.5,i));const c=Ge(1.25/this.camera.aspect,1,1.75),u=5.9*Xe(1,c,.55)*s,f=Ge(Xe(.17,.42,this.lie)+this.pitch+a,-.3,1.3),h=this.bearing+this.yaw,p=Math.cos(f)*u;this.camera.position.set(this.focus.x+Math.sin(h)*p,Math.max(.7,this.focus.y+Math.sin(f)*u),this.focus.z+Math.cos(h)*p),this.right.set(Math.cos(h),0,-Math.sin(h)),this.camera.lookAt(this.focus.x-this.right.x*o,this.focus.y+Xe(.35,1.2,this.lie)+(s-1)*.6,this.focus.z-this.right.z*o),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(this.ahead),this.ahead.addScaledVector(hR,.9).normalize()}}const sv=`
  uniform float uQuiet;
  float quiet(vec2 at) {
    float sides = 0.55 + 0.45 * smoothstep(0.12, 0.42, abs(at.x - 0.5));
    return uQuiet * (0.62 * smoothstep(0.24, 0.03, at.y) * sides + 0.5 * smoothstep(0.86, 0.98, at.y));
  }`;function dR(t,e,n){const i=new Re,r=new Re;t.renderer.getDrawingBufferSize(r);const s=new $n(Math.max(1,r.x),Math.max(1,r.y),{type:Yn,samples:4}),o=new aR(t.renderer,s);o.setPixelRatio(1),o.setSize(Math.max(1,r.x),Math.max(1,r.y)),o.addPass(new lR(e,n)),o.addPass(new Oo(new Re(r.x/2,r.y/2),.22,.7,.9)),o.addPass(new uR);const a={value:null},l={value:0},c={value:0};o.addPass(new zx(new gn({uniforms:{tDiffuse:a,uGlow:l,uQuiet:c},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uGlow;
      ${sv}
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
      }`})));const u=new Tt(new Ds(2,2),new gn({uniforms:{uQuiet:c},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`varying vec2 vUv;
${sv}
void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, quiet(vUv)); }`}));return u.frustumCulled=!1,u.renderOrder=1e3,e.add(u),{glow:l,quiet:c,warm(f){t.quality!=="low"&&f.setRenderTarget(s),f.compile(e,n),f.setRenderTarget(null)},render(f){if(u.visible=t.quality==="low",t.quality==="low"){f.render(e,n);return}f.getDrawingBufferSize(i),i.equals(r)||(r.copy(i),o.setSize(i.x,i.y)),o.render()}}}const ua=6,ef=6,ov=9;function av(t,e){const n=t.getAttribute("position"),i=new Float32Array(n.count*3);for(let r=0;r<n.count;r+=1)i.set(e(n.getX(r),n.getY(r),n.getZ(r)),r*3);return t.setAttribute("color",new un(i,3)),t}function pR(){const t=av(new nn(1,14,10).scale(.62,.6,.95),(n,i,r)=>(r<-.62?[.95,.9,.8]:Math.sin(r*7.5+.6)>-.1?[1,.62,.1]:[.09,.06,.04]).map(s=>s*(.8+i*.35))),e=av(new nn(.36,10,8).translate(0,.02,1),()=>[.07,.05,.04]);return Dx([t,e])}function lv(t,e){const n=[],i=[],r=[];for(let o=0;o<t.length-1;o+=1){const[a,l]=t[o],[c,u]=t[o+1],f=(h,p,m)=>{n.push(h*m,0,p*m),i.push(0,1,0),r.push(...e(Math.hypot(h,p)*m,m))};f(0,0,0),f(a,l,.74),f(c,u,.74),f(a,l,.74),f(a,l,1),f(c,u,1),f(a,l,.74),f(c,u,1),f(c,u,.74)}const s=new Mt;return s.setAttribute("position",new De(n,3)),s.setAttribute("normal",new De(i,3)),s.setAttribute("color",new De(r,3)),ml(s,1.2)}function mR(){const t=[],e=[],n=[],i=s=>{for(const[o,a,l,c]of s)t.push(o,a,l),e.push(c),n.push(0,1,0)};for(const s of[-1,1])i([[0,0,.16,0],[s*.42,.02,.2,.45],[0,0,-.1,0]]),i([[0,0,-.1,0],[s*.42,.02,.2,.45],[s*.4,.02,.02,.45]]),i([[s*.42,.02,.2,.45],[s*1.02,0,-.24,1.1],[s*.4,.02,.02,.45]]),i([[0,0,-.1,0],[s*.05,0,-.12,0],[s*.17,0,-.62,0]]),i([[0,.03,.4,0],[s*.075,0,.14,0],[0,-.02,-.24,0]]);const r=new Mt;return r.setAttribute("position",new De(t,3)),r.setAttribute("normal",new De(n,3)),r.setAttribute("aBeat",new De(e,1)),ml(r,1.5)}class gR{constructor(e,n){this.wall=n,this.group=new It,this.hum=0,this.bees=[],this.butterflies=[],this.beating={uTime:{value:0},uRate:{value:9}},this.wren=new It,this.wrenHead=new It,this.wrenAt={u:-1.5,v:0,heading:.4,hop:0,wait:1,gone:0},this.point={position:new L,normal:new L},this.matrix=new it,this.turn=new rn,this.other=new rn,this.spot=new L,this.size=new L,this.up=new L(0,1,0),this.forward=new L(0,0,1),this.onSeed=()=>{},this.onWren=()=>{};const i=Px(e),r=Ix(e);this.beeMesh=new kn(pR(),new Jt({map:r.map,bumpMap:r.bump,bumpScale:2,vertexColors:!0,roughness:.92}),ua),this.beeMesh.castShadow=!0;const s=lv([[.1,.32],[.5,.42],[1.1,.3],[1.3,0],[1.05,-.3],[.45,-.32],[.1,-.15]],()=>[.9,.95,1]);this.beeWings=new kn(s,new Jt({map:Lx(e).map,color:15266559,transparent:!0,opacity:.42,side:En,roughness:.2,depthWrite:!1}),ua*2);const o=lv([[.02,.75],[.5,1.02],[.98,.95],[.86,.4],[.66,.08],[.82,-.32],[.62,-.78],[.26,-.82],[.02,-.4]],(h,p)=>p>.9?[.1,.07,.06]:h>.55&&h<.68?[1,.78,.3]:[1,.42-h*.12,.08]);this.wings=new kn(o,gr(e,"down",{roughness:.7}),ef*2),this.wings.castShadow=!0;const a=new Jt({map:r.map,color:2107452,side:En,roughness:.6});a.onBeforeCompile=h=>{h.uniforms.uTime=this.beating.uTime,h.uniforms.uRate=this.beating.uRate,h.vertexShader=`attribute float aBeat;
uniform float uTime;
uniform float uRate;
${h.vertexShader}`.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float own = float(gl_InstanceID) * 1.7;
        float glide = smoothstep(-0.2, 0.5, sin(uTime * 0.7 + own));
        transformed.y += sin(uTime * uRate + own) * aBeat * mix(0.08, 0.42, glide);`)},this.flock=new kn(mR(),a,ov);for(const h of[this.beeMesh,this.beeWings,this.wings,this.flock])h.frustumCulled=!1,h.count=0,this.group.add(h);for(let h=0;h<ua;h+=1)this.bees.push({at:new L,way:new L(0,0,1),goal:null,stay:0,seed:h*7.3,out:!1});for(let h=0;h<ef;h+=1)this.butterflies.push({at:new L,heading:0,seed:h*5.1,here:0});const l=(h,p,m)=>new Jt({map:r.map,bumpMap:i.bump,bumpScale:.6,color:new Ie(h,p,m),roughness:.88}),c=l(.5,.29,.15),u=l(.86,.74,.58),f=(h,p,m)=>{const y=new Tt(p,m);return y.castShadow=!0,y.receiveShadow=!0,h.add(y),y};f(this.wren,new nn(.3,22,16).scale(.88,.92,1.18).rotateX(-.3).translate(0,.42,0),c),f(this.wren,new nn(.255,20,14).scale(.86,.9,1.02).translate(0,.37,.095),u);for(const h of[-1,1]){f(this.wren,new nn(.2,14,10).scale(.3,.72,1.28).rotateX(-.35).translate(h*.235,.45,-.07),l(.32,.17,.09));const p=f(this.wren,new mr(.012,.014,.24,5).translate(h*.09,.1,.02),l(.45,.3,.22));p.receiveShadow=!1}this.wrenTail=f(this.wren,new Ns(.13,.03,.34).translate(0,0,-.16),l(.32,.17,.09)),this.wrenTail.position.set(0,.52,-.28),f(this.wrenHead,new nn(.195,18,14),c);for(const h of[-1,1]){const p=f(this.wrenHead,new nn(.028,8,6).translate(h*.145,.045,.115),new Jt({map:i.map,color:1182728,roughness:.1}));p.receiveShadow=!1,f(this.wrenHead,new nn(.06,8,6).scale(.5,.35,1.7).rotateX(.15).translate(h*.148,.1,.07),u)}f(this.wrenHead,new cm(.03,.17,6).rotateX(Math.PI/2+.12).translate(0,0,.255),l(.22,.17,.13)),this.wrenHead.position.set(0,.66,.2),this.wren.add(this.wrenHead),this.group.add(this.wren)}clear(){for(const e of this.bees)e.out=!1,e.goal=null;for(const e of this.butterflies)e.here=0;this.wrenAt.u=-1.5,this.wrenAt.v=At.lowerTop(-1.5)+.35,this.wrenAt.heading=.4,this.wrenAt.gone=0,this.wrenAt.hop=0,this.hum=0}sendWrenAway(){this.wrenAt.gone=1}update(e){this.updateBees(e),this.updateButterflies(e),this.updateFlock(e),this.updateWren(e)}pickFlower(e,n){const{all:i}=e.flowers;let r=null,s=1/0;for(let o=0;o<14&&i.length>0;o+=1){const a=i[Math.floor(Math.random()*i.length)];if(!a.opening||a.open<.9||a.visited||this.bees.some(u=>u!==n&&u.goal===a))continue;const l=Math.hypot(a.u-e.u,a.v-e.v),c=Math.abs(l-3.2)+n.at.distanceTo(a.at)*.35+Math.random()*2;c<s&&(s=c,r=a)}return r}updateBees(e){const{dt:n,time:i}=e,r=e.rain<.1&&e.day>.12&&e.day<.88,s=e.flowers.opened,o=r&&s>=3?Ge(1+Math.floor(s/35),1,ua):0;let a=0,l=0;for(let c=0;c<ua;c+=1){const u=this.bees[c];if(c<o&&!u.out&&(u.out=!0,u.goal=null,u.at.copy(e.focus).add(this.spot.set((c%2?1:-1)*9,5+c,6))),!u.out)continue;if(c>=o){if(u.at.y+=n*3.2,u.at.x+=n*(c%2?2.4:-2.4),u.at.y>e.focus.y+11){u.out=!1;continue}}else{(!u.goal||!e.flowers.all.includes(u.goal))&&(u.goal=this.pickFlower(e,u),u.stay=3.5+Math.random()*3),u.goal?this.spot.copy(u.goal.at):this.spot.copy(e.focus).add(this.size.set(Math.sin(i*.4+u.seed)*3.5,1.6,1.8)),this.spot.y+=.16+.05*Math.sin(i*5+u.seed);const h=u.at.distanceTo(this.spot),p=Math.min(1,h)*.9;this.spot.x+=Math.sin(i*3.1+u.seed)*p,this.spot.y+=Math.sin(i*2.3+u.seed*2)*p*.7+Math.min(.8,h*.12),this.spot.z+=.1+Math.min(1.1,h*.25),this.size.copy(this.spot).sub(u.at);const m=Math.min(this.size.length(),Math.min(4.4,.7+h*1.7)*n);this.size.lengthSq()>1e-4&&(this.size.normalize(),u.at.addScaledVector(this.size,m),this.size.y*=.3,u.way.lerp(this.size,Et(4,n)).normalize()),u.goal&&h<.42&&(u.stay-=n,u.stay<=0&&(e.seeds.ripen(u.goal)?this.onSeed(u.goal):u.goal.visited=!0,u.goal=null))}this.turn.setFromUnitVectors(this.forward,u.way);const f=.135;this.matrix.compose(u.at,this.turn,this.size.set(f,f,f)),this.beeMesh.setMatrixAt(a,this.matrix);for(const h of[0,1])this.other.setFromAxisAngle(this.forward,(h?1:-1)*(.35+.3*Math.sin(i*61+c))+(h?0:Math.PI)),this.spot.copy(u.at),this.spot.y+=.075,this.matrix.compose(this.spot,this.other.premultiply(this.turn),this.size.set(f*1.15,f*1.15,f*1.15)),this.beeWings.setMatrixAt(a*2+h,this.matrix);l+=1/(1+u.at.distanceToSquared(e.focus)*.35),a+=1}this.hum=Math.min(1,l),this.beeMesh.count=a,this.beeWings.count=a*2,this.beeMesh.instanceMatrix.needsUpdate=!0,this.beeWings.instanceMatrix.needsUpdate=!0}updateButterflies(e){const{dt:n,time:i}=e,r=e.plants.grown;let s=0;for(let o=0;o<ef;o+=1){const a=this.butterflies[o],l=o<r.length?r[o]:null,c=l!==null&&e.rain<.12&&e.day<.86;if(l&&c&&a.here<=0&&a.at.copy(l.at).add(this.spot.set(4,5,4)),a.here=Ge(a.here+(c?n*.8:-n*.5),0,1),a.here<=0||!l)continue;const u=$e(.25,.6,Math.sin(i*.33+a.seed)),f=(1-u)*(1.3+.5*Math.sin(i*.21+a.seed)),h=i*.7+a.seed;this.spot.copy(l.at),this.spot.x+=Math.cos(h)*f,this.spot.y+=(l.kind==="strawberry"?.85:1.85)+(1-u)*(.35+.45*bn(i*1.7,a.seed,5))+(1-a.here)*4,this.spot.z+=Math.sin(h)*f*.7+.12;const p=this.spot.x-a.at.x,m=this.spot.z-a.at.z;if(a.at.lerp(this.spot,Et(2.2,n)),Math.hypot(p,m)>.05){let d=Math.atan2(p,m)-a.heading;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;a.heading+=d*Et(3,n)}const y=u>.8?.75+.55*Math.sin(i*1.6+a.seed):.35+.95*Math.sin(i*15+a.seed);this.turn.setFromAxisAngle(this.up,a.heading);const v=.23*Math.min(1,a.here*3);for(const d of[1,-1])this.other.setFromAxisAngle(this.forward,d*y),this.matrix.compose(a.at,this.other.premultiply(this.turn),this.size.set(v*d,v,v)),this.wings.setMatrixAt(s,this.matrix),s+=1}this.wings.count=s,this.wings.instanceMatrix.needsUpdate=!0}updateFlock(e){const{time:n,day:i}=e,r=$e(.5,.56,i)*(1-$e(.87,.9,i))*(1-e.rain*.8),s=$e(.905,.94,i),o=s>0?Math.round(4*s):Math.round(ov*r);this.beating.uTime.value=n,this.beating.uRate.value=s>0?17:9;for(let a=0;a<o;a+=1){const l=s>0,c=a*2.7,u=l?.62:.34,f=(p,m)=>m.set(e.focus.x+Math.cos(p*u+c)*(9+a%3*4)+Math.sin(p*.9+c*3)*(l?2.4:1.2),e.focus.y+(l?4:7)+a%4*1.4+Math.sin(p*.8+c*2)*(l?1.5:2.2),-11-a%3*3+Math.sin(p*u+c)*6);f(n,this.spot),f(n+.06,this.size),this.size.sub(this.spot).normalize(),this.turn.setFromUnitVectors(this.forward,this.size),this.other.setFromAxisAngle(this.forward,.5*Math.sin(n*u+c));const h=l?.5:.85;this.matrix.compose(this.spot,this.turn.multiply(this.other),this.size.set(h,h,h)),this.flock.setMatrixAt(a,this.matrix)}this.flock.count=o,this.flock.instanceMatrix.needsUpdate=!0}updateWren(e){const{dt:n,time:i,day:r}=e,s=this.wrenAt,o=Math.hypot(s.u-e.u,s.v-e.v)<1.7||e.rain>.12||r>.17;if((s.gone>0||o)&&(s.gone=Math.min(1,s.gone+n*.55)),this.wren.visible=s.gone<1,!this.wren.visible)return;s.wait-=n,s.wait<=0&&s.gone===0&&(s.hop=1,s.wait=1.2+Math.random()*2.8,s.heading=Math.random()*Math.PI*1.1+Math.PI,Math.random()<.55&&this.onWren()),s.hop=Math.max(0,s.hop-n*3.4),s.hop>0&&(s.u=Ge(s.u+Math.cos(s.heading)*n*.7,-2.6,-.6)),ys(this.wren,this.wall,s.u,s.v,s.heading,.02+Math.sin(s.hop*Math.PI)*.22);const a=Math.max(0,Math.sin(i*9))*$e(.7,.2,Math.abs(s.wait-.6));if(this.wrenHead.rotation.set(-.15-a*.3,Math.sin(i*.9)*.5+Math.sin(i*2.3)*.2,0),this.wrenTail.rotation.x=.95+.14*Math.sin(i*6)*$e(.2,.9,Math.sin(i*.7)+.4),s.gone>0){const l=s.gone;this.wren.position.add(this.spot.set(-l*5,l*9*l+l*2,-l*l*13)),this.wren.rotation.z=Math.sin(i*40)*.16}}}const vR=390,cv=1.1,_R=1.8,uv=.34,xR=1.55,MR=9,yR=3,SR=3,wR=6,ER=3,tf=5,TR=1.05,hv=1.25,fv=7,AR=.8;function bR(t){const e=new om,n=new ui(46,16/9,.12,420);e.environment=tR(t);const i=K3(),r=new Ub,s={field:{value:r.texture},time:{value:0},wet:{value:0},wind:{value:.3},pulse:{value:new Xt(0,0,0,0)},pulseTint:{value:new Ie}},o=eR(t,e),a=Db(t,i,s);e.add(Nb(t,i,s),a.group,Cb(t,i,s));const l=Gb(t,s),c=new gb(t,i),u=new Ab(t,i,s),f=new nR(t,i,s),h=new vb(t,i),p=new hb(t,i),m=new $b(t,i,s),y=new Jb(t),v=new gR(t,i),d=new Mb(i,p),g=new q3;e.add(l.group,c.group,u.mesh,f.group,h.group,m.group,y.mesh,v.group,d.group,p.group);const M=pb(t),x=new fR(n,i),w=dR(t,e,n),E={position:new L,normal:new L},_=new L,S=new L,R=new L,b=new L,D=new L(0,.6,.6),O=new Ie(.62,.85,.25),V=new Ie(.6,.85,1),N=new Ie(1,.86,.8),G=new Ie(1,.82,.4),ie=new Ie(.62,.4,.24),F=new Ie(.9,1,.35),B=new Ie(.8,.9,1);let P=0,U=1.5,J=0,q=0,Y=Math.PI/2,k=0,C=0,$=!1,Z=!1,re=.6,ge=0,He=0,me=0,qe=0,Ne=0,Ve=0,Ke=null,tt=0,Ye=!1,nt=!1,Nt=0,yt=0,St=0,Ht=0,Dt=[],X={from:.34,to:.46},Rt=Kn(1);const je=[],rt=[],we=new Set,ct=[];let Pe=0,We=0,I=0,T=0,j=0,de=!1,he=!1,Me="",Ee=0,ce=9,ue=0;const pe=(se,be=5)=>{ct.length<3&&ct.push({text:se,seconds:be})},z=(se,be=5)=>{ct.unshift({text:se,seconds:be}),ct.length=Math.min(ct.length,3),Pe=Math.min(Pe,1)},le=(se,be,ot=5)=>{we.has(se)||(we.add(se),pe(be,ot))},ae=()=>f.all.filter(se=>se.joined).length,Te=()=>h.all.filter(se=>se.found).length,ye=()=>Math.floor(r.share*100),H=()=>Math.round(r.share*3e3)+u.opened*8+ae()*150+Te()*100+tt*200+m.setToday*120+d.count("door")*60+g.met*250,Q=(se,be,ot,dt=1)=>{s.pulse.value.set(se-wn,be,0,0),s.pulseTint.value.copy(ot),ce=0,ue=t.reducedMotion?dt*.45:dt},fe=(se,be)=>{const ot=g.note(se,be);ot&&(M.play("aim"),Q(P,U,G,1.3),i.at(P,U,E),p.puff(E.position,E.normal,30,1.3,G),pe(g.met===g.all.length?"That is every aim for today. The rest of the light is yours.":ot.line,5))};u.onOpen=(se,be)=>{$&&(M.bloom(se),p.puff(be,D,3,.35,N))},v.onSeed=se=>{$&&(p.puff(se.at,D,5,.3,G),le("bee","A bee has been here, and left a seed. Creep close to take it up.",6))},v.onWren=()=>{$&&M.play("wren")},m.onGrown=se=>{$&&(M.play("sprout"),Q(se.u,se.v,O,1.2),p.puff(b.copy(se.at).addScaledVector(D,1.6),D,26,.9,N),se.today&&le("grown",se.kind==="wallflower"?"The wallflower is out. The snail can shelter under it now.":se.kind==="harebell"?"The harebells are out. The snail can shelter under them now.":"The strawberry is in fruit. The snail can shelter under it now.",5))},d.onCaught=(se,be)=>{M.play("light"),me=Math.max(me,.45),Q(P,U,F,.7),p.puff(se,D,8,.4,F),be===1&&le("firefly","It has settled in your cups. Take it to the snail's hollow, and any others you meet.",6)},d.onDoor=(se,be)=>{M.play("door"),Q(mt.u,mt.v,G,.9),p.puff(se,D,12,.5,G),le("door","A light over the snail's door.",4),fe("lights",be)},f.onDrip=se=>{if(!$)return;const be=b.copy(se.at).applyMatrix4(n.matrixWorldInverse).x;M.drip(Math.hypot(se.u-P,se.v-U),Ge(be/7,-.9,.9))};const K=se=>{Rt=Kn(se*7919+13);const be=()=>(Rt()-.5)*.04,ot=.18+be(),dt=.52+be(),pt=.72+be()*.4;Dt=[{from:ot,to:ot+.11,strength:1},{from:dt,to:dt+.12,strength:1},{from:pt,to:pt+.07,strength:.65}],X={from:.355,to:dt-.07},r.clear(),f.lay(Rt,r,MR,yR),h.lay(Rt,wR),u.clear(),p.clear(),y.clear(),v.clear(),d.clear(),T=0,j=0,je.length=0,Ve=Math.floor(Rt()*6)},_e=(se,be=.75)=>{let ot=0;for(let dt=0;dt<se*5&&ot<se;dt+=1){const pt=Math.random()*Math.PI*2,Pt=.42+Math.random()*be,jt=Ge(P+Math.cos(pt)*Pt,-jn,jn),en=Ge(U+Math.sin(pt)*Pt,.6,At.farEdge(jt)-.2);r.coverAt(jt,en)>.4&&u.plant(jt,en,Ve)&&(ot+=1)}return ot},Ue=()=>{const se=m.grown.map(be=>({u:be.u,v:be.v}));for(let be=0;be<u.all.length;be+=9)u.all[be].opening&&se.push(u.all[be]);if(se.length<8)for(const be of f.all)be.joined&&se.push(be);if(se.length<12)for(const be of[-9,-6,-3,3,6,9]){const ot=Ge(P+be,-jn+1,jn-1);se.push({u:ot,v:At.lowerTop(ot)+.4})}return se},xe=(se,be,ot)=>{k+=se,s.time.value=k,o.update(se,C,Dt,x.focus),ge+=(Math.min(1,o.rain*1.3)-ge)*Et(o.rain>ge?.5:.06,se),s.wet.value=ge,s.wind.value=.22+o.cloud*.35+.12*Math.sin(k*.21),r.update(se,o.rain),We-=se,We<=0&&(We=.4,a.sort(r,P)),u.update(se,o.rain,P,U),f.update(se,k),h.update(se),m.update(se,o.rain,r),ce+=se,s.pulse.value.z=ce*5.2,s.pulse.value.w=ue*(1-$e(.15,1.2,ce)),w.glow.value=$e(.72,.88,C)*(1-$e(.93,1,C))+(1-$e(0,.12,C))*.7,w.quiet.value+=(($?1-$e(.96,.99,C):0)-w.quiet.value)*Et(2,se),t.renderer.toneMappingExposure=1.2+.18*$e(.76,.9,C)+o.night*.42,e.environmentIntensity=.32*(1-o.night*.6),me=Math.max(0,me-se*1.6),ys(l.group,i,P,U,Y,.08,Et(7,se)),i.at(P,U,E),v.update({dt:se,time:k,day:C,rain:o.rain,night:o.night,focus:x.focus,u:P,v:U,flowers:u,seeds:y,plants:m}),y.update(se,k,p);const dt=C>AR&&o.rain<.1?4+Math.min(4,m.grown.length)+Math.min(3,Math.floor(u.opened/70)):0;d.update({dt:se,time:k,most:dt,u:P,v:U,stand:E.position,normal:E.normal,perches:Ue,playing:$}),l.update(se,{side:ot,front:be,dew:re,shelter:He,seeds:T,surge:t.reducedMotion?me*.4:me,time:k}),p.update(se,x.focus,P,o.rain,1-o.night,$e(.86,.95,C))},et=se=>Pb({input:se,day:C,rain:o.rain,need:Ke,awake:c.mood!=="asleep",abed:c.mood==="abed",spellDone:Ye,bedMade:nt,hasGrown:de,drips:ae(),dripsRunning:f.all.filter(be=>be.running).length,dripsInAll:f.all.length,buds:u.all.length,opened:u.opened,seeds:T,ripe:y.ripe.length,planted:m.setToday,room:m.empty(P,U)!==null,wild:d.count("wild"),riding:d.count("riding"),finds:h.all.length-Te()}),Ct=()=>{Ht=H(),Z=!0,$=!1,M.play("dusk"),St+=1,t.store.set("days",St);const se=m.all.filter(Pt=>Pt.today).map(Pt=>Pt.id);t.store.set("garden",(se.length>0?se:m.all.filter(Pt=>Pt.planted).map(Pt=>Pt.id)).slice(-3).join(","));const be=c.mood==="abed"||c.mood==="tucked",ot=u.opened,dt=d.count("door"),pt=dt>1?`with ${dt} fireflies over its door`:dt===1?"with a firefly over its door":"and the stone is cool";t.end({won:!0,title:g.met===g.all.length?"A perfect day for moss":be?"Goodnight, snail":ot>=40?"The wall is in flower":"A good day for moss",reason:be?`The snail is asleep, ${pt}. The wall is greener than it was at dawn.`:`The sun is down${dt>0?`, and ${dt===1?"a firefly hangs":`${dt} fireflies hang`} over the snail's hollow`:" and the stone is cool"}. The wall is greener than it was at dawn.`,results:[{label:"Aims met",value:`${g.met}/${g.all.length}`},{label:"Wall covered",value:`${ye()}%`},{label:"Drips reached",value:`${ae()}/${f.all.length}`},{label:"Flowers opened",value:String(ot)},{label:"Seeds planted",value:String(m.setToday)},{label:"Snail sheltered",value:String(tt)}]})};return(()=>{K(4),P=-4.6,U=At.lowerTop(P)+.55,C=Dt[0].to+.042;for(let se=0;se<46;se+=1){const be=-4+(Rt()-.5)*12;r.grow(be,Ge(At.lowerTop(be)+.7+(Rt()-.6)*4.6,.6,9),.6+Rt()*1.5,1,.5+Rt()*.5)}r.grow(P,U,3,1,1);for(let se=0;se<26;se+=1)_e(3,2.4);for(const se of f.all)se.joined=r.coverAt(se.u,se.v)>.5,se.age=9;for(const se of u.all)se.opening=!0,se.grown=1,se.open=1;m.lay([2,4,5,6]);for(const se of m.all)se.planted&&(se.grow=.99);c.reset(P+1.35,U+.12),c.mood="roaming",c.out=1,re=.8,x.reset(),x.place(P,U,0,!0,1,0,0),ys(l.group,i,P,U,Y,.08)})(),xe(.016,0,0),w.warm(t.renderer),{scene:e,camera:n,start(){St=Math.max(0,Math.floor(Number(t.store.get("days"))||0)),K(St+1),P=.4,U=1.5,J=0,q=0,Y=Math.PI/2,C=0,re=.6,ge=0,He=0,me=0,qe=0,Ne=0,Ke=null,tt=0,Ye=!1,nt=!1,Nt=0,Pe=0,I=0,ct.length=0,we.clear(),Z=!1,$=!0,r.grow(P,U,1.5,1,.5),c.reset(4.4,At.lowerTop(4.4)+.5),x.reset(),x.place(P,U,0,!0,1,0,0),ys(l.group,i,P,U,Y,.08),M.play("dawn"),We=0,de=!1,he=!1,Me="",Ee=performance.now(),g.clear();const se=t.store.get("garden"),be=typeof se=="string"?se.split(",").map(Number).filter(ot=>m.all.some(dt=>dt.id===ot)):[];m.lay(be.slice(0,3)),pe(St===0?"You are a patch of moss. There is no hurry. Listen for dripping water.":`Day ${St+1} on the wall. The water has moved in the night. Listen for it.`,6),pe(be.length>0?"What you planted yesterday has come up again. Today's five aims are on the counters.":"There are five small aims for the day, on the counters. None of them has to be met.",6)},update(se,be){if(!$)return;const ot=performance.now(),dt=(ot-Ee)/1e3;Ee=ot,C=Math.min(1,C+(dt>se&&dt<.6?dt:se)/vR);const pt=$e(.962,.997,C),Pt=Math.hypot(be.move.x,be.move.y);x.look(be.look.x,be.look.y,Pt>.1,se),i.along(P,_),i.up(P,U,S),R.copy(x.right).multiplyScalar(be.move.x).addScaledVector(x.ahead,be.move.y);let jt=R.dot(_),en=R.dot(S);const xn=Math.hypot(jt,en),Mr=be.held("secondary");if(He=Mr?1:0,Mr&&!he&&(M.play("shelter"),Q(P,U,O,.4)),he=Mr,xn>.001){const ne=Ge(r.coverAt(P+jt/xn*.7,U+en/xn*.7),0,1),ve=(cv+(_R-cv)*ne)*Math.min(1,Pt)*(Mr?.3:1)*(1-pt);jt=jt/xn*ve,en=en/xn*ve}J+=(jt-J)*Et(6,se),q+=(en-q)*Et(6,se);const gl=P,ts=U;P=Ge(P+J*se,-jn,jn),U=Ge(U+q*se,.75,At.farEdge(P)-.35);const vl=Math.hypot(P-gl,U-ts)/Math.max(se,.001);if(Nt+=(Math.min(1,vl/1.8)-Nt)*Et(8,se),vl>.25){let ne=Math.atan2(q,J)-Y;for(;ne>Math.PI;)ne-=Math.PI*2;for(;ne<-Math.PI;)ne+=Math.PI*2;Y+=ne*Et(5,se)}if(r.grow(P,U,.95,se*2.2,se*.3),re=Ge(re+se*(.012+r.dampAt(P,U)*.13+o.rain*.05),0,1),qe-=se,be.pressed("primary")&&qe<=0){const ne=re>=uv;je.push({u:P,v:U,reach:ne?xR:.8,age:0}),re=Math.max(0,re-uv),me=ne?1:.5,qe=.45,de=!0,Q(P,U,O,ne?1:.35),M.play(ne?"grow":"dry"),i.at(P,U,E),p.puff(E.position,E.normal,ne?26:9,1.1,O),ne||le("dry","Low on dew. Drink where the stone is dark and wet.",5)}for(let ne=je.length-1;ne>=0;ne-=1){const ve=je[ne];ve.age+=se,r.grow(ve.u,ve.v,.5+ve.reach*$e(0,.9,ve.age),se*5,se*.9),ve.age>1.1&&je.splice(ne,1)}if(Ne-=se,be.held("use")&&Ne<=0){Ne=.4;const ne=o.rain>.25;_e(ne?2:1)>0?(me=Math.max(me,.35),M.play("bud"),ce>.5&&Q(P,U,N,.4),ne||le("bud","Buds. They will wait here and open when it rains.",5)):be.pressed("use")&&(M.play("dry"),me=Math.max(me,.2),le("full","No room for more flowers here. Creep on a little.",4))}if(fe("flowers",u.opened),T+j<tf&&y.gather(P,U,TR,l.group.position,()=>{j-=1,T+=1,me=Math.max(me,.5),M.play("seed"),Q(P,U,G,.45),le("seed",`A seed. Look for a pocket of dark earth, and use ${po(be,"Plant","Space","A")} beside it.`,6)})&&(j+=1),be.pressed("jump")){const ne=m.empty(P,U);if(T>0&&ne&&ne.distance<hv){const ve=ne.pocket;T-=1,ve.planted=!0,ve.today=!0,ve.grow=0,ve.grown=!1,me=Math.max(me,.6),M.play("light");const Fe=m.setToday;y.fly(l.group.position,ve.at,()=>{M.play("plant"),Q(ve.u,ve.v,G,1.1),p.puff(ve.at,D,16,.6,ie),le("plant","Set. It will be grown in under a minute, sooner if it rains, and moss will close in round it.",6),fe("planted",Fe)})}else T>0&&!ne?(T-=1,_e(9,1.4),me=Math.max(me,.6),M.play("seed"),M.play("bud"),Q(P,U,G,.8),i.at(P,U,E),p.puff(E.position,E.normal,22,.9,G),le("scatter","Every pocket of earth is full, so the seed goes to the moss. Buds will come up where it falls.",6)):(M.play("dry"),me=Math.max(me,.25),Q(P,U,ie,.35),T===0?le("empty","No seeds yet. Bees leave them on open flowers, after the rain.",5):le("no earth","No earth just here. Follow the leaf sign to a pocket of it.",5))}I<Dt.length-1&&C>Dt[I].to-.02&&(I+=1,f.release(r,SR)>0&&pe("The rain has found new ways through the wall. Listen.",5));for(const ne of f.all){if(!ne.running)continue;if(ne.joined){ne.age<7&&r.grow(ne.u,ne.v-ne.run*Ge(ne.age/7,0,1),1+.4*Math.min(1,ne.age),se*1.5,se*.5);continue}if(Math.hypot(ne.u-P,ne.v-U)>1.05)continue;ne.joined=!0,re=Math.min(1,re+.6),me=1,M.play("join"),Q(ne.u,ne.v,V,1.3),p.puff(ne.at,D,34,1.2,V);const ve=ae(),Fe=f.all.length-ve;ve===1?pe(`Water. Use ${po(be,"Grow","the left mouse button or F","the right trigger")} to spread faster while you have dew.`,6):Fe===0?pe("That is every drip on the wall. Ferns are uncurling at all of them.",5):f.all.every(Ze=>Ze.joined||!Ze.running)?pe("A fern is uncurling here. There will be more water after the rain.",5):pe("A fern is uncurling here.",3),fe("drips",ve)}for(const ne of h.all)ne.found||Math.hypot(ne.u-P,ne.v-U)>.95||(ne.found=!0,M.play("find"),Q(ne.u,ne.v,G,.8),p.puff(ne.object.position,D,18,.8,G),pe(ne.line,5));const Wo=C>.85?"night":o.rain>.35?"rain":C>X.from&&C<X.to?"sun":null;if(Wo!==Ke&&(Ke=Wo,c.shelter=0,Ye=!1,c.mood!=="asleep")){const ne=po(be,"Shelter","the right mouse button or G","the left trigger"),ve=m.shade(c.u,c.v),Fe=ve!==null&&ve.distance<fv;Ke==="sun"&&Fe?z("The sun is high. The snail is making for the shade of what you planted.",6):Ke==="sun"&&z(`The sun is high and the snail has drawn in. Go to it and hold ${ne}.`,6),Ke==="rain"&&!Fe&&!we.has("shelter")&&z(`Every drop is as big as the snail's head. Hold ${ne} beside it.`,6),Ke==="night"&&z(r.coverAt(mt.u,mt.v)>.5?"It is getting cool. The snail is going to its hollow.":"It is getting cool. The snail would like a bed of moss in its hollow.",6)}if(o.rain>.25){const ne=u.all.length>u.opened+2;le("rain",ne?"Rain. Every bud on the wall is opening.":`Rain. Hold ${po(be,"Bloom","E","X")} to put out flowers.`,5)}c.mood==="asleep"&&(c.distance(P,U)<1.3||r.coverAt(c.u,c.v)>.5)&&(c.mood="roaming",M.play("wake"),pe("A snail. It will follow the moss, and it knows where things are.",5));const _l=Ke===null&&tt>0?h.nearest(c.u,c.v):null,Xo=m.shade(c.u,c.v),Wu=Xo&&Xo.distance<fv?Xo.pocket:null;c.update({dt:se,time:k,playerU:P,playerV:U,sheltering:Mr,need:Ke,field:r,lead:_l,shade:Wu,evening:C>.85}),(c.mood==="tucked"&&c.distance(P,U)<1.1||c.mood==="shaded")&&(c.shelter+=se,!Ye&&Ke!==null&&c.shelter>=ER&&(Ye=!0,tt+=1,M.play("tuck"),Q(c.u,c.v,B,.9),p.puff(c.group.position,D,20,.7,G),we.has("shelter")?c.mood==="shaded"?pe("The snail is content under what you planted.",4):pe(Ke==="sun"?"Cool and green under here. The snail is content.":Ke==="rain"?"Dry under the fronds. The snail is content.":"Warm enough. The snail is content.",4):(we.add("shelter"),pe("The snail is content. It will leave a silver trail now, and moss will follow it.",6)))),tt>0&&c.gliding&&(r.dampen(c.u,c.v,.45,.9),r.grow(c.u,c.v,.75,se*2,se*.4),Math.random()<se*9&&p.puff(c.group.position,D,1,.12,B)),fe("snail",tt),!nt&&r.coverAt(mt.u,mt.v)>.55&&(nt=!0,Q(mt.u,mt.v,O,.9),pe("A dry hollow, lined with moss. A good place for a snail to sleep.",5)),c.mood==="abed"&&!Ye&&(Ye=!0,nt&&(tt+=1),M.play("tuck"),pe("The snail is in bed.",4)),d.count("wild")>0&&le("evening","Fireflies are coming out over what has grown. Creep up to one.",6),xe(se,Math.cos(Y)*J+Math.sin(Y)*q,Math.sin(Y)*J-Math.cos(Y)*q);const qo=c.mood==="abed"||d.count("door")>0?$e(0,.6,pt):0;if(x.place(Xe(P,mt.u,qo),Xe(U,mt.v,qo),se,!1,1+pt*(qo>0?.75:1.7),0,pt*.1),M.update(se,{rain:o.rain,wind:s.wind.value,night:o.night,day:C,speed:Nt,green:r.share,bees:v.hum}),Pe-=se,Pe<=0){const ne=ct.shift();ne&&(t.hud.say(ne.text,ne.seconds),Pe=ne.seconds+.6)}const gi=t.hud;gi.objective(et(be)),gi.meter("dew","Dew",re),gi.meter("seeds","Seeds",T/tf),gi.meter("moss","Wall covered",r.share),jg(C)!==Me&&(Me=jg(C),gi.meter("day",Me,null)),gi.meter("day",Me,C);for(const ne of g.all)gi.counter(ne.id,ne.label,`${ne.count}/${ne.need}`);rt.length=0;const A=c.distance(P,U),W=Ke!==null&&!Ye&&c.mood!=="abed"&&c.mood!=="shaded";c.mood!=="asleep"&&c.mood!=="abed"&&(A>4.5||W&&A>1.4)&&rt.push({kind:"snail",at:c.group.position,distance:A,urgent:W});const oe=d.count("riding");(C>.72&&!nt||oe>0)&&(i.at(mt.u,mt.v,E),rt.push({kind:"home",at:E.position,distance:Math.hypot(mt.u-P,mt.v-U),urgent:oe>0&&C>.92}));const ee=d.nearest(P,U);ee&&rt.push({kind:"light",at:ee.fly.at,distance:ee.distance,urgent:!1});const te=T>0?m.empty(P,U):null;te&&rt.push({kind:"soil",at:te.pocket.at,distance:te.distance,urgent:te.distance<hv});const Ae=T+j<tf&&!ee?y.nearest(P,U):null;Ae&&rt.push({kind:"seed",at:Ae.flower.at,distance:Ae.distance,urgent:!1});const Oe=f.all.filter(ne=>ne.running&&!ne.joined).map(ne=>({s:ne,d:Math.hypot(ne.u-P,ne.v-U)})).sort((ne,ve)=>ne.d-ve.d);for(const{s:ne,d:ve}of Oe.slice(0,Ge(5-rt.length,0,2)))rt.push({kind:"water",at:ne.at,distance:ve,urgent:!1});Hb(gi.canvas,gi.layout(),{camera:n,day:C,showers:Dt,signs:rt,time:k,still:t.reducedMotion,shown:1-pt}),C>=1&&!Z&&Ct()},idle(se){$=!1,yt+=se,J=0,q=0,He=0,xe(se,0,0),c.settle(r,se),c.rest(se,k);const be=n.aspect>1.15,ot=t.reducedMotion?0:1;x.yaw=Math.sin(yt*.07)*.32*ot+(Z?0:.14),x.pitch=Math.sin(yt*.05+1)*.05*ot,x.place(P,U,se,!1,Z?2.7:be?.92:1.05,be?Z?3.6:1.5:0,Z?.1:0),M.update(se,{rain:o.rain,wind:s.wind.value,night:o.night,day:C,speed:0,green:r.share,bees:v.hum}),Ob(t.hud.canvas)},snapshot(){const se=$||Z;return{score:Z?Ht:se?H():0,progress:se?C:0,health:1,stats:{mossPercent:ye(),flowersOpen:u.opened,budsWaiting:u.all.length-u.opened,dripsReached:ae(),thingsFound:Te(),snailSheltered:tt,seedsCarried:T,seedsRipe:y.ripe.length,seedsPlanted:m.setToday,plantsGrown:m.grown.length,firefliesOut:d.count("wild"),firefliesCarried:d.count("riding"),lightsAtDoor:d.count("door"),aimsMet:g.met,dewPercent:Math.round(re*100),alongWall:Math.round((P+jn)*10)/10,upWall:Math.round(U*10)/10}}},render(se){w.render(se)}}}const RR={title:"Moss",tagline:"One slow day on an old stone wall",briefing:"You are a patch of moss. Creep toward the dripping water, set buds that open in the rain, plant the seeds the bees leave, and look after a snail until dusk.",theme:{accent:"#b9d25f",ink:"#f4f1e4",surface:"#1c2414"},actions:{primary:"Grow",use:"Bloom",jump:"Plant",secondary:"Shelter"},setup:bR},CR=["primary","secondary","jump","dash","use"],dv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],pv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},_c={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},PR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},nf=56,LR=.16;class IR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,nf);this.stickVector={x:s/a*(l/nf),y:-o/a*(l/nf)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of n)_c[m]&&a.add(_c[m]);for(const m of this.tapped)_c[m]&&a.add(_c[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const y=w=>Math.abs(m.axes[w]??0)>LR?m.axes[w]:0,v=y(0),d=y(1),g=y(2),M=y(3);let x=v!==0||d!==0||g!==0||M!==0;i+=v,r-=d,s+=g*2.6*e,o-=M*1.8*e;for(const[w,E]of Object.entries(PR))(h=m.buttons[Number(w)])!=null&&h.pressed&&(a.add(E),x=!0);(p=m.buttons[9])!=null&&p.pressed&&(c=!0),x&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const NR=[],rf={items:NR},mv=rf==null?void 0:rf.items,Tm=(Array.isArray(mv)?mv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),DR=new Set(Tm.map(t=>t.id)),gv=Tm.some(t=>t.kind==="coin"),xc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},UR={low:1,medium:1.5,high:2},FR={low:1e6,medium:16e5,high:16e5},$d=new Set,Vn=t=>(t&&$d.size<4e3&&$d.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...$d],writable:!1,configurable:!1});function Ce(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function OR(t,e){var ye;await uM();let n={...xc},i={},r=0;try{const H=JSON.parse(Ln.loadSaved()||"{}");if(H&&typeof H=="object"){const Q=H.settings||{};n={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):xc.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):xc.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:xc.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},H.store&&typeof H.store=="object"&&(i=H.store),typeof H.best=="number"&&Number.isFinite(H.best)&&(r=Math.max(0,Math.floor(H.best)))}}catch{}const s=()=>Ln.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Ce("canvas",{id:"toki-view",tabindex:0}),u=Ce("canvas",{id:"toki-hud-canvas"}),f=Ce("div",{class:"toki-objective"}),h=Ce("div",{class:"toki-meters"}),p=Ce("div",{class:"toki-counters"}),m=Ce("div",{class:"toki-say",role:"status"}),y=Ce("div",{class:"toki-crosshair",hidden:!0}),v=Ce("div",{class:"toki-say-room"},[m]),d=Ce("div",{id:"toki-hud"},[f,h,p,v,y]),g=Ce("div",{class:"toki-safe"}),M=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),x=Ce("div",{class:"toki-touch-buttons",hidden:!0}),w=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ht()}),E=Ce("div",{id:"toki-screen",hidden:!0}),_=Ce("div",{id:"toki-shell"},[c,u,d,M,x,w,E,g]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const S=new X3({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=N1,S.toneMapping=ku,S.info.autoReset=!1;let R=1,b=0,D=!1;const O=()=>{const H=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(FR[n.quality]/H),fe=Math.min(window.devicePixelRatio||1,UR[n.quality],Q)*R;Math.abs(fe-S.getPixelRatio())>.01&&S.setPixelRatio(fe)};O();const V=new AudioContext,N=V.createGain(),G=V.createAnalyser();G.fftSize=512,N.gain.value=n.volume,N.connect(G),G.connect(V.destination);const ie=new Float32Array(G.fftSize);let F=0;const B=new Map,P=new Map;let U=0,J=null,q=!1;const Y=[],k=()=>{const H=_.getBoundingClientRect(),Q=e.clientWidth||1,fe=e.clientHeight||1,K=en=>{const xn=en.getBoundingClientRect();return xn.width<1||xn.height<1?null:Object.freeze({left:Math.floor(xn.left-H.left),top:Math.floor(xn.top-H.top),right:Math.ceil(xn.right-H.left),bottom:Math.ceil(xn.bottom-H.top)})},_e=window.getComputedStyle(g),Ue=en=>Math.max(0,Math.round(parseFloat(en)||0)),xe=Object.freeze({top:Ue(_e.paddingTop),right:Ue(_e.paddingRight),bottom:Ue(_e.paddingBottom),left:Ue(_e.paddingLeft)}),et=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Ct=K(f),Ot=K(h),Qt=K(p),se=K(v),be=K(x),ot=K(w);let dt=xe.left,pt=xe.top,Pt=Q-xe.right,jt=fe-xe.bottom;for(const en of[Ct,ot,Qt,Ot,se])en&&(en.top+en.bottom<fe?pt=Math.max(pt,en.bottom):jt=Math.min(jt,en.top));return be&&be.top<jt&&be.bottom>pt&&((be.left-dt)*(jt-pt)>=(Pt-dt)*(be.top-pt)?Pt=Math.min(Pt,be.left):jt=be.top),Pt=Math.max(dt,Pt),jt=Math.max(pt,jt),Object.freeze({width:Q,height:fe,shape:et==="upright"||et==="short"?et:"wide",touch:!w.hidden,inset:xe,objective:Ct,meters:Ot,counters:Qt,say:se,actions:be,pause:ot,free:Object.freeze({left:dt,top:pt,right:Pt,bottom:jt})})},C={layout(){return J??(J=k())},onLayout(H){typeof H=="function"&&Y.length<8&&Y.push(H)},objective(H){f.textContent!==H&&(J=null),f.textContent=Vn(H),f.hidden=!H},meter(H,Q,fe){let K=B.get(H);if(fe===null){K==null||K.row.remove(),B.delete(H),J=null;return}if(!K){J=null;const _e=Ce("div",{class:"toki-meter-fill"}),Ue=Ce("div",{class:"toki-meter"},[Ce("span",{text:Vn(Q)}),Ce("div",{class:"toki-meter-track"},[_e])]);h.append(Ue),K={row:Ue,fill:_e},B.set(H,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,fe))*100)}%`},counter(H,Q,fe){let K=P.get(H);if(fe===null){K==null||K.row.remove(),P.delete(H),J=null;return}if(!K){J=null;const _e=Ce("strong"),Ue=Ce("div",{class:"toki-counter"},[Ce("span",{text:Vn(Q)}),_e]);p.append(Ue),K={row:Ue,value:_e},P.set(H,K)}K.value.textContent!==fe&&((K.value.textContent||"").length!==fe.length&&(J=null),K.value.textContent=Vn(fe))},say(H,Q=4){m.textContent=Vn(H),m.hidden=!H,J=null,window.clearTimeout(U),H&&(U=window.setTimeout(()=>{m.hidden=!0,J=null},Q*1e3))},crosshair(H){y.hidden=!H},canvas:u},$=()=>{var H;C.objective("");for(const Q of[...B.keys()])C.meter(Q,"",null);for(const Q of[...P.keys()])C.counter(Q,"",null);C.say(""),C.crosshair(!1),(H=u.getContext("2d"))==null||H.clearRect(0,0,u.width,u.height)};let Z=a?"preview":"title",re=!1,ge={title:"",reason:"",results:[],newBest:!1};const He=(H,Q)=>typeof H=="string"||typeof H=="number"?String(H).replace(/\s+/g," ").trim().slice(0,Q):"",me={renderer:S,audio:{ctx:V,out:N},hud:C,owns:H=>DR.has(H)&&Ln.owns(H),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(H,Q){const fe=document.createElement("canvas");return fe.width=Math.max(1,Math.min(4096,Math.floor(H))),fe.height=Math.max(1,Math.min(4096,Math.floor(Q))),fe},end(H){if(Z!=="playing")return;Z="ended",re=!!(H!=null&&H.won),Ne.releaseAll(),tt();const Q=Math.max(0,Math.floor(Ye.snapshot().score||0)),fe=(Array.isArray(H==null?void 0:H.results)?H.results:[]).slice(0,6).map(_e=>({label:He(_e==null?void 0:_e.label,24),value:He(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),K=Q>r;K&&(r=Q,s()),ge={title:He(H==null?void 0:H.title,40),reason:He(H==null?void 0:H.reason,160),results:fe,newBest:K},Ln.gameOver(Q,re),de("ended")},store:{get:H=>i[H],set(H,Q){H.length>32||Object.keys(i).length>=16&&!(H in i)||(i[H]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const H=(o.get("preview")||"").split(",").filter(Boolean);Ln.setOwnedForPreview(H),d.hidden=!0;const Q=new om;Q.background=new Ie(1645345),Q.add(new hx(14673663,2105898,1.1));const fe=new Gd(16777215,2.4);fe.position.set(3,5,4),fe.castShadow=!0,Q.add(fe);const K=new Gd(10467327,1.2);K.position.set(-4,2,-3),Q.add(K);const _e=new Tt(new Bu(1.6,48),new Jt({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,Q.add(_e);const Ue=t.preview?t.preview(me,H):new It,xe=new jr().setFromObject(Ue),et=xe.getSize(new L),Ct=xe.getCenter(new L),Ot=1.5/Math.max(et.x,et.y,et.z,.001),Qt=new It;Ue.position.sub(Ct),Qt.add(Ue),Qt.scale.setScalar(Ot),Qt.position.y=et.y*Ot/2+.02,Q.add(Qt);const se=new ui(38,1,.1,50);se.position.set(2.1,1.5,2.6),se.lookAt(0,.7,0);const be=()=>{const pt=e.clientWidth||1,Pt=e.clientHeight||1;S.setSize(pt,Pt,!1),se.aspect=pt/Pt,se.updateProjectionMatrix()};new ResizeObserver(be).observe(e),be();let ot=0;const dt=pt=>{l||(Qt.rotation.y=pt*6e-4),S.info.reset(),S.render(Q,se),ot+=1,Ln.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ot,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Sc,audioPeak:0,camera:[se.position.x,se.position.y,se.position.z],yaw:0,pitch:0,device:"keyboard"}),ot===3&&Ln.ready(),window.requestAnimationFrame(dt)};window.requestAnimationFrame(dt);return}const qe=CR.filter(H=>typeof t.actions[H]=="string"),Ne=new IR({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{Z==="playing"?Ht():Z==="paused"&&je==="pause"&&Dt()},onTouch:()=>{rt=!0,we()},onStick:H=>{M.hidden=!H,H&&(M.style.left=`${H.x}px`,M.style.top=`${H.y}px`,M.firstElementChild.style.transform=`translate(${H.dx}px, ${H.dy}px)`)}});for(const H of qe){const Q=Ce("button",{type:"button",class:`toki-touch toki-touch-${H}`,text:Vn(t.actions[H])}),fe=K=>_e=>{_e.preventDefault(),Ne.setTouchAction(H,K)};Q.addEventListener("pointerdown",fe(!0));for(const K of["pointerup","pointercancel","pointerleave"])Q.addEventListener(K,fe(!1));x.append(Q)}let Ve=!1;const Ke=()=>{var H;if(Ne.device==="keyboard")try{const Q=c.requestPointerLock();(H=Q==null?void 0:Q.catch)==null||H.call(Q,()=>{})}catch{}},tt=()=>{document.pointerLockElement&&document.exitPointerLock(),Ve=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Ve=!0:Ve&&Z==="playing"&&(Ve=!1,Ht())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Z==="playing"&&Ht()}),c.addEventListener("pointerdown",H=>{window.focus(),Z==="playing"&&H.pointerType==="mouse"&&Ke()});const Ye=t.setup(me),nt={};for(const H of t.options||[])nt[H.id]=((ye=H.choices[0])==null?void 0:ye.id)??"";let Nt=0,yt=0;const St=()=>{$(),Ne.releaseAll(),Ye.start({...nt}),Nt=0,yt=0,F=0,Z="playing",de(null),V.resume(),Ln.gameplayStart(),Ke(),D=!1,b=0},Ht=()=>{Z==="playing"&&(Z="paused",Ne.releaseAll(),tt(),V.suspend(),de("pause"))},Dt=()=>{Z==="paused"&&(Z="playing",de(null),V.resume(),Ke())},X=()=>{$(),Z="title",V.resume(),de("title")};Ln.onPause(()=>Ht()),Ln.onContinue(()=>{Z!=="ended"||re||!gv||!Ye.resume||(Ne.releaseAll(),Ye.resume(),Z="playing",de(null),V.resume())}),window.addEventListener("keydown",H=>{H.code!=="Enter"||H.repeat||je!=="title"&&je!=="ended"&&je!=="pause"||(H.preventDefault(),je==="pause"?Dt():St())});const Rt=H=>{var Q;H&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&H.focus({preventScroll:!0})};let je=null,rt=!1;function we(){const H=rt&&je===null;x.hidden===H&&(J=null,q=!0),x.hidden=!H,w.hidden=!H}let ct="title";const Pe=(H,Q,fe,K=!1)=>Ce("button",{id:H,type:"button",class:K?"toki-button toki-primary":"toki-button",text:Q,onclick:fe}),We=(H,Q,fe,K)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:H}),Ce("div",{class:"toki-segmented",role:"group","aria-label":H},Q.map(_e=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(fe()===_e.id),text:_e.label,onclick:()=>{K(_e.id),de(je)}})))]),I=(H,Q,fe,K,_e,Ue)=>{const xe=Ce("input",{type:"range",min:Q,max:fe,step:K,value:_e,"aria-label":H,oninput:()=>{Ue(Number(xe.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:H}),xe])},T=(H,Q,fe)=>{const K=Ce("input",{type:"checkbox","aria-label":H,oninput:()=>{fe(K.checked),s()}});return K.checked=Q,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:H}),K])},j=()=>Tm.length>0&&Ln.hasStore()?Pe("toki-store","Store",()=>Ln.openStore()):null;function de(H){if(je=H,we(),E.hidden=H===null,E.dataset.screen=H??"",d.hidden=Z!=="playing"&&Z!=="paused",J=null,H===null){E.replaceChildren(),Rt(c);return}let Q;if(H==="title")Q=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Vn(t.title)}),Ce("p",{class:"toki-tagline",text:Vn(t.tagline)}),Ce("p",{class:"toki-briefing",text:Vn(t.briefing)}),...(t.options||[]).map(fe=>We(Vn(fe.label),fe.choices.map(K=>({id:K.id,label:Vn(K.label)})),()=>nt[fe.id],K=>{nt[fe.id]=K})),Ce("div",{class:"toki-row"},[Pe("toki-play","Play",St,!0),j(),Pe("toki-settings","Settings",()=>{ct="title",de("settings")}),Pe("toki-controls","Controls",()=>{ct="title",de("controls")})])]);else if(H==="pause")Q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[Pe("toki-resume","Resume",Dt,!0),j(),Pe("toki-settings","Settings",()=>{ct="pause",de("settings")}),Pe("toki-controls","Controls",()=>{ct="pause",de("controls")}),Pe("toki-restart","Restart",St),Pe("toki-title","Quit to title",X)])]);else if(H==="ended"){const fe=Math.max(0,Math.floor(Ye.snapshot().score||0)),K=_e=>_e.toLocaleString("en-US");Q=Ce("div",{class:`toki-panel toki-ended ${re?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:re?"Run complete":"Run over"}),Ce("h2",{text:Vn(ge.title)||(re?"You made it":"Not this time")}),ge.reason?Ce("p",{class:"toki-briefing",text:Vn(ge.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:K(fe)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:ge.newBest?"New best":"Best"}),Ce("strong",{text:K(Math.max(r,fe))})])]),ge.results.length?Ce("dl",{class:"toki-results"},ge.results.flatMap(_e=>[Ce("dt",{text:Vn(_e.label)}),Ce("dd",{text:Vn(_e.value)})])):null,Ce("div",{class:"toki-row"},[Pe("toki-again","Play again",St,!0),!re&&gv&&Ye.resume&&Ln.hasContinue()?Pe("toki-continue","Continue",()=>Ln.offerContinue()):null,j(),Pe("toki-title","Title",X)])])}else if(H==="settings")Q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),I("Volume",0,1,.05,n.volume,fe=>{n.volume=fe,N.gain.value=fe}),I("Look sensitivity",.2,3,.1,n.sensitivity,fe=>{n.sensitivity=fe}),T("Invert look up and down",n.invertY,fe=>{n.invertY=fe}),We("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,fe=>{n.quality=fe,S.shadowMap.enabled=fe!=="low",R=1,D=!1,b=0,O(),s()}),T("Reduce motion",n.reducedMotion,fe=>{n.reducedMotion=fe}),Ce("div",{class:"toki-row"},[Pe("toki-back","Back",()=>de(ct),!0)])]);else{const fe=[["Move",dv[0][1],"Left stick"],["Look",dv[1][1],"Right stick"],...qe.map(K=>[t.actions[K],pv[K].keyboard,pv[K].controller]),["Pause","Esc or P","Start"]];Q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},fe.map(([K,_e,Ue])=>Ce("tr",{},[Ce("th",{text:K}),Ce("td",{text:_e}),Ce("td",{text:Ue})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[Pe("toki-back","Back",()=>de(ct),!0)])])}E.replaceChildren(Q),E.scrollTop=0,Rt(Q.querySelector(".toki-primary"))}const he=()=>{var fe;const H=e.clientWidth||1,Q=e.clientHeight||1;O(),S.setSize(H,Q,!1),Ye.camera.aspect=H/Q,Ye.camera.updateProjectionMatrix(),u.width=H,u.height=Q,J=null,q=!0,(fe=Ye.resize)==null||fe.call(Ye,H,Q)};new ResizeObserver(he).observe(e),he();const Me=new L,Ee=new L;let ce=Sc;const ue=()=>{const H=Ye.scene,Q={...Sc,environment:H.environment!==null,fog:H.fog!==null,post:typeof Ye.render=="function"};return H.traverseVisible(fe=>{if(fe instanceof Hu){Q.lights+=1,fe.castShadow&&(Q.shadowLights+=1);return}if(!(fe instanceof Tt))return;Q.meshes+=1,fe.castShadow&&(Q.casters+=1);const K=Array.isArray(fe.material)?fe.material[0]:fe.material;K&&(K instanceof Jt?(Q.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(Q.textured+=1),(K.bumpMap||K.normalMap)&&(Q.relief+=1),(Q.environment||K.envMap)&&(Q.reflecting+=1)):K instanceof cx||K instanceof Ww||K instanceof gg?(Q.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(Q.textured+=1),(K.bumpMap||K.normalMap)&&(Q.relief+=1),!(K instanceof gg)&&K.envMap&&(Q.reflecting+=1)):K instanceof Do?Q.unlit+=1:Q.custom+=1)}),Q},pe=[];let z=performance.now(),le=0,ae=0;const Te=H=>{var Ct;const Q=(H-z)/1e3;z=H;const fe=Math.min(Math.max(Q,0),1/20);if(ae+=1,q){q=!1;const Ot=C.layout();for(const Qt of Y)Qt(Ot)}Z==="playing"?(Ne.beginFrame(fe),Ye.update(fe,Ne),Nt+=1,yt+=fe):(Z==="title"||Z==="ended")&&((Ct=Ye.idle)==null||Ct.call(Ye,fe)),S.info.reset(),Ye.render?Ye.render(S):S.render(Ye.scene,Ye.camera);const K=Q>.25;Z!=="paused"&&!K&&(pe.push(Q),pe.length>90&&pe.shift());const _e=pe.reduce((Ot,Qt)=>Ot+Qt,0)/Math.max(1,pe.length),Ue=_e>0?1/_e:0;if(ae%6===0&&V.state==="running"){G.getFloatTimeDomainData(ie);let Ot=0;for(let Qt=0;Qt<ie.length;Qt+=1)Ot+=ie[Qt]*ie[Qt];F=Math.max(F,Math.sqrt(Ot/ie.length))}if(K)le=0;else if(Z!=="paused"&&pe.length>=45&&!D){if(b>0)Ue<b*1.1&&(D=!0,R=1,O(),pe.length=0),b=0,le=0;else if(le=Ue<50?le+Q:0,le>1.5&&R>.5){const Ot=R===1;Ot&&(b=Ue),R=Math.max(.5,R*(Ot?.7:.85)),O(),le=0,pe.length=0}}(ae===2||ae%60===0)&&(ce=ue());const xe=Ye.snapshot();Ye.camera.getWorldPosition(Ee),Ye.camera.getWorldDirection(Me);const et={phase:Z,score:Math.max(0,Math.floor(xe.score||0)),progress:Math.min(1,Math.max(0,xe.progress||0)),health:Math.min(1,Math.max(0,xe.health??1)),stats:xe.stats||{},tick:Nt,runSeconds:yt,fps:Ue,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ce,audioPeak:F,camera:[Ee.x,Ee.y,Ee.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:Ne.device};Ln.report(et),ae===2&&Ln.ready(),window.requestAnimationFrame(Te)};de("title"),window.requestAnimationFrame(Te)}function kR(){const t=xa.useRef(null),e=xa.useRef(!1);return xa.useEffect(()=>{e.current||!t.current||(e.current=!0,OR(RR,t.current))},[]),Rv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}I1(document.getElementById("root")).render(Rv.jsx(kR,{}));
