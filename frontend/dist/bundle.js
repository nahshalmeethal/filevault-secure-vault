(()=>{var MT=Object.create;var H_=Object.defineProperty;var bT=Object.getOwnPropertyDescriptor;var TT=Object.getOwnPropertyNames;var ET=Object.getPrototypeOf,AT=Object.prototype.hasOwnProperty;var Ji=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var wT=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of TT(t))!AT.call(e,s)&&s!==n&&H_(e,s,{get:()=>t[s],enumerable:!(i=bT(t,s))||i.enumerable});return e};var We=(e,t,n)=>(n=e!=null?MT(ET(e)):{},wT(t||!e||!e.__esModule?H_(n,"default",{value:e,enumerable:!0}):n,e));var $_=Ji(kt=>{"use strict";var ip=Symbol.for("react.transitional.element"),CT=Symbol.for("react.portal"),RT=Symbol.for("react.fragment"),NT=Symbol.for("react.strict_mode"),DT=Symbol.for("react.profiler"),LT=Symbol.for("react.consumer"),UT=Symbol.for("react.context"),OT=Symbol.for("react.forward_ref"),IT=Symbol.for("react.suspense"),PT=Symbol.for("react.memo"),W_=Symbol.for("react.lazy"),BT=Symbol.for("react.activity"),FT=Symbol.for("react.view_transition"),G_=Symbol.iterator;function zT(e){return e===null||typeof e!="object"?null:(e=G_&&e[G_]||e["@@iterator"],typeof e=="function"?e:null)}var q_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Y_=Object.assign,Z_={};function Pr(e,t,n){this.props=e,this.context=t,this.refs=Z_,this.updater=n||q_}Pr.prototype.isReactComponent={};Pr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Pr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function J_(){}J_.prototype=Pr.prototype;function sp(e,t,n){this.props=e,this.context=t,this.refs=Z_,this.updater=n||q_}var ap=sp.prototype=new J_;ap.constructor=sp;Y_(ap,Pr.prototype);ap.isPureReactComponent=!0;var V_=Array.isArray;function np(){}var we={H:null,A:null,T:null,S:null},K_=Object.prototype.hasOwnProperty;function rp(e,t,n){var i=n.ref;return{$$typeof:ip,type:e,key:t,ref:i!==void 0?i:null,props:n}}function HT(e,t){return rp(e.type,t,e.props)}function op(e){return typeof e=="object"&&e!==null&&e.$$typeof===ip}function GT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var k_=/\/+/g;function ep(e,t){return typeof e=="object"&&e!==null&&e.key!=null?GT(""+e.key):t.toString(36)}function VT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(np,np):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ir(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case ip:case CT:r=!0;break;case W_:return r=e._init,Ir(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+ep(e,0):i,V_(s)?(n="",r!=null&&(n=r.replace(k_,"$&/")+"/"),Ir(s,t,n,"",function(c){return c})):s!=null&&(op(s)&&(s=HT(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(k_,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(V_(e))for(var l=0;l<e.length;l++)i=e[l],a=o+ep(i,l),r+=Ir(i,t,n,a,s);else if(l=zT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+ep(i,l++),r+=Ir(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Ir(VT(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function cu(e,t,n){if(e==null)return e;var i=[],s=0;return Ir(e,i,"","",function(a){return t.call(n,a,s++)}),i}function kT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var X_=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Q_(e){var t=we.T,n={};n.types=t!==null?t.types:null,we.T=n;try{var i=e(),s=we.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(np,X_)}catch(a){X_(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),we.T=t}}function j_(e){var t=we.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Q_(j_.bind(null,e))}var XT={map:cu,forEach:function(e,t,n){cu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return cu(e,function(){t++}),t},toArray:function(e){return cu(e,function(t){return t})||[]},only:function(e){if(!op(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};kt.Activity=BT;kt.Children=XT;kt.Component=Pr;kt.Fragment=RT;kt.Profiler=DT;kt.PureComponent=sp;kt.StrictMode=NT;kt.Suspense=IT;kt.ViewTransition=FT;kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=we;kt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return we.H.useMemoCache(e)}};kt.addTransitionType=j_;kt.cache=function(e){return function(){return e.apply(null,arguments)}};kt.cacheSignal=function(){return null};kt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Y_({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!K_.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return rp(e.type,s,i)};kt.createContext=function(e){return e={$$typeof:UT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:LT,_context:e},e};kt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)K_.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return rp(e,a,s)};kt.createRef=function(){return{current:null}};kt.forwardRef=function(e){return{$$typeof:OT,render:e}};kt.isValidElement=op;kt.lazy=function(e){return{$$typeof:W_,_payload:{_status:-1,_result:e},_init:kT}};kt.memo=function(e,t){return{$$typeof:PT,type:e,compare:t===void 0?null:t}};kt.startTransition=Q_;kt.unstable_useCacheRefresh=function(){return we.H.useCacheRefresh()};kt.use=function(e){return we.H.use(e)};kt.useActionState=function(e,t,n){return we.H.useActionState(e,t,n)};kt.useCallback=function(e,t){return we.H.useCallback(e,t)};kt.useContext=function(e){return we.H.useContext(e)};kt.useDebugValue=function(){};kt.useDeferredValue=function(e,t){return we.H.useDeferredValue(e,t)};kt.useEffect=function(e,t){return we.H.useEffect(e,t)};kt.useEffectEvent=function(e){return we.H.useEffectEvent(e)};kt.useId=function(){return we.H.useId()};kt.useImperativeHandle=function(e,t,n){return we.H.useImperativeHandle(e,t,n)};kt.useInsertionEffect=function(e,t){return we.H.useInsertionEffect(e,t)};kt.useLayoutEffect=function(e,t){return we.H.useLayoutEffect(e,t)};kt.useMemo=function(e,t){return we.H.useMemo(e,t)};kt.useOptimistic=function(e,t){return we.H.useOptimistic(e,t)};kt.useReducer=function(e,t,n){return we.H.useReducer(e,t,n)};kt.useRef=function(e){return we.H.useRef(e)};kt.useState=function(e){return we.H.useState(e)};kt.useSyncExternalStore=function(e,t,n){return we.H.useSyncExternalStore(e,t,n)};kt.useTransition=function(){return we.H.useTransition()};kt.version="19.3.1"});var Ki=Ji((ID,tv)=>{"use strict";tv.exports=$_()});var uv=Ji(Fe=>{"use strict";function hp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<uu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Qi(e){return e.length===0?null:e[0]}function fu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>uu(o,n))l<s&&0>uu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>uu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function uu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Fe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ev=performance,Fe.unstable_now=function(){return ev.now()}):(lp=Date,nv=lp.now(),Fe.unstable_now=function(){return lp.now()-nv});var ev,lp,nv,Ms=[],ta=[],WT=1,Mi=null,Rn=3,fp=!1,dl=!1,pl=!1,dp=!1,av=typeof setTimeout=="function"?setTimeout:null,rv=typeof clearTimeout=="function"?clearTimeout:null,iv=typeof setImmediate<"u"?setImmediate:null;function hu(e){for(var t=Qi(ta);t!==null;){if(t.callback===null)fu(ta);else if(t.startTime<=e)fu(ta),t.sortIndex=t.expirationTime,hp(Ms,t);else break;t=Qi(ta)}}function pp(e){if(pl=!1,hu(e),!dl)if(Qi(Ms)!==null)dl=!0,Fr||(Fr=!0,Br());else{var t=Qi(ta);t!==null&&mp(pp,t.startTime-e)}}var Fr=!1,ml=-1,ov=5,lv=-1;function cv(){return dp?!0:!(Fe.unstable_now()-lv<ov)}function cp(){if(dp=!1,Fr){var e=Fe.unstable_now();lv=e;var t=!0;try{t:{dl=!1,pl&&(pl=!1,rv(ml),ml=-1),fp=!0;var n=Rn;try{e:{for(hu(e),Mi=Qi(Ms);Mi!==null&&!(Mi.expirationTime>e&&cv());){var i=Mi.callback;if(typeof i=="function"){Mi.callback=null,Rn=Mi.priorityLevel;var s=i(Mi.expirationTime<=e);if(e=Fe.unstable_now(),typeof s=="function"){Mi.callback=s,hu(e),t=!0;break e}Mi===Qi(Ms)&&fu(Ms),hu(e)}else fu(Ms);Mi=Qi(Ms)}if(Mi!==null)t=!0;else{var a=Qi(ta);a!==null&&mp(pp,a.startTime-e),t=!1}}break t}finally{Mi=null,Rn=n,fp=!1}t=void 0}}finally{t?Br():Fr=!1}}}var Br;typeof iv=="function"?Br=function(){iv(cp)}:typeof MessageChannel<"u"?(up=new MessageChannel,sv=up.port2,up.port1.onmessage=cp,Br=function(){sv.postMessage(null)}):Br=function(){av(cp,0)};var up,sv;function mp(e,t){ml=av(function(){e(Fe.unstable_now())},t)}Fe.unstable_IdlePriority=5;Fe.unstable_ImmediatePriority=1;Fe.unstable_LowPriority=4;Fe.unstable_NormalPriority=3;Fe.unstable_Profiling=null;Fe.unstable_UserBlockingPriority=2;Fe.unstable_cancelCallback=function(e){e.callback=null};Fe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ov=0<e?Math.floor(1e3/e):5};Fe.unstable_getCurrentPriorityLevel=function(){return Rn};Fe.unstable_next=function(e){switch(Rn){case 1:case 2:case 3:var t=3;break;default:t=Rn}var n=Rn;Rn=t;try{return e()}finally{Rn=n}};Fe.unstable_requestPaint=function(){dp=!0};Fe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Rn;Rn=e;try{return t()}finally{Rn=n}};Fe.unstable_scheduleCallback=function(e,t,n){var i=Fe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:WT++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,hp(ta,e),Qi(Ms)===null&&e===Qi(ta)&&(pl?(rv(ml),ml=-1):pl=!0,mp(pp,n-i))):(e.sortIndex=s,hp(Ms,e),dl||fp||(dl=!0,Fr||(Fr=!0,Br()))),e};Fe.unstable_shouldYield=cv;Fe.unstable_wrapCallback=function(e){var t=Rn;return function(){var n=Rn;Rn=t;try{return e.apply(this,arguments)}finally{Rn=n}}}});var fv=Ji((BD,hv)=>{"use strict";hv.exports=uv()});var mv=Ji(Nn=>{"use strict";var qT=Ki();function pv(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ea(){}var Fn={d:{f:ea,r:function(){throw Error(pv(522))},D:ea,C:ea,L:ea,m:ea,X:ea,S:ea,M:ea},p:0,findDOMNode:null},YT=Symbol.for("react.portal"),ZT=Symbol.for("react.recoverable"),dv=Symbol.for("react.optimistic_key");function JT(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:YT,key:i==null?null:i===dv?dv:""+i,children:e,containerInfo:t,implementation:n}}var gl=qT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function du(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Fn;Nn.browser=function(e){return{$$typeof:ZT,_reason:e}};Nn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(pv(299));return JT(e,t,null,n)};Nn.flushSync=function(e){var t=gl.T,n=Fn.p;try{if(gl.T=null,Fn.p=2,e)return e()}finally{gl.T=t,Fn.p=n,Fn.d.f()}};Nn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Fn.d.C(e,t))};Nn.prefetchDNS=function(e){typeof e=="string"&&Fn.d.D(e)};Nn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=du(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Fn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Fn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Nn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=du(t.as,t.crossOrigin);Fn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Fn.d.M(e)};Nn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=du(n,t.crossOrigin);Fn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Nn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=du(t.as,t.crossOrigin);Fn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Fn.d.m(e)};Nn.requestFormReset=function(e){Fn.d.r(e)};Nn.unstable_batchedUpdates=function(e,t){return e(t)};Nn.useFormState=function(e,t,n){return gl.H.useFormState(e,t,n)};Nn.useFormStatus=function(){return gl.H.useHostTransitionStatus()};Nn.version="19.3.1"});var vv=Ji((zD,_v)=>{"use strict";function gv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gv)}catch(e){console.error(e)}}gv(),_v.exports=mv()});var sb=Ji(Zh=>{"use strict";var an=fv(),ix=Ki(),KT=vv();function j(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function sx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ic(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function ax(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function rx(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function yv(e){if(ic(e)!==e)throw Error(j(188))}function QT(e){var t=e.alternate;if(!t){if(t=ic(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return yv(s),e;if(a===i)return yv(s),t;a=a.sibling}throw Error(j(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(j(189))}}if(n.alternate!==i)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function ox(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=ox(e),t!==null)return t;e=e.sibling}return null}function ti(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ti(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function vr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function xv(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function lx(e){var t=[null,null],n=vr(e);return n===null||cx(t,e,n.child,{foundSelf:!1}),t}function cx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&cx(e,t,n.child,i))return!0;n=n.sibling}return!1}function sn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(j(559))}}var Wr=null,Yp=null;function jT(e,t,n){return e===n?!0:e===t?(Wr=e,!0):!1}function $T(e,t,n){return e===n?(Yp=e,!1):e===t?(Yp!==null&&(Wr=e),!0):!1}function Sv(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Zp(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ee=Object.assign,tE=Symbol.for("react.element"),pu=Symbol.for("react.transitional.element"),bl=Symbol.for("react.portal"),qr=Symbol.for("react.fragment"),ux=Symbol.for("react.strict_mode"),Jp=Symbol.for("react.profiler"),hx=Symbol.for("react.consumer"),is=Symbol.for("react.context"),sg=Symbol.for("react.forward_ref"),Kp=Symbol.for("react.suspense"),Qp=Symbol.for("react.suspense_list"),ag=Symbol.for("react.memo"),aa=Symbol.for("react.lazy"),jp=Symbol.for("react.activity"),eE=Symbol.for("react.legacy_hidden"),nE=Symbol.for("react.memo_cache_sentinel"),$p=Symbol.for("react.view_transition"),iE=Symbol.for("react.recoverable"),Mv=Symbol.iterator;function _l(e){return e===null||typeof e!="object"?null:(e=Mv&&e[Mv]||e["@@iterator"],typeof e=="function"?e:null)}var sE=Symbol.for("react.client.reference");function tm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===sE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case qr:return"Fragment";case Jp:return"Profiler";case ux:return"StrictMode";case Kp:return"Suspense";case Qp:return"SuspenseList";case jp:return"Activity";case $p:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case bl:return"Portal";case is:return e.displayName||"Context";case hx:return(e._context.displayName||"Context")+".Consumer";case sg:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ag:return t=e.displayName||null,t!==null?t:tm(e.type)||"Memo";case aa:t=e._payload,e=e._init;try{return tm(e(t))}catch{}}return null}var Tl=Array.isArray,Ft=ix.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de=KT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ar={pending:!1,data:null,method:null,action:null},em=[],Yr=-1;function us(e){return{current:e}}function Mn(e){0>Yr||(e.current=em[Yr],em[Yr]=null,Yr--)}function Ne(e,t){Yr++,em[Yr]=e.current,e.current=t}var os=us(null),Gl=us(null),pa=us(null),th=us(null);function eh(e,t){switch(Ne(pa,t),Ne(Gl,e),Ne(os,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Py(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Py(t),e=UM(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Mn(os),Ne(os,e)}function po(){Mn(os),Mn(Gl),Mn(pa)}function nm(e){var t=e.memoizedState;t!==null&&(To._currentValue=t.memoizedState,Ne(th,e)),t=os.current;var n=UM(t,e.type);t!==n&&(Ne(Gl,e),Ne(os,n))}function nh(e){Gl.current===e&&(Mn(os),Mn(Gl)),th.current===e&&(Mn(th),To._currentValue=ar)}var gp,bv;function ia(e){if(gp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);gp=t&&t[1]||"",bv=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+gp+e+bv}var _p=!1;function vp(e,t){if(!e||_p)return"";_p=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(g){var u=g}Reflect.construct(e,[],p)}else{try{p.call()}catch(g){u=g}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(g){u=g}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(g){if(g&&u&&typeof g.stack=="string")return[g.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{_p=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ia(n):""}function aE(e,t){switch(e.tag){case 26:case 27:case 5:return ia(e.type);case 16:return ia("Lazy");case 13:return e.child!==t&&t!==null?ia("Suspense Fallback"):ia("Suspense");case 19:return ia("SuspenseList");case 0:case 15:return vp(e.type,!1);case 11:return vp(e.type.render,!1);case 1:return vp(e.type,!0);case 31:return ia("Activity");case 30:return ia("ViewTransition");default:return""}}function Tv(e){try{var t="",n=null;do t+=aE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var im=Object.prototype.hasOwnProperty,rg=an.unstable_scheduleCallback,yp=an.unstable_cancelCallback,rE=an.unstable_shouldYield,oE=an.unstable_requestPaint,ci=an.unstable_now,lE=an.unstable_getCurrentPriorityLevel,fx=an.unstable_ImmediatePriority,dx=an.unstable_UserBlockingPriority,ih=an.unstable_NormalPriority,cE=an.unstable_LowPriority,px=an.unstable_IdlePriority,uE=an.log,hE=an.unstable_setDisableYieldValue,sc=null,ui=null;function la(e){if(typeof uE=="function"&&hE(e),ui&&typeof ui.setStrictMode=="function")try{ui.setStrictMode(sc,e)}catch{}}var hi=Math.clz32?Math.clz32:pE,fE=Math.log,dE=Math.LN2;function pE(e){return e>>>=0,e===0?32:31-(fE(e)/dE|0)|0}var mu=256,gu=262144,_u=4194304;function tr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Rh(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=tr(i):(r&=o,r!==0?s=tr(r):n||(n=o&~e,n!==0&&(s=tr(n))))):(o=i&~a,o!==0?s=tr(o):r!==0?s=tr(r):n||(n=i&~e,n!==0&&(s=tr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function ac(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mx(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-hi(n),s=1<<i;t|=e[i],n&=~s}return t}function mE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gx(){var e=_u;return _u<<=1,(_u&62914560)===0&&(_u=4194304),e}function xp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function rc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function gE(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-hi(n),p=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&_x(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function _x(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-hi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function vx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-hi(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function yx(e,t){var n=t&-t;return n=(n&42)!==0?1:og(n),(n&(e.suspendedLanes|t))!==0?0:n}function og(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function lg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function xx(){var e=de.p;return e!==0?e:(e=window.event,e===void 0?32:eb(e.type))}function Ev(e,t){var n=de.p;try{return de.p=e,t()}finally{de.p=n}}var Is=Math.random().toString(36).slice(2),xn="__reactFiber$"+Is,ei="__reactProps$"+Is,wo="__reactContainer$"+Is,Av="__reactEvents$"+Is,_E="__reactListeners$"+Is,vE="__reactHandles$"+Is,wv="__reactResources$"+Is,oc="__reactMarker$"+Is,sh="__reactLoad$"+Is;function Nh(e){delete e[xn],delete e[ei],delete e[_E],delete e[vE]}function ir(e){var t;if(t=e[xn])return t;for(var n=e.parentNode;n;){if(t=n[wo]||n[xn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Xy(e);e!==null;){if(n=e[xn])return n;e=Xy(e)}return t}e=n,n=e.parentNode}return null}function Co(e){if(e=e[xn]||e[wo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function El(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(j(33))}function io(e){var t=e[wv];return t||(t=e[wv]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function dn(e){e[oc]=!0}function Sx(e){e[sh]=void 0}var Mx=new Set,bx={};function yr(e,t){mo(e,t),mo(e+"Capture",t)}function mo(e,t){for(bx[e]=t,e=0;e<t.length;e++)Mx.add(t[e])}var yE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cv={},Rv={};function xE(e){return im.call(Rv,e)?!0:im.call(Cv,e)?!1:yE.test(e)?Rv[e]=!0:(Cv[e]=!0,!1)}var ce=!1;function Nv(){var e=ce;return ce=!1,e}function Iu(e,t,n){if(xE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function vu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function bs(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ai(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Tx(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function SE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function sm(e){if(!e._valueTracker){var t=Tx(e)?"checked":"value";e._valueTracker=SE(e,t,""+e[t])}}function Ex(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Tx(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var ME=/[\n"\\]/g;function wi(e){return e.replace(ME,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function am(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ai(t)):e.value!==""+ai(t)&&(e.value=""+ai(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Sp(e,ai(e.value)):Sp(e,ai(t)):n!=null?Sp(e,ai(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ai(o):e.removeAttribute("name")}function Ax(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){sm(e);return}n=n!=null?""+ai(n):"",t=t!=null?""+ai(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),sm(e)}function Sp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function so(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ai(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function wx(e,t,n){if(t!=null&&(t=""+ai(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ai(n):""}function Cx(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(j(92));if(Tl(i)){if(1<i.length)throw Error(j(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ai(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),sm(e)}function go(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dv(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||bE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Rx(e,t,n){if(t!=null&&typeof t!="object")throw Error(j(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ce=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(Dv(e,s,i),ce=!0)}else for(var a in t)t.hasOwnProperty(a)&&Dv(e,a,t[a])}function cg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var TE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),EE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pu(e){return EE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ss(){}var rm=null;function ug(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zr=null,ao=null;function Lv(e){var t=Co(e);if(t&&(e=t.stateNode)){var n=e[ei]||null;t:switch(e=t.stateNode,t.type){case"input":if(am(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+wi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[ei]||null;if(!s)throw Error(j(90));am(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Ex(i)}break t;case"textarea":wx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&so(e,!!n.multiple,t,!1)}}}var Mp=!1;function Nx(e,t,n){if(Mp)return e(t,n);Mp=!0;try{var i=e(t);return i}finally{if(Mp=!1,(Zr!==null||ao!==null)&&(Xh(),Zr&&(t=Zr,e=ao,ao=Zr=null,Lv(t),e)))for(t=0;t<e.length;t++)Lv(e[t])}}function Vl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[ei]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var Rs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),om=!1;if(Rs)try{zr={},Object.defineProperty(zr,"passive",{get:function(){om=!0}}),window.addEventListener("test",zr,zr),window.removeEventListener("test",zr,zr)}catch{om=!1}var zr,ca=null,hg=null,Bu=null;function Dx(){if(Bu)return Bu;var e,t=hg,n=t.length,i,s="value"in ca?ca.value:ca.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Bu=s.slice(e,1<i?1-i:void 0)}function Fu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function yu(){return!0}function Uv(){return!1}function Vn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?yu:Uv,this.isPropagationStopped=Uv,this}return Ee(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=yu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=yu)},persist:function(){},isPersistent:yu}),t}var Ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dh=Vn(Ra),lc=Ee({},Ra,{view:0,detail:0}),AE=Vn(lc),bp,Tp,vl,Lh=Ee({},lc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vl&&(vl&&e.type==="mousemove"?(bp=e.screenX-vl.screenX,Tp=e.screenY-vl.screenY):Tp=bp=0,vl=e),bp)},movementY:function(e){return"movementY"in e?e.movementY:Tp}}),Ov=Vn(Lh),wE=Ee({},Lh,{dataTransfer:0}),CE=Vn(wE),RE=Ee({},lc,{relatedTarget:0}),Ep=Vn(RE),NE=Ee({},Ra,{animationName:0,elapsedTime:0,pseudoElement:0}),DE=Vn(NE),LE=Ee({},Ra,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),UE=Vn(LE),OE=Ee({},Ra,{data:0}),Iv=Vn(OE),IE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},PE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},BE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function FE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=BE[e])?!!t[e]:!1}function fg(){return FE}var zE=Ee({},lc,{key:function(e){if(e.key){var t=IE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Fu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?PE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fg,charCode:function(e){return e.type==="keypress"?Fu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),HE=Vn(zE),GE=Ee({},Lh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pv=Vn(GE),VE=Ee({},Ra,{submitter:0}),kE=Vn(VE),XE=Ee({},lc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fg}),WE=Vn(XE),qE=Ee({},Ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),YE=Vn(qE),ZE=Ee({},Lh,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),JE=Vn(ZE),KE=Ee({},Ra,{newState:0,oldState:0,source:0}),QE=Vn(KE),jE=[9,13,27,32],dg=Rs&&"CompositionEvent"in window,Cl=null;Rs&&"documentMode"in document&&(Cl=document.documentMode);var $E=Rs&&"TextEvent"in window&&!Cl,Lx=Rs&&(!dg||Cl&&8<Cl&&11>=Cl),Bv=" ",Fv=!1;function Ux(e,t){switch(e){case"keyup":return jE.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ox(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jr=!1;function tA(e,t){switch(e){case"compositionend":return Ox(t);case"keypress":return t.which!==32?null:(Fv=!0,Bv);case"textInput":return e=t.data,e===Bv&&Fv?null:e;default:return null}}function eA(e,t){if(Jr)return e==="compositionend"||!dg&&Ux(e,t)?(e=Dx(),Bu=hg=ca=null,Jr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Lx&&t.locale!=="ko"?null:t.data;default:return null}}var nA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!nA[e.type]:t==="textarea"}function Ix(e,t,n,i){Zr?ao?ao.push(i):ao=[i]:Zr=i,t=Ah(t,"onChange"),0<t.length&&(n=new Dh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Rl=null,kl=null;function iA(e){NM(e,0)}function Uh(e){var t=El(e);if(Ex(t))return e}function Hv(e,t){if(e==="change")return t}var Px=!1;Rs&&(Rs?(Su="oninput"in document,Su||(Ap=document.createElement("div"),Ap.setAttribute("oninput","return;"),Su=typeof Ap.oninput=="function"),xu=Su):xu=!1,Px=xu&&(!document.documentMode||9<document.documentMode));var xu,Su,Ap;function Gv(){Rl&&(Rl.detachEvent("onpropertychange",Bx),kl=Rl=null)}function Bx(e){if(e.propertyName==="value"&&Uh(kl)){var t=[];Ix(t,kl,e,ug(e)),Nx(iA,t)}}function sA(e,t,n){e==="focusin"?(Gv(),Rl=t,kl=n,Rl.attachEvent("onpropertychange",Bx)):e==="focusout"&&Gv()}function aA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Uh(kl)}function rA(e,t){if(e==="click")return Uh(t)}function oA(e,t){if(e==="input"||e==="change")return Uh(t)}function lA(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var di=typeof Object.is=="function"?Object.is:lA;function Xl(e,t){if(di(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!im.call(t,s)||!di(e[s],t[s]))return!1}return!0}function lm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Vv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function kv(e,t){var n=Vv(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Vv(n)}}function Fx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Fx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function zx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=lm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=lm(e.document)}return t}function pg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var cA=Rs&&"documentMode"in document&&11>=document.documentMode,Kr=null,cm=null,Nl=null,um=!1;function Xv(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;um||Kr==null||Kr!==lm(i)||(i=Kr,"selectionStart"in i&&pg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Nl&&Xl(Nl,i)||(Nl=i,i=Ah(cm,"onSelect"),0<i.length&&(t=new Dh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Kr)))}function ja(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Qr={animationend:ja("Animation","AnimationEnd"),animationiteration:ja("Animation","AnimationIteration"),animationstart:ja("Animation","AnimationStart"),transitionrun:ja("Transition","TransitionRun"),transitionstart:ja("Transition","TransitionStart"),transitioncancel:ja("Transition","TransitionCancel"),transitionend:ja("Transition","TransitionEnd")},wp={},Hx={};Rs&&(Hx=document.createElement("div").style,"AnimationEvent"in window||(delete Qr.animationend.animation,delete Qr.animationiteration.animation,delete Qr.animationstart.animation),"TransitionEvent"in window||delete Qr.transitionend.transition);function xr(e){if(wp[e])return wp[e];if(!Qr[e])return e;var t=Qr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Hx)return wp[e]=t[n];return e}var Gx=xr("animationend"),Vx=xr("animationiteration"),kx=xr("animationstart"),uA=xr("transitionrun"),hA=xr("transitionstart"),fA=xr("transitioncancel"),Xx=xr("transitionend"),Wx=new Map,hm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hm.push("scrollEnd");function Hi(e,t){Wx.set(e,t),yr(t,[e])}var dA=0;function Ns(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=zi.identifierPrefix;var n=dA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Wv(e){if(e==null||typeof e=="string")return e;var t=null,n=fo;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Ps(e,t){return e=Wv(e),t=Wv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ah=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ti=[],jr=0,mg=0;function Oh(){for(var e=jr,t=mg=jr=0;t<e;){var n=Ti[t];Ti[t++]=null;var i=Ti[t];Ti[t++]=null;var s=Ti[t];Ti[t++]=null;var a=Ti[t];if(Ti[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&qx(n,s,a)}}function Ih(e,t,n,i){Ti[jr++]=e,Ti[jr++]=t,Ti[jr++]=n,Ti[jr++]=i,mg|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function gg(e,t,n,i){return Ih(e,t,n,i),rh(e)}function Sr(e,t){return Ih(e,null,null,t),rh(e)}function qx(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-hi(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function rh(e){if(50<Hl)throw Hl=0,Zu=null,Error(j(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var $r={};function pA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,t,n,i){return new pA(e,t,n,i)}function _g(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ws(e,t){var n=e.alternate;return n===null?(n=jn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Yx(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function zu(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")_g(i)&&(r=1);else if(typeof i=="string")r=Hw(e,n,os.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case jp:return e=jn(31,n,t,s),e.elementType=jp,e.lanes=a,e;case qr:return rr(n.children,s,a,t);case ux:r=8,s|=24;break;case Jp:return e=jn(12,n,t,s|2),e.elementType=Jp,e.lanes=a,e;case Kp:return e=jn(13,n,t,s),e.elementType=Kp,e.lanes=a,e;case Qp:return e=jn(19,n,t,s),e.elementType=Qp,e.lanes=a,e;case eE:case $p:return e=s|32,e=jn(30,n,t,e),e.elementType=$p,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case is:r=10;break t;case hx:r=9;break t;case sg:r=11;break t;case ag:r=14;break t;case aa:r=16,i=null;break t}r=29,n=Error(j(130,e===null?"null":typeof e,"")),i=null}return t=jn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function rr(e,t,n,i){return e=jn(7,e,i,t),e.lanes=n,e}function Cp(e,t,n){return e=jn(6,e,null,t),e.lanes=n,e}function Zx(e){var t=jn(18,null,null,0);return t.stateNode=e,t}function Rp(e,t,n){return t=jn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var qv=new WeakMap;function Ci(e,t){if(typeof e=="object"&&e!==null){var n=qv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Tv(t)},qv.set(e,t),t)}return{value:e,source:t,stack:Tv(t)}}var to=[],eo=0,oh=null,Wl=0,Ei=[],Ai=0,Ta=null,as=1,rs="";function Es(e,t){to[eo++]=Wl,to[eo++]=oh,oh=e,Wl=t}function Jx(e,t,n){Ei[Ai++]=as,Ei[Ai++]=rs,Ei[Ai++]=Ta,Ta=e;var i=as;e=rs;var s=32-hi(i)-1;i&=~(1<<s),n+=1;var a=32-hi(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,as=1<<32-hi(t)+s|n<<s|i,rs=a+e}else as=1<<a|n<<s|i,rs=e}function Ph(e){e.return!==null&&(Es(e,1),Jx(e,1,0))}function vg(e){for(;e===oh;)oh=to[--eo],to[eo]=null,Wl=to[--eo],to[eo]=null;for(;e===Ta;)Ta=Ei[--Ai],Ei[Ai]=null,rs=Ei[--Ai],Ei[Ai]=null,as=Ei[--Ai],Ei[Ai]=null}function Kx(e,t){Ei[Ai++]=as,Ei[Ai++]=rs,Ei[Ai++]=Ta,as=t.id,rs=t.overflow,Ta=e}var pn=null,Re=null,Qt=!1,ma=null,Ri=!1,fm=Error(j(519));function Ea(e){var t=Error(j(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ql(Ci(t,e)),fm}function Yv(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[xn]=e,t[ei]=i,n){case"dialog":jt("cancel",t),jt("close",t);break;case"iframe":case"object":case"embed":jt("load",t);break;case"video":case"audio":for(n=0;n<Kl.length;n++)jt(Kl[n],t);break;case"source":jt("error",t);break;case"img":case"image":case"link":jt("error",t),jt("load",t);break;case"details":jt("toggle",t);break;case"input":jt("invalid",t),Ax(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":jt("invalid",t);break;case"textarea":jt("invalid",t),Cx(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||LM(t.textContent,n)?(i.popover!=null&&(jt("beforetoggle",t),jt("toggle",t)),i.onScroll!=null&&jt("scroll",t),i.onScrollEnd!=null&&jt("scrollend",t),i.onClick!=null&&(t.onclick=ss),t=!0):t=!1,t||Ea(e,!0)}function lh(e){for(pn=e.return;pn;)switch(pn.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:pn=pn.return}}function Hr(e){if(e!==pn)return!1;if(!Qt)return lh(e),Qt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Km(e.type,e.memoizedProps)),n=!n),n&&Re&&Ea(e),lh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));Re=ky(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));Re=ky(e)}else t===27?(t=Re,Na(e.type)?(e=tg,tg=null,Re=e):Re=t):Re=pn?Ni(e.stateNode.nextSibling):null;return!0}function ur(){Re=pn=null,Qt=!1}function Np(){var e=ma;return e!==null&&(Kn===null?Kn=e:Kn.push.apply(Kn,e),ma=null),e}function ql(e){ma===null?ma=[e]:ma.push(e)}var dm=us(null),Mr=null,As=null;function ua(e,t,n){Ne(dm,t._currentValue),t._currentValue=n}function Cs(e){e._currentValue=dm.current,Mn(dm)}function Hu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function pm(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Hu(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(j(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Hu(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Hu(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function hr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(j(387));if(r=r.memoizedProps,r!==null){var o=s.type;di(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===th.current){if(r=s.alternate,r===null)throw Error(j(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(To):e=[To])}s=s.return}return e!==null&&pm(t,e,n,i),t.flags|=262144,e!==null}function ch(e){for(e=e.firstContext;e!==null;){if(!di(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function fr(e){Mr=e,As=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Sn(e){return Qx(Mr,e)}function Mu(e,t){return Mr===null&&fr(e),Qx(e,t)}function Qx(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},As===null){if(e===null)throw Error(j(308));As=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else As=As.next=t;return n}var mA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},gA=an.unstable_scheduleCallback,_A=an.unstable_NormalPriority,je={$$typeof:is,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yg(){return{controller:new mA,data:new Map,refCount:0}}function cc(e){e.refCount--,e.refCount===0&&gA(_A,function(){e.controller.abort()})}function Zv(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Al=null;function vA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Dl=null,mm=0,dr=0,ro=null;function yA(e,t){if(Dl===null){var n=Dl=[];mm=0,dr=Yg(),ro={status:"pending",value:void 0,then:function(i){n.push(i)}}}return mm++,t.then(Jv,Jv),t}function Jv(){if(--mm===0&&(Al=null,Dl!==null)){ro!==null&&(ro.status="fulfilled");var e=Dl;Dl=null,dr=0,ro=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function xA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var Kv=Ft.S;Ft.S=function(e,t){if(mM=ci(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&yA(e,t),Al!==null)for(var n=So;n!==null;)Zv(n,Al),n=n.next;if(n=e.types,n!==null){for(var i=So;i!==null;)Zv(i,n),i=i.next;if(dr!==0){i=Al,i===null&&(i=Al=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}Kv!==null&&Kv(e,t)};var or=us(null);function xg(){var e=or.current;return e!==null?e:Te.pooledCache}function Gu(e,t){t===null?Ne(or,or.current):Ne(or,t.pool)}function jx(){var e=xg();return e===null?null:{parent:je._currentValue,pool:e}}var Ro=Error(j(460)),Sg=Error(j(474)),Bh=Error(j(542)),uh={then:function(){}};function Qv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function $x(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ss,ss),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,$v(e),e===void 0&&!("reason"in t)?Error(j(600)):e;default:if(typeof t.status=="string")t.then(ss,ss);else{if(e=Te,e!==null&&100<e.shellSuspendCounter)throw Error(j(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,$v(e),e}throw lr=t,Ro}}function er(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(lr=n,Ro):n}}var lr=null;function jv(){if(lr===null)throw Error(j(459));var e=lr;return lr=null,e}function $v(e){if(e===Ro||e===Bh)throw Error(j(483))}var oo=null,Yl=0;function bu(e){var t=Yl;return Yl+=1,oo===null&&(oo=[]),$x(oo,e,t)}function na(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Tu(e,t){throw t.$$typeof===tE?Error(j(525)):(e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function tS(e){function t(h,m){if(e){var x=h.deletions;x===null?(h.deletions=[m],h.flags|=16):x.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function s(h,m){return h=ws(h,m),h.index=0,h.sibling=null,h}function a(h,m,x){return h.index=x,e?(x=h.alternate,x!==null?(x=x.index,x<m?(h.flags|=2,m):x):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,m,x,y){return m===null||m.tag!==6?(m=Cp(x,h.mode,y),m.return=h,m):(m=s(m,x),m.return=h,m)}function l(h,m,x,y){var E=x.type;return E===qr?(h=f(h,m,x.props.children,y,x.key),na(h,x),h):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===aa&&er(E)===m.type)?(m=s(m,x.props),na(m,x),m.return=h,m):(m=zu(x.type,x.key,x.props,null,h.mode,y),na(m,x),m.return=h,m)}function c(h,m,x,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=Rp(x,h.mode,y),m.return=h,m):(m=s(m,x.children||[]),m.return=h,m)}function f(h,m,x,y,E){return m===null||m.tag!==7?(m=rr(x,h.mode,y,E),m.return=h,m):(m=s(m,x),m.return=h,m)}function p(h,m,x){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Cp(""+m,h.mode,x),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case pu:return x=zu(m.type,m.key,m.props,null,h.mode,x),na(x,m),x.return=h,x;case bl:return m=Rp(m,h.mode,x),m.return=h,m;case aa:return m=er(m),p(h,m,x)}if(Tl(m)||_l(m))return m=rr(m,h.mode,x,null),m.return=h,m;if(typeof m.then=="function")return p(h,bu(m),x);if(m.$$typeof===is)return p(h,Mu(h,m),x);Tu(h,m)}return null}function u(h,m,x,y){var E=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return E!==null?null:o(h,m,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case pu:return x.key===E?l(h,m,x,y):null;case bl:return x.key===E?c(h,m,x,y):null;case aa:return x=er(x),u(h,m,x,y)}if(Tl(x)||_l(x))return E!==null?null:f(h,m,x,y,null);if(typeof x.then=="function")return u(h,m,bu(x),y);if(x.$$typeof===is)return u(h,m,Mu(h,x),y);Tu(h,x)}return null}function d(h,m,x,y,E){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(x)||null,o(m,h,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case pu:return h=h.get(y.key===null?x:y.key)||null,l(m,h,y,E);case bl:return h=h.get(y.key===null?x:y.key)||null,c(m,h,y,E);case aa:return y=er(y),d(h,m,x,y,E)}if(Tl(y)||_l(y))return h=h.get(x)||null,f(m,h,y,E,null);if(typeof y.then=="function")return d(h,m,x,bu(y),E);if(y.$$typeof===is)return d(h,m,x,Mu(m,y),E);Tu(m,y)}return null}function g(h,m,x,y){for(var E=null,A=null,v=m,M=m=0,U=null;v!==null&&M<x.length;M++){v.index>M?(U=v,v=null):U=v.sibling;var C=u(h,v,x[M],y);if(C===null){v===null&&(v=U);break}e&&v&&C.alternate===null&&t(h,v),m=a(C,m,M),A===null?E=C:A.sibling=C,A=C,v=U}if(M===x.length)return n(h,v),Qt&&Es(h,M),E;if(v===null){for(;M<x.length;M++)v=p(h,x[M],y),v!==null&&(m=a(v,m,M),A===null?E=v:A.sibling=v,A=v);return Qt&&Es(h,M),E}for(v=i(v);M<x.length;M++)U=d(v,h,M,x[M],y),U!==null&&(e&&(C=U.alternate,C!==null&&v.delete(C.key===null?M:C.key)),m=a(U,m,M),A===null?E=U:A.sibling=U,A=U);return e&&v.forEach(function(D){return t(h,D)}),Qt&&Es(h,M),E}function S(h,m,x,y){if(x==null)throw Error(j(151));for(var E=null,A=null,v=m,M=m=0,U=null,C=x.next();v!==null&&!C.done;M++,C=x.next()){v.index>M?(U=v,v=null):U=v.sibling;var D=u(h,v,C.value,y);if(D===null){v===null&&(v=U);break}e&&v&&D.alternate===null&&t(h,v),m=a(D,m,M),A===null?E=D:A.sibling=D,A=D,v=U}if(C.done)return n(h,v),Qt&&Es(h,M),E;if(v===null){for(;!C.done;M++,C=x.next())C=p(h,C.value,y),C!==null&&(m=a(C,m,M),A===null?E=C:A.sibling=C,A=C);return Qt&&Es(h,M),E}for(v=i(v);!C.done;M++,C=x.next())C=d(v,h,M,C.value,y),C!==null&&(e&&(U=C.alternate,U!==null&&v.delete(U.key===null?M:U.key)),m=a(C,m,M),A===null?E=C:A.sibling=C,A=C);return e&&v.forEach(function(I){return t(h,I)}),Qt&&Es(h,M),E}function _(h,m,x,y){if(typeof x=="object"&&x!==null&&x.type===qr&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case pu:t:{for(var E=x.key;m!==null;){if(m.key===E){if(E=x.type,E===qr){if(m.tag===7){n(h,m.sibling),y=s(m,x.props.children),na(y,x),y.return=h,h=y;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===aa&&er(E)===m.type){n(h,m.sibling),y=s(m,x.props),na(y,x),y.return=h,h=y;break t}n(h,m);break}else t(h,m);m=m.sibling}x.type===qr?(y=rr(x.props.children,h.mode,y,x.key),na(y,x),y.return=h,h=y):(y=zu(x.type,x.key,x.props,null,h.mode,y),na(y,x),y.return=h,h=y)}return r(h);case bl:t:{for(E=x.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(h,m.sibling),y=s(m,x.children||[]),y.return=h,h=y;break t}else{n(h,m);break}else t(h,m);m=m.sibling}y=Rp(x,h.mode,y),y.return=h,h=y}return r(h);case aa:return x=er(x),_(h,m,x,y)}if(Tl(x))return g(h,m,x,y);if(_l(x)){if(E=_l(x),typeof E!="function")throw Error(j(150));return x=E.call(x),S(h,m,x,y)}if(typeof x.then=="function")return _(h,m,bu(x),y);if(x.$$typeof===is)return _(h,m,Mu(h,x),y);Tu(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,m!==null&&m.tag===6?(n(h,m.sibling),y=s(m,x),y.return=h,h=y):(n(h,m),y=Cp(x,h.mode,y),y.return=h,h=y),r(h)):n(h,m)}return function(h,m,x,y){try{Yl=0;var E=_(h,m,x,y);return oo=null,E}catch(v){if(v===Ro||v===Bh)throw v;var A=jn(29,v,null,h.mode);return A.lanes=y,A.return=h,A}}}var pr=tS(!0),eS=tS(!1),ra=!1;function Mg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ga(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _a(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(fe&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=rh(e),qx(e,null,n),t}return Ih(e,i,t,n),rh(e)}function Ll(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,vx(e,n)}}function Dp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var _m=!1;function Ul(){if(_m){var e=ro;if(e!==null)throw e}}function Ol(e,t,n,i){_m=!1;var s=e.updateQueue;ra=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(ne&u)===u:(i&u)===u){u!==0&&u===dr&&(_m=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var g=e,S=o;u=t;var _=n;switch(S.tag){case 1:if(g=S.payload,typeof g=="function"){p=g.call(_,p,u);break t}p=g;break t;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,u=typeof g=="function"?g.call(_,p,u):g,u==null)break t;p=Ee({},p,u);break t;case 2:ra=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Ca|=r,e.lanes=r,e.memoizedState=p}}function nS(e,t){if(typeof e!="function")throw Error(j(191,e));e.call(t)}function iS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)nS(n[e],t)}var Aa=us(null),hh=us(0);function ty(e,t){e=Os,Ne(hh,e),Ne(Aa,t),Os=e|t.baseLanes}function vm(){Ne(hh,Os),Ne(Aa,Aa.current)}function bg(){Os=hh.current,Mn(Aa),Mn(hh)}var En=us(null),Dn=null;function va(e){var t=e.alternate;Ne(bn,bn.current&1),Ne(En,e),Dn===null&&(t===null||Aa.current!==null||t.memoizedState!==null)&&(Dn=e)}function ym(e){Ne(bn,bn.current),Ne(En,e),Dn===null&&(Dn=e)}function sS(e){e.tag===22?(Ne(bn,bn.current),Ne(En,e),Dn===null&&(Dn=e)):ya()}function ya(){Ne(bn,bn.current),Ne(En,En.current)}function ri(e){Mn(En),Dn===e&&(Dn=null),Mn(bn)}var bn=us(0);function Zl(e,t){Ne(En,En.current),Ne(bn,t)}function Tg(e){Mn(bn),Mn(En),Dn===e&&(Dn=null)}function fh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||$m(n)||Qg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ds=0,qt=null,xe=null,Qe=null,dh=!1,lo=!1,mr=!1,ph=0,Jl=0,co=null,SA=0;function qe(){throw Error(j(321))}function Eg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!di(e[n],t[n]))return!1;return!0}function Ag(e,t,n,i,s,a){return Ds=a,qt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ft.H=e===null||e.memoizedState===null?IS:PS,mr=!1,a=n(i,s),mr=!1,lo&&(a=rS(t,n,i,s)),aS(e),a}function aS(e){Ft.H=mh;var t=xe!==null&&xe.next!==null;if(Ds=0,Qe=xe=qt=null,dh=!1,Jl=0,co=null,t)throw Error(j(300));e===null||$e||(e=e.dependencies,e!==null&&ch(e)&&($e=!0))}function rS(e,t,n,i){qt=e;var s=0;do{if(lo&&(co=null),Jl=0,lo=!1,25<=s)throw Error(j(301));if(s+=1,Qe=xe=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Ft.H=RA,a=t(n,i)}while(lo);return a}function MA(){var e=Ft.H,t=e.useState()[0];return t=typeof t.then=="function"?uc(t):t,e=e.useState()[0],(xe!==null?xe.memoizedState:null)!==e&&(qt.flags|=1024),t}function wg(){var e=ph!==0;return ph=0,e}function Cg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Rg(e){if(dh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}dh=!1}Ds=0,Qe=xe=qt=null,lo=!1,Jl=ph=0,co=null}function Gn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?qt.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Ze(){if(xe===null){var e=qt.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var t=Qe===null?qt.memoizedState:Qe.next;if(t!==null)Qe=t,xe=e;else{if(e===null)throw qt.alternate===null?Error(j(467)):Error(j(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},Qe===null?qt.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function Fh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function uc(e){var t=Jl;return Jl+=1,co===null&&(co=[]),e=$x(co,e,t),t=qt,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,Ft.H=t===null||t.memoizedState===null?IS:PS),e}function zh(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return uc(e);if(e.$$typeof===iE)return;if(e.$$typeof===is)return Sn(e)}throw Error(j(438,String(e)))}function Ng(e){var t=null,n=qt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=qt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Fh(),qt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=nE;return t.index++,n}function Ls(e,t){return typeof t=="function"?t(e):t}function Vu(e){var t=Ze();return Dg(t,xe,e)}function Dg(e,t,n){var i=e.queue;if(i===null)throw Error(j(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ne&p)===p:(Ds&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===dr&&(f=!0);else if((Ds&u)===u){c=c.next,u===dr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,qt.lanes|=u,Ca|=u;p=c.action,mr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,qt.lanes|=p,Ca|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!di(a,e.memoizedState)&&($e=!0,f&&(n=ro,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Lp(e){var t=Ze(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);di(a,t.memoizedState)||($e=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function oS(e,t,n){var i=qt,s=Ze(),a=Qt;if(a){if(n===void 0)throw Error(j(407));n=n()}else n=t();var r=!di((xe||s).memoizedState,n);if(r&&(s.memoizedState=n,$e=!0),s=s.queue,Lg(uS.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Qe!==null&&(Qe.memoizedState.tag&1)!==0,_o(e?9:8,{destroy:void 0},cS.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Te===null)throw Error(j(349));a||(Ds&127)!==0||lS(i,t,n)}return n}function lS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=qt.updateQueue,t===null?(t=Fh(),qt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function cS(e,t,n,i){t.value=n,t.getSnapshot=i,hS(t)&&fS(e)}function uS(e,t,n){return n(function(){hS(t)&&fS(e)})}function hS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!di(e,n)}catch{return!0}}function fS(e){var t=Sr(e,2);t!==null&&$n(t,e,2)}function xm(e){var t=Gn();if(typeof e=="function"){var n=e;if(e=n(),mr){la(!0);try{n()}finally{la(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:e},t}function dS(e,t,n,i){return e.baseState=n,Dg(e,xe,typeof i=="function"?i:Ls)}function bA(e,t,n,i,s){if(Gh(e))throw Error(j(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Ft.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,pS(t,a)):(a.next=n.next,t.pending=n.next=a)}}function pS(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Ft.T,r={};r.types=a!==null?a.types:null,Ft.T=r;try{var o=n(s,i),l=Ft.S;l!==null&&l(r,o),ey(e,t,o)}catch(c){Sm(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Ft.T=a}}else try{a=n(s,i),ey(e,t,a)}catch(c){Sm(e,t,c)}}function ey(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){ny(e,t,i)},function(i){return Sm(e,t,i)}):ny(e,t,n)}function ny(e,t,n){t.status="fulfilled",t.value=n,mS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,pS(e,n)))}function Sm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,mS(t),t=t.next;while(t!==i)}e.action=null}function mS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function gS(e,t){return t}function iy(e,t){if(Qt){var n=Te.formState;if(n!==null){t:{var i=qt;if(Qt){if(Re){e:{for(var s=Re,a=Ri;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ni(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Re=Ni(s.nextSibling),i=s.data==="F!";break t}}Ea(i)}i=!1}i&&(t=n[0])}}return n=Gn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gS,lastRenderedState:t},n.queue=i,n=LS.bind(null,qt,i),i.dispatch=n,i=xm(!1),a=Pg.bind(null,qt,!1,i.queue),i=Gn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=bA.bind(null,qt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function sy(e){var t=Ze();return _S(t,xe,e)}function _S(e,t,n){if(t=Dg(e,t,gS)[0],e=Vu(Ls)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=uc(t)}catch(r){throw r===Ro?Bh:r}else i=t;t=Ze();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(qt.flags|=2048,_o(9,{destroy:void 0},TA.bind(null,s,n),null)),[i,a,e]}function TA(e,t){e.action=t}function ay(e){var t=Ze(),n=xe;if(n!==null)return _S(t,n,e);Ze(),t=t.memoizedState,n=Ze();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function _o(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=qt.updateQueue,t===null&&(t=Fh(),qt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function vS(){return Ze().memoizedState}function ku(e,t,n,i){var s=Gn();qt.flags|=e,s.memoizedState=_o(1|t,{destroy:void 0},n,i===void 0?null:i)}function Hh(e,t,n,i){var s=Ze();i=i===void 0?null:i;var a=s.memoizedState.inst;xe!==null&&i!==null&&Eg(i,xe.memoizedState.deps)?s.memoizedState=_o(t,a,n,i):(qt.flags|=e,s.memoizedState=_o(1|t,a,n,i))}function ry(e,t){ku(8390656,8,e,t)}function Lg(e,t){Hh(2048,8,e,t)}function EA(e){qt.flags|=4;var t=qt.updateQueue;if(t===null)t=Fh(),qt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function yS(e){var t=Ze().memoizedState;return EA({ref:t,nextImpl:e}),function(){if((fe&2)!==0)throw Error(j(440));return t.impl.apply(void 0,arguments)}}function xS(e,t){return Hh(4,2,e,t)}function SS(e,t){return Hh(4,4,e,t)}function MS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bS(e,t,n){n=n!=null?n.concat([e]):null,Hh(4,4,MS.bind(null,t,e),n)}function Ug(){}function TS(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Eg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function ES(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Eg(t,i[1]))return i[0];if(i=e(),mr){la(!0);try{e()}finally{la(!1)}}return n.memoizedState=[i,t],i}function Og(e,t,n){return n===void 0||(Ds&1073741824)!==0&&(ne&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=_M(),qt.lanes|=e,Ca|=e,n)}function AS(e,t,n,i){return di(n,t)?n:Aa.current!==null?(e=Og(e,n,i),di(e,t)||($e=!0),e):(Ds&106)===0||(Ds&1073741824)!==0&&(ne&261930)===0?($e=!0,e.memoizedState=n):(e=_M(),qt.lanes|=e,Ca|=e,t)}function wS(e,t,n,i,s){var a=de.p;de.p=a!==0&&8>a?a:8;var r=Ft.T,o={};o.types=r!==null?r.types:null,Ft.T=o,Pg(e,!1,t,n);try{var l=s(),c=Ft.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=xA(l,i);Il(e,t,f,fi(e))}else Il(e,t,i,fi(e))}catch(p){Il(e,t,{then:function(){},status:"rejected",reason:p},fi())}finally{de.p=a,r!==null&&o.types!==null&&(r.types=o.types),Ft.T=r}}function AA(){}function Mm(e,t,n,i){if(e.tag!==5)throw Error(j(476));var s=CS(e).queue;wS(e,s,t,ar,n===null?AA:function(){return RS(e),n(i)})}function CS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ar,baseState:ar,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:ar},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function RS(e){var t=CS(e);t.next===null&&(t=e.alternate.memoizedState),Il(e,t.next.queue,{},fi())}function Ig(){return Sn(To)}function NS(){return Ze().memoizedState}function DS(){return Ze().memoizedState}function wA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=fi();e=ga(n);var i=_a(t,e,n);i!==null&&($n(i,t,n),Ll(i,t,n)),t={cache:yg()},e.payload=t;return}t=t.return}}function CA(e,t,n){var i=fi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Gh(e)?US(t,n):(n=gg(e,t,n,i),n!==null&&($n(n,e,i),OS(n,t,i)))}function LS(e,t,n){var i=fi();Il(e,t,n,i)}function Il(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gh(e))US(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,di(o,r))return Ih(e,t,s,0),Te===null&&Oh(),!1}catch{}if(n=gg(e,t,s,i),n!==null)return $n(n,e,i),OS(n,t,i),!0}return!1}function Pg(e,t,n,i){if(i={lane:2,revertLane:Yg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Gh(e)){if(t)throw Error(j(479))}else t=gg(e,n,i,2),t!==null&&$n(t,e,2)}function Gh(e){var t=e.alternate;return e===qt||t!==null&&t===qt}function US(e,t){lo=dh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function OS(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,vx(e,n)}}var mh={readContext:Sn,use:zh,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe,useEffectEvent:qe},IS={readContext:Sn,use:zh,useCallback:function(e,t){return Gn().memoizedState=[e,t===void 0?null:t],e},useContext:Sn,useEffect:ry,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ku(4194308,4,MS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ku(4194308,4,e,t)},useInsertionEffect:function(e,t){ku(4,2,e,t)},useMemo:function(e,t){var n=Gn();t=t===void 0?null:t;var i=e();if(mr){la(!0);try{e()}finally{la(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Gn();if(n!==void 0){var s=n(t);if(mr){la(!0);try{n(t)}finally{la(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=CA.bind(null,qt,e),[i.memoizedState,e]},useRef:function(e){var t=Gn();return e={current:e},t.memoizedState=e},useState:function(e){e=xm(e);var t=e.queue,n=LS.bind(null,qt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ug,useDeferredValue:function(e,t){var n=Gn();return Og(n,e,t)},useTransition:function(){var e=xm(!1);return e=wS.bind(null,qt,e.queue,!0,!1),Gn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=qt,s=Gn();if(Qt){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),Te===null)throw Error(j(349));(ne&127)!==0||lS(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,ry(uS.bind(null,i,a,e),[e]),i.flags|=2048,_o(9,{destroy:void 0},cS.bind(null,i,a,n,t),null),n},useId:function(){var e=Gn(),t=Te.identifierPrefix;if(Qt){var n=rs,i=as;n=(i&~(1<<32-hi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=ph++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=SA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ig,useFormState:iy,useActionState:iy,useOptimistic:function(e){var t=Gn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Pg.bind(null,qt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Ng,useCacheRefresh:function(){return Gn().memoizedState=wA.bind(null,qt)},useEffectEvent:function(e){var t=Gn(),n={impl:e};return t.memoizedState=n,function(){if((fe&2)!==0)throw Error(j(440));return n.impl.apply(void 0,arguments)}}},PS={readContext:Sn,use:zh,useCallback:TS,useContext:Sn,useEffect:Lg,useImperativeHandle:bS,useInsertionEffect:xS,useLayoutEffect:SS,useMemo:ES,useReducer:Vu,useRef:vS,useState:function(){return Vu(Ls)},useDebugValue:Ug,useDeferredValue:function(e,t){var n=Ze();return AS(n,xe.memoizedState,e,t)},useTransition:function(){var e=Vu(Ls)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:uc(e),t]},useSyncExternalStore:oS,useId:NS,useHostTransitionStatus:Ig,useFormState:sy,useActionState:sy,useOptimistic:function(e,t){var n=Ze();return dS(n,xe,e,t)},useMemoCache:Ng,useCacheRefresh:DS,useEffectEvent:yS},RA={readContext:Sn,use:zh,useCallback:TS,useContext:Sn,useEffect:Lg,useImperativeHandle:bS,useInsertionEffect:xS,useLayoutEffect:SS,useMemo:ES,useReducer:Lp,useRef:vS,useState:function(){return Lp(Ls)},useDebugValue:Ug,useDeferredValue:function(e,t){var n=Ze();return xe===null?Og(n,e,t):AS(n,xe.memoizedState,e,t)},useTransition:function(){var e=Lp(Ls)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:uc(e),t]},useSyncExternalStore:oS,useId:NS,useHostTransitionStatus:Ig,useFormState:ay,useActionState:ay,useOptimistic:function(e,t){var n=Ze();return xe!==null?dS(n,xe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Ng,useCacheRefresh:DS,useEffectEvent:yS};function Up(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ee({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var bm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=fi(),s=ga(i);s.payload=t,n!=null&&(s.callback=n),t=_a(e,s,i),t!==null&&($n(t,e,i),Ll(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=fi(),s=ga(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=_a(e,s,i),t!==null&&($n(t,e,i),Ll(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=fi(),i=ga(n);i.tag=2,t!=null&&(i.callback=t),t=_a(e,i,n),t!==null&&($n(t,e,n),Ll(t,e,n))}};function oy(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Xl(n,i)||!Xl(s,a):!0}function ly(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&bm.enqueueReplaceState(t,t.state,null)}function gr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ee({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function BS(e){ah(e)}function FS(e){console.error(e)}function zS(e){ah(e)}function gh(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function cy(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Tm(e,t,n){return n=ga(n),n.tag=3,n.payload={element:null},n.callback=function(){gh(e,t)},n}function HS(e){return e=ga(e),e.tag=3,e}function GS(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){cy(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){cy(t,n,i),typeof s!="function"&&(xa===null?xa=new Set([this]):xa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function NA(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&hr(t,n,s,!0),n=En.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Dn===null?Th():n.alternate===null&&Ye===0&&(Ye=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===uh?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Hp(e,i,s)),!1;case 22:return n.flags|=65536,i===uh?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Hp(e,i,s)),!1}throw Error(j(435,n.tag))}return Hp(e,i,s),Th(),!1}if(Qt)return t=En.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==fm&&(e=Error(j(422),{cause:i}),ql(Ci(e,n)))):(i!==fm&&(t=Error(j(423),{cause:i}),ql(Ci(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ci(i,n),s=Tm(e.stateNode,i,s),Dp(e,s),Ye!==4&&(Ye=2)),!1;var a=Error(j(520),{cause:i});if(a=Ci(a,n),zl===null?zl=[a]:zl.push(a),Ye!==4&&(Ye=2),t===null)return!0;i=Ci(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Tm(n.stateNode,i,e),Dp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(xa===null||!xa.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=HS(s),GS(s,e,n,i),Dp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Bg=Error(j(461)),$e=!1;function nn(e,t,n,i){t.child=e===null?eS(t,null,n,i):pr(t,e.child,n,i)}function uy(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return fr(t),i=Ag(e,t,n,r,a,s),o=wg(),e!==null&&!$e?(Cg(e,t,s),Us(e,t,s)):(Qt&&o&&Ph(t),t.flags|=1,nn(e,t,i,s),t.child)}function hy(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!_g(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,VS(e,t,a,i,s)):(e=zu(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!zg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Xl,n(r,i)&&e.ref===t.ref)return Us(e,t,s)}return t.flags|=1,e=ws(a,i),e.ref=t.ref,e.return=t,t.child=e}function VS(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Xl(a,i)&&e.ref===t.ref)if($e=!1,t.pendingProps=i=a,zg(e,s))(e.flags&131072)!==0&&($e=!0);else return t.lanes=e.lanes,Us(e,t,s)}return Em(e,t,n,i,s)}function kS(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return fy(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Gu(t,a!==null?a.cachePool:null),a!==null?ty(t,a):vm(),sS(t);else return i=t.lanes=536870912,fy(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Gu(t,a.cachePool),ty(t,a),ya(),t.memoizedState=null):(e!==null&&Gu(t,null),vm(),ya());return nn(e,t,s,n),t.child}function Pl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function fy(e,t,n,i,s){var a=xg();return a=a===null?null:{parent:je._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Gu(t,null),vm(),sS(t),e!==null&&hr(e,t,i,!0),t.childLanes=s,null}function Xu(e,t){return t=Vh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function dy(e,t,n){return pr(t,e.child,null,n),e=Xu(t,t.pendingProps),e.flags|=2,ri(t),t.memoizedState=null,e}function DA(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Qt){if(i.mode==="hidden")return e=Xu(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Pl(null,e);if(ym(t),(e=Re)?(e=kM(e,Ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ta!==null?{id:as,overflow:rs}:null,retryLane:536870912,hydrationErrors:null},n=Zx(e),n.return=t,t.child=n,pn=t,Re=null)):e=null,e===null)throw Ea(t);return t.lanes=536870912,null}return Xu(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(ym(t),s)if(t.flags&256)t.flags&=-257,t=dy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(j(558));else if($e||hr(e,t,n,!1),s=(n&e.childLanes)!==0,$e||s){if(Aa.current===null){if(i=Te,i!==null&&(r=yx(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Sr(e,r),$n(i,e,r),Bg;Th()}t=dy(e,t,n)}else e=a.treeContext,Re=Ni(r.nextSibling),pn=t,Qt=!0,ma=null,Ri=!1,e!==null&&Kx(t,e),t=Xu(t,i),t.flags|=134221824;return t}return e=ws(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Vr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(j(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Em(e,t,n,i,s){return fr(t),n=Ag(e,t,n,i,void 0,s),i=wg(),e!==null&&!$e?(Cg(e,t,s),Us(e,t,s)):(Qt&&i&&Ph(t),t.flags|=1,nn(e,t,n,s),t.child)}function py(e,t,n,i,s,a){return fr(t),t.updateQueue=null,n=rS(t,i,n,s),aS(e),i=wg(),e!==null&&!$e?(Cg(e,t,a),Us(e,t,a)):(Qt&&i&&Ph(t),t.flags|=1,nn(e,t,n,a),t.child)}function my(e,t,n,i,s){if(fr(t),t.stateNode===null){var a=$r,r=n.contextType;typeof r=="object"&&r!==null&&(a=Sn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=bm,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Mg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?Sn(r):$r,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Up(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&bm.enqueueReplaceState(a,a.state,null),Ol(t,i,a,s),Ul(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=gr(n,o);a.props=l;var c=a.context,f=n.contextType;r=$r,typeof f=="object"&&f!==null&&(r=Sn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&ly(t,a,i,r),ra=!1;var u=t.memoizedState;a.state=u,Ol(t,i,a,s),Ul(),c=t.memoizedState,o||u!==c||ra?(typeof p=="function"&&(Up(t,n,p,i),c=t.memoizedState),(l=ra||oy(t,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,gm(e,t),r=t.memoizedProps,f=gr(n,r),a.props=f,p=t.pendingProps,u=a.context,c=n.contextType,l=$r,typeof c=="object"&&c!==null&&(l=Sn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&ly(t,a,i,l),ra=!1,u=t.memoizedState,a.state=u,Ol(t,i,a,s),Ul();var d=t.memoizedState;r!==p||u!==d||ra||e!==null&&e.dependencies!==null&&ch(e.dependencies)?(typeof o=="function"&&(Up(t,n,o,i),d=t.memoizedState),(f=ra||oy(t,n,f,i,u,d,l)||e!==null&&e.dependencies!==null&&ch(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Vr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=pr(t,e.child,null,s),t.child=pr(t,null,n,s)):nn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Us(e,t,s),e}function gy(e,t,n,i){return ur(),t.flags|=256,nn(e,t,n,i),t.child}var Am={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wm(e){return{baseLanes:e,cachePool:jx()}}function Cm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=li),e}function XS(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(bn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(Qt){if(s?va(t):ya(),(e=Re)?(e=kM(e,Ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ta!==null?{id:as,overflow:rs}:null,retryLane:536870912,hydrationErrors:null},n=Zx(e),n.return=t,t.child=n,pn=t,Re=null)):e=null,e===null)throw Ea(t);return Qg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(ya(),s=t.mode,a=Vh({mode:"hidden",children:a},s),i=rr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=wm(n),i.childLanes=Cm(e,r,n),t.memoizedState=Am,Pl(null,i)):(va(t),Fg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return LA(e,t,a,r,i,l,o,n)}return s?(ya(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=ws(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=ws(l,s):(s=rr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Pl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=wm(n):(a=s.cachePool,a!==null?(o=je._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=jx(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Cm(e,r,n),t.memoizedState=Am,Pl(e.child,i)):(va(t),n=e.child,e=n.sibling,n=ws(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Fg(e,t){return t=Vh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Vh(e,t){return e=jn(22,e,null,t),e.lanes=0,e}function Eu(e,t,n){return pr(t,e.child,null,n),e=Fg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function LA(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(va(t),t.flags&=-257,Eu(e,t,o)):t.memoizedState!==null?(ya(),t.child=e.child,t.flags|=128,null):(ya(),a=s.fallback,r=t.mode,s=Vh({mode:"visible",children:s.children},r),a=rr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,pr(t,e.child,null,o),s=t.child,s.memoizedState=wm(o),s.childLanes=Cm(e,i,o),t.memoizedState=Am,Pl(null,s));if(va(t),Qg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(j(419)),s.stack="",s.digest=i,ql({value:s,source:null,stack:null})),Eu(e,t,o)}if($e||hr(e,t,o,!1),i=(o&e.childLanes)!==0,$e||i){if(Aa.current!==null)return Eu(e,t,o);if(i=Te,i!==null&&(s=yx(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Sr(e,s),$n(i,e,s),Bg;return $m(a)||Th(),Eu(e,t,o)}return $m(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Re=Ni(a.nextSibling),pn=t,Qt=!0,ma=null,Ri=!1,e!==null&&Kx(t,e),t=Fg(t,s.children),t.flags|=134221824,t)}function _y(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Hu(e.return,t,n)}function vy(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&fh(n)===null&&(t=e),e=e.sibling}return t}function Au(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Op(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Rm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=bn.current;if(t.flags&128)return Zl(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Zl(t,r),s==="backwards"&&e!==null?(Op(e),nn(e,t,i,n),Op(e)):nn(e,t,i,n),i=Qt?Wl:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_y(e,n,t);else if(e.tag===19)_y(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=vy(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Op(t)),Au(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&fh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Au(t,!0,n,null,a,i);break;case"together":Au(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=vy(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Au(t,!1,s,n,a,i)}return t.child}function yy(e,t,n){var i=t.pendingProps;return ua(t,t.type,i.value),nn(e,t,i.children,n),t.child}function Us(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ca|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(hr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=ws(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ws(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function zg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ch(e)))}function UA(e,t,n){switch(t.tag){case 3:eh(t,t.stateNode.containerInfo),ua(t,je,e.memoizedState.cache),ur();break;case 27:case 5:nm(t);break;case 4:eh(t,t.stateNode.containerInfo);break;case 10:ua(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ym(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return va(t),t.flags|=128,null;i=hr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?XS(e,t,n):(va(t),e=Us(e,t,n),e!==null?e.sibling:null)}va(t);break;case 19:if(t.flags&128)return Rm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(hr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return Rm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Zl(t,bn.current),i)break;return null;case 22:return t.lanes=0,kS(e,t,n,t.pendingProps);case 24:ua(t,je,e.memoizedState.cache)}return Us(e,t,n)}function WS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)$e=!0;else{if(!zg(e,n)&&(t.flags&128)===0)return $e=!1,UA(e,t,n);$e=(e.flags&131072)!==0}else $e=!1,Qt&&(t.flags&1048576)!==0&&Jx(t,Wl,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=er(t.elementType),t.type=e,typeof e=="function")_g(e)?(i=gr(e,i),t.tag=1,t=my(null,t,e,i,n)):(t.tag=0,t=Em(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===sg){t.tag=11,t=uy(null,t,e,i,n);break t}else if(s===ag){t.tag=14,t=hy(null,t,e,i,n);break t}else if(s===is){t.tag=10,t.type=e,t=yy(null,t,n);break t}}throw t=tm(e)||e,Error(j(306,t,""))}}return t;case 0:return Em(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=gr(i,t.pendingProps),my(e,t,i,s,n);case 3:t:{if(eh(t,t.stateNode.containerInfo),e===null)throw Error(j(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,gm(e,t),Ol(t,i,null,n);var r=t.memoizedState;if(i=r.cache,ua(t,je,i),i!==a.cache&&pm(t,[je],n,!0),Ul(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=gy(e,t,i,n);break t}else if(i!==s){s=Ci(Error(j(424)),t),ql(s),t=gy(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Re=Ni(e.firstChild),pn=t,Qt=!0,ma=null,Ri=!0,n=eS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(ur(),i===s){t=Us(e,t,n);break t}nn(e,t,i,n)}t=t.child}return t;case 26:return Vr(e,t),e===null?(n=qy(t.type,null,t.pendingProps,null))?t.memoizedState=n:Qt||(t.stateNode=OM(t.type,t.pendingProps,pa.current,t)):t.memoizedState=qy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return nm(t),e===null&&Qt&&(i=t.stateNode=XM(t.type,t.pendingProps,pa.current),pn=t,Ri=!0,s=Re,Na(t.type)?(tg=s,Re=Ni(i.firstChild)):Re=s),nn(e,t,t.pendingProps.children,n),Vr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Qt&&((s=i=Re)&&(i=Ew(i,t.type,t.pendingProps,Ri),i!==null?(t.stateNode=i,pn=t,Re=Ni(i.firstChild),Ri=!1,s=!0):s=!1),s||Ea(t)),nm(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Km(s,a)?i=null:r!==null&&Km(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=Ag(e,t,MA,null,null,n),To._currentValue=s),Vr(e,t),nn(e,t,i,n),t.child;case 6:return e===null&&Qt&&((e=n=Re)&&(n=Aw(n,t.pendingProps,Ri),n!==null?(t.stateNode=n,pn=t,Re=null,e=!0):e=!1),e||Ea(t)),null;case 13:return XS(e,t,n);case 4:return eh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=pr(t,null,i,n):nn(e,t,i,n),t.child;case 11:return uy(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Vr(e,t),nn(e,t,i,n),t.child;case 8:return nn(e,t,t.pendingProps.children,n),t.child;case 12:return nn(e,t,t.pendingProps.children,n),t.child;case 10:return yy(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,fr(t),s=Sn(s),i=i(s),t.flags|=1,nn(e,t,i,n),t.child;case 14:return hy(e,t,t.type,t.pendingProps,n);case 15:return VS(e,t,t.type,t.pendingProps,n);case 19:return Rm(e,t,n);case 31:return DA(e,t,n);case 22:return kS(e,t,n,t.pendingProps);case 24:return fr(t),i=Sn(je),e===null?(s=xg(),s===null&&(s=Te,a=yg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Mg(t),ua(t,je,s)):((e.lanes&n)!==0&&(gm(e,t),Ol(t,null,null,n),Ul()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),ua(t,je,i)):(i=a.cache,ua(t,je,i),i!==s.cache&&pm(t,[je],n,!0))),nn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Qt&&Ph(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Vr(e,t),nn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(j(156,t.tag))}function Ts(e){e.flags|=4}function Ip(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?Jy(t,i):Jy(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(xM())e.flags|=8192;else throw lr=uh,Sg}else e.flags&=-16777217}function xy(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ZM(t))if(xM())e.flags|=8192;else throw lr=uh,Sg}function wu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?gx():536870912,e.lanes|=t,vo|=t)}function yl(e,t){if(!Qt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ce(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function OA(e,t,n){var i=t.pendingProps;switch(vg(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ce(t),null;case 1:return Ce(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Cs(je),po(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Hr(t)?Ts(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Np())),Ce(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ts(t),a!==null?(Ce(t),xy(t,a)):(Ce(t),Ip(t,s,null,i,n))):a?a!==e.memoizedState?(Ts(t),Ce(t),xy(t,a)):(Ce(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ts(t),Ce(t),Ip(t,s,e,i,n)),null;case 27:if(nh(t),n=pa.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Ce(t),t.subtreeFlags&=-33554433,null}e=os.current,Hr(t)?Yv(t,e):(e=XM(s,i,n),t.stateNode=e,Ts(t))}return Ce(t),t.subtreeFlags&=-33554433,null;case 5:if(nh(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Ce(t),t.subtreeFlags&=-33554433,null}if(a=os.current,Hr(t))Yv(t,a);else{var r=jl(pa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[xn]=t,a[ei]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(Tn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ts(t)}}return Ce(t),t.subtreeFlags&=-33554433,Ip(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(j(166));if(e=pa.current,Hr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=pn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[xn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||LM(e.nodeValue,n)),e||Ea(t,!0)}else e=jl(e).createTextNode(i),e[xn]=t,t.stateNode=e}return Ce(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Hr(t),n!==null){if(e===null){if(!i)throw Error(j(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(557));e[xn]=t}else ur(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ce(t),e=!1}else n=Np(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ri(t),t):(ri(t),null);if((t.flags&128)!==0)throw Error(j(558))}return Ce(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Hr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(j(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(j(317));s[xn]=t}else ur(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ce(t),s=!1}else s=Np(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ri(t),t):(ri(t),null)}return ri(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),wu(t,t.updateQueue),Ce(t),null);case 4:return po(),e===null&&Zg(t.stateNode.containerInfo),t.flags|=67108864,Ce(t),null;case 10:return Cs(t.type),Ce(t),null;case 19:if(Tg(t),i=t.memoizedState,i===null)return Ce(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)yl(i,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=fh(e),a!==null){for(t.flags|=128,yl(i,!1),e=a.updateQueue,t.updateQueue=e,wu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Yx(n,e),n=n.sibling;return Zl(t,bn.current&1|2),Qt&&Es(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&ci()>Mh&&(t.flags|=128,s=!0,yl(i,!1),t.lanes=4194304)}else{if(!s)if(e=fh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,wu(t,e),yl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!Qt)return Ce(t),null}else 2*ci()-i.renderingStartTime>Mh&&n!==536870912&&(t.flags|=128,s=!0,yl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ci(),e.sibling=null,a=bn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Qt?Zl(t,a):(n=a,Ne(En,t),Ne(bn,n),Dn===null&&(Dn=t)),Qt&&Es(t,i.treeForkCount),e}return Ce(t),null;case 22:case 23:return ri(t),bg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ce(t),t.subtreeFlags&6&&(t.flags|=8192)):Ce(t),n=t.updateQueue,n!==null&&wu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Mn(or),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Cs(je),Ce(t),null;case 25:return null;case 30:return t.flags|=33554432,Ce(t),null}throw Error(j(156,t.tag))}function IA(e,t){switch(vg(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Cs(je),po(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return nh(t),null;case 31:if(t.memoizedState!==null){if(ri(t),t.alternate===null)throw Error(j(340));ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ri(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Tg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return po(),null;case 10:return Cs(t.type),null;case 22:case 23:return ri(t),bg(),e!==null&&Mn(or),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Cs(je),null;case 25:return null;default:return null}}function qS(e,t){switch(vg(t),t.tag){case 3:Cs(je),po();break;case 26:case 27:case 5:nh(t);break;case 4:po();break;case 31:t.memoizedState!==null&&ri(t);break;case 13:ri(t);break;case 19:Tg(t);break;case 10:Cs(t.type);break;case 22:case 23:ri(t),bg(),e!==null&&Mn(or);break;case 24:Cs(je)}}function hc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){ye(t,t.return,o)}}function wa(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){ye(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){ye(t,t.return,f)}}function YS(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{iS(t,n)}catch(i){ye(e,e.return,i)}}}function ZS(e,t,n){n.props=gr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){ye(e,t,i)}}function es(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Ns(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=FM(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new pi(e);ti(e.child,!1,bw,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){ye(e,t,o)}}function yn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){ye(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){ye(e,t,s)}else n.current=null}function _h(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)VM(e.stateNode,t[n])}function Sy(e){for(var t=e.return;t!==null&&(Gg(t)&&VM(e.stateNode,t.stateNode),!Hg(t));)t=t.return}function Bl(e){for(var t=e.return;t!==null&&(Gg(t)&&Tw(e.stateNode,t.stateNode),!Hg(t));)t=t.return}function Hg(e){return e.tag===5||e.tag===3||e.tag===27}function Gg(e){return e&&e.tag===7&&e.stateNode!==null}function Nm(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){ye(e,e.return,s)}}function Pp(e,t,n){try{var i=e.stateNode;aw(i,e.type,n,t),i[ei]=t}catch(s){ye(e,e.return,s)}}function JS(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Na(e.type)||e.tag===4}function Bp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||JS(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Na(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Dm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ss)),_h(e,i),ce=!0;else if(s!==4&&(s===27&&(_h(e,i),i=null,Na(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Dm(e,t,n,i),e=e.sibling;e!==null;)Dm(e,t,n,i),e=e.sibling}function vh(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),_h(e,i),ce=!0;else if(s!==4&&(s===27&&(_h(e,i),i=null,Na(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(vh(e,t,n,i),e=e.sibling;e!==null;)vh(e,t,n,i),e=e.sibling}function KS(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);Tn(t,i,n),t[xn]=e,t[ei]=n}catch(a){ye(e,e.return,a)}}var yh=!1,oi=null;function My(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(yh=!0)}var ns=null;function by(){var e=ns;return ns=null,e}var Qn=0;function No(e,t,n,i,s){return Qn=0,QS(e.child,t,n,i,s)}function QS(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=Qm(r);i.push(o),o.view&&(a=!0)}else a||Qm(r).view&&(a=!0);yh=!0,IM(r,Qn===0?t:t+"_"+Qn,n),Qn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||QS(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function cs(e,t){for(;e!==null;)e.tag===5?PM(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||cs(e.child,t)),e=e.sibling}function Wu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Wu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(j(544));var n=t.name;t=Ps(t.default,t.share),t!=="none"&&(No(e,n,t,null,!1)||cs(e.child,!1))}e=e.sibling}}function Lm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Ns(i,n),a=Ps(i.default,n.paired?i.share:i.enter);a!=="none"?No(e,s,a,null,!1)?(Wu(e),n.paired||t||yo(e,i.onEnter)):cs(e.child,!1):Wu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Lm(e,t),e=e.sibling;else Wu(e)}function Um(e){if(oi!==null&&oi.size!==0){var t=oi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Ps(n.default,n.share);if(a!=="none"&&(No(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,yo(e,n.onShare)):cs(e.child,!1)),t.delete(i),t.size===0)break}}}Um(e)}e=e.sibling}}}function Om(e){if(e.tag===30){var t=e.memoizedProps,n=Ns(t,e.stateNode),i=oi!==null?oi.get(n):void 0,s=Ps(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(No(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,oi.delete(n),yo(e,t.onShare)):yo(e,t.onExit):cs(e.child,!1)),oi!==null&&Um(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Om(e),e=e.sibling;else oi!==null&&Um(e)}function jS(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ns(t,e.stateNode);t=Ps(t.default,t.update),e.flags&=-5,t!=="none"&&No(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&jS(e);e=e.sibling}}function Im(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,cs(e.child,!1))}Im(e)}e=e.sibling}}function qu(e){if(e.tag===30)e.stateNode.paired=null,cs(e.child,!1),Im(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)qu(e),e=e.sibling;else Im(e)}function $S(e){for(e=e.child;e!==null;)e.tag===30?cs(e.child,!1):(e.subtreeFlags&33554432)!==0&&$S(e),e=e.sibling}function Vg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Qn<a.length){var c=a[Qn],f=Qm(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var u=f.rect;p=p.y!==u.y||p.x!==u.x||p.height!==u.height||p.width!==u.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&IM(l,Qn===0?n:n+"_"+Qn,s),o&&(e.flags&4)!==0||(ns===null&&(ns=[]),ns.push(l,Qn===0?i:i+"_"+Qn,t.memoizedProps)),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Vg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function tM(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Ns(n,i),a=Ps(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(hw)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Qn=0,s=Vg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||yo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&tM(e,t);e=e.sibling}}var hn=!1,pe=!1,ji=!1,Fp=!1,Ty=typeof WeakSet=="function"?WeakSet:Set,fn=null,$i=!1,wl=!1,xh=!1,Pm=!1;function PA(e,t,n){if(e=e.containerInfo,Zm=Eo,e=zx(e),pg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,u=e,d=null;e:for(;;){for(var g;u!==i||a!==0&&u.nodeType!==3||(l=o+a),u!==r||s!==0&&u.nodeType!==3||(c=o+s),u.nodeType===3&&(o+=u.nodeValue.length),(g=u.firstChild)!==null;)d=u,u=g;for(;;){if(u===e)break e;if(d===i&&++f===a&&(l=o),d===r&&++p===s&&(c=o),(g=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=g}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Jm={focusedElem:e,selectionRange:i},Eo=!1,n=(n&335544064)===n,fn=t,t=n?9270:1024;fn!==null;){if(e=fn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&Om(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&My(e),Cu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Om(i),Cu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&My(e),Cu(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,fn=i):(n&&jS(e),Cu(n))}}oi=null}function Cu(e){for(;fn!==null;){var t=fn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=gr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){ye(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)jm(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":jm(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Ns(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Ps(s.default,s.update),s!=="none"&&No(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(j(163))}if(i=t.sibling,i!==null){i.return=t.return,fn=i;break}fn=t.return}}function eM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ts(e,n),i&4&&hc(5,n);break;case 1:if(ts(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){ye(n,n.return,r)}else{var s=gr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ye(n,n.return,r)}}i&64&&YS(n),i&512&&es(n,n.return);break;case 3:if(ts(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{iS(e,t)}catch(r){ye(n,n.return,r)}}break;case 27:t===null&&i&4&&KS(n);case 26:case 5:ts(e,n),t===null&&i&4&&Nm(n),i&512&&es(n,n.return);break;case 12:ts(e,n);break;case 31:ts(e,n),i&4&&aM(e,n);break;case 13:ts(e,n),i&4&&rM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=ZA.bind(null,n),ww(e,n))));break;case 22:if(i=n.memoizedState!==null||hn,!i){var a=t!==null&&t.memoizedState!==null||pe;t=hn,s=pe,hn=i,(pe=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Pi(e,n,i)):ts(e,n),hn=t,pe=s}break;case 30:ts(e,n),i&512&&es(n,n.return);break;case 7:i&512&&es(n,n.return);default:ts(e,n)}}function Bm(e,t){for(e=e.child;e!==null;)nM(e,t),e=e.sibling}function nM(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ye(e,e.return,l)}Fm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ce=!0}catch(l){ye(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Hy(o,!0):Hy(e.stateNode,!1)}catch(l){ye(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Bm(e,t);break;default:Bm(e,t)}}function Fm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:nM(n,i);break t;case 22:n.memoizedState===null&&Fm(n,i);break t;default:Fm(n,i)}}e=e.sibling}}function iM(e){var t=e.alternate;t!==null&&(e.alternate=null,iM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Nh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ze=null,Jn=!1;function Ii(e,t,n){for(n=n.child;n!==null;)sM(e,t,n),n=n.sibling}function sM(e,t,n){if(ui&&typeof ui.onCommitFiberUnmount=="function")try{ui.onCommitFiberUnmount(sc,n)}catch{}switch(n.tag){case 26:pe||yn(n,t),Ii(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!pe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:pe||yn(n,t),Bl(n);var i=ze,s=Jn;Na(n.type)&&(ze=n.stateNode,Jn=!1),Ii(e,t,n),WM(n.stateNode,n.type,n.memoizedProps),ze=i,Jn=s;break;case 5:pe||yn(n,t),Bl(n);case 6:if(n.tag===6&&Bl(n),i=ze,s=Jn,ze=null,Ii(e,t,n),ze=i,Jn=s,ze!==null)if(Jn)try{(ze.nodeType===9?ze.body:ze.nodeName==="HTML"?ze.ownerDocument.body:ze).removeChild(n.stateNode),ce=!0}catch(a){ye(n,t,a)}else try{ze.removeChild(n.stateNode),ce=!0}catch(a){ye(n,t,a)}break;case 18:ze!==null&&(Jn?(e=ze,zy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ao(e)):zy(ze,n.stateNode));break;case 4:i=ze,s=Jn,ze=n.stateNode.containerInfo,Jn=!0,Ii(e,t,n),ze=i,Jn=s;break;case 0:case 11:case 14:case 15:wa(2,n,t),pe||wa(4,n,t),Ii(e,t,n);break;case 1:pe||(yn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&ZS(n,t,i)),Ii(e,t,n);break;case 21:Ii(e,t,n);break;case 22:pe=(i=pe)||n.memoizedState!==null,Ii(e,t,n),pe=i;break;case 30:yn(n,t),Ii(e,t,n);break;case 7:pe||yn(n,t),Ii(e,t,n);break;default:Ii(e,t,n)}}function aM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ao(e)}catch(n){ye(t,t.return,n)}}}function rM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ao(e)}catch(n){ye(t,t.return,n)}}function BA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ty),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ty),t;default:throw Error(j(435,e.tag))}}function Ru(e,t){var n=BA(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=JA.bind(null,e,i);i.then(s,s)}})}function zn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Na(l.type)){ze=l.stateNode,Jn=!1;break t}break;case 5:ze=l.stateNode,Jn=!1;break t;case 3:case 4:ze=l.stateNode.containerInfo,Jn=!0;break t}l=l.return}if(ze===null)throw Error(j(160));sM(r,o,a),ze=null,Jn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)oM(t,e,n),t=t.sibling}var Bi=null;function oM(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}zn(t,e,n),Hn(e),s&4&&(wa(3,e,e.return),hc(3,e),wa(5,e,e.return));break;case 1:zn(t,e,n),Hn(e),s&512&&(pe||i===null||yn(i,i.return)),s&64&&hn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Bi,zn(t,e,n),Hn(e),s&512&&(pe||i===null||yn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(hn)e.stateNode=OM(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[oc]||i[xn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),Tn(i,t,n),i[xn]=e,dn(i),t=i;break t;case"link":if(a=Zy("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),Tn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=Zy("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),Tn(i,t,n),s.head.appendChild(i);break;default:throw Error(j(468,t))}i[xn]=e,dn(i),t=i}e.stateNode=t}else hn||eg(a,e.type,e.stateNode);else e.stateNode=Yy(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||pe||t.parentNode.removeChild(t)):s.count--,n===null?hn||eg(a,e.type,e.stateNode):Yy(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Pp(e,e.memoizedProps,i.memoizedProps);break;case 27:zn(t,e,n),Hn(e),s&512&&(pe||i===null||yn(i,i.return)),i!==null&&s&4&&Pp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ji,ji=!1,zn(t,e,n),ji=a,Hn(e),s&512&&(pe||i===null||yn(i,i.return)),e.flags&32){t=e.stateNode;try{go(t,""),ce=!0}catch(f){ye(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Pp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Fp=!0);break;case 6:if(zn(t,e,n),Hn(e),s&4){if(e.stateNode===null)throw Error(j(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ce=!0}catch(f){ye(e,e.return,f)}}break;case 3:if(ce=!1,Ku=null,a=Bi,Bi=$l(t.containerInfo),zn(t,e,n),Bi=a,Hn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Ao(t.containerInfo)}catch(f){ye(e,e.return,f)}Fp&&(Fp=!1,lM(e)),ce=!1;break;case 4:s=ji,ji=hn,i=Nv(),a=Bi,Bi=$l(e.stateNode.containerInfo),zn(t,e,n),Hn(e),Bi=a,ce&&wl&&(xh=!0),ce=i,ji=s;break;case 12:zn(t,e,n),Hn(e);break;case 31:zn(t,e,n),Hn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ru(e,t)));break;case 13:zn(t,e,n),Hn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(kh=ci()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ru(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=hn,l=pe,c=ji;hn=o||a,ji=c||a,pe=l||r,zn(t,e,n),pe=l,ji=c,hn=o,Hn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||hn||pe||(t=r||pe,n=hn,i=pe,hn=a||hn,pe=t,sa(e,2),hn=n,pe=i),!a&&ji||Bm(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ru(e,n))));break;case 19:zn(t,e,n),Hn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ru(e,t)));break;case 30:s&512&&(pe||i===null||yn(i,i.return)),s=Nv(),a=wl,r=(n&335544064)===n,o=e.memoizedProps,wl=r&&Ps(o.default,o.update)!=="none",zn(t,e,n),Hn(e),r&&i!==null&&ce&&(e.flags|=4),wl=a,ce=s;break;case 21:break;case 7:s&512&&(pe||i===null||yn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:zn(t,e,n),Hn(e)}}function Hn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(JS(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Gg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(Hg(s))break;s=s.return}var r=i;if(n==null)throw Error(j(160));switch(n.tag){case 27:var o=n.stateNode,l=Bp(e);vh(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(go(c,""),n.flags&=-33);var f=Bp(e);vh(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,u=Bp(e);Dm(e,u,p,r);break;default:throw Error(j(161))}}catch(d){ye(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function lM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;lM(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Eo=!0,t.reset(),Eo=!1),e=e.sibling}}function Gr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)cM(t,e),t=t.sibling;else tM(t,!1)}function cM(e,t){var n=e.alternate;if(n===null)Lm(e,!1);else switch(e.tag){case 3:if(Pm=$i=!1,by(),Gr(t,e),!$i&&!xh){if(e=ns,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];PM(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Pm=!0}ns=null;break;case 5:Gr(t,e);break;case 4:i=$i,$i=!1,Gr(t,e),$i&&(xh=!0),$i=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Lm(e,!1):Gr(t,e));break;case 30:i=$i,s=by(),$i=!1,Gr(t,e),$i&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Ns(a,r),r=Ns(n.memoizedProps,r);var o=Ps(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Qn=0,t=Vg(e,n,t,r,o,a,!0),Qn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(yo(e,e.memoizedProps.onUpdate),ns=s):s!==null&&(s.push.apply(s,ns),ns=s),$i=(e.flags&32)!==0?!0:i;break;default:Gr(t,e)}}function ts(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)eM(e,t.alternate,t),t=t.sibling}function sa(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:wa(4,n,n.return),sa(n,i);break;case 1:yn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&ZS(n,n.return,s),sa(n,i);break;case 27:(i&2)!==0&&WM(n.stateNode,n.type,n.memoizedProps);case 5:yn(n,n.return),n.tag!==5&&n.tag!==27||Bl(n),sa(n,i);break;case 6:Bl(n);break;case 26:yn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||pe||s.parentNode.removeChild(s),sa(n,i);break;case 22:n.memoizedState===null&&sa(n,i);break;case 30:yn(n,n.return),sa(n,i);break;case 7:yn(n,n.return);default:sa(n,i)}e=e.sibling}}function Pi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Pi(s,a,n),hc(4,a);break;case 1:if(Pi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){ye(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)nS(c[s],l)}catch(f){ye(i,i.return,f)}}o&&r&64&&YS(a),es(a,a.return);break;case 27:(n&2)!==0&&KS(a);case 5:a.tag!==5&&a.tag!==27||Sy(a),Pi(s,a,n),o&&i===null&&r&4&&Nm(a),es(a,a.return);break;case 6:Sy(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||hn||eg($l(l.ownerDocument),a.type,l),Pi(s,a,n),o&&i===null&&r&4&&Nm(a),es(a,a.return);break;case 12:Pi(s,a,n);break;case 31:Pi(s,a,n),o&&r&4&&aM(s,a);break;case 13:Pi(s,a,n),o&&r&4&&rM(s,a);break;case 22:a.memoizedState===null&&Pi(s,a,n),es(a,a.return);break;case 30:Pi(s,a,n),es(a,a.return);break;case 7:es(a,a.return);default:Pi(s,a,n)}t=t.sibling}}function kg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&cc(n))}function Xg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&cc(e))}function bi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)uM(e,t,n,i),t=t.sibling;else s&&$S(t)}function uM(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&qu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:bi(e,t,n,i),a&2048&&hc(9,t);break;case 1:bi(e,t,n,i);break;case 3:bi(e,t,n,i),s&&Pm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&cc(a)));break;case 12:if(a&2048){bi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){ye(t,t.return,c)}}else bi(e,t,n,i);break;case 31:bi(e,t,n,i);break;case 13:bi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&qu(o),r._visibility&2?bi(e,t,n,i):Fl(e,t)):(s&&o!==null&&o.memoizedState!==null&&qu(t),r._visibility&2?bi(e,t,n,i):(r._visibility|=2,kr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&kg(o,t);break;case 24:bi(e,t,n,i),a&2048&&Xg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(cs(a.child,!0),cs(t.child,!0))),bi(e,t,n,i);break;default:bi(e,t,n,i)}}function kr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:kr(a,r,o,l,s),hc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?kr(a,r,o,l,s):Fl(a,r):(f._visibility|=2,kr(a,r,o,l,s)),s&&c&2048&&kg(r.alternate,r);break;case 24:kr(a,r,o,l,s),s&&c&2048&&Xg(r.alternate,r);break;default:kr(a,r,o,l,s)}t=t.sibling}}function Fl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Fl(n,i),s&2048&&kg(i.alternate,i);break;case 24:Fl(n,i),s&2048&&Xg(i.alternate,i);break;default:Fl(n,i)}t=t.sibling}}var nr=8192;function $a(e,t,n){if(e.subtreeFlags&nr)for(e=e.child;e!==null;)hM(e,t,n),e=e.sibling}function hM(e,t,n){switch(e.tag){case 26:$a(e,t,n),e.flags&nr&&(e.memoizedState!==null?Gw(n,Bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Ky(n,e)));break;case 5:$a(e,t,n),e.flags&nr&&(e=e.stateNode,(t&335544128)===t&&Ky(n,e));break;case 3:case 4:var i=Bi;Bi=$l(e.stateNode.containerInfo),$a(e,t,n),Bi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=nr,nr=16777216,$a(e,t,n),nr=i):$a(e,t,n));break;case 30:if((e.flags&nr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,oi===null&&(oi=new Map),oi.set(i,s)}$a(e,t,n);break;default:$a(e,t,n)}}function fM(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function xl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];fn=i,pM(i,e)}fM(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)dM(e),e=e.sibling}function dM(e){switch(e.tag){case 0:case 11:case 15:xl(e),e.flags&2048&&wa(9,e,e.return);break;case 3:xl(e);break;case 12:xl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Yu(e)):xl(e);break;default:xl(e)}}function Yu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];fn=i,pM(i,e)}fM(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wa(8,t,t.return),Yu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Yu(t));break;default:Yu(t)}e=e.sibling}}function pM(e,t){for(;fn!==null;){var n=fn;switch(n.tag){case 0:case 11:case 15:wa(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:cc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,fn=i;else t:for(n=e;fn!==null;){i=fn;var s=i.sibling,a=i.return;if(iM(i),i===n){fn=null;break t}if(s!==null){s.return=a,fn=s;break t}fn=a}}}var FA={getCacheForType:function(e){var t=Sn(je),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Sn(je).controller.signal}},zA=typeof WeakMap=="function"?WeakMap:Map,fe=0,Te=null,$t=null,ne=0,_e=0,si=null,ha=!1,Do=!1,Wg=!1,Os=0,Ye=0,Ca=0,cr=0,Sh=0,li=0,vo=0,zl=null,Kn=null,zm=!1,kh=0,mM=0,Mh=1/0,bh=null,xa=null,ke=0,zi=null,_r=null,ls=0,Hm=0,Gm=null,gM=null,uo=null,ho=null,fo=null,Hl=0,Zu=null;function fi(){return(fe&2)!==0&&ne!==0?ne&-ne:Ft.T!==null?Yg():xx()}function _M(){if(li===0)if((ne&536870912)===0||Qt){var e=gu;gu<<=1,(gu&3932160)===0&&(gu=262144),li=e}else li=536870912;return e=En.current,e!==null&&(e.flags|=32),li}function yo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=FM(Ns(e.memoizedProps,n))),ho===null&&(ho=[]),ho.push(t.bind(null,i))}}function $n(e,t,n){(e===Te&&(_e===2||_e===9)||e.cancelPendingCommit!==null)&&(xo(e,0),fa(e,ne,li,!1)),rc(e,n),((fe&2)===0||e!==Te)&&(e===Te&&((fe&2)===0&&(cr|=n),Ye===4&&fa(e,ne,li,!1)),hs(e))}function vM(e,t,n){if((fe&6)!==0)throw Error(j(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ac(e,t),s=i?VA(e,t):zp(e,t,!0),a=i;do{if(s===0){Do&&!i&&fa(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!HA(n)){s=zp(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=zl;var l=o.current.memoizedState.isDehydrated;if(l&&(xo(o,r).flags|=256),r=zp(o,r,!1),r!==2&&r!==6){if(Wg&&!l){o.errorRecoveryDisabledLanes|=a,cr|=a,s=4;break t}a=Kn,Kn=s,a!==null&&(Kn===null?Kn=a:Kn.push.apply(Kn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){xo(e,0),fa(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(j(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:fa(i,t,li,!ha);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(j(329))}if((t&62914560)===t&&(s=kh+300-ci(),10<s)){if(fa(i,t,li,!ha),Rh(i,0,!0)!==0)break t;ls=t,i.timeoutHandle=Jg(Ey.bind(null,i,n,Kn,bh,zm,t,li,cr,vo,ha,a,"Throttled",-0,0),s);break t}Ey(i,n,Kn,bh,zm,t,li,cr,vo,ha,a,null,-0,0)}}break}while(!0);hs(e)}function Ey(e,t,n,i,s,a,r,o,l,c,f,p,u,d){e.timeoutHandle=-1;var g=t.subtreeFlags,S=(a&335544064)===a;if(p=null,(S||g&8192||(g&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ss},oi=null,hM(t,a,p),S&&(g=p,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(g.count++,g.waitingForViewTransition=!0,g=tc.bind(g),S.finished.then(g,g))),g=(a&62914560)===a?kh-ci():(a&4194048)===a?mM-ci():0,g=Vw(p,g),g!==null)){ls=a,e.cancelPendingCommit=g(wy.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,u,d)),fa(e,a,r,!c);return}wy(e,t,a,n,i,s,r,o,l,c,f,p)}function HA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!di(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fa(e,t,n,i){t=mx(e,t),t&=~Sh,t&=~cr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-hi(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&_x(e,n,t)}function Xh(){return(fe&6)===0?(fc(0,!1),!1):!0}function qg(){if($t!==null){if(_e===0)var e=$t.return;else e=$t,As=Mr=null,Rg(e),oo=null,Yl=0,e=$t;for(;e!==null;)qS(e.alternate,e),e=e.return;$t=null}}function xo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,lw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ls=0,qg(),Te=e,$t=n=ws(e.current,null),ne=t,_e=0,si=null,ha=!1,Do=ac(e,t),Wg=!1,vo=li=Sh=cr=Ca=Ye=0,Kn=zl=null,zm=!1,Os=mx(e,t),Oh(),n}function yM(e,t){qt=null,Ft.H=mh,t===Ro||t===Bh?(t=jv(),_e=3):t===Sg?(t=jv(),_e=4):_e=t===Bg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,si=t,$t===null&&(Ye=1,gh(e,Ci(t,e.current)))}function xM(){var e=En.current;return e===null?!0:(ne&4194048)===ne?Dn===null:(ne&62914560)===ne||(ne&536870912)!==0?e===Dn:!1}function SM(){var e=Ft.H;return Ft.H=mh,e===null?mh:e}function MM(){var e=Ft.A;return Ft.A=FA,e}function Th(){Ye=4,ha||(ne&4194048)!==ne&&En.current!==null||(Do=!0),(Ca&134217727)===0&&(cr&134217727)===0||Te===null||fa(Te,ne,li,!1)}function zp(e,t,n){var i=fe;fe|=2;var s=SM(),a=MM();(Te!==e||ne!==t)&&(bh=null,xo(e,t)),t=!1;var r=Ye;t:do try{if(_e!==0&&$t!==null){var o=$t,l=si;switch(_e){case 8:qg(),r=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(t=!0);var c=_e;if(_e=0,si=null,no(e,o,l,c),n&&Do){r=0;break t}break;default:c=_e,_e=0,si=null,no(e,o,l,c)}}GA(),r=Ye;break}catch(f){yM(e,f)}while(!0);return t&&e.shellSuspendCounter++,As=Mr=null,fe=i,Ft.H=s,Ft.A=a,$t===null&&(Te=null,ne=0,Oh()),r}function GA(){for(;$t!==null;)bM($t)}function VA(e,t){var n=fe;fe|=2;var i=SM(),s=MM();Te!==e||ne!==t?(bh=null,Mh=ci()+500,xo(e,t)):Do=ac(e,t);t:do try{if(_e!==0&&$t!==null){t=$t;var a=si;e:switch(_e){case 1:_e=0,si=null,no(e,t,a,1);break;case 2:case 9:if(Qv(a)){_e=0,si=null,Ay(t);break}t=function(){_e!==2&&_e!==9||Te!==e||(_e=7),hs(e)},a.then(t,t);break t;case 3:_e=7;break t;case 4:_e=5;break t;case 7:Qv(a)?(_e=0,si=null,Ay(t)):(_e=0,si=null,no(e,t,a,7));break;case 5:var r=null;switch($t.tag){case 26:r=$t.memoizedState;case 5:case 27:var o=$t;if(r?ZM(r):o.stateNode.complete){_e=0,si=null;var l=o.sibling;if(l!==null)$t=l;else{var c=o.return;c!==null?($t=c,Wh(c)):$t=null}break e}}_e=0,si=null,no(e,t,a,5);break;case 6:_e=0,si=null,no(e,t,a,6);break;case 8:qg(),Ye=6;break t;default:throw Error(j(462))}}kA();break}catch(f){yM(e,f)}while(!0);return As=Mr=null,Ft.H=i,Ft.A=s,fe=n,$t!==null?0:(Te=null,ne=0,Oh(),Ye)}function kA(){for(;$t!==null&&!rE();)bM($t)}function bM(e){var t=WS(e.alternate,e,Os);e.memoizedProps=e.pendingProps,t===null?Wh(e):$t=t}function Ay(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=py(n,t,t.pendingProps,t.type,void 0,ne);break;case 11:t=py(n,t,t.pendingProps,t.type.render,t.ref,ne);break;case 5:Rg(t);var i=t;i===pn&&(Qt?(lh(i),i.tag===5&&i.stateNode!=null&&(Re=i.stateNode)):(lh(i),Qt=!0));default:qS(n,t),t=$t=Yx(t,Os),t=WS(n,t,Os)}e.memoizedProps=e.pendingProps,t===null?Wh(e):$t=t}function no(e,t,n,i){As=Mr=null,Rg(t),oo=null,Yl=0;var s=t.return;try{if(NA(e,s,t,n,ne)){Ye=1,gh(e,Ci(n,e.current)),$t=null;return}}catch(a){if(s!==null)throw $t=s,a;Ye=1,gh(e,Ci(n,e.current)),$t=null;return}t.flags&32768?(Qt||i===1?e=!0:Do||(ne&536870912)!==0?e=!1:(ha=e=!0,(i===2||i===9||i===3||i===6)&&(i=En.current,i!==null&&i.tag===13&&(i.flags|=16384))),TM(t,e)):Wh(t)}function Wh(e){var t=e;do{if((t.flags&32768)!==0){TM(t,ha);return}e=t.return;var n=OA(t.alternate,t,Os);if(n!==null){$t=n;return}if(t=t.sibling,t!==null){$t=t;return}$t=t=e}while(t!==null);Ye===0&&(Ye=5)}function TM(e,t){do{var n=IA(e.alternate,e);if(n!==null){n.flags&=32767,$t=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){$t=e;return}$t=e=n}while(e!==null);Ye=6,$t=null}function wy(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do qh();while(ke!==0);if((fe&6)!==0)throw Error(j(327));if(t!==null){if(t===e.current)throw Error(j(177));e===Te&&($t=Te=null,ne=0),_r=t,zi=e,ls=n,Gm=s,gM=i,XA(e,t,n,r,o,l,p)}}function XA(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(Hm=o,o|=mg,gE(e,n,o,i,s,a),ho=null,(n&335544064)===n?(fo=vA(e),i=10262):(fo=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,KA(ih,function(){return Wm(),null})):(e.callbackNode=null,e.callbackPriority=0),yh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ft.T,Ft.T=null,s=de.p,de.p=2,a=fe,fe|=4;try{PA(e,t,n)}finally{fe=a,de.p=s,Ft.T=i}}ke=1,yh?uo=pw(r,e.containerInfo,fo,Vm,km,qA,Xm,Wm,WA,null,null):(Vm(),km(),Xm())}function WA(e){if(ke!==0){var t=zi.onRecoverableError;t(e,{componentStack:null})}}function qA(){ke===3&&(ke=0,cM(_r,zi),ke=4)}function Vm(){if(ke===1){ke=0;var e=zi,t=_r,n=ls,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Ft.T,Ft.T=null;var s=de.p;de.p=2;var a=fe;fe|=4;try{wl=xh=!1,oM(t,e,n),n=Jm;var r=zx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Fx(o.ownerDocument.documentElement,o)){if(l!==null&&pg(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),g=o.textContent.length,S=Math.min(l.start,g),_=l.end===void 0?S:Math.min(l.end,g);!d.extend&&S>_&&(r=_,_=S,S=r);var h=kv(o,S),m=kv(o,_);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var x=p.createRange();x.setStart(h.node,h.offset),d.removeAllRanges(),S>_?(d.addRange(x),d.extend(m.node,m.offset)):(x.setEnd(m.node,m.offset),d.addRange(x))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Eo=!!Zm,Jm=Zm=null}finally{fe=a,de.p=s,Ft.T=i}}e.current=t,ke=2}}function km(){if(ke===2){ke=0;var e=zi,t=_r,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ft.T,Ft.T=null;var i=de.p;de.p=2;var s=fe;fe|=4;try{eM(e,t.alternate,t)}finally{fe=s,de.p=i,Ft.T=n}}ke=3}}function Xm(){if(ke===4||ke===3){ke=0;var e=uo;uo=null,oE();var t=zi,n=_r,i=ls,s=gM,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?ke=5:(ke=0,_r=zi=null,EM(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(xa=null),lg(i),n=n.stateNode,ui&&typeof ui.onCommitFiberRoot=="function")try{ui.onCommitFiberRoot(sc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Ft.T,a=de.p,de.p=2,Ft.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Ft.T=n,de.p=a}}if(s=ho,r=fo,fo=null,s!==null&&(ho=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(ls&3)!==0&&qh(),hs(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Zu?Hl++:(Hl=0,Zu=t):(Hl=0,Zu=null),fc(0,!1)}}function EM(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,cc(t)))}function qh(){return uo!==null&&(uo.skipTransition(),uo=null),Vm(),km(),Xm(),Wm()}function Wm(){if(ke!==5)return!1;var e=zi,t=Hm;Hm=0;var n=lg(ls),i=Ft.T,s=de.p;try{de.p=32>n?32:n,Ft.T=null,n=Gm,Gm=null;var a=zi,r=ls;if(ke=0,_r=zi=null,ls=0,(fe&6)!==0)throw Error(j(331));var o=fe;if(fe|=4,dM(a.current),uM(a,a.current,r,n),fe=o,fc(0,!1),ui&&typeof ui.onPostCommitFiberRoot=="function")try{ui.onPostCommitFiberRoot(sc,a)}catch{}return!0}finally{de.p=s,Ft.T=i,EM(e,t)}}function Cy(e,t,n){t=Ci(n,t),t=Tm(e.stateNode,t,2),e=_a(e,t,2),e!==null&&(rc(e,2),hs(e))}function ye(e,t,n){if(e.tag===3)Cy(e,e,n);else for(;t!==null;){if(t.tag===3){Cy(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(xa===null||!xa.has(i))){e=Ci(n,e),n=HS(2),i=_a(t,n,2),i!==null&&(GS(n,i,t,e),rc(i,2),hs(i));break}}t=t.return}}function Hp(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new zA;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Wg=!0,s.add(n),e=YA.bind(null,e,t,n),t.then(e,e))}function YA(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Te===e&&(ne&n)===n&&((Ye===4||Ye===3&&(ne&62914560)===ne&&300>ci()-kh)&&(fe&2)===0?xo(e,0):Sh|=n,vo===ne&&(vo=0)),hs(e)}function AM(e,t){t===0&&(t=gx()),e=Sr(e,t),e!==null&&(rc(e,t),hs(e))}function ZA(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),AM(e,n)}function JA(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(j(314))}i!==null&&i.delete(t),AM(e,n)}function KA(e,t){return rg(e,t)}var So=null,Xr=null,qm=!1,Eh=!1,Gp=!1,da=0;function hs(e){e!==Xr&&e.next===null&&(Xr===null?So=Xr=e:Xr=Xr.next=e),Eh=!0,qm||(qm=!0,jA())}function fc(e,t){if(!Gp&&Eh){Gp=!0;do for(var n=!1,i=So;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-hi(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Ry(i,a))}else a=ne,a=Rh(i,i===Te?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||ac(i,a)||(n=!0,Ry(i,a));i=i.next}while(n);Gp=!1}}function QA(){wM()}function wM(){Eh=qm=!1;var e=0;da!==0&&ow()&&(e=da);for(var t=ci(),n=null,i=So;i!==null;){var s=i.next,a=CM(i,t);a===0?(i.next=null,n===null?So=s:n.next=s,s===null&&(Xr=n)):(n=i,(e!==0||(a&3)!==0)&&(Eh=!0)),i=s}ke!==0&&ke!==5||fc(e,!1),da!==0&&(da=0)}function CM(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-hi(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=mE(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Te,n=ne,n=Rh(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(_e===2||_e===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&yp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ac(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&yp(i),lg(n)){case 2:case 8:n=dx;break;case 32:n=ih;break;case 268435456:n=px;break;default:n=ih}return i=RM.bind(null,e),n=rg(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&yp(i),e.callbackPriority=2,e.callbackNode=null,2}function RM(e,t){if(ke!==0&&ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(qh()&&e.callbackNode!==n)return null;var i=ne;return i=Rh(e,e===Te?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(vM(e,i,t),CM(e,ci()),e.callbackNode!=null&&e.callbackNode===n?RM.bind(null,e):null)}function Ry(e,t){if(qh())return null;vM(e,t,!0)}function jA(){cw(function(){(fe&6)!==0?rg(fx,QA):wM()})}function Yg(){if(da===0){var e=dr;e===0&&(e=mu,mu<<=1,(mu&261888)===0&&(mu=256)),da=e}return da}function Ny(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Pu(e)}function $A(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Ny((s[ei]||null).action),r=i.submitter;r&&(t=(t=r[ei]||null)?Ny(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Dh("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(da!==0){var l=new FormData(s,r);Mm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Mm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Nu=0;Nu<hm.length;Nu++)Du=hm[Nu],Dy=Du.toLowerCase(),Ly=Du[0].toUpperCase()+Du.slice(1),Hi(Dy,"on"+Ly);var Du,Dy,Ly,Nu;Hi(Gx,"onAnimationEnd");Hi(Vx,"onAnimationIteration");Hi(kx,"onAnimationStart");Hi("dblclick","onDoubleClick");Hi("focusin","onFocus");Hi("focusout","onBlur");Hi(uA,"onTransitionRun");Hi(hA,"onTransitionStart");Hi(fA,"onTransitionCancel");Hi(Xx,"onTransitionEnd");mo("onMouseEnter",["mouseout","mouseover"]);mo("onMouseLeave",["mouseout","mouseover"]);mo("onPointerEnter",["pointerout","pointerover"]);mo("onPointerLeave",["pointerout","pointerover"]);yr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));yr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));yr("onBeforeInput",["compositionend","keypress","textInput","paste"]);yr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));yr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));yr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Kl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Kl));function NM(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){ah(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){ah(f)}s.currentTarget=null,a=l}}}}function jt(e,t){var n=t[Av];n===void 0&&(n=t[Av]=new Set);var i=e+"__bubble";n.has(i)||(DM(t,e,2,!1),n.add(i))}function Vp(e,t,n){var i=0;t&&(i|=4),DM(n,e,i,t)}var Lu="_reactListening"+Math.random().toString(36).slice(2);function Zg(e){if(!e[Lu]){e[Lu]=!0,Mx.forEach(function(n){n!=="selectionchange"&&(tw.has(n)||Vp(n,!1,e),Vp(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Lu]||(t[Lu]=!0,Vp("selectionchange",!1,t))}}function DM(e,t,n,i){switch(eb(t)){case 2:var s=qw;break;case 8:s=Yw;break;default:s=e0}n=s.bind(null,t,n,e),s=void 0,!om||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function kp(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=ir(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Nx(function(){var c=a,f=ug(n),p=[];t:{var u=Wx.get(e);if(u!==void 0){var d=Dh,g=e;switch(e){case"keypress":if(Fu(n)===0)break t;case"keydown":case"keyup":d=HE;break;case"focusin":g="focus",d=Ep;break;case"focusout":g="blur",d=Ep;break;case"beforeblur":case"afterblur":d=Ep;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Ov;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=CE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=WE;break;case Gx:case Vx:case kx:d=DE;break;case Xx:d=YE;break;case"scroll":case"scrollend":d=AE;break;case"wheel":d=JE;break;case"copy":case"cut":case"paste":d=UE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Pv;break;case"submit":d=kE;break;case"toggle":case"beforetoggle":d=QE}var S=(t&4)!==0,_=!S&&(e==="scroll"||e==="scrollend"),h=S?u!==null?u+"Capture":null:u;S=[];for(var m=c,x;m!==null;){var y=m;if(x=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||x===null||h===null||(y=Vl(m,h),y!=null&&S.push(Ql(m,y,x))),_)break;m=m.return}0<S.length&&(u=new d(u,g,null,n,f),p.push({event:u,listeners:S}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",d&&n!==rm&&(g=n.relatedTarget||n.fromElement)&&(ir(g)||g[wo]))break t;(u||d)&&(g=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,u?(d=n.relatedTarget||n.toElement,u=c,d=d?ir(d):null,d!==null&&(_=ic(d),S=d.tag,d!==_||S!==5&&S!==27&&S!==6)&&(d=null)):(u=null,d=c),u!==d&&(S=Ov,y="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(S=Pv,y="onPointerLeave",h="onPointerEnter",m="pointer"),_=u==null?g:El(u),x=d==null?g:El(d),g=new S(y,m+"leave",u,n,f),g.target=_,g.relatedTarget=x,y=null,ir(f)===c&&(S=new S(h,m+"enter",d,n,f),S.target=x,S.relatedTarget=_,y=S),_=y,S=u&&d?Zp(u,d,ew):null,u!==null&&Uy(p,g,u,S,!1),d!==null&&_!==null&&Uy(p,_,d,S,!0)))}t:{if(u=c?El(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var E=Hv;else if(zv(u))if(Px)E=oA;else{E=aA;var A=sA}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&cg(c.elementType)&&(E=Hv):E=rA;if(E&&(E=E(e,c))){Ix(p,E,n,f);break t}A&&A(e,u,c)}switch(A=c?El(c):window,e){case"focusin":(zv(A)||A.contentEditable==="true")&&(Kr=A,cm=c,Nl=null);break;case"focusout":Nl=cm=Kr=null;break;case"mousedown":um=!0;break;case"contextmenu":case"mouseup":case"dragend":um=!1,Xv(p,n,f);break;case"selectionchange":if(cA)break;case"keydown":case"keyup":Xv(p,n,f)}var v;if(dg)t:{switch(e){case"compositionstart":var M="onCompositionStart";break t;case"compositionend":M="onCompositionEnd";break t;case"compositionupdate":M="onCompositionUpdate";break t}M=void 0}else Jr?Ux(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Lx&&n.locale!=="ko"&&(Jr||M!=="onCompositionStart"?M==="onCompositionEnd"&&Jr&&(v=Dx()):(ca=f,hg="value"in ca?ca.value:ca.textContent,Jr=!0)),A=Ah(c,M),0<A.length&&(M=new Iv(M,e,null,n,f),p.push({event:M,listeners:A}),v?M.data=v:(v=Ox(n),v!==null&&(M.data=v)))),(v=$E?tA(e,n):eA(e,n))&&(M=Ah(c,"onBeforeInput"),0<M.length&&(A=new Iv("onBeforeInput","beforeinput",null,n,f),p.push({event:A,listeners:M}),A.data=v)),$A(p,e,c,n,f)}NM(p,t)})}function Ql(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ah(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Vl(e,n),s!=null&&i.unshift(Ql(e,s,a)),s=Vl(e,t),s!=null&&i.push(Ql(e,s,a))),e.tag===3)return i;e=e.return}return[]}function ew(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Uy(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Vl(n,a),c!=null&&r.unshift(Ql(n,c,l))):s||(c=Vl(n,a),c!=null&&r.push(Ql(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var nw=/\r\n?/g,iw=/\u0000|\uFFFD/g;function Oy(e){return(typeof e=="string"?e:""+e).replace(nw,`
`).replace(iw,"")}function LM(e,t){return t=Oy(t),Oy(e)===t}function ve(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||go(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&go(e,""+i);else return;break;case"className":vu(e,"class",i);break;case"tabIndex":vu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":vu(e,n,i);break;case"style":Rx(e,i,a);return;case"data":if(t!=="object"){vu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Pu(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&ve(e,t,"name",s.name,s,null),ve(e,t,"formEncType",s.formEncType,s,null),ve(e,t,"formMethod",s.formMethod,s,null),ve(e,t,"formTarget",s.formTarget,s,null)):(ve(e,t,"encType",s.encType,s,null),ve(e,t,"method",s.method,s,null),ve(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Pu(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ss);return;case"onScroll":i!=null&&jt("scroll",e);return;case"onScrollEnd":i!=null&&jt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Pu(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":jt("beforetoggle",e),jt("toggle",e),Iu(e,"popover",i);break;case"xlinkActuate":bs(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":bs(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":bs(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":bs(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":bs(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":bs(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":bs(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":bs(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":bs(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Iu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=TE.get(n)||n,Iu(e,n,i);else return}ce=!0}function Ym(e,t,n,i,s,a){switch(n){case"style":Rx(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")go(e,i);else if(typeof i=="number"||typeof i=="bigint")go(e,""+i);else return;break;case"onScroll":i!=null&&jt("scroll",e);return;case"onScrollEnd":i!=null&&jt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ss);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!bx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[ei]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}ce=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Iu(e,n,i)}return}ce=!0}function Tn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":jt("error",e),jt("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:ve(e,t,a,r,n,null)}}s&&ve(e,t,"srcSet",n.srcSet,n,null),i&&ve(e,t,"src",n.src,n,null);return;case"input":jt("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(j(137,t));break;default:ve(e,t,i,f,n,null)}}Ax(e,a,o,l,c,r,s,!1);return;case"select":jt("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:ve(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?so(e,!!i,t,!1):n!=null&&so(e,!!i,n,!0);return;case"textarea":jt("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(j(91));break;default:ve(e,t,r,o,n,null)}Cx(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":ve(e,t,l,i,n,null));return;case"dialog":jt("beforetoggle",e),jt("toggle",e),jt("cancel",e),jt("close",e);break;case"iframe":case"object":jt("load",e);break;case"video":case"audio":for(i=0;i<Kl.length;i++)jt(Kl[i],e);break;case"image":jt("error",e),jt("load",e);break;case"details":jt("toggle",e);break;case"embed":case"source":case"link":jt("error",e),jt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:ve(e,t,c,i,n,null)}return;default:if(cg(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Ym(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&ve(e,t,o,i,n,null))}var sw={};function aw(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||ve(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":d!==p&&(ce=!0),a=d;break;case"name":d!==p&&(ce=!0),s=d;break;case"checked":d!==p&&(ce=!0),c=d;break;case"defaultChecked":d!==p&&(ce=!0),f=d;break;case"value":d!==p&&(ce=!0),r=d;break;case"defaultValue":d!==p&&(ce=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(j(137,t));break;default:d!==p&&ve(e,t,u,d,i,p)}}am(e,r,o,l,c,f,a,s);return;case"select":d=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||ve(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(ce=!0),u=a;break;case"defaultValue":a!==l&&(ce=!0),o=a;break;case"multiple":a!==l&&(ce=!0),r=a;default:a!==l&&ve(e,t,s,a,i,l)}t=o,n=r,i=d,u!=null?so(e,!!n,u,!1):!!i!=!!n&&(t!=null?so(e,!!n,t,!0):so(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ve(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(ce=!0),u=s;break;case"defaultValue":s!==a&&(ce=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(j(91));break;default:s!==a&&ve(e,t,r,s,i,a)}wx(e,u,d);return;case"option":for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!=null&&!i.hasOwnProperty(g)&&(g==="selected"?e.selected=!1:ve(e,t,g,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?(u!==d&&(ce=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):ve(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&ve(e,t,S,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(j(137,t));break;default:ve(e,t,c,u,i,d)}return;default:if(cg(t)){for(var _ in n)u=n[_],n.hasOwnProperty(_)&&u!==void 0&&!i.hasOwnProperty(_)&&Ym(e,t,_,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||Ym(e,t,f,u,i,d);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&ve(e,t,h,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||ve(e,t,p,u,i,d)}function Iy(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function rw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Iy(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&Iy(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Zm=null,Jm=null;function jl(e){return e.nodeType===9?e:e.ownerDocument}function Py(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function UM(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function OM(e,t,n,i){return n=jl(n).createElement(e),n[xn]=i,n[ei]=t,Tn(n,e,t),dn(n),n}function Km(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Xp=null;function ow(){var e=window.event;return e&&e.type==="popstate"?e===Xp?!1:(Xp=e,!0):(Xp=null,!1)}var Jg=typeof setTimeout=="function"?setTimeout:void 0,lw=typeof clearTimeout=="function"?clearTimeout:void 0,By=typeof Promise=="function"?Promise:void 0,Fy=typeof requestAnimationFrame=="function"?requestAnimationFrame:Jg,cw=typeof queueMicrotask=="function"?queueMicrotask:typeof By<"u"?function(e){return By.resolve(null).then(e).catch(uw)}:Jg;function uw(e){setTimeout(function(){throw e})}function Na(e){return e==="head"}function zy(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Ao(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")qp(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,qp(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[oc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&qp(e.ownerDocument.body);n=s}while(n);Ao(t)}function Hy(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function IM(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function PM(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function BM(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Qm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return BM(t,n,e)}function hw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return BM(t,n,e)}function fw(e){return e.documentElement.clientHeight}function dw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function pw(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var u=c.defaultView,d=u.navigation&&u.navigation.transition,g=c.fonts.status;i();var S=[];if(g==="loaded"&&(fw(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),g=S.length,e!==null)for(var _=e.suspenseyImages,h=0,m=0;m<_.length;m++){var x=_[m];if(!x.complete){var y=x.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<u.innerHeight&&y.left<u.innerWidth){if(h+=JM(x),h>Qu){S.length=g;break}x=new Promise(dw.bind(x)),S.push(x)}}}if(0<S.length)return u=Promise.race([Promise.all(S),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(d?Promise.allSettled([d.finished,u]):u).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),d=0;d<u.length;d++){var g=u[d],S=g.effect,_=S.pseudoElement;if(_!=null&&_.startsWith("::view-transition")){p.push(g),g=S.getKeyframes();for(var h=_=void 0,m=!0,x=0;x<g.length;x++){var y=g[x],E=y.width;if(_===void 0)_=E;else if(_!==E){m=!1;break}if(E=y.height,h===void 0)h=E;else if(h!==E){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&_!==void 0&&h!==void 0&&(S.setKeyframes(g),m=getComputedStyle(S.target,S.pseudoElement),m.width!==_||m.height!==h)&&(m=g[0],m.width=_,m.height=h,m=g[g.length-1],m.width=_,m.height=h,S.setKeyframes(g))}}r()},function(u){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var u=0;u<p.length;u++)p[u].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function sr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}sr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ee({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};sr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};sr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function FM(e){return{name:e,group:new sr("group",e),imagePair:new sr("image-pair",e),old:new sr("old",e),new:new sr("new",e)}}function pi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(zM(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Mo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),ti(this._fragmentFiber.child,!1,mw,e,o,i)}this._eventListeners=a}};function mw(e,t,n,i){return sn(e).addEventListener(t,n,i),!1}pi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=zM(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Mo(s.optionsOrUseCapture),ti(this._fragmentFiber.child,!1,gw,e,n,s),i.splice(t,1),a!==null&&a()}};function gw(e,t,n,i){return sn(e).removeEventListener(t,n,i),!1}function Mo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Gy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function zM(e,t,n,i){if(e.length===0)return-1;i=Gy(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&Gy(a.optionsOrUseCapture)===i)return s}return-1}pi.prototype.dispatchEvent=function(e){var t=vr(this._fragmentFiber);if(t===null)return!0;t=sn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Mo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Mo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};pi.prototype.focus=function(e){ti(this._fragmentFiber.child,!0,HM,e,void 0,void 0)};function HM(e,t){return e.tag===6?!1:(e=sn(e),Cw(e,t))}pi.prototype.focusLast=function(e){var t=[];ti(this._fragmentFiber.child,!0,Kg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!HM(t[n],e);n--);};function Kg(e,t){return t.push(e),!1}pi.prototype.blur=function(){var e=vr(this._fragmentFiber);e!==null&&(e=sn(e),e=jl(e).activeElement,e!==null&&ti(this._fragmentFiber.child,!1,_w,e,void 0,void 0))};function _w(e,t){return e.tag===6?!1:(e=sn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}pi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ti(this._fragmentFiber.child,!1,vw,e,void 0,void 0)};function vw(e,t){return e.tag===6||(e=sn(e),t.observe(e)),!1}pi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ti(this._fragmentFiber.child,!1,yw,e,void 0,void 0);for(var n=t=0;n<Fi.length;n++){var i=Fi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Fi[t++]=i}Fi.length=t}};function yw(e,t){return e.tag===6||(e=sn(e),t.unobserve(e)),!1}var Fi=[],Wp=!1;function xw(e,t,n){Fi.push({fragmentInstance:e,observer:t,instance:n}),Wp||(Wp=!0,Rw(function(){Wp=!1;var i=Fi;Fi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}pi.prototype.getClientRects=function(){var e=[];return ti(this._fragmentFiber.child,!1,Sw,e,void 0,void 0),e};function Sw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=sn(e),t.push.apply(t,e.getClientRects());return!1}pi.prototype.getRootNode=function(e){var t=vr(this._fragmentFiber);return t===null?this:sn(t).getRootNode(e)};pi.prototype.compareDocumentPosition=function(e){var t=vr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ti(this._fragmentFiber.child,!1,Kg,n,void 0,void 0);var i=sn(t);if(n.length===0){if(n=i,xv(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=lx(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=sn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=sn(n[0]),s=sn(n[n.length-1]);var a=xv(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Mw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Mw(e,t,n,i,s){var a=ir(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=vr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Zp(n,a,Sv),t===null?t=!1:(ti(t,!0,jT,a,n),a=Wr,Wr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Zp(i,a,Sv),t===null?t=!1:(ti(t,!0,$T,a,i),a=Wr,Yp=Wr=null,t=a!==null)),t):!1}function Vy(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(j(566));var t=[];ti(this._fragmentFiber.child,!1,Kg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=lx(this._fragmentFiber);if(i=n?i[1]||i[0]||vr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=sn(i),Vy(e,n);return}if(i=sn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=sn(s),Vy(s,n)):sn(s).scrollIntoView(e),i+=n?-1:1}};function bw(e,t){return e=sn(e),GM(e,t),!1}function GM(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function VM(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Mo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Fi.length;o++){var l=Fi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Fi[r++]=l)}Fi.length=r,a.observe(e)}),GM(e,t))}function Tw(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Mo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?xw(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function jm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":jm(n),Nh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Ew(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[oc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ni(e.nextSibling),e===null)break}return null}function Aw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ni(e.nextSibling),e===null))return null;return e}function kM(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ni(e.nextSibling),e===null))return null;return e}function $m(e){return e.data==="$?"||e.data==="$~"}function Qg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ww(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ni(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var tg=null;function ky(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ni(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Xy(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Cw(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function Rw(e){Fy(function(){Fy(function(t){return e(t)})})}function XM(e,t,n){switch(t=jl(n),e){case"html":if(e=t.documentElement,!e)throw Error(j(452));return e;case"head":if(e=t.head,!e)throw Error(j(453));return e;case"body":if(e=t.body,!e)throw Error(j(454));return e;default:throw Error(j(451))}}function WM(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&ve(e,t,i,null,sw,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ss&&(e.onclick=null),Nh(e)}function qp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Nh(e)}var Di=new Map,Wy=new Set;function $l(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Bs=de.d;de.d={f:Nw,r:Dw,D:Lw,C:Uw,L:Ow,m:Iw,X:Bw,S:Pw,M:Fw};function Nw(){var e=Bs.f(),t=Xh();return e||t}function Dw(e){var t=Co(e);t!==null&&t.tag===5&&t.type==="form"?RS(t):Bs.r(e)}var Lo=typeof document>"u"?null:document;function qM(e,t,n){var i=Lo;if(i&&typeof t=="string"&&t){var s=wi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Wy.has(s)||(Wy.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),Tn(t,"link",e),dn(t),i.head.appendChild(t)))}}function Lw(e){Bs.D(e),qM("dns-prefetch",e,null)}function Uw(e,t){Bs.C(e,t),qM("preconnect",e,t)}function Ow(e,t,n){Bs.L(e,t,n);var i=Lo;if(i&&e&&t){var s='link[rel="preload"][as="'+wi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+wi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+wi(n.imageSizes)+'"]')):s+='[href="'+wi(e)+'"]';var a=s;switch(t){case"style":a=bo(e);break;case"script":a=Uo(e)}if(!(Di.has(a)||(e=Ee({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Di.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(dc(a))||t==="script"&&i.querySelector(pc(a))))){var r=i.createElement("link");Tn(r,"link",e),t==="style"&&(r[sh]=!0,r.onload=r.onerror=function(){Sx(r)}),dn(r),i.head.appendChild(r)}}}function Iw(e,t){Bs.m(e,t);var n=Lo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+wi(i)+'"][href="'+wi(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Uo(e)}if(!Di.has(a)&&(e=Ee({rel:"modulepreload",href:e},t),Di.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(pc(a)))return}i=n.createElement("link"),Tn(i,"link",e),dn(i),n.head.appendChild(i)}}}function Pw(e,t,n){Bs.S(e,t,n);var i=Lo;if(i&&e){var s=io(i).hoistableStyles,a=bo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(dc(a)))o.loading=5;else{e=Ee({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Di.get(a))&&jg(e,n);var l=r=i.createElement("link");dn(l),Tn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Ju(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function Bw(e,t){Bs.X(e,t);var n=Lo;if(n&&e){var i=io(n).hoistableScripts,s=Uo(e),a=i.get(s);a||(a=n.querySelector(pc(s)),a||(e=Ee({src:e,async:!0},t),(t=Di.get(s))&&$g(e,t),a=n.createElement("script"),dn(a),Tn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Fw(e,t){Bs.M(e,t);var n=Lo;if(n&&e){var i=io(n).hoistableScripts,s=Uo(e),a=i.get(s);a||(a=n.querySelector(pc(s)),a||(e=Ee({src:e,async:!0,type:"module"},t),(t=Di.get(s))&&$g(e,t),a=n.createElement("script"),dn(a),Tn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function qy(e,t,n,i){var s=(s=pa.current)?$l(s):null;if(!s)throw Error(j(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=bo(n.href),t=io(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=bo(n.href);var a=io(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(dc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Di.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Di.set(e,a)),zw(s,e,a,r.state))),t&&i===null)throw Error(j(528,""));return r}if(t&&i!==null)throw Error(j(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Uo(n),t=io(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(j(444,e))}}function bo(e){return'href="'+wi(e)+'"'}function dc(e){return'link[rel="stylesheet"]['+e+"]"}function YM(e){return Ee({},e,{"data-precedence":e.precedence,precedence:null})}function zw(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[sh]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[sh]=!0,t.onload=t.onerror=Sx.bind(null,t),Tn(t,"link",n),dn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Uo(e){return'[src="'+wi(e)+'"]'}function pc(e){return"script[async]"+e}function Yy(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+wi(n.href)+'"]');if(i)return t.instance=i,dn(i),i;var s=Ee({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),dn(i),Tn(i,"style",s),Ju(i,n.precedence,e),t.instance=i;case"stylesheet":s=bo(n.href);var a=e.querySelector(dc(s));if(a)return t.state.loading|=4,t.instance=a,dn(a),a;i=YM(n),(s=Di.get(s))&&jg(i,s),a=(e.ownerDocument||e).createElement("link"),dn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Tn(a,"link",i),t.state.loading|=4,Ju(a,n.precedence,e),t.instance=a;case"script":return a=Uo(n.src),(s=e.querySelector(pc(a)))?(t.instance=s,dn(s),s):(i=n,(s=Di.get(a))&&(i=Ee({},n),$g(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),dn(s),Tn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(j(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Ju(i,n.precedence,e));return t.instance}function Ju(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function jg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function $g(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ku=null;function Zy(e,t,n){if(Ku===null){var i=new Map,s=Ku=new Map;s.set(n,i)}else s=Ku,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[oc]||a[xn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function eg(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Hw(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Jy(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function ZM(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function JM(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ky(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=JM(t),e.suspenseyImages.push(t)),e=kw.bind(e),t.decode().then(e,e))}function Gw(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=bo(i.href),a=t.querySelector(dc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=tc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,dn(a);return}a=t.ownerDocument||t,i=YM(i),(s=Di.get(s))&&jg(i,s),a=a.createElement("link"),dn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Tn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=tc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Qu=0;function Vw(e,t){return e.stylesheets&&e.count===0&&ju(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&ju(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Qu===0&&(Qu=62500*rw());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ju(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Qu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function KM(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ju(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function tc(){this.count--,KM(this)}function kw(){this.imgCount--,KM(this)}var wh=null;function ju(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,wh=new Map,t.forEach(Xw,e),wh=null,tc.call(e))}function Xw(e,t){if(!(t.state.loading&4)){var n=wh.get(e);if(n)var i=n.get(null);else{n=new Map,wh.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=tc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var To={$$typeof:is,Provider:null,Consumer:null,_currentValue:ar,_currentValue2:ar,_threadCount:0};function Ww(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xp(0),this.hiddenUpdates=xp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function QM(e,t,n,i,s,a,r,o,l,c,f,p){return e=new Ww(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=jn(3,null,null,t),e.current=a,a.stateNode=e,t=yg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Mg(a),e}function jM(e){return e?(e=$r,e):$r}function $M(e,t,n,i,s,a){s=jM(s),i.context===null?i.context=s:i.pendingContext=s,i=ga(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=_a(e,i,t),n!==null&&($n(n,e,t),Ll(n,e,t))}function Qy(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function t0(e,t){Qy(e,t),(e=e.alternate)&&Qy(e,t)}function tb(e){if(e.tag===13||e.tag===31){var t=Sr(e,67108864);t!==null&&$n(t,e,67108864),t0(e,67108864)}}function jy(e){if(e.tag===13||e.tag===31){var t=fi();t=og(t);var n=Sr(e,t);n!==null&&$n(n,e,t),t0(e,t)}}var Eo=!0;function qw(e,t,n,i){var s=Ft.T;Ft.T=null;var a=de.p;try{de.p=2,e0(e,t,n,i)}finally{de.p=a,Ft.T=s}}function Yw(e,t,n,i){var s=Ft.T;Ft.T=null;var a=de.p;try{de.p=8,e0(e,t,n,i)}finally{de.p=a,Ft.T=s}}function e0(e,t,n,i){if(Eo){var s=ng(i);if(s===null)kp(e,t,i,Ch,n),$y(e,i);else if(Jw(s,e,t,n,i))i.stopPropagation();else if($y(e,i),t&4&&-1<Zw.indexOf(e)){for(;s!==null;){var a=Co(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=tr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-hi(r);o.entanglements[1]|=l,r&=~l}hs(a),(fe&6)===0&&(Mh=ci()+500,fc(0,!1))}}break;case 31:case 13:o=Sr(a,2),o!==null&&$n(o,a,2),Xh(),t0(a,2)}if(a=ng(i),a===null&&kp(e,t,i,Ch,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else kp(e,t,i,null,n)}}function ng(e){return e=ug(e),n0(e)}var Ch=null;function n0(e){if(Ch=null,e=ir(e),e!==null){var t=ic(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=ax(t),e!==null)return e;e=null}else if(n===31){if(e=rx(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ch=e,null}function eb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(lE()){case fx:return 2;case dx:return 8;case ih:case cE:return 32;case px:return 268435456;default:return 32}default:return 32}}var ig=!1,Sa=null,Ma=null,ba=null,ec=new Map,nc=new Map,oa=[],Zw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $y(e,t){switch(e){case"focusin":case"focusout":Sa=null;break;case"dragenter":case"dragleave":Ma=null;break;case"mouseover":case"mouseout":ba=null;break;case"pointerover":case"pointerout":ec.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":nc.delete(t.pointerId)}}function Sl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Co(t),t!==null&&tb(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function Jw(e,t,n,i,s){switch(t){case"focusin":return Sa=Sl(Sa,e,t,n,i,s),!0;case"dragenter":return Ma=Sl(Ma,e,t,n,i,s),!0;case"mouseover":return ba=Sl(ba,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return ec.set(a,Sl(ec.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,nc.set(a,Sl(nc.get(a)||null,e,t,n,i,s)),!0}return!1}function nb(e){var t=ir(e.target);if(t!==null){var n=ic(t);if(n!==null){if(t=n.tag,t===13){if(t=ax(n),t!==null){e.blockedOn=t,Ev(e.priority,function(){jy(n)});return}}else if(t===31){if(t=rx(n),t!==null){e.blockedOn=t,Ev(e.priority,function(){jy(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $u(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ng(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);rm=i,n.target.dispatchEvent(i),rm=null}else return t=Co(n),t!==null&&tb(t),e.blockedOn=n,!1;t.shift()}return!0}function tx(e,t,n){$u(e)&&n.delete(t)}function Kw(){ig=!1,Sa!==null&&$u(Sa)&&(Sa=null),Ma!==null&&$u(Ma)&&(Ma=null),ba!==null&&$u(ba)&&(ba=null),ec.forEach(tx),nc.forEach(tx)}function Uu(e,t){e.blockedOn===t&&(e.blockedOn=null,ig||(ig=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,Kw)))}var Ou=null;function ex(e){Ou!==e&&(Ou=e,an.unstable_scheduleCallback(an.unstable_NormalPriority,function(){Ou===e&&(Ou=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(n0(i||n)===null)continue;break}var a=Co(n);a!==null&&(e.splice(t,3),t-=3,Mm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Ao(e){function t(l){return Uu(l,e)}Sa!==null&&Uu(Sa,e),Ma!==null&&Uu(Ma,e),ba!==null&&Uu(ba,e),ec.forEach(t),nc.forEach(t);for(var n=0;n<oa.length;n++){var i=oa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<oa.length&&(n=oa[0],n.blockedOn===null);)nb(n),n.blockedOn===null&&oa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[ei]||null;if(typeof a=="function")r||ex(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[ei]||null)o=r.formAction;else if(n0(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),ex(n)}}}function ib(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function i0(e){this._internalRoot=e}Yh.prototype.render=i0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));var n=t.current,i=fi();$M(n,i,e,t,null,null)};Yh.prototype.unmount=i0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;$M(e.current,2,null,e,null,null),Xh(),t[wo]=null}};function Yh(e){this._internalRoot=e}Yh.prototype.unstable_scheduleHydration=function(e){if(e){var t=xx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<oa.length&&t!==0&&t<oa[n].priority;n++);oa.splice(n,0,e),n===0&&nb(e)}};var nx=ix.version;if(nx!=="19.3.1")throw Error(j(527,nx,"19.3.1"));de.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=QT(t),e=e!==null?ox(e):null,e=e===null?null:e.stateNode,e};var Qw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ft,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ml=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ml.isDisabled&&Ml.supportsFiber))try{sc=Ml.inject(Qw),ui=Ml}catch{}var Ml;Zh.createRoot=function(e,t){if(!sx(e))throw Error(j(299));var n=!1,i="",s=BS,a=FS,r=zS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=QM(e,1,!1,null,null,n,i,null,s,a,r,ib),e[wo]=t.current,Zg(e),new i0(t)};Zh.hydrateRoot=function(e,t,n){if(!sx(e))throw Error(j(299));var i=!1,s="",a=BS,r=FS,o=zS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=QM(e,1,!0,t,n??null,i,s,l,a,r,o,ib),t.context=jM(null),n=t.current,i=fi(),i=og(i),s=ga(i),s.callback=null,_a(n,s,i),n=i,t.current.lanes=n,rc(t,n),hs(t),e[wo]=t.current,Zg(e),new Yh(t)};Zh.version="19.3.1"});var ob=Ji((GD,rb)=>{"use strict";function ab(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ab)}catch(e){console.error(e)}}ab(),rb.exports=sb()});var nT=Ji(qd=>{"use strict";var ED=Symbol.for("react.transitional.element"),AD=Symbol.for("react.fragment");function eT(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:ED,type:e,key:i,ref:t!==void 0?t:null,props:n}}qd.Fragment=AD;qd.jsx=eT;qd.jsxs=eT});var Yn=Ji((SI,iT)=>{"use strict";iT.exports=nT()});var mT=We(Ki()),gT=We(ob());var Se=We(Ki());var Da=localStorage.getItem("fv_token")||"",s0=localStorage.getItem("fv_user")||"";function mc(){return Da}function a0(){return s0}function Jh(e,t){Da=t,s0=e,localStorage.setItem("fv_token",Da),localStorage.setItem("fv_user",e)}function lb(){Da="",s0="",localStorage.removeItem("fv_token"),localStorage.removeItem("fv_user")}async function ae(e,t={}){let n=await fetch(e,{...t,headers:{...t.headers||{},...Da?{Authorization:"Bearer "+Da}:{}}}),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.detail||"Request failed: "+n.status);return i}function La(e,t={}){return fetch(e,{...t,headers:{...t.headers||{},...Da?{Authorization:"Bearer "+Da}:{}}})}var Ya=We(Ki());var Ob=0,B0=1,Ib=2;var qc=1,Pb=2,al=3,Wa=0,qn=1,_s=2,Rr=0,rl=1,Yc=2,F0=3,z0=4,Bb=5;var Nr=100,Fb=101,zb=102,Hb=103,Gb=104,Vb=200,kb=201,Xb=202,Wb=203,H0=204,G0=205,qb=206,Yb=207,Zb=208,Jb=209,Kb=210,Qb=211,jb=212,$b=213,t1=214,Sf=0,Mf=1,bf=2,Zo=3,Tf=4,Ef=5,Af=6,wf=7,V0=0,e1=1,n1=2,vs=0,k0=1,X0=2,W0=3,Zc=4,q0=5,Y0=6,Z0=7;var J0=300,Dr=301,ol=302,jf=303,$f=304,Cf=1e3,ds=1001,Rf=1002,gn=1003,i1=1004;var Jc=1005;var Xn=1006,td=1007;var Js=1008;var ii=1009,K0=1010,Q0=1011,ll=1012,ed=1013,Wi=1014,qi=1015,Yi=1016,nd=1017,id=1018,Lr=1020,j0=35902,$0=35899,t_=1021,e_=1022,Zi=1023,Ws=1026,Ks=1027,n_=1028,sd=1029,qa=1030,ad=1031;var rd=1033,Kc=33776,Qc=33777,jc=33778,$c=33779,od=35840,ld=35841,cd=35842,ud=35843,hd=36196,fd=37492,dd=37496,pd=37488,md=37489,tu=37490,gd=37491,_d=37808,vd=37809,yd=37810,xd=37811,Sd=37812,Md=37813,bd=37814,Td=37815,Ed=37816,Ad=37817,wd=37818,Cd=37819,Rd=37820,Nd=37821,Dd=36492,Ld=36494,Ud=36495,Od=36283,Id=36284,eu=36285,Pd=36286;var Sc=2300,Nf=2301,yf=2302,C0=2303,R0=2400,N0=2401,D0=2402;var s1=3200;var Bd=0,a1=1,Qs="",kn="srgb",Mc="srgb-linear",bc="linear",me="srgb";var xf=7680;var r1=519,o1=512,l1=513,c1=514,i_=515,u1=516,h1=517,s_=518,a_=519,f1=35044;var r_="300 es",Ui=2e3,Jo=2001;function jw(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function $w(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Tc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function d1(){let e=Tc("canvas");return e.style.display="block",e}var cb={},Ko=null;function o_(...e){let t="THREE."+e.shift();Ko?Ko("log",t,...e):console.log(t,...e)}function p1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Bt(...e){e=p1(e);let t="THREE."+e.shift();if(Ko)Ko("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function zt(...e){e=p1(e);let t="THREE."+e.shift();if(Ko)Ko("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xc(...e){let t=e.join(" ");t in cb||(cb[t]=!0,Bt(...e))}function m1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var g1={[Sf]:Sf,[bf]:Af,[Tf]:Tf,[Zo]:Ef,[Mf]:Mf,[Af]:bf,[wf]:wf,[Ef]:Zo},ps=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var r0=Math.PI/180,Ec=180/Math.PI;function nu(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[e&255]+Ln[e>>8&255]+Ln[e>>16&255]+Ln[e>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[n&63|128]+Ln[n>>8&255]+"-"+Ln[n>>16&255]+Ln[n>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function tC(e,t){return(e%t+t)%t}function o0(e,t,n){return(1-n)*e+n*t}function _1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function l_(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eC(e,t){if(t.constructor===Float32Array)return e;let n=l_(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function nC(e,t){if(t.constructor===Float32Array)return e;let n=l_(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var se=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ms=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],u=a[r+0],d=a[r+1],g=a[r+2],S=a[r+3];if(p!==S||l!==u||c!==d||f!==g){let _=l*u+c*d+f*g+p*S;_<0&&(u=-u,d=-d,g=-g,S=-S,_=-_);let h=1-o;if(_<.9995){let m=Math.acos(_),x=Math.sin(m);h=Math.sin(h*m)/x,o=Math.sin(o*m)/x,l=l*h+u*o,c=c*h+d*o,f=f*h+g*o,p=p*h+S*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+g*o,p=p*h+S*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],u=a[r+1],d=a[r+2],g=a[r+3];return t[n]=o*g+f*p+l*d-c*u,t[n+1]=l*g+f*u+c*p-o*d,t[n+2]=c*g+f*d+o*u-l*p,t[n+3]=f*g-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),u=l(i/2),d=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*f*p+c*d*g,this._y=c*d*p-u*f*g,this._z=c*f*g+u*d*p,this._w=c*f*p-u*d*g;break;case"YXZ":this._x=u*f*p+c*d*g,this._y=c*d*p-u*f*g,this._z=c*f*g-u*d*p,this._w=c*f*p+u*d*g;break;case"ZXY":this._x=u*f*p-c*d*g,this._y=c*d*p+u*f*g,this._z=c*f*g+u*d*p,this._w=c*f*p-u*d*g;break;case"ZYX":this._x=u*f*p-c*d*g,this._y=c*d*p+u*f*g,this._z=c*f*g-u*d*p,this._w=c*f*p+u*d*g;break;case"YZX":this._x=u*f*p+c*d*g,this._y=c*d*p+u*f*g,this._z=c*f*g-u*d*p,this._w=c*f*p-u*d*g;break;case"XZY":this._x=u*f*p-c*d*g,this._y=c*d*p-u*f*g,this._z=c*f*g+u*d*p,this._w=c*f*p+u*d*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ub.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ub.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return l0.copy(this).projectOnVector(t),this.sub(l0)}reflect(t){return this.sub(l0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},l0=new z,ub=new ms,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],g=i[8],S=s[0],_=s[3],h=s[6],m=s[1],x=s[4],y=s[7],E=s[2],A=s[5],v=s[8];return a[0]=r*S+o*m+l*E,a[3]=r*_+o*x+l*A,a[6]=r*h+o*y+l*v,a[1]=c*S+f*m+p*E,a[4]=c*_+f*x+p*A,a[7]=c*h+f*y+p*v,a[2]=u*S+d*m+g*E,a[5]=u*_+d*x+g*A,a[8]=u*h+d*y+g*v,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,u=o*l-f*a,d=c*a-r*l,g=n*p+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=p*S,t[1]=(s*c-f*i)*S,t[2]=(o*i-s*r)*S,t[3]=u*S,t[4]=(f*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=d*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return xc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(c0.makeScale(t,n)),this}rotate(t){return xc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(c0.makeRotation(-t)),this}translate(t,n){return xc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(c0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},c0=new Ht,hb=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fb=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iC(){let e={enabled:!0,workingColorSpace:Mc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===me&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===me&&(s.r=Yo(s.r),s.g=Yo(s.g),s.b=Yo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qs?bc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Mc]:{primaries:t,whitePoint:i,transfer:bc,toXYZ:hb,fromXYZ:fb,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:i,transfer:me,toXYZ:hb,fromXYZ:fb,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),e}var ie=iC();function Xs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Yo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Oo,Df=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Oo===void 0&&(Oo=Tc("canvas")),Oo.width=t.width,Oo.height=t.height;let s=Oo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Oo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Tc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Xs(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Xs(n[i]/255)*255):n[i]=Xs(n[i]);return{data:n,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sC=0,Qo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sC++}),this.uuid=nu(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(u0(s[r].image)):a.push(u0(s[r]))}else a=u0(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function u0(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Df.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var aC=0,h0=new z,Wn=class e extends ps{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ds,s=ds,a=Xn,r=Js,o=Zi,l=ii,c=e.DEFAULT_ANISOTROPY,f=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aC++}),this.uuid=nu(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(h0).x}get height(){return this.source.getSize(h0).y}get depth(){return this.source.getSize(h0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Bt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Bt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==J0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cf:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case Rf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cf:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case Rf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=J0;Wn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],g=l[9],S=l[2],_=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-S)<.01&&Math.abs(g-_)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+S)<.1&&Math.abs(g+_)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,y=(d+1)/2,E=(h+1)/2,A=(f+u)/4,v=(p+S)/4,M=(g+_)/4;return x>y&&x>E?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=A/i,a=v/i):y>E?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=A/s,a=M/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=v/a,s=M/a),this.set(i,s,a,n),this}let m=Math.sqrt((_-g)*(_-g)+(p-S)*(p-S)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(_-g)/m,this.y=(p-S)/m,this.z=(u-f)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lf=class extends ps{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new He(0,0,t,n),this.scissorTest=!1,this.viewport=new He(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Wn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Qo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Lf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ac=class extends Wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uf=class extends Wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ue=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,f,p,u,d,g,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,u,d,g,S,_)}set(t,n,i,s,a,r,o,l,c,f,p,u,d,g,S,_){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=g,h[11]=S,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Io.setFromMatrixColumn(t,0).length(),a=1/Io.setFromMatrixColumn(t,1).length(),r=1/Io.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*f,d=r*p,g=o*f,S=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+g*c,n[5]=u-S*c,n[9]=-o*l,n[2]=S-u*c,n[6]=g+d*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*f,d=l*p,g=c*f,S=c*p;n[0]=u+S*o,n[4]=g*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=d*o-g,n[6]=S+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*f,d=l*p,g=c*f,S=c*p;n[0]=u-S*o,n[4]=-r*p,n[8]=g+d*o,n[1]=d+g*o,n[5]=r*f,n[9]=S-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*f,d=r*p,g=o*f,S=o*p;n[0]=l*f,n[4]=g*c-d,n[8]=u*c+S,n[1]=l*p,n[5]=S*c+u,n[9]=d*c-g,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,g=o*l,S=o*c;n[0]=l*f,n[4]=S-u*p,n[8]=g*p+d,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+g,n[10]=u-S*p}else if(t.order==="XZY"){let u=r*l,d=r*c,g=o*l,S=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=u*p+S,n[5]=r*f,n[9]=d*p-g,n[2]=g*p-d,n[6]=o*f,n[10]=S*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rC,t,oC)}lookAt(t,n,i){let s=this.elements;return mi.subVectors(t,n),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Ua.crossVectors(i,mi),Ua.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Ua.crossVectors(i,mi)),Ua.normalize(),Kh.crossVectors(mi,Ua),s[0]=Ua.x,s[4]=Kh.x,s[8]=mi.x,s[1]=Ua.y,s[5]=Kh.y,s[9]=mi.y,s[2]=Ua.z,s[6]=Kh.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],g=i[2],S=i[6],_=i[10],h=i[14],m=i[3],x=i[7],y=i[11],E=i[15],A=s[0],v=s[4],M=s[8],U=s[12],C=s[1],D=s[5],I=s[9],k=s[13],R=s[2],H=s[6],X=s[10],G=s[14],it=s[3],W=s[7],$=s[11],et=s[15];return a[0]=r*A+o*C+l*R+c*it,a[4]=r*v+o*D+l*H+c*W,a[8]=r*M+o*I+l*X+c*$,a[12]=r*U+o*k+l*G+c*et,a[1]=f*A+p*C+u*R+d*it,a[5]=f*v+p*D+u*H+d*W,a[9]=f*M+p*I+u*X+d*$,a[13]=f*U+p*k+u*G+d*et,a[2]=g*A+S*C+_*R+h*it,a[6]=g*v+S*D+_*H+h*W,a[10]=g*M+S*I+_*X+h*$,a[14]=g*U+S*k+_*G+h*et,a[3]=m*A+x*C+y*R+E*it,a[7]=m*v+x*D+y*H+E*W,a[11]=m*M+x*I+y*X+E*$,a[15]=m*U+x*k+y*G+E*et,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],d=t[14],g=t[3],S=t[7],_=t[11],h=t[15],m=l*d-c*u,x=o*d-c*p,y=o*u-l*p,E=r*d-c*f,A=r*u-l*f,v=r*p-o*f;return n*(S*m-_*x+h*y)-i*(g*m-_*E+h*A)+s*(g*x-S*E+h*v)-a*(g*y-S*A+_*v)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],d=t[11],g=t[12],S=t[13],_=t[14],h=t[15],m=n*o-i*r,x=n*l-s*r,y=n*c-a*r,E=i*l-s*o,A=i*c-a*o,v=s*c-a*l,M=f*S-p*g,U=f*_-u*g,C=f*h-d*g,D=p*_-u*S,I=p*h-d*S,k=u*h-d*_,R=m*k-x*I+y*D+E*C-A*U+v*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return t[0]=(o*k-l*I+c*D)*H,t[1]=(s*I-i*k-a*D)*H,t[2]=(S*v-_*A+h*E)*H,t[3]=(u*A-p*v-d*E)*H,t[4]=(l*C-r*k-c*U)*H,t[5]=(n*k-s*C+a*U)*H,t[6]=(_*y-g*v-h*x)*H,t[7]=(f*v-u*y+d*x)*H,t[8]=(r*I-o*C+c*M)*H,t[9]=(i*C-n*I-a*M)*H,t[10]=(g*A-S*y+h*m)*H,t[11]=(p*y-f*A-d*m)*H,t[12]=(o*U-r*D-l*M)*H,t[13]=(n*D-i*U+s*M)*H,t[14]=(S*x-g*E-_*m)*H,t[15]=(f*E-p*x+u*m)*H,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,u=a*c,d=a*f,g=a*p,S=r*f,_=r*p,h=o*p,m=l*c,x=l*f,y=l*p,E=i.x,A=i.y,v=i.z;return s[0]=(1-(S+h))*E,s[1]=(d+y)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(u+h))*A,s[6]=(_+m)*A,s[7]=0,s[8]=(g+x)*v,s[9]=(_-m)*v,s[10]=(1-(u+S))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Io.set(s[0],s[1],s[2]).length(),o=Io.set(s[4],s[5],s[6]).length(),l=Io.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Gi.copy(this);let c=1/r,f=1/o,p=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=f,Gi.elements[5]*=f,Gi.elements[6]*=f,Gi.elements[8]*=p,Gi.elements[9]*=p,Gi.elements[10]*=p,n.setFromRotationMatrix(Gi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Ui,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),g,S;if(l)g=a/(r-a),S=r*a/(r-a);else if(o===Ui)g=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Jo)g=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ui,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),g,S;if(l)g=1/(r-a),S=r/(r-a);else if(o===Ui)g=-2/(r-a),S=-(r+a)/(r-a);else if(o===Jo)g=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Io=new z,Gi=new Ue,rC=new z(0,0,0),oC=new z(1,1,1),Ua=new z,Kh=new z,mi=new z,db=new Ue,pb=new ms,qs=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return db.makeRotationFromQuaternion(t),this.setFromRotationMatrix(db,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return pb.setFromEuler(this),this.setFromQuaternion(pb,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qs.DEFAULT_ORDER="XYZ";var wc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lC=0,mb=new z,Po=new ms,Fs=new Ue,Qh=new z,gc=new z,cC=new z,uC=new ms,gb=new z(1,0,0),_b=new z(0,1,0),vb=new z(0,0,1),yb={type:"added"},hC={type:"removed"},Bo={type:"childadded",child:null},f0={type:"childremoved",child:null},On=class e extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lC++}),this.uuid=nu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new qs,i=new ms,s=new z(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ht}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Po.setFromAxisAngle(t,n),this.quaternion.multiply(Po),this}rotateOnWorldAxis(t,n){return Po.setFromAxisAngle(t,n),this.quaternion.premultiply(Po),this}rotateX(t){return this.rotateOnAxis(gb,t)}rotateY(t){return this.rotateOnAxis(_b,t)}rotateZ(t){return this.rotateOnAxis(vb,t)}translateOnAxis(t,n){return mb.copy(t).applyQuaternion(this.quaternion),this.position.add(mb.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(gb,t)}translateY(t){return this.translateOnAxis(_b,t)}translateZ(t){return this.translateOnAxis(vb,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Qh.copy(t):Qh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(gc,Qh,this.up):Fs.lookAt(Qh,gc,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),Po.setFromRotationMatrix(Fs),this.quaternion.premultiply(Po.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yb),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(hC),f0.child=t,this.dispatchEvent(f0),f0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yb),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,t,cC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,uC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),u=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};On.DEFAULT_UP=new z(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ks=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},fC={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let _=n.getJointPose(S,i),h=this._getHandJoint(c,S);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fC)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new ks;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},v1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oa={h:0,s:0,l:0},jh={h:0,s:0,l:0};function d0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Zt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ie.workingColorSpace){return this.r=t,this.g=n,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ie.workingColorSpace){if(t=tC(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=d0(r,a,t+1/3),this.g=d0(r,a,t),this.b=d0(r,a,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,n=kn){function i(a){a!==void 0&&parseFloat(a)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=kn){let i=v1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}copyLinearToSRGB(t){return this.r=Yo(t.r),this.g=Yo(t.g),this.b=Yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return ie.workingToColorSpace(Un.copy(this),t),Math.round(re(Un.r*255,0,255))*65536+Math.round(re(Un.g*255,0,255))*256+Math.round(re(Un.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ie.workingColorSpace){ie.workingToColorSpace(Un.copy(this),n);let i=Un.r,s=Un.g,a=Un.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=ie.workingColorSpace){return ie.workingToColorSpace(Un.copy(this),n),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=kn){ie.workingToColorSpace(Un.copy(this),t);let n=Un.r,i=Un.g,s=Un.b;return t!==kn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Oa),this.setHSL(Oa.h+t,Oa.s+n,Oa.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Oa),t.getHSL(jh);let i=o0(Oa.h,jh.h,n),s=o0(Oa.s,jh.s,n),a=o0(Oa.l,jh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Zt;Zt.NAMES=v1;var Cc=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rc=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qs,this.environmentIntensity=1,this.environmentRotation=new qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Vi=new z,zs=new z,p0=new z,Hs=new z,Fo=new z,zo=new z,xb=new z,m0=new z,g0=new z,_0=new z,v0=new He,y0=new He,x0=new He,Fa=class e{constructor(t=new z,n=new z,i=new z){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Vi.subVectors(t,n),s.cross(Vi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Vi.subVectors(s,n),zs.subVectors(i,n),p0.subVectors(t,n);let r=Vi.dot(Vi),o=Vi.dot(zs),l=Vi.dot(p0),c=zs.dot(zs),f=zs.dot(p0),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,g=(r*f-o*l)*u;return a.set(1-d-g,g,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Hs.x),l.addScaledVector(r,Hs.y),l.addScaledVector(o,Hs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return v0.setScalar(0),y0.setScalar(0),x0.setScalar(0),v0.fromBufferAttribute(t,n),y0.fromBufferAttribute(t,i),x0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(v0,a.x),r.addScaledVector(y0,a.y),r.addScaledVector(x0,a.z),r}static isFrontFacing(t,n,i,s){return Vi.subVectors(i,n),zs.subVectors(t,n),Vi.cross(zs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),Vi.cross(zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Fo.subVectors(s,i),zo.subVectors(a,i),m0.subVectors(t,i);let l=Fo.dot(m0),c=zo.dot(m0);if(l<=0&&c<=0)return n.copy(i);g0.subVectors(t,s);let f=Fo.dot(g0),p=zo.dot(g0);if(f>=0&&p<=f)return n.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(Fo,r);_0.subVectors(t,a);let d=Fo.dot(_0),g=zo.dot(_0);if(g>=0&&d<=g)return n.copy(a);let S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(zo,o);let _=f*g-d*p;if(_<=0&&p-f>=0&&d-g>=0)return xb.subVectors(a,s),o=(p-f)/(p-f+(d-g)),n.copy(s).addScaledVector(xb,o);let h=1/(_+S+u);return r=S*h,o=u*h,n.copy(i).addScaledVector(Fo,r).addScaledVector(zo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},za=class{constructor(t=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ki.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ki.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ki.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ki):ki.fromBufferAttribute(a,r),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$h.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$h.copy(i.boundingBox)),$h.applyMatrix4(t.matrixWorld),this.union($h)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_c),tf.subVectors(this.max,_c),Ho.subVectors(t.a,_c),Go.subVectors(t.b,_c),Vo.subVectors(t.c,_c),Ia.subVectors(Go,Ho),Pa.subVectors(Vo,Go),br.subVectors(Ho,Vo);let n=[0,-Ia.z,Ia.y,0,-Pa.z,Pa.y,0,-br.z,br.y,Ia.z,0,-Ia.x,Pa.z,0,-Pa.x,br.z,0,-br.x,-Ia.y,Ia.x,0,-Pa.y,Pa.x,0,-br.y,br.x,0];return!S0(n,Ho,Go,Vo,tf)||(n=[1,0,0,0,1,0,0,0,1],!S0(n,Ho,Go,Vo,tf))?!1:(ef.crossVectors(Ia,Pa),n=[ef.x,ef.y,ef.z],S0(n,Ho,Go,Vo,tf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gs=[new z,new z,new z,new z,new z,new z,new z,new z],ki=new z,$h=new za,Ho=new z,Go=new z,Vo=new z,Ia=new z,Pa=new z,br=new z,_c=new z,tf=new z,ef=new z,Tr=new z;function S0(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Tr.fromArray(e,a);let o=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),l=t.dot(Tr),c=n.dot(Tr),f=i.dot(Tr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var tn=new z,nf=new se,dC=0,_i=class extends ps{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dC++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=f1,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?l_(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)nf.fromBufferAttribute(this,n),nf.applyMatrix3(t),this.setXY(n,nf.x,nf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix3(t),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix4(t),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyNormalMatrix(t),this.setXYZ(n,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.transformDirection(t),this.setXYZ(n,tn.x,tn.y,tn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):eC(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):nC(t,this.array)}};var Nc=class extends _i{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Dc=class extends _i{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Je=class extends _i{constructor(t,n,i){super(new Float32Array(t),n,i)}},pC=new za,vc=new z,M0=new z,wr=class{constructor(t=new z,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):pC.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vc.subVectors(t,this.center);let n=vc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(vc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(M0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vc.copy(t.center).add(M0)),this.expandByPoint(vc.copy(t.center).sub(M0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mC=0,Li=new Ue,b0=new On,ko=new z,gi=new za,yc=new za,mn=new z,ni=class e extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mC++}),this.uuid=nu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jw(t)?Dc:Nc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ht().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,n,i){return Li.makeTranslation(t,n,i),this.applyMatrix4(Li),this}scale(t,n,i){return Li.makeScale(t,n,i),this.applyMatrix4(Li),this}lookAt(t){return b0.lookAt(t),b0.updateMatrix(),this.applyMatrix4(b0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ko).negate(),this.translate(ko.x,ko.y,ko.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new za);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];yc.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(gi.min,yc.min),gi.expandByPoint(mn),mn.addVectors(gi.max,yc.max),gi.expandByPoint(mn)):(gi.expandByPoint(yc.min),gi.expandByPoint(yc.max))}gi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)mn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(mn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)mn.fromBufferAttribute(o,c),l&&(ko.fromBufferAttribute(t,c),mn.add(ko)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new _i(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new z,l[U]=new z;let f=new z,p=new z,u=new z,d=new se,g=new se,S=new se,_=new z,h=new z;function m(U,C,D){c[U]=c[C]=c[D]=1,f.fromBufferAttribute(i,U),p.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),d.fromBufferAttribute(a,U),g.fromBufferAttribute(a,C),S.fromBufferAttribute(a,D),p.sub(f),u.sub(f),g.sub(d),S.sub(d);let I=1/(g.x*S.y-S.x*g.y);isFinite(I)&&(_.copy(p).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(I),h.copy(u).multiplyScalar(g.x).addScaledVector(p,-S.x).multiplyScalar(I),o[U].add(_),o[C].add(_),o[D].add(_),l[U].add(h),l[C].add(h),l[D].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let U=0,C=x.length;U<C;++U){let D=x[U],I=D.start,k=D.count;for(let R=I,H=I+k;R<H;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new z,E=new z,A=new z,v=new z;function M(U){A.fromBufferAttribute(s,U),v.copy(A);let C=o[U];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),E.crossVectors(v,C);let I=E.dot(l[U])<0?-1:1;r.setXYZW(U,y.x,y.y,y.z,I)}for(let U=0,C=i.count;U<C;++U)c[U]&&M(U);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new _i(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,a=new z,r=new z,o=new z,l=new z,c=new z,f=new z,p=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),S=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(n,g),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,_),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)mn.fromBufferAttribute(t,n),mn.normalize(),t.setXYZ(n,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,g=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*f;for(let h=0;h<f;h++)u[g++]=c[d++]}return new _i(u,f,p)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var T0=new z,gC=new z,_C=new Ht,Xi=class{constructor(t=new z(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=T0.subVectors(i,n).cross(gC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(T0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||_C.getNormalMatrix(t),s=this.coplanarPoint(T0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vC=0,Ys=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vC++}),this.uuid=nu(),this.name="",this.type="Material",this.blending=rl,this.side=Wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=H0,this.blendDst=G0,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xf,this.stencilZFail=xf,this.stencilZPass=xf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Bt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Bt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vs=new z,E0=new z,sf=new z,af=new z,Lc=class{constructor(t=new z,n=new z(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Vs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Vs.copy(this.origin).addScaledVector(this.direction,n),Vs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){E0.copy(t).add(n).multiplyScalar(.5),sf.copy(n).sub(t).normalize(),af.copy(this.origin).sub(E0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(sf),o=af.dot(this.direction),l=-af.dot(sf),c=af.lengthSq(),f=Math.abs(1-r*r),p,u,d,g;if(f>0)if(p=r*l-o,u=r*o-l,g=a*f,p>=0)if(u>=-g)if(u<=g){let S=1/f;p*=S,u*=S,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(E0).addScaledVector(sf,u),d}intersectSphere(t,n){if(t.radius<0)return null;Vs.subVectors(t.center,this.origin);let i=Vs.dot(this.direction),s=Vs.dot(Vs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Vs)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,u=t.y-r.y,d=t.z-r.z,g=n.x-r.x,S=n.y-r.y,_=n.z-r.z,h=i.x-r.x,m=i.y-r.y,x=i.z-r.z,y=Math.abs(l),E=Math.abs(c),A=Math.abs(f),v,M,U,C,D,I,k,R,H,X,G,it;if(y>=E&&y>=A?(U=l,I=p,H=g,it=h,l>=0?(v=c,M=f,C=u,D=d,k=S,R=_,X=m,G=x):(v=f,M=c,C=d,D=u,k=_,R=S,X=x,G=m)):E>=A?(U=c,I=u,H=S,it=m,c>=0?(v=f,M=l,C=d,D=p,k=_,R=g,X=x,G=h):(v=l,M=f,C=p,D=d,k=g,R=_,X=h,G=x)):(U=f,I=d,H=_,it=x,f>=0?(v=l,M=c,C=p,D=u,k=g,R=S,X=h,G=m):(v=c,M=l,C=u,D=p,k=S,R=g,X=m,G=h)),U===0)return null;let W=v/U,$=M/U,et=1/U,At=C-W*I,It=D-$*I,Z=k-W*H,ut=R-$*H,xt=X-W*it,nt=G-$*it,rt=xt*ut-nt*Z,Pt=At*nt-It*xt,ue=Z*It-ut*At;if(s){if(rt<0||Pt<0||ue<0)return null}else if((rt<0||Pt<0||ue<0)&&(rt>0||Pt>0||ue>0))return null;let q=rt+Pt+ue;if(q===0)return null;let vt=et*(rt*I+Pt*H+ue*it);return(q>0?vt<0:vt>0)?null:this.at(vt/q,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Of=class extends Ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.combine=V0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sb=new Ue,Er=new Lc,rf=new wr,Mb=new z,of=new z,lf=new z,cf=new z,A0=new z,uf=new z,bb=new z,hf=new z,_n=class extends On{constructor(t=new ni,n=new Of){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){uf.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(A0.fromBufferAttribute(p,t),r?uf.addScaledVector(A0,f):uf.addScaledVector(A0.sub(n),f))}n.add(uf)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rf.copy(i.boundingSphere),rf.applyMatrix4(a),Er.copy(t.ray).recast(t.near),!(rf.containsPoint(Er.origin)===!1&&(Er.intersectSphere(rf,Mb)===null||Er.origin.distanceToSquared(Mb)>(t.far-t.near)**2))&&(Sb.copy(a).invert(),Er.copy(t.ray).applyMatrix4(Sb),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Er)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,S=u.length;g<S;g++){let _=u[g],h=r[_.materialIndex],m=Math.max(_.start,d.start),x=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let y=m,E=x;y<E;y+=3){let A=o.getX(y),v=o.getX(y+1),M=o.getX(y+2);s=ff(this,h,t,i,c,f,p,A,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let _=g,h=S;_<h;_+=3){let m=o.getX(_),x=o.getX(_+1),y=o.getX(_+2);s=ff(this,r,t,i,c,f,p,m,x,y),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,S=u.length;g<S;g++){let _=u[g],h=r[_.materialIndex],m=Math.max(_.start,d.start),x=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let y=m,E=x;y<E;y+=3){let A=y,v=y+1,M=y+2;s=ff(this,h,t,i,c,f,p,A,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let _=g,h=S;_<h;_+=3){let m=_,x=_+1,y=_+2;s=ff(this,r,t,i,c,f,p,m,x,y),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}}};function yC(e,t,n,i,s,a,r,o){let l;if(t.side===qn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Wa,o),l===null)return null;hf.copy(o),hf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hf);return c<n.near||c>n.far?null:{distance:c,point:hf.clone(),object:e}}function ff(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,of),e.getVertexPosition(l,lf),e.getVertexPosition(c,cf);let f=yC(e,t,n,i,of,lf,cf,bb);if(f){let p=new z;Fa.getBarycoord(bb,of,lf,cf,p),s&&(f.uv=Fa.getInterpolatedAttribute(s,o,l,c,p,new se)),a&&(f.uv1=Fa.getInterpolatedAttribute(a,o,l,c,p,new se)),r&&(f.normal=Fa.getInterpolatedAttribute(r,o,l,c,p,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};Fa.getNormal(of,lf,cf,u.normal),f.face=u,f.barycoord=p}return f}var If=class extends Wn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=gn,f=gn,p,u){super(null,r,o,l,c,f,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=new wr,xC=new se(.5,.5),df=new z,Ha=class{constructor(t=new Xi,n=new Xi,i=new Xi,s=new Xi,a=new Xi,r=new Xi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ui,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],u=a[6],d=a[7],g=a[8],S=a[9],_=a[10],h=a[11],m=a[12],x=a[13],y=a[14],E=a[15];if(s[0].setComponents(c-r,d-f,h-g,E-m).normalize(),s[1].setComponents(c+r,d+f,h+g,E+m).normalize(),s[2].setComponents(c+o,d+p,h+S,E+x).normalize(),s[3].setComponents(c-o,d-p,h-S,E-x).normalize(),i)s[4].setComponents(l,u,_,y).normalize(),s[5].setComponents(c-l,d-u,h-_,E-y).normalize();else if(s[4].setComponents(c-l,d-u,h-_,E-y).normalize(),n===Ui)s[5].setComponents(c+l,d+u,h+_,E+y).normalize();else if(n===Jo)s[5].setComponents(l,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let n=xC.distanceTo(t.center);return Ar.radius=.7071067811865476+n,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(df.x=s.normal.x>0?t.max.x:t.min.x,df.y=s.normal.y>0?t.max.y:t.min.y,df.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(df)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tb=new Ue,Pf=class e{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];Tb.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ha),i[s].setFromProjectionMatrix(Tb,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Ha),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var $o=class extends Ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eb=new Ue,L0=new Lc,pf=new wr,mf=new z,Uc=class extends On{constructor(t=new ni,n=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pf.copy(i.boundingSphere),pf.applyMatrix4(s),pf.radius+=a,t.ray.intersectsSphere(pf)===!1)return;Eb.copy(s).invert(),L0.copy(t.ray).applyMatrix4(Eb);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=u,S=d;g<S;g++){let _=c.getX(g);mf.fromBufferAttribute(p,_),Ab(mf,_,l,s,t,n,this)}}else{let u=Math.max(0,r.start),d=Math.min(p.count,r.start+r.count);for(let g=u,S=d;g<S;g++)mf.fromBufferAttribute(p,g),Ab(mf,g,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Ab(e,t,n,i,s,a,r){let o=L0.distanceSqToPoint(e);if(o<n){let l=new z;L0.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var Oc=class extends Wn{constructor(t=[],n=Dr,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ic=class extends Wn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zs=class extends Wn{constructor(t,n,i=Wi,s,a,r,o=gn,l=gn,c,f=Ws,p=1){if(f!==Ws&&f!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Pc=class extends Zs{constructor(t,n=Wi,i=Dr,s,a,r=gn,o=gn,l,c=Ws){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Bc=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ga=class e extends ni{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],u=0,d=0;g("z","y","x",-1,-1,i,n,t,r,a,0),g("z","y","x",1,-1,i,n,-t,r,a,1),g("x","z","y",1,1,t,i,n,s,r,2),g("x","z","y",1,-1,t,i,-n,s,r,3),g("x","y","z",1,-1,t,n,i,s,a,4),g("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2));function g(S,_,h,m,x,y,E,A,v,M,U){let C=y/v,D=E/M,I=y/2,k=E/2,R=A/2,H=v+1,X=M+1,G=0,it=0,W=new z;for(let $=0;$<X;$++){let et=$*D-k;for(let At=0;At<H;At++){let It=At*C-I;W[S]=It*m,W[_]=et*x,W[h]=R,c.push(W.x,W.y,W.z),W[S]=0,W[_]=0,W[h]=A>0?1:-1,f.push(W.x,W.y,W.z),p.push(At/v),p.push(1-$/M),G+=1}}for(let $=0;$<M;$++)for(let et=0;et<v;et++){let At=u+et+H*$,It=u+et+H*($+1),Z=u+(et+1)+H*($+1),ut=u+(et+1)+H*$;l.push(At,It,ut),l.push(It,Z,ut),it+=6}o.addGroup(d,it,U),d+=it,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var tl=class e extends ni{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],u=[],d=[],g=0,S=[],_=i/2,h=0;m(),r===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2));function m(){let y=new z,E=new z,A=0,v=(n-t)/i;for(let M=0;M<=a;M++){let U=[],C=M/a,D=C*(n-t)+t;for(let I=0;I<=s;I++){let k=I/s,R=k*l+o,H=Math.sin(R),X=Math.cos(R);E.x=D*H,E.y=-C*i+_,E.z=D*X,p.push(E.x,E.y,E.z),y.set(H,v,X).normalize(),u.push(y.x,y.y,y.z),d.push(k,1-C),U.push(g++)}S.push(U)}for(let M=0;M<s;M++)for(let U=0;U<a;U++){let C=S[U][M],D=S[U+1][M],I=S[U+1][M+1],k=S[U][M+1];(t>0||U!==0)&&(f.push(C,D,k),A+=3),(n>0||U!==a-1)&&(f.push(D,I,k),A+=3)}c.addGroup(h,A,0),h+=A}function x(y){let E=g,A=new se,v=new z,M=0,U=y===!0?t:n,C=y===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,_*C,0),u.push(0,C,0),d.push(.5,.5),g++;let D=g;for(let I=0;I<=s;I++){let R=I/s*l+o,H=Math.cos(R),X=Math.sin(R);v.x=U*X,v.y=_*C,v.z=U*H,p.push(v.x,v.y,v.z),u.push(0,C,0),A.x=H*.5+.5,A.y=X*.5*C+.5,d.push(A.x,A.y),g++}for(let I=0;I<s;I++){let k=E+I,R=D+I;y===!0?f.push(R,R+1,k):f.push(R+1,R,k),M+=3}c.addGroup(h,M,y===!0?1:2),h+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fc=class e extends ni{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=n/l,d=[],g=[],S=[],_=[];for(let h=0;h<f;h++){let m=h*u-r;for(let x=0;x<c;x++){let y=x*p-a;g.push(y,-m,0),S.push(0,0,1),_.push(x/o),_.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let x=m+c*h,y=m+c*(h+1),E=m+1+c*(h+1),A=m+1+c*h;d.push(x,y,A),d.push(y,E,A)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(S,3)),this.setAttribute("uv",new Je(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var zc=class e extends ni{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new z,u=new z,d=[],g=[],S=[],_=[];for(let h=0;h<=i;h++){let m=[],x=h/i,y=r+x*o,E=t*Math.cos(y),A=Math.sqrt(t*t-E*E),v=0;h===0&&r===0?v=.5/n:h===i&&l===Math.PI&&(v=-.5/n);for(let M=0;M<=n;M++){let U=M/n,C=s+U*a;p.x=-A*Math.cos(C),p.y=E,p.z=A*Math.sin(C),g.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),_.push(U+v,1-x),m.push(c++)}f.push(m)}for(let h=0;h<i;h++)for(let m=0;m<n;m++){let x=f[h][m+1],y=f[h][m],E=f[h+1][m],A=f[h+1][m+1];(h!==0||r>0)&&d.push(x,y,A),(h!==i-1||l<Math.PI)&&d.push(y,E,A)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(S,3)),this.setAttribute("uv",new Je(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cr=class e extends ni{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],u=new z,d=new z,g=new z;for(let S=0;S<=i;S++){let _=r+S/i*o;for(let h=0;h<=s;h++){let m=h/s*a;d.x=(t+n*Math.cos(_))*Math.cos(m),d.y=(t+n*Math.cos(_))*Math.sin(m),d.z=n*Math.sin(_),c.push(d.x,d.y,d.z),u.x=t*Math.cos(m),u.y=t*Math.sin(m),g.subVectors(d,u).normalize(),f.push(g.x,g.y,g.z),p.push(h/s),p.push(S/i)}}for(let S=1;S<=i;S++)for(let _=1;_<=s;_++){let h=(s+1)*S+_-1,m=(s+1)*(S-1)+_-1,x=(s+1)*(S-1)+_,y=(s+1)*S+_;l.push(h,m,y),l.push(m,x,y)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ur(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(wb(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(wb(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function In(e){let t={};for(let n=0;n<e.length;n++){let i=Ur(e[n]);for(let s in i)t[s]=i[s]}return t}function wb(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function SC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function c_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var y1={clone:Ur,merge:In},MC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gs=class extends Ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=MC,this.fragmentShader=bC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=SC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bf=class extends gs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},el=class extends Ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bd,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ff=class extends Ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zf=class extends Ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function gf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Va=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hf=class extends Va{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R0,endingEnd:R0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case N0:a=t,o=2*n-i;break;case D0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case N0:r=t,l=2*i-n;break;case D0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-n)/(s-n),S=g*g,_=S*g,h=-u*_+2*u*S-u*g,m=(1+u)*_+(-1.5-2*u)*S+(-.5+u)*g+1,x=(-1-d)*_+(1.5+d)*S+.5*g,y=d*_-d*S;for(let E=0;E!==o;++E)a[E]=h*r[f+E]+m*r[c+E]+x*r[l+E]+y*r[p+E];return a}},Gf=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*f;return a}},Vf=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kf=class extends Va{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let g=(i-n)/(s-n),S=1-g;for(let _=0;_!==o;++_)a[_]=r[c+_]*S+r[l+_]*g;return a}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let S=r[c+g],_=r[l+g],h=d*u+g*2,m=p[h],x=p[h+1],y=t*u+g*2,E=f[y],A=f[y+1],v=EC(i,n,m,E,s);a[g]=x1(v,S,x,A,_)}return a}};function x1(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function TC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function EC(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=x1(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=TC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var yi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xo(n,this.TimeBufferType),this.values=Xo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Xo(t.times,Array),values:Xo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),gf(t.settings)&&(i.settings={inTangents:Xo(t.settings.inTangents,Array),outTangents:Xo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new kf(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Sc:n=this.InterpolantFactoryMethodDiscrete;break;case Nf:n=this.InterpolantFactoryMethodLinear;break;case yf:n=this.InterpolantFactoryMethodSmooth;break;case C0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sc;case this.InterpolantFactoryMethodLinear:return Nf;case this.InterpolantFactoryMethodSmooth:return yf;case this.InterpolantFactoryMethodBezier:return C0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;gf(this.settings)&&(Cb(this.settings.inTangents,t),Cb(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;gf(this.settings)&&(Rb(this.settings.inTangents,t),Rb(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){zt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&$w(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yf,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let g=0;g!==i;++g){let S=n[p+g];if(S!==n[u+g]||S!==n[d+g]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,gf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Rb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Nf;var ka=class extends yi{constructor(t,n,i){super(t,n,i)}};ka.prototype.ValueTypeName="bool";ka.prototype.ValueBufferType=Array;ka.prototype.DefaultInterpolation=Sc;ka.prototype.InterpolantFactoryMethodLinear=void 0;ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Xf=class extends yi{constructor(t,n,i,s){super(t,n,i,s)}};Xf.prototype.ValueTypeName="color";var Wf=class extends yi{constructor(t,n,i,s){super(t,n,i,s)}};Wf.prototype.ValueTypeName="number";var qf=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)ms.slerpFlat(a,0,r,c-o,r,c,l);return a}},Hc=class extends yi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new qf(this.times,this.values,this.getValueSize(),t)}};Hc.prototype.ValueTypeName="quaternion";Hc.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends yi{constructor(t,n,i){super(t,n,i)}};Xa.prototype.ValueTypeName="string";Xa.prototype.ValueBufferType=Array;Xa.prototype.DefaultInterpolation=Sc;Xa.prototype.InterpolantFactoryMethodLinear=void 0;Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Yf=class extends yi{constructor(t,n,i,s){super(t,n,i,s)}};Yf.prototype.ValueTypeName="vector";var Zf=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],g=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},S1=new Zf,Jf=class{constructor(t){this.manager=t!==void 0?t:S1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jf.DEFAULT_MATERIAL_NAME="__DEFAULT";var nl=class extends On{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var w0=new Ue,Nb=new z,Db=new z,Gc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Nb.setFromMatrixPosition(t.matrixWorld),n.position.copy(Nb),Db.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Db),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){w0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(w0,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Jo||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(w0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_f=new z,vf=new ms,fs=new z,Vc=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_f,vf,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,fs.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(_f,vf,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,vf,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ba=new z,Lb=new se,Ub=new se,An=class extends Vc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(r0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(r0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ba.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ba.x,Ba.y).multiplyScalar(-t/Ba.z),Ba.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ba.x,Ba.y).multiplyScalar(-t/Ba.z)}getViewSize(t,n){return this.getViewBounds(t,Lb,Ub),n.subVectors(Ub,Lb)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(r0*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},U0=class extends Gc{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=Ec*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||n.far;(i!==n.fov||s!==n.aspect||a!==n.far)&&(n.fov=i,n.aspect=s,n.far=a,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},kc=class extends nl{constructor(t,n,i=0,s=Math.PI/3,a=0,r=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new U0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(t).uuid),n.object.shadow=this.shadow.toJSON(),n}},O0=class extends Gc{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends nl{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new O0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},Kf=class extends Vc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Xc=class extends nl{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Wo=-90,qo=1,sl=class extends On{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Wo,qo,t,n);s.layers=this.layers,this.add(s);let a=new An(Wo,qo,t,n);a.layers=this.layers,this.add(a);let r=new An(Wo,qo,t,n);r.layers=this.layers,this.add(r);let o=new An(Wo,qo,t,n);o.layers=this.layers,this.add(o);let l=new An(Wo,qo,t,n);l.layers=this.layers,this.add(l);let c=new An(Wo,qo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qf=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Wc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=AC.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function AC(){this._document.hidden===!1&&this.reset()}var u_="\\[\\]\\.:\\/",wC=new RegExp("["+u_+"]","g"),h_="[^"+u_+"]",CC="[^"+u_.replace("\\.","")+"]",RC=/((?:WC+[\/:])*)/.source.replace("WC",h_),NC=/(WCOD+)?/.source.replace("WCOD",CC),DC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",h_),LC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",h_),UC=new RegExp("^"+RC+NC+DC+LC+"$"),OC=["material","materials","bones","map"],I0=class{constructor(t,n,i){let s=i||Le.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Le=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wC,"")}static parseTrackName(t){let n=UC.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);OC.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=I0;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kD=new Float32Array(1);var P0=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};function f_(e,t,n,i){let s=IC(i);switch(n){case t_:return e*t;case n_:return e*t/s.components*s.byteLength;case sd:return e*t/s.components*s.byteLength;case qa:return e*t*2/s.components*s.byteLength;case ad:return e*t*2/s.components*s.byteLength;case e_:return e*t*3/s.components*s.byteLength;case Zi:return e*t*4/s.components*s.byteLength;case rd:return e*t*4/s.components*s.byteLength;case Kc:case Qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case jc:case $c:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ld:case ud:return Math.max(e,16)*Math.max(t,8)/4;case od:case cd:return Math.max(e,8)*Math.max(t,8)/2;case hd:case fd:case pd:case md:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dd:case tu:case gd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _d:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Sd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Md:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Td:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ed:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ad:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Cd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Rd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Nd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Dd:case Ld:case Ud:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Od:case Id:return Math.ceil(e/4)*Math.ceil(t/4)*8;case eu:case Pd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function IC(e){switch(e){case ii:case K0:return{byteLength:1,components:1};case ll:case Q0:case Yi:return{byteLength:2,components:1};case nd:case id:return{byteLength:2,components:4};case Wi:case ed:case qi:return{byteLength:4,components:1};case j0:case $0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function k1(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function BC(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<p.length;d++){let g=p[u],S=p[d];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,p[u]=S)}p.length=u+1;for(let d=0,g=p.length;d<g;d++){let S=p[d];e.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var FC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zC=`#ifdef USE_ALPHAHASH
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
#endif`,HC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,GC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,XC=`#ifdef USE_AOMAP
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
#endif`,WC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qC=`#ifdef USE_BATCHING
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
#endif`,YC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,QC=`#ifdef USE_IRIDESCENCE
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
#endif`,jC=`#ifdef USE_BUMPMAP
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
#endif`,$C=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oR=`#define PI 3.141592653589793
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
} // validated`,lR=`vec3 transformedNormal = objectNormal;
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
#endif`,cR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dR="gl_FragColor = linearToOutputTexel( gl_FragColor );",pR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mR=`#ifdef USE_ENVMAP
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
#endif`,gR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_R=`#ifdef USE_ENVMAP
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
#endif`,vR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yR=`#ifdef USE_ENVMAP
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
#endif`,xR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,TR=`#ifdef USE_GRADIENTMAP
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
}`,ER=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CR=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,RR=`#ifdef USE_ENVMAP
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
#endif`,NR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,LR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OR=`PhysicalMaterial material;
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
#endif`,IR=`uniform sampler2D dfgLUT;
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
}`,PR=`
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
#endif`,BR=`#if defined( RE_IndirectDiffuse )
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
#endif`,FR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,HR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,GR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,XR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YR=`#if defined( USE_POINTS_UV )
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
#endif`,ZR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QR=`#if defined( USE_MORPHCOLORS )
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
#endif`,jR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$R=`#ifdef USE_MORPHTARGETS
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
#endif`,t3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r3=`#ifdef USE_NORMALMAP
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
#endif`,o3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M3=`float getShadowMask() {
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
}`,b3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T3=`#ifdef USE_SKINNING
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
#endif`,E3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A3=`#ifdef USE_SKINNING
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
#endif`,w3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D3=`#ifdef USE_TRANSMISSION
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
#endif`,L3=`#ifdef USE_TRANSMISSION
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
#endif`,U3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F3=`uniform sampler2D t2D;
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
}`,z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H3=`uniform float backgroundBlurriness;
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
}`,G3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k3=`#include <common>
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
}`,X3=`#if DEPTH_PACKING == 3200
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
}`,W3=`#define DISTANCE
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
}`,q3=`#define DISTANCE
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
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J3=`uniform float scale;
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
}`,K3=`uniform vec3 diffuse;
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
}`,Q3=`#include <common>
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
}`,j3=`uniform vec3 diffuse;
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
}`,$3=`#define LAMBERT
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
}`,t2=`#define LAMBERT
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
}`,e2=`#define MATCAP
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
}`,n2=`#define MATCAP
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
}`,i2=`#define NORMAL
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
}`,s2=`#define NORMAL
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
}`,a2=`#define PHONG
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
}`,r2=`#define PHONG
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
}`,o2=`#define STANDARD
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
}`,l2=`#define STANDARD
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
}`,c2=`#define TOON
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
}`,u2=`#define TOON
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
}`,h2=`uniform float size;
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
}`,f2=`uniform vec3 diffuse;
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
}`,d2=`#include <common>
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
}`,p2=`uniform vec3 color;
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
}`,m2=`uniform float rotation;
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
}`,g2=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:FC,alphahash_pars_fragment:zC,alphamap_fragment:HC,alphamap_pars_fragment:GC,alphatest_fragment:VC,alphatest_pars_fragment:kC,aomap_fragment:XC,aomap_pars_fragment:WC,batching_pars_vertex:qC,batching_vertex:YC,begin_vertex:ZC,beginnormal_vertex:JC,bsdfs:KC,iridescence_fragment:QC,bumpmap_pars_fragment:jC,clipping_planes_fragment:$C,clipping_planes_pars_fragment:tR,clipping_planes_pars_vertex:eR,clipping_planes_vertex:nR,color_fragment:iR,color_pars_fragment:sR,color_pars_vertex:aR,color_vertex:rR,common:oR,defaultnormal_vertex:lR,displacementmap_pars_vertex:cR,displacementmap_vertex:uR,emissivemap_fragment:hR,emissivemap_pars_fragment:fR,colorspace_fragment:dR,colorspace_pars_fragment:pR,envmap_fragment:mR,envmap_common_pars_fragment:gR,envmap_pars_fragment:_R,envmap_pars_vertex:vR,envmap_physical_pars_fragment:RR,envmap_vertex:yR,fog_vertex:xR,fog_pars_vertex:SR,fog_fragment:MR,fog_pars_fragment:bR,gradientmap_pars_fragment:TR,lightmap_pars_fragment:ER,lights_lambert_fragment:AR,lights_lambert_pars_fragment:wR,lights_pars_begin:CR,lights_toon_fragment:NR,lights_toon_pars_fragment:DR,lights_phong_fragment:LR,lights_phong_pars_fragment:UR,lights_physical_fragment:OR,lights_physical_pars_fragment:IR,lights_fragment_begin:PR,lights_fragment_maps:BR,lights_fragment_end:FR,lightprobes_pars_fragment:zR,logdepthbuf_fragment:HR,logdepthbuf_pars_fragment:GR,logdepthbuf_pars_vertex:VR,logdepthbuf_vertex:kR,map_fragment:XR,map_pars_fragment:WR,map_particle_fragment:qR,map_particle_pars_fragment:YR,metalnessmap_fragment:ZR,metalnessmap_pars_fragment:JR,morphinstance_vertex:KR,morphcolor_vertex:QR,morphnormal_vertex:jR,morphtarget_pars_vertex:$R,morphtarget_vertex:t3,normal_fragment_begin:e3,normal_fragment_maps:n3,normal_pars_fragment:i3,normal_pars_vertex:s3,normal_vertex:a3,normalmap_pars_fragment:r3,clearcoat_normal_fragment_begin:o3,clearcoat_normal_fragment_maps:l3,clearcoat_pars_fragment:c3,iridescence_pars_fragment:u3,opaque_fragment:h3,packing:f3,premultiplied_alpha_fragment:d3,project_vertex:p3,dithering_fragment:m3,dithering_pars_fragment:g3,roughnessmap_fragment:_3,roughnessmap_pars_fragment:v3,shadowmap_pars_fragment:y3,shadowmap_pars_vertex:x3,shadowmap_vertex:S3,shadowmask_pars_fragment:M3,skinbase_vertex:b3,skinning_pars_vertex:T3,skinning_vertex:E3,skinnormal_vertex:A3,specularmap_fragment:w3,specularmap_pars_fragment:C3,tonemapping_fragment:R3,tonemapping_pars_fragment:N3,transmission_fragment:D3,transmission_pars_fragment:L3,uv_pars_fragment:U3,uv_pars_vertex:O3,uv_vertex:I3,worldpos_vertex:P3,background_vert:B3,background_frag:F3,backgroundCube_vert:z3,backgroundCube_frag:H3,cube_vert:G3,cube_frag:V3,depth_vert:k3,depth_frag:X3,distance_vert:W3,distance_frag:q3,equirect_vert:Y3,equirect_frag:Z3,linedashed_vert:J3,linedashed_frag:K3,meshbasic_vert:Q3,meshbasic_frag:j3,meshlambert_vert:$3,meshlambert_frag:t2,meshmatcap_vert:e2,meshmatcap_frag:n2,meshnormal_vert:i2,meshnormal_frag:s2,meshphong_vert:a2,meshphong_frag:r2,meshphysical_vert:o2,meshphysical_frag:l2,meshtoon_vert:c2,meshtoon_frag:u2,points_vert:h2,points_frag:f2,shadow_vert:d2,shadow_frag:p2,sprite_vert:m2,sprite_frag:g2},Mt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},xs={basic:{uniforms:In([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:In([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:In([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:In([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:In([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:In([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:In([Mt.points,Mt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:In([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:In([Mt.common,Mt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:In([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:In([Mt.sprite,Mt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:In([Mt.common,Mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:In([Mt.lights,Mt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};xs.physical={uniforms:In([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Fd={r:0,b:0,g:0},_2=new Ue,X1=new Ht;X1.set(-1,0,0,0,1,0,0,0,1);function v2(e,t,n,i,s,a){let r=new Zt(0),o=s===!0?0:1,l,c,f=null,p=0,u=null;function d(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){let y=m.backgroundBlurriness>0;x=t.get(x,y)}return x}function g(m){let x=!1,y=d(m);y===null?_(r,o):y&&y.isColor&&(_(y,1),x=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(m,x){let y=d(x);y&&y.isCubeTexture?(c===void 0&&(c=new _n(new Ga(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:Ur(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_2.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(X1),c.material.toneMapped=ie.getTransfer(y.colorSpace)!==me,(f!==y||p!==y.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new _n(new Fc(2,2),new gs({name:"BackgroundMaterial",uniforms:Ur(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:Wa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ie.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=y,p=y.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,x){m.getRGB(Fd,c_(e)),n.buffers.color.setClear(Fd.r,Fd.g,Fd.b,x,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,x=1){r.set(m),o=x,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,_(r,o)},render:g,addToRenderList:S,dispose:h}}function y2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(D,I,k,R,H){let X=!1,G=p(D,R,k,I);a!==G&&(a=G,c(a.object)),X=d(D,R,k,H),X&&g(D,R,k,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,y(D,I,k,R),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function c(D){return e.bindVertexArray(D)}function f(D){return e.deleteVertexArray(D)}function p(D,I,k,R){let H=R.wireframe===!0,X=i[I.id];X===void 0&&(X={},i[I.id]=X);let G=D.isInstancedMesh===!0?D.id:0,it=X[G];it===void 0&&(it={},X[G]=it);let W=it[k.id];W===void 0&&(W={},it[k.id]=W);let $=W[H];return $===void 0&&($=u(l()),W[H]=$),$}function u(D){let I=[],k=[],R=[];for(let H=0;H<n;H++)I[H]=0,k[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:R,object:D,attributes:{},index:null}}function d(D,I,k,R){let H=a.attributes,X=I.attributes,G=0,it=k.getAttributes();for(let W in it)if(it[W].location>=0){let et=H[W],At=X[W];if(At===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;G++}return a.attributesNum!==G||a.index!==R}function g(D,I,k,R){let H={},X=I.attributes,G=0,it=k.getAttributes();for(let W in it)if(it[W].location>=0){let et=X[W];et===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let At={};At.attribute=et,et&&et.data&&(At.data=et.data),H[W]=At,G++}a.attributes=H,a.attributesNum=G,a.index=R}function S(){let D=a.newAttributes;for(let I=0,k=D.length;I<k;I++)D[I]=0}function _(D){h(D,0)}function h(D,I){let k=a.newAttributes,R=a.enabledAttributes,H=a.attributeDivisors;k[D]=1,R[D]===0&&(e.enableVertexAttribArray(D),R[D]=1),H[D]!==I&&(e.vertexAttribDivisor(D,I),H[D]=I)}function m(){let D=a.newAttributes,I=a.enabledAttributes;for(let k=0,R=I.length;k<R;k++)I[k]!==D[k]&&(e.disableVertexAttribArray(k),I[k]=0)}function x(D,I,k,R,H,X,G){G===!0?e.vertexAttribIPointer(D,I,k,H,X):e.vertexAttribPointer(D,I,k,R,H,X)}function y(D,I,k,R){S();let H=R.attributes,X=k.getAttributes(),G=I.defaultAttributeValues;for(let it in X){let W=X[it];if(W.location>=0){let $=H[it];if($===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let et=$.normalized,At=$.itemSize,It=t.get($);if(It===void 0)continue;let Z=It.buffer,ut=It.type,xt=It.bytesPerElement,nt=ut===e.INT||ut===e.UNSIGNED_INT||$.gpuType===ed;if($.isInterleavedBufferAttribute){let rt=$.data,Pt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,ue=$.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let q=0;q<W.locationSize;q++)h(W.location+q,rt.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let q=0;q<W.locationSize;q++)_(W.location+q);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let q=0;q<W.locationSize;q++)x(W.location+q,At/W.locationSize,ut,et,Pt*xt,(ue+At/W.locationSize*q)*xt,nt)}else{if($.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)h(W.location+rt,$.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<W.locationSize;rt++)_(W.location+rt);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let rt=0;rt<W.locationSize;rt++)x(W.location+rt,At/W.locationSize,ut,et,At*xt,At/W.locationSize*rt*xt,nt)}}else if(G!==void 0){let et=G[it];if(et!==void 0)switch(et.length){case 2:e.vertexAttrib2fv(W.location,et);break;case 3:e.vertexAttrib3fv(W.location,et);break;case 4:e.vertexAttrib4fv(W.location,et);break;default:e.vertexAttrib1fv(W.location,et)}}}}m()}function E(){U();for(let D in i){let I=i[D];for(let k in I){let R=I[k];for(let H in R){let X=R[H];for(let G in X)f(X[G].object),delete X[G];delete R[H]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;let I=i[D.id];for(let k in I){let R=I[k];for(let H in R){let X=R[H];for(let G in X)f(X[G].object),delete X[G];delete R[H]}}delete i[D.id]}function v(D){for(let I in i){let k=i[I];for(let R in k){let H=k[R];if(H[D.id]===void 0)continue;let X=H[D.id];for(let G in X)f(X[G].object),delete X[G];delete H[D.id]}}}function M(D){for(let I in i){let k=i[I],R=D.isInstancedMesh===!0?D.id:0,H=k[R];if(H!==void 0){for(let X in H){let G=H[X];for(let it in G)f(G[it].object),delete G[it];delete H[X]}delete k[R],Object.keys(k).length===0&&delete i[I]}}}function U(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:m}}function x2(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function S2(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==Zi&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ii&&v!==qi&&!M&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Bt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,maxSamples:E,samples:A}}function M2(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Xi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=f(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,S=p.clipIntersection,_=p.clipShadows,h=e.get(p);if(!s||g===null||g.length===0||a&&!_)a?f(null):c();else{let m=a?0:i,x=m*4,y=h.clippingState||null;l.value=y,y=f(g,u,x,d);for(let E=0;E!==x;++E)y[E]=n[E];h.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,u,d,g){let S=p!==null?p.length:0,_=null;if(S!==0){if(_=l.value,g!==!0||_===null){let h=d+S*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<h)&&(_=new Float32Array(h));for(let x=0,y=d;x!==S;++x,y+=4)r.copy(p[x]).applyMatrix4(m,o),r.normal.toArray(_,y),_[y+3]=r.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}var au=class extends vi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ga(5,5,5),a=new gs({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Rr});a.uniforms.tEquirect.value=n;let r=new _n(s,a),o=n.minFilter;return n.minFilter===Js&&(n.minFilter=Xn),new sl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},M1=256,b2=3,T2=20,W1=256,q1=16,E2=3,A2=new z,w2=new Zt,Hd=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sl(1,10,null),this._boxMesh=new _n(new Ga(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=A2}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(w2));let _=new sl(i,s,f);return _.position.copy(o),_.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=S,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(M1,_1(t))}_fromTexture(t,n){t.mapping===Dr||t.mapping===ol?this._setSize(t.image.length===0?M1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=b1(t,!1,!1),i=Math.log2(t)-b2;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=b1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Dr||t.mapping===ol?(this._cubemapMaterial===null&&(this._cubemapMaterial=E1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=T1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C2(),this._integrationMaterial=R2());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/q1);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-E2)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(W1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=N2());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};function b1(e,t,n){return new au(e,{minFilter:Js,generateMipmaps:t,type:Yi,colorSpace:Mc,depthBuffer:n})}function ru(e,t,n){return new gs({name:e,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:n,side:qn,blending:Rr,depthTest:!1,depthWrite:!1})}function C2(){return ru("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${W1}u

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
	`)}function R2(){return ru("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:q1}},`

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
	`)}function N2(){return ru("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T2}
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
	`)}function T1(){return ru("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function E1(){return ru("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function D2(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){let d=u.mapping;if(d===jf||d===$f)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new au(g.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===jf||d===$f,S=d===Dr||d===ol;if(g||S){let _=n.get(u),h=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Hd(e)),_=g?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{let m=u.image;return g&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new Hd(e)),_=g?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",f),_.texture):null}}}return u}function o(u,d){return d===jf?u.mapping=Dr:d===$f&&(u.mapping=ol),u}function l(u){let d=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let g=n.get(d);g!==void 0&&(n.delete(d),g.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function L2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&xc("WebGLRenderer: "+i+" extension not supported."),s}}}function U2(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let _ in g.attributes)t.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);let S=a.get(g);S&&(t.remove(S),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function f(g){let S=g.attributes;for(let _ in S)t.update(S[_],e.ARRAY_BUFFER)}function p(g){let S=g.index,_=g.attributes.position,h=0;if(_===void 0)return;let m=S!==null?S.array.length:_.array.length/3-1,x=_.count>=65535?Dc:Nc,y=new x(Math.ceil(m/3)*6,1),E=y.array;if(S!==null){let v=S.array;h=S.version;for(let M=0,U=0;M<m;M+=3){let C=v[M+0],D=v[M+1],I=v[M+2];E[U++]=C,E[U++]=D,E[U++]=D,E[U++]=I,E[U++]=I,E[U++]=C}}else{h=_.version;for(let v=0,M=0;v<m;v+=3){let U=v+0,C=v+1,D=v+2;E[M++]=U,E[M++]=C,E[M++]=C,E[M++]=D,E[M++]=D,E[M++]=U}}y.version=h;let A=a.get(g);A&&t.remove(A),a.set(g,y)}function u(g){let S=a.get(g);if(S){let _=g.index;_!==null&&S.version<_.version&&p(g)}else p(g);return a.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function O2(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,a,p*r,d),n.update(u,i,d))}function f(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,d);let S=0;for(let _=0;_<d;_++)S+=u[_];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function I2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:zt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function P2(e,t,n){let i=new WeakMap,s=new He;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let U=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),S===!0&&(x=3);let y=o.attributes.position.count*x,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*E*4*p),v=new Ac(A,y,E,p);v.type=qi,v.needsUpdate=!0;let M=x*4;for(let C=0;C<p;C++){let D=_[C],I=h[C],k=m[C],R=y*E*4*C;for(let H=0;H<D.count;H++){let X=H*M;d===!0&&(s.fromBufferAttribute(D,H),A[R+X+0]=s.x,A[R+X+1]=s.y,A[R+X+2]=s.z,A[R+X+3]=0),g===!0&&(s.fromBufferAttribute(I,H),A[R+X+4]=s.x,A[R+X+5]=s.y,A[R+X+6]=s.z,A[R+X+7]=0),S===!0&&(s.fromBufferAttribute(k,H),A[R+X+8]=s.x,A[R+X+9]=s.y,A[R+X+10]=s.z,A[R+X+11]=k.itemSize===4?s.w:1)}}u={count:p,texture:v,size:new se(y,E)},i.set(o,u),o.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function B2(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return u}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}var F2={[k0]:"LINEAR_TONE_MAPPING",[X0]:"REINHARD_TONE_MAPPING",[W0]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[Y0]:"AGX_TONE_MAPPING",[Z0]:"NEUTRAL_TONE_MAPPING",[q0]:"CUSTOM_TONE_MAPPING"};function z2(e,t,n,i,s,a){let r=new vi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ni;f.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Je([0,2,0,0,2,0],2));let p=new Bf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _n(f,p),d=new Kf(-1,1,1,-1,0,1),g=null,S=null,_=!1,h,m=null,x=[],y=!1;this.setSize=function(E,A){r.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let v=0;v<x.length;v++){let M=x[v];M.setSize&&M.setSize(E,A)}},this.setEffects=function(E){x=E,y=x.length>0&&x[0].isRenderPass===!0;let A=r.width,v=r.height;x.length>0&&o===null&&(o=new vi(A,v,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),l=new vi(A,v,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&x.some(U=>U.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&c===null&&(c=new Zs(A,v),a===!0&&(c.format=Ks,c.type=Lr)),r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let U=0;U<x.length;U++){let C=x[U];C.setSize&&C.setSize(A,v),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,A){if(_||E.toneMapping===vs&&x.length===0)return!1;if(m=A,A!==null){let v=A.width,M=A.height;(r.width!==v||r.height!==M)&&this.setSize(v,M)}return y===!1&&E.setRenderTarget(r),h=E.toneMapping,E.toneMapping=vs,!0},this.hasRenderPass=function(){return y},this.end=function(E,A){E.toneMapping=h,_=!0;let v=r,M=o;for(let U=0;U<x.length;U++){let C=x[U];C.enabled!==!1&&(C.render(E,M,v,A),C.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(g!==E.outputColorSpace||S!==E.toneMapping){g=E.outputColorSpace,S=E.toneMapping,p.defines={},ie.getTransfer(g)===me&&(p.defines.SRGB_TRANSFER="");let U=F2[S];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(m),E.render(u,d),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var Y1=new Wn,Z1=new Zs(1,1),J1=new Pc(1),K1=new Ac,Q1=new Uf,j1=new Oc,A1=[],w1=[],C1=new Float32Array(16),R1=new Float32Array(9),N1=new Float32Array(4);function ul(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=A1[s];if(a===void 0&&(a=new Float32Array(s),A1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function rn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function on(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Vd(e,t){let n=w1[t];n===void 0&&(n=new Int32Array(t),w1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function H2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function G2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2fv(this.addr,t),on(n,t)}}function V2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rn(n,t))return;e.uniform3fv(this.addr,t),on(n,t)}}function k2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4fv(this.addr,t),on(n,t)}}function X2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;N1.set(i),e.uniformMatrix2fv(this.addr,!1,N1),on(n,i)}}function W2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;R1.set(i),e.uniformMatrix3fv(this.addr,!1,R1),on(n,i)}}function q2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;C1.set(i),e.uniformMatrix4fv(this.addr,!1,C1),on(n,i)}}function Y2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Z2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2iv(this.addr,t),on(n,t)}}function J2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3iv(this.addr,t),on(n,t)}}function K2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4iv(this.addr,t),on(n,t)}}function Q2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function j2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2uiv(this.addr,t),on(n,t)}}function $2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3uiv(this.addr,t),on(n,t)}}function tN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4uiv(this.addr,t),on(n,t)}}function kd(e){return e.version===0&&(e.compareFunction=a_,e.needsUpdate=!0),e}function eN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=kd(Z1):a=Y1,n.setTexture2D(t||a,s)}function nN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Q1,s)}function iN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=kd(J1):a=j1,n.setTextureCube(t||a,s)}function sN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||K1,s)}function aN(e){switch(e){case 5126:return H2;case 35664:return G2;case 35665:return V2;case 35666:return k2;case 35674:return X2;case 35675:return W2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return Z2;case 35668:case 35672:return J2;case 35669:case 35673:return K2;case 5125:return Q2;case 36294:return j2;case 36295:return $2;case 36296:return tN;case 35678:case 36198:case 36298:case 36306:case 35682:return eN;case 35679:case 36299:case 36307:return nN;case 35680:case 36300:case 36308:case 36293:return iN;case 36289:case 36303:case 36311:case 36292:return sN}}function rN(e,t){e.uniform1fv(this.addr,t)}function oN(e,t){let n=ul(t,this.size,2);e.uniform2fv(this.addr,n)}function lN(e,t){let n=ul(t,this.size,3);e.uniform3fv(this.addr,n)}function cN(e,t){let n=ul(t,this.size,4);e.uniform4fv(this.addr,n)}function uN(e,t){let n=ul(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hN(e,t){let n=ul(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fN(e,t){let n=ul(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dN(e,t){e.uniform1iv(this.addr,t)}function pN(e,t){e.uniform2iv(this.addr,t)}function mN(e,t){e.uniform3iv(this.addr,t)}function gN(e,t){e.uniform4iv(this.addr,t)}function _N(e,t){e.uniform1uiv(this.addr,t)}function vN(e,t){e.uniform2uiv(this.addr,t)}function yN(e,t){e.uniform3uiv(this.addr,t)}function xN(e,t){e.uniform4uiv(this.addr,t)}function SN(e,t,n){let i=this.cache,s=t.length,a=Vd(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=kd(Z1):r=Y1;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function MN(e,t,n){let i=this.cache,s=t.length,a=Vd(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||Q1,a[r])}function bN(e,t,n){let i=this.cache,s=t.length,a=Vd(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=kd(J1):r=j1;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function TN(e,t,n){let i=this.cache,s=t.length,a=Vd(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||K1,a[r])}function EN(e){switch(e){case 5126:return rN;case 35664:return oN;case 35665:return lN;case 35666:return cN;case 35674:return uN;case 35675:return hN;case 35676:return fN;case 5124:case 35670:return dN;case 35667:case 35671:return pN;case 35668:case 35672:return mN;case 35669:case 35673:return gN;case 5125:return _N;case 36294:return vN;case 36295:return yN;case 36296:return xN;case 35678:case 36198:case 36298:case 36306:case 35682:return SN;case 35679:case 36299:case 36307:return MN;case 35680:case 36300:case 36308:case 36293:return bN;case 36289:case 36303:case 36311:case 36292:return TN}}var m_=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=aN(n.type)}},g_=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=EN(n.type)}},__=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},d_=/(\w+)(\])?(\[|\.)?/g;function D1(e,t){e.seq.push(t),e.map[t.id]=t}function AN(e,t,n){let i=e.name,s=i.length;for(d_.lastIndex=0;;){let a=d_.exec(i),r=d_.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){D1(n,c===void 0?new m_(o,e,t):new g_(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new __(o),D1(n,p)),n=p}}}var cl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);AN(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function L1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var wN=37297,CN=0;function RN(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var U1=new Ht;function NN(e){ie._getMatrix(U1,ie.workingColorSpace,e);let t=`mat3( ${U1.elements.map(n=>n.toFixed(4))} )`;switch(ie.getTransfer(e)){case bc:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function O1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+RN(e.getShaderSource(t),o)}else return a}function DN(e,t){let n=NN(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var LN={[k0]:"Linear",[X0]:"Reinhard",[W0]:"Cineon",[Zc]:"ACESFilmic",[Y0]:"AgX",[Z0]:"Neutral",[q0]:"Custom"};function UN(e,t){let n=LN[t];return n===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var zd=new z;function ON(){ie.getLuminanceCoefficients(zd);let e=zd.x.toFixed(4),t=zd.y.toFixed(4),n=zd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IN(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(su).join(`
`)}function PN(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function BN(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function su(e){return e!==""}function I1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function P1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var FN=/^[ \t]*#include +<([\w\d./]+)>/gm;function v_(e){return e.replace(FN,zN)}function zN(e,t){let n=Kt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return v_(n)}var HN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function B1(e){return e.replace(HN,GN)}function GN(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function F1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var VN={[qc]:"SHADOWMAP_TYPE_PCF",[al]:"SHADOWMAP_TYPE_VSM"};function kN(e){return VN[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XN={[ol]:"ENVMAP_MODE_REFRACTION"};function WN(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":XN[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qN={[V0]:"ENVMAP_BLENDING_MULTIPLY",[e1]:"ENVMAP_BLENDING_MIX",[n1]:"ENVMAP_BLENDING_ADD"};function YN(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":qN[e.combine]||"ENVMAP_BLENDING_NONE"}function ZN(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=kN(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=WN(n),p=YN(n),u=IN(n),d=PN(a),g=s.createProgram(),S,_,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(su).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(su).join(`
`),_.length>0&&(_+=`
`)):(S=[F1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(su).join(`
`),_=[F1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vs?"#define TONE_MAPPING":"",n.toneMapping!==vs?Kt.tonemapping_pars_fragment:"",n.toneMapping!==vs?UN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,DN("linearToOutputTexel",n.outputColorSpace),ON(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(su).join(`
`)),r=v_(r),r=I1(r,n),r=P1(r,n),o=v_(o),o=I1(o,n),o=P1(o,n),r=B1(r),o=B1(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",n.glslVersion===r_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===r_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let m=h+S+r,x=h+_+o,y=L1(s,s.VERTEX_SHADER,m),E=L1(s,s.FRAGMENT_SHADER,x);s.attachShader(g,y),s.attachShader(g,E),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(C){if(e.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(E)||"",R=D.trim(),H=I.trim(),X=k.trim(),G=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,g,y,E);else{let W=O1(s,y,"vertex"),$=O1(s,E,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+W+`
`+$)}else R!==""?Bt("WebGLProgram: Program Info Log:",R):(H===""||X==="")&&(it=!1);it&&(C.diagnostics={runnable:G,programLog:R,vertexShader:{log:H,prefix:S},fragmentShader:{log:X,prefix:_}})}s.deleteShader(y),s.deleteShader(E),v=new cl(s,g),M=BN(s,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,wN)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=CN++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var JN=0,y_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new x_(t),n.set(t,i)),i}},x_=class{constructor(t){this.id=JN++,this.code=t,this.usedTimes=0}};function KN(e){return e===qa||e===tu||e===eu}function QN(e,t,n,i,s,a){let r=new wc,o=new y_,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,U,C,D,I){let k=C.fog,R=D.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||H,X),it=u[v.type],W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&Bt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=$!==void 0?$.length:0,At=0;R.morphAttributes.position!==void 0&&(At=1),R.morphAttributes.normal!==void 0&&(At=2),R.morphAttributes.color!==void 0&&(At=3);let It,Z,ut,xt;if(it){let St=xs[it];It=St.vertexShader,Z=St.fragmentShader}else{It=v.vertexShader,Z=v.fragmentShader;let St=o.getVertexShaderStage(v),ge=o.getFragmentShaderStage(v);o.update(v,St,ge),ut=St.id,xt=ge.id}let nt=e.getRenderTarget(),rt=e.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,ue=D.isBatchedMesh===!0,q=!!v.map,vt=!!v.matcap,Xt=!!G,Ut=Xt&&G.isPMREMTexture===!0,Me=!!v.aoMap,Ie=!!v.lightMap,ln=!!v.bumpMap&&v.wireframe===!1,De=!!v.normalMap,ot=!!v.displacementMap,oe=!!v.emissiveMap,Pn=!!v.metalnessMap,Zn=!!v.roughnessMap,xi=v.anisotropy>0,O=v.clearcoat>0,Si=v.diffuseRoughness>0,Pe=v.dispersion>0,Be=v.retroreflectivity>0,yt=v.iridescence>0,en=v.sheen>0,Ot=v.transmission>0,Vt=xi&&!!v.anisotropyMap,w=O&&!!v.clearcoatMap,b=O&&!!v.clearcoatNormalMap,B=O&&!!v.clearcoatRoughnessMap,st=Si&&!!v.diffuseRoughnessMap,tt=yt&&!!v.iridescenceMap,ht=yt&&!!v.iridescenceThicknessMap,gt=en&&!!v.sheenColorMap,J=en&&!!v.sheenRoughnessMap,K=!!v.specularMap,dt=!!v.specularColorMap,N=!!v.specularIntensityMap,Q=Ot&&!!v.transmissionMap,Y=Ot&&!!v.thicknessMap,pt=!!v.gradientMap,lt=!!v.alphaMap,ft=v.alphaTest>0,Dt=!!v.alphaHash,Jt=!!v.extensions,at=vs;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(at=e.toneMapping);let Lt=Ut?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Yt={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:It,fragmentShader:Z,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:xt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:ue,batchingColor:ue&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,outputColorSpace:nt===null?e.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:q,matcap:vt,envMap:Xt,envMapMode:Xt&&G.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?Lt.length-1:null,envMapSize:Ut?Lt[0].width:null,aoMap:Me,lightMap:Ie,bumpMap:ln,normalMap:De,displacementMap:ot,emissiveMap:oe,normalMapObjectSpace:De&&v.normalMapType===a1,normalMapTangentSpace:De&&v.normalMapType===Bd,packedNormalMap:De&&v.normalMapType===Bd&&KN(v.normalMap.format),metalnessMap:Pn,roughnessMap:Zn,anisotropy:xi,anisotropyMap:Vt,clearcoat:O,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Si,diffuseRoughnessMap:st,dispersion:Pe,retroreflection:Be,iridescence:yt,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:en,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:K,specularColorMap:dt,specularIntensityMap:N,transmission:Ot,transmissionMap:Q,thicknessMap:Y,gradientMap:pt,opaque:v.transparent===!1&&v.blending===rl&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:ft,alphaHash:Dt,combine:v.combine,mapUv:q&&d(v.map.channel),aoMapUv:Me&&d(v.aoMap.channel),lightMapUv:Ie&&d(v.lightMap.channel),bumpMapUv:ln&&d(v.bumpMap.channel),normalMapUv:De&&d(v.normalMap.channel),displacementMapUv:ot&&d(v.displacementMap.channel),emissiveMapUv:oe&&d(v.emissiveMap.channel),metalnessMapUv:Pn&&d(v.metalnessMap.channel),roughnessMapUv:Zn&&d(v.roughnessMap.channel),anisotropyMapUv:Vt&&d(v.anisotropyMap.channel),clearcoatMapUv:w&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:dt&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:Q&&d(v.transmissionMap.channel),thicknessMapUv:Y&&d(v.thicknessMap.channel),alphaMapUv:lt&&d(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(De||xi),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(q||lt),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&De===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:At,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(St=>St.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:q&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:oe&&v.emissiveMap.isVideoTexture===!0&&ie.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_s,flipSided:v.side===qn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Jt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&v.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function S(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)M.push(U),M.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(_(M,v),h(M,v),M.push(e.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function _(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function h(v,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){let M=u[v.type],U;if(M){let C=xs[M];U=y1.clone(C.uniforms)}else U=v.uniforms;return U}function x(v,M){let U=f.get(M);return U!==void 0?++U.usedTimes:(U=new ZN(e,M,v,s),c.push(U),f.set(M,U)),U}function y(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:m,acquireProgram:x,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:A}}function jN(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function $N(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function z1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function H1(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,S,_,h){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:g,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:_,group:h},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=g,m.materialVariant=r(u),m.groupOrder=S,m.renderOrder=u.renderOrder,m.z=_,m.group=h),t++,m}function l(u,d,g,S,_,h,m){m.reversedDepth===!0&&(_=-_);let x=o(u,d,g,S,_,h);g.transmission>0?i.push(x):g.transparent===!0?s.push(x):n.push(x)}function c(u,d,g,S,_,h){let m=o(u,d,g,S,_,h);g.transmission>0?i.unshift(m):g.transparent===!0?s.unshift(m):n.unshift(m)}function f(u,d){n.length>1&&n.sort(u||$N),i.length>1&&i.sort(d||z1),s.length>1&&s.sort(d||z1)}function p(){for(let u=t,d=e.length;u<d;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function tD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new H1,e.set(i,[r])):s>=a.length?(r=new H1,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function eD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Zt};break;case"SpotLight":n={position:new z,direction:new z,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":n={color:new Zt,position:new z,halfWidth:new z,halfHeight:new z};break}return e[t.id]=n,n}}}function nD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var iD=0;function sD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function aD(e){let t=new eD,n=nD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,a=new Ue,r=new Ue;function o(c){let f=0,p=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,g=0,S=0,_=0,h=0,m=0,x=0,y=0,E=0,A=0,v=0,M=0,U=0,C=0;c.sort(sD);for(let I=0,k=c.length;I<k;I++){let R=c[I],H=R.color,X=R.intensity,G=R.distance,it=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===qa?it=R.shadow.map.texture:it=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=H.r*X,p+=H.g*X,u+=H.b*X;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],X);C++}else if(R.isSunLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,et=n.get(R);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=it;let At=$.getViewportCount();for(let It=0;It<At;It++)i.sunShadowMatrix[S+It]=$.getMatrix(It),i.sunShadowCascade[S+It]=$._cascadeData[It];S+=At,g++}i.sun[d]=W,d++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,et=n.get(R);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,i.directionalShadow[_]=et,i.directionalShadowMap[_]=it,i.directionalShadowMatrix[_]=R.shadow.matrix,E++}i.directional[_]=W,_++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(H).multiplyScalar(X),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[m]=W;let $=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,$.updateMatrices(R),R.castShadow&&U++),i.spotLightMatrix[m]=$.matrix,R.castShadow){let et=n.get(R);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,i.spotShadow[m]=et,i.spotShadowMap[m]=it,v++}m++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(H).multiplyScalar(X),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[x]=W,x++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let $=R.shadow,et=n.get(R);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,et.shadowCameraNear=$.camera.near,et.shadowCameraFar=$.camera.far,i.pointShadow[h]=et,i.pointShadowMap[h]=it,i.pointShadowMatrix[h]=R.shadow.matrix,A++}i.point[h]=W,h++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(X),W.groundColor.copy(R.groundColor).multiplyScalar(X),i.hemi[y]=W,y++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let D=i.hash;(D.sunLength!==d||D.directionalLength!==_||D.pointLength!==h||D.spotLength!==m||D.rectAreaLength!==x||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==A||D.numSpotShadows!==v||D.numSpotMaps!==M||D.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=_,i.spot.length=m,i.rectArea.length=x,i.point.length=h,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-U,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=C,D.sunLength=d,D.directionalLength=_,D.pointLength=h,D.spotLength=m,D.rectAreaLength=x,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=A,D.numSpotShadows=v,D.numSpotMaps=M,D.numLightProbes=C,i.version=iD++)}function l(c,f){let p=0,u=0,d=0,g=0,S=0,_=0,h=f.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let y=c[m];if(y.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(h),p++}else if(y.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),u++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),g++}else if(y.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),r.identity(),a.copy(y.matrixWorld),a.premultiply(h),r.extractRotation(a),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),S++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),d++}else if(y.isHemisphereLight){let E=i.hemi[_];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(h),_++}}}return{setup:o,setupView:l,state:i}}function G1(e){let t=new aD(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function rD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new G1(e),t.set(s,[o])):a>=r.length?(o=new G1(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var oD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lD=`uniform sampler2D shadow_pass;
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
}`,cD=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],uD=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],V1=new Ue,iu=new z,p_=new z;function hD(e,t,n){let i=new Ha,s=new se,a=new se,r=new He,o=new Ff,l=new zf,c={},f=n.maxTextureSize,p={[Wa]:qn,[qn]:Wa,[_s]:_s},u=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:oD,fragmentShader:lD}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ni;g.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new _n(g,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qc;let h=this.type;this.render=function(A,v,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===Pb&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qc);let U=e.getRenderTarget(),C=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),I=e.state;I.setBlending(Rr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let k=h!==this.type;k&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=A.length;R<H;R++){let X=A[R],G=X.shadow;if(G===void 0){Bt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),a.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/it.x),s.x=a.x*it.x,G.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/it.y),s.y=a.y*it.y,G.mapSize.y=a.y));let W=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===al){if(X.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new vi(s.x,s.y,{format:qa,type:Yi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Zs(s.x,s.y,qi),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Ws,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn}else X.isPointLight?(G.map=new au(s.x),G.map.depthTexture=new Pc(s.x,Wi)):(G.map=new vi(s.x,s.y),G.map.depthTexture=new Zs(s.x,s.y,Wi)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Ws,this.type===qc?(G.map.depthTexture.compareFunction=W?s_:i_,G.map.depthTexture.minFilter=Xn,G.map.depthTexture.magFilter=Xn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,M);let et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let At=0;At<$;At++){let It=G.getCamera(At);if(X.isPointLight){let Z=G.camera,ut=G.matrix,xt=X.distance||Z.far;xt!==Z.far&&(Z.far=xt,Z.updateProjectionMatrix()),iu.setFromMatrixPosition(X.matrixWorld),Z.position.copy(iu),p_.copy(Z.position),p_.add(cD[At]),Z.up.copy(uD[At]),Z.lookAt(p_),Z.updateMatrixWorld(),ut.makeTranslation(-iu.x,-iu.y,-iu.z),V1.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(V1,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,At),e.clear();else{At===0&&(e.setRenderTarget(G.map),e.clear());let Z=G.getViewport(At);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),I.viewport(r)}i=G.getFrustum(At),y(v,M,It,X,et,this.type)}G.isPointLightShadow!==!0&&this.type===al&&m(G,M),G.needsUpdate=!1}h=this.type,_.needsUpdate=!1,e.setRenderTarget(U,C,D)};function m(A,v){let M=t.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new vi(s.x,s.y,{format:qa,type:Yi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,M,u,S,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,M,d,S,null)}function x(A,v,M,U){let C=null,D=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)C=D;else if(C=M.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=C.uuid,k=v.uuid,R=c[I];R===void 0&&(R={},c[I]=R);let H=R[k];H===void 0&&(H=C.clone(),R[k]=H,v.addEventListener("dispose",E)),C=H}if(C.visible=v.visible,C.wireframe=v.wireframe,U===al?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=e.properties.get(C);I.light=M}return C}function y(A,v,M,U,C,D){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===al)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let R=t.update(A),H=A.material;if(Array.isArray(H)){let X=R.groups;for(let G=0,it=X.length;G<it;G++){let W=X[G],$=H[W.materialIndex];if($&&$.visible){let et=x(A,$,U,D);A.onBeforeShadow(e,A,v,M,R,et,W),e.renderBufferDirect(M,null,R,et,A,W),A.onAfterShadow(e,A,v,M,R,et,W)}}}else if(H.visible){let X=x(A,H,U,D);A.onBeforeShadow(e,A,v,M,R,X,null),e.renderBufferDirect(M,null,R,X,A,null),A.onAfterShadow(e,A,v,M,R,X,null)}}let k=A.children;for(let R=0,H=k.length;R<H;R++)y(k[R],v,M,U,C,D)}function E(A){A.target.removeEventListener("dispose",E);for(let M in c){let U=c[M],C=A.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function fD(e,t){function n(){let N=!1,Q=new He,Y=null,pt=new He(0,0,0,0);return{setMask:function(lt){Y!==lt&&!N&&(e.colorMask(lt,lt,lt,lt),Y=lt)},setLocked:function(lt){N=lt},setClear:function(lt,ft,Dt,Jt,at){at===!0&&(lt*=Jt,ft*=Jt,Dt*=Jt),Q.set(lt,ft,Dt,Jt),pt.equals(Q)===!1&&(e.clearColor(lt,ft,Dt,Jt),pt.copy(Q))},reset:function(){N=!1,Y=null,pt.set(-1,0,0,0)}}}function i(){let N=!1,Q=!1,Y=null,pt=null,lt=null;return{setReversed:function(ft){if(Q!==ft){let Dt=t.get("EXT_clip_control");ft?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Q=ft;let Jt=lt;lt=null,this.setClear(Jt)}},getReversed:function(){return Q},setTest:function(ft){ft?rt(e.DEPTH_TEST):Pt(e.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!N&&(e.depthMask(ft),Y=ft)},setFunc:function(ft){if(Q&&(ft=g1[ft]),pt!==ft){switch(ft){case Sf:e.depthFunc(e.NEVER);break;case Mf:e.depthFunc(e.ALWAYS);break;case bf:e.depthFunc(e.LESS);break;case Zo:e.depthFunc(e.LEQUAL);break;case Tf:e.depthFunc(e.EQUAL);break;case Ef:e.depthFunc(e.GEQUAL);break;case Af:e.depthFunc(e.GREATER);break;case wf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pt=ft}},setLocked:function(ft){N=ft},setClear:function(ft){lt!==ft&&(lt=ft,Q&&(ft=1-ft),e.clearDepth(ft))},reset:function(){N=!1,Y=null,pt=null,lt=null,Q=!1}}}function s(){let N=!1,Q=null,Y=null,pt=null,lt=null,ft=null,Dt=null,Jt=null,at=null;return{setTest:function(Lt){N||(Lt?rt(e.STENCIL_TEST):Pt(e.STENCIL_TEST))},setMask:function(Lt){Q!==Lt&&!N&&(e.stencilMask(Lt),Q=Lt)},setFunc:function(Lt,Yt,St){(Y!==Lt||pt!==Yt||lt!==St)&&(e.stencilFunc(Lt,Yt,St),Y=Lt,pt=Yt,lt=St)},setOp:function(Lt,Yt,St){(ft!==Lt||Dt!==Yt||Jt!==St)&&(e.stencilOp(Lt,Yt,St),ft=Lt,Dt=Yt,Jt=St)},setLocked:function(Lt){N=Lt},setClear:function(Lt){at!==Lt&&(e.clearStencil(Lt),at=Lt)},reset:function(){N=!1,Q=null,Y=null,pt=null,lt=null,ft=null,Dt=null,Jt=null,at=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},u={},d=new WeakMap,g=[],S=null,_=!1,h=null,m=null,x=null,y=null,E=null,A=null,v=null,M=new Zt(0,0,0),U=0,C=!1,D=null,I=null,k=null,R=null,H=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=it>=2);let $=null,et={},At=e.getParameter(e.SCISSOR_BOX),It=e.getParameter(e.VIEWPORT),Z=new He().fromArray(At),ut=new He().fromArray(It);function xt(N,Q,Y,pt){let lt=new Uint8Array(4),ft=e.createTexture();e.bindTexture(N,ft),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<Y;Dt++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(Q,0,e.RGBA,1,1,pt,0,e.RGBA,e.UNSIGNED_BYTE,lt):e.texImage2D(Q+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,lt);return ft}let nt={};nt[e.TEXTURE_2D]=xt(e.TEXTURE_2D,e.TEXTURE_2D,1),nt[e.TEXTURE_CUBE_MAP]=xt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[e.TEXTURE_2D_ARRAY]=xt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),nt[e.TEXTURE_3D]=xt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(e.DEPTH_TEST),r.setFunc(Zo),ln(!1),De(B0),rt(e.CULL_FACE),Me(Rr);function rt(N){f[N]!==!0&&(e.enable(N),f[N]=!0)}function Pt(N){f[N]!==!1&&(e.disable(N),f[N]=!1)}function ue(N,Q){return u[N]!==Q?(e.bindFramebuffer(N,Q),u[N]=Q,N===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=Q),N===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=Q),!0):!1}function q(N,Q){let Y=g,pt=!1;if(N){Y=d.get(Q),Y===void 0&&(Y=[],d.set(Q,Y));let lt=N.textures;if(Y.length!==lt.length||Y[0]!==e.COLOR_ATTACHMENT0){for(let ft=0,Dt=lt.length;ft<Dt;ft++)Y[ft]=e.COLOR_ATTACHMENT0+ft;Y.length=lt.length,pt=!0}}else Y[0]!==e.BACK&&(Y[0]=e.BACK,pt=!0);pt&&e.drawBuffers(Y)}function vt(N){return S!==N?(e.useProgram(N),S=N,!0):!1}let Xt={[Nr]:e.FUNC_ADD,[Fb]:e.FUNC_SUBTRACT,[zb]:e.FUNC_REVERSE_SUBTRACT};Xt[Hb]=e.MIN,Xt[Gb]=e.MAX;let Ut={[Vb]:e.ZERO,[kb]:e.ONE,[Xb]:e.SRC_COLOR,[H0]:e.SRC_ALPHA,[Kb]:e.SRC_ALPHA_SATURATE,[Zb]:e.DST_COLOR,[qb]:e.DST_ALPHA,[Wb]:e.ONE_MINUS_SRC_COLOR,[G0]:e.ONE_MINUS_SRC_ALPHA,[Jb]:e.ONE_MINUS_DST_COLOR,[Yb]:e.ONE_MINUS_DST_ALPHA,[Qb]:e.CONSTANT_COLOR,[jb]:e.ONE_MINUS_CONSTANT_COLOR,[$b]:e.CONSTANT_ALPHA,[t1]:e.ONE_MINUS_CONSTANT_ALPHA};function Me(N,Q,Y,pt,lt,ft,Dt,Jt,at,Lt){if(N===Rr){_===!0&&(Pt(e.BLEND),_=!1);return}if(_===!1&&(rt(e.BLEND),_=!0),N!==Bb){if(N!==h||Lt!==C){if((m!==Nr||E!==Nr)&&(e.blendEquation(e.FUNC_ADD),m=Nr,E=Nr),Lt)switch(N){case rl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yc:e.blendFunc(e.ONE,e.ONE);break;case F0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case z0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:zt("WebGLState: Invalid blending: ",N);break}else switch(N){case rl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case F0:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",N);break}x=null,y=null,A=null,v=null,M.set(0,0,0),U=0,h=N,C=Lt}return}lt=lt||Q,ft=ft||Y,Dt=Dt||pt,(Q!==m||lt!==E)&&(e.blendEquationSeparate(Xt[Q],Xt[lt]),m=Q,E=lt),(Y!==x||pt!==y||ft!==A||Dt!==v)&&(e.blendFuncSeparate(Ut[Y],Ut[pt],Ut[ft],Ut[Dt]),x=Y,y=pt,A=ft,v=Dt),(Jt.equals(M)===!1||at!==U)&&(e.blendColor(Jt.r,Jt.g,Jt.b,at),M.copy(Jt),U=at),h=N,C=!1}function Ie(N,Q){N.side===_s?Pt(e.CULL_FACE):rt(e.CULL_FACE);let Y=N.side===qn;Q&&(Y=!Y),ln(Y),N.blending===rl&&N.transparent===!1?Me(Rr):Me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let pt=N.stencilWrite;o.setTest(pt),pt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(e.SAMPLE_ALPHA_TO_COVERAGE):Pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ln(N){D!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),D=N)}function De(N){N!==Ob?(rt(e.CULL_FACE),N!==I&&(N===B0?e.cullFace(e.BACK):N===Ib?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Pt(e.CULL_FACE),I=N}function ot(N){N!==k&&(G&&e.lineWidth(N),k=N)}function oe(N,Q,Y){N?(rt(e.POLYGON_OFFSET_FILL),(R!==Q||H!==Y)&&(R=Q,H=Y,r.getReversed()&&(Q=-Q,Y=-Y),e.polygonOffset(Q,Y))):Pt(e.POLYGON_OFFSET_FILL)}function Pn(N){N?rt(e.SCISSOR_TEST):Pt(e.SCISSOR_TEST)}function Zn(N){N===void 0&&(N=e.TEXTURE0+X-1),$!==N&&(e.activeTexture(N),$=N)}function xi(N,Q,Y){Y===void 0&&($===null?Y=e.TEXTURE0+X-1:Y=$);let pt=et[Y];pt===void 0&&(pt={type:void 0,texture:void 0},et[Y]=pt),(pt.type!==N||pt.texture!==Q)&&($!==Y&&(e.activeTexture(Y),$=Y),e.bindTexture(N,Q||nt[N]),pt.type=N,pt.texture=Q)}function O(){let N=et[$];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Si(){try{e.compressedTexImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function Pe(){try{e.compressedTexImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function Be(){try{e.texSubImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function yt(){try{e.texSubImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function en(){try{e.compressedTexSubImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function Ot(){try{e.compressedTexSubImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function Vt(){try{e.texStorage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function w(){try{e.texStorage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function b(){try{e.texImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function B(){try{e.texImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function st(N){return p[N]!==void 0?p[N]:e.getParameter(N)}function tt(N,Q){p[N]!==Q&&(e.pixelStorei(N,Q),p[N]=Q)}function ht(N){Z.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function gt(N){ut.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),ut.copy(N))}function J(N,Q){let Y=c.get(Q);Y===void 0&&(Y=new WeakMap,c.set(Q,Y));let pt=Y.get(N);pt===void 0&&(pt=e.getUniformBlockIndex(Q,N.name),e.uniformBlockBinding(Q,pt,pt),Y.set(N,pt))}function K(N,Q,Y){let lt=c.get(Q).get(N);l[lt]!==Y&&(e.bindBufferBase(e.UNIFORM_BUFFER,lt,Y),l[lt]=Y)}function dt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},$=null,et={},u={},l={},d=new WeakMap,g=[],S=null,_=!1,h=null,m=null,x=null,y=null,E=null,A=null,v=null,M=new Zt(0,0,0),U=0,C=!1,D=null,I=null,k=null,R=null,H=null,Z.set(0,0,e.canvas.width,e.canvas.height),ut.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:rt,disable:Pt,bindFramebuffer:ue,drawBuffers:q,useProgram:vt,setBlending:Me,setMaterial:Ie,setFlipSided:ln,setCullFace:De,setLineWidth:ot,setPolygonOffset:oe,setScissorTest:Pn,activeTexture:Zn,bindTexture:xi,unbindTexture:O,compressedTexImage2D:Si,compressedTexImage3D:Pe,texImage2D:b,texImage3D:B,pixelStorei:tt,getParameter:st,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Vt,texStorage3D:w,texSubImage2D:Be,texSubImage3D:yt,compressedTexSubImage2D:en,compressedTexSubImage3D:Ot,scissor:ht,viewport:gt,reset:dt}}function dD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,f=new WeakMap,p=new Set,u,d=new WeakMap,g=new Set,S=new FinalizationRegistry(w=>g.delete(w)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(w,b){return _?new OffscreenCanvas(w,b):Tc("canvas")}function m(w,b,B){let st=1,tt=Vt(w);if((tt.width>B||tt.height>B)&&(st=B/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ht=Math.floor(st*tt.width),gt=Math.floor(st*tt.height);u===void 0&&(u=h(ht,gt));let J=b?h(ht,gt):u;return J.width=ht,J.height=gt,J.getContext("2d").drawImage(w,0,0,ht,gt),Bt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+gt+")."),J}else return"data"in w&&Bt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function x(w){return w.generateMipmaps}function y(w){e.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,b,B,st,tt,ht=!1){if(w!==null){if(e[w]!==void 0)return e[w];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===e.RED&&(B===e.FLOAT&&(J=e.R32F),B===e.HALF_FLOAT&&(J=e.R16F),B===e.UNSIGNED_BYTE&&(J=e.R8),B===e.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),B===e.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),b===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.R8UI),B===e.UNSIGNED_SHORT&&(J=e.R16UI),B===e.UNSIGNED_INT&&(J=e.R32UI),B===e.BYTE&&(J=e.R8I),B===e.SHORT&&(J=e.R16I),B===e.INT&&(J=e.R32I)),b===e.RG&&(B===e.FLOAT&&(J=e.RG32F),B===e.HALF_FLOAT&&(J=e.RG16F),B===e.UNSIGNED_BYTE&&(J=e.RG8),B===e.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),B===e.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RG8UI),B===e.UNSIGNED_SHORT&&(J=e.RG16UI),B===e.UNSIGNED_INT&&(J=e.RG32UI),B===e.BYTE&&(J=e.RG8I),B===e.SHORT&&(J=e.RG16I),B===e.INT&&(J=e.RG32I)),b===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RGB8UI),B===e.UNSIGNED_SHORT&&(J=e.RGB16UI),B===e.UNSIGNED_INT&&(J=e.RGB32UI),B===e.BYTE&&(J=e.RGB8I),B===e.SHORT&&(J=e.RGB16I),B===e.INT&&(J=e.RGB32I)),b===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),B===e.UNSIGNED_INT&&(J=e.RGBA32UI),B===e.BYTE&&(J=e.RGBA8I),B===e.SHORT&&(J=e.RGBA16I),B===e.INT&&(J=e.RGBA32I)),b===e.RGB&&(B===e.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),B===e.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),B===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),b===e.RGBA){let K=ht?bc:ie.getTransfer(tt);B===e.FLOAT&&(J=e.RGBA32F),B===e.HALF_FLOAT&&(J=e.RGBA16F),B===e.UNSIGNED_BYTE&&(J=K===me?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),B===e.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),B===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(w,b){let B;return w?b===null||b===Wi||b===Lr?B=e.DEPTH24_STENCIL8:b===qi?B=e.DEPTH32F_STENCIL8:b===ll&&(B=e.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===Lr?B=e.DEPTH_COMPONENT24:b===qi?B=e.DEPTH_COMPONENT32F:b===ll&&(B=e.DEPTH_COMPONENT16),B}function M(w,b){return x(w)===!0||w.isFramebufferTexture&&w.minFilter!==gn&&w.minFilter!==Xn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function U(w){let b=new WeakRef(w);i.get(w).__ref=b,g.add(b),S.register(w,b,b)}function C(w){let b=i.get(w).__ref;b!==void 0&&(g.delete(b),S.unregister(b))}function D(w){k(w.target)}function I(w){R(w.target)}function k(w){w.removeEventListener("dispose",D),C(w),X(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&p.delete(w)}function R(w){w.removeEventListener("dispose",I),C(w),it(w)}function H(){for(let w of g){let b=w.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):k(b))}g.clear(),p.clear()}function X(w){let b=i.get(w);if(b.__webglInit===void 0)return;let B=w.source,st=d.get(B);if(st){let tt=st[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(w),Object.keys(st).length===0&&d.delete(B)}i.remove(w)}function G(w){let b=i.get(w);e.deleteTexture(b.__webglTexture);let B=w.source,st=d.get(B);delete st[b.__cacheKey],r.memory.textures--}function it(w){let b=i.get(w);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&k(B),w.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ht=0;ht<b.__webglFramebuffer[tt].length;ht++)e.deleteFramebuffer(b.__webglFramebuffer[tt][ht]);else e.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)e.deleteFramebuffer(b.__webglFramebuffer[tt]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=w.textures;for(let tt=0,ht=st.length;tt<ht;tt++){let gt=i.get(st[tt]);gt.__webglTexture&&(e.deleteTexture(gt.__webglTexture),r.memory.textures--),i.remove(st[tt])}i.remove(w)}let W=0;function $(){W=0}function et(){return W}function At(w){W=w}function It(){let w=W;return w>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function Z(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function ut(w,b){let B=i.get(w);if(w.isVideoTexture&&en(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let st=w.image;if(st===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(B,w,b);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+b)}function xt(w,b){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){Ie(B,w,b);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+b)}function nt(w,b){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){Ie(B,w,b);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+b)}function rt(w,b){let B=i.get(w);if(w.version>0&&B.__version!==w.version){ln(B,w,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+b)}let Pt={[Cf]:e.REPEAT,[ds]:e.CLAMP_TO_EDGE,[Rf]:e.MIRRORED_REPEAT},ue={[gn]:e.NEAREST,[i1]:e.NEAREST_MIPMAP_NEAREST,[Jc]:e.NEAREST_MIPMAP_LINEAR,[Xn]:e.LINEAR,[td]:e.LINEAR_MIPMAP_NEAREST,[Js]:e.LINEAR_MIPMAP_LINEAR},q={[o1]:e.NEVER,[a_]:e.ALWAYS,[l1]:e.LESS,[i_]:e.LEQUAL,[c1]:e.EQUAL,[s_]:e.GEQUAL,[u1]:e.GREATER,[h1]:e.NOTEQUAL};function vt(w,b){if(b.type===qi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Xn||b.magFilter===td||b.magFilter===Jc||b.magFilter===Js||b.minFilter===Xn||b.minFilter===td||b.minFilter===Jc||b.minFilter===Js)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Pt[b.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Pt[b.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Pt[b.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,ue[b.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==Jc&&b.minFilter!==Js||b.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(w,b){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",D),U(b));let st=b.source,tt=d.get(st);tt===void 0&&(tt={},d.set(st,tt));let ht=Z(b);if(ht!==w.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,B=!0),tt[ht].usedTimes++;let gt=tt[w.__cacheKey];gt!==void 0&&(tt[w.__cacheKey].usedTimes--,gt.usedTimes===0&&G(b)),w.__cacheKey=ht,w.__webglTexture=tt[ht].texture}return B}function Ut(w,b,B){return Math.floor(Math.floor(w/B)/b)}function Me(w,b,B,st){let ht=w.updateRanges;if(ht.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,B,st,b.data);else{ht.sort((N,Q)=>N.start-Q.start);let gt=0;for(let N=1;N<ht.length;N++){let Q=ht[gt],Y=ht[N],pt=Q.start+Q.count,lt=Ut(Y.start,b.width,4),ft=Ut(Q.start,b.width,4);Y.start<=pt+1&&lt===ft&&Ut(Y.start+Y.count-1,b.width,4)===lt?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++gt,ht[gt]=Y)}ht.length=gt+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),K=n.getParameter(e.UNPACK_SKIP_PIXELS),dt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let N=0,Q=ht.length;N<Q;N++){let Y=ht[N],pt=Math.floor(Y.start/4),lt=Math.ceil(Y.count/4),ft=pt%b.width,Dt=Math.floor(pt/b.width),Jt=lt,at=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ft),n.pixelStorei(e.UNPACK_SKIP_ROWS,Dt),n.texSubImage2D(e.TEXTURE_2D,0,ft,Dt,Jt,at,B,st,b.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,K),n.pixelStorei(e.UNPACK_SKIP_ROWS,dt)}}function Ie(w,b,B){let st=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=e.TEXTURE_3D);let tt=Xt(w,b),ht=b.source;n.bindTexture(st,w.__webglTexture,e.TEXTURE0+B);let gt=i.get(ht);if(ht.version!==gt.__version||tt===!0){if(n.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=ie.getPrimaries(ie.workingColorSpace),Lt=b.colorSpace===Qs?null:ie.getPrimaries(b.colorSpace),Yt=b.colorSpace===Qs||at===Lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let K=m(b.image,!1,s.maxTextureSize);K=Ot(b,K);let dt=a.convert(b.format,b.colorSpace),N=a.convert(b.type),Q=A(b.internalFormat,dt,N,b.normalized,b.colorSpace,b.isVideoTexture);vt(st,b);let Y,pt=b.mipmaps,lt=b.isVideoTexture!==!0,ft=gt.__version===void 0||tt===!0,Dt=ht.dataReady,Jt=M(b,K);if(b.isDepthTexture)Q=v(b.format===Ks,b.type),ft&&(lt?n.texStorage2D(e.TEXTURE_2D,1,Q,K.width,K.height):n.texImage2D(e.TEXTURE_2D,0,Q,K.width,K.height,0,dt,N,null));else if(b.isDataTexture)if(pt.length>0){lt&&ft&&n.texStorage2D(e.TEXTURE_2D,Jt,Q,pt[0].width,pt[0].height);for(let at=0,Lt=pt.length;at<Lt;at++)Y=pt[at],lt?Dt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,Y.width,Y.height,dt,N,Y.data):n.texImage2D(e.TEXTURE_2D,at,Q,Y.width,Y.height,0,dt,N,Y.data);b.generateMipmaps=!1}else lt?(ft&&n.texStorage2D(e.TEXTURE_2D,Jt,Q,K.width,K.height),Dt&&Me(b,K,dt,N)):n.texImage2D(e.TEXTURE_2D,0,Q,K.width,K.height,0,dt,N,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Jt,Q,pt[0].width,pt[0].height,K.depth);for(let at=0,Lt=pt.length;at<Lt;at++)if(Y=pt[at],b.format!==Zi)if(dt!==null)if(lt){if(Dt)if(b.layerUpdates.size>0){let Yt=f_(Y.width,Y.height,b.format,b.type);for(let St of b.layerUpdates){let ge=Y.data.subarray(St*Yt/Y.data.BYTES_PER_ELEMENT,(St+1)*Yt/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,St,Y.width,Y.height,1,dt,ge)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,K.depth,dt,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,at,Q,Y.width,Y.height,K.depth,0,Y.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Dt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,K.depth,dt,N,Y.data):n.texImage3D(e.TEXTURE_2D_ARRAY,at,Q,Y.width,Y.height,K.depth,0,dt,N,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&ft&&n.texStorage2D(e.TEXTURE_2D,Jt,Q,pt[0].width,pt[0].height);for(let at=0,Lt=pt.length;at<Lt;at++)Y=pt[at],b.format!==Zi?dt!==null?lt?Dt&&n.compressedTexSubImage2D(e.TEXTURE_2D,at,0,0,Y.width,Y.height,dt,Y.data):n.compressedTexImage2D(e.TEXTURE_2D,at,Q,Y.width,Y.height,0,Y.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Dt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,Y.width,Y.height,dt,N,Y.data):n.texImage2D(e.TEXTURE_2D,at,Q,Y.width,Y.height,0,dt,N,Y.data)}else if(b.isDataArrayTexture)if(lt){if(ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Jt,Q,K.width,K.height,K.depth),Dt)if(b.layerUpdates.size>0){let at=f_(K.width,K.height,b.format,b.type);for(let Lt of b.layerUpdates){let Yt=K.data.subarray(Lt*at/K.data.BYTES_PER_ELEMENT,(Lt+1)*at/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Lt,K.width,K.height,1,dt,N,Yt)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,N,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,dt,N,K.data);else if(b.isData3DTexture)lt?(ft&&n.texStorage3D(e.TEXTURE_3D,Jt,Q,K.width,K.height,K.depth),Dt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,N,K.data)):n.texImage3D(e.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,dt,N,K.data);else if(b.isFramebufferTexture){if(ft)if(lt)n.texStorage2D(e.TEXTURE_2D,Jt,Q,K.width,K.height);else{let at=K.width,Lt=K.height;for(let Yt=0;Yt<Jt;Yt++)n.texImage2D(e.TEXTURE_2D,Yt,Q,at,Lt,0,dt,N,null),at>>=1,Lt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let at=e.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),K.parentNode!==at){at.appendChild(K),p.add(b),at.onpaint=Lt=>{let Yt=Lt.changedElements;for(let St of p)Yt.includes(St.image)&&(St.needsUpdate=!0)},at.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,K);else{let Yt=e.RGBA,St=e.RGBA,ge=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Yt,St,ge,K)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(pt.length>0){if(lt&&ft){let at=Vt(pt[0]);n.texStorage2D(e.TEXTURE_2D,Jt,Q,at.width,at.height)}for(let at=0,Lt=pt.length;at<Lt;at++)Y=pt[at],lt?Dt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,dt,N,Y):n.texImage2D(e.TEXTURE_2D,at,Q,dt,N,Y);b.generateMipmaps=!1}else if(lt){if(ft){let at=Vt(K);n.texStorage2D(e.TEXTURE_2D,Jt,Q,at.width,at.height)}Dt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,N,K)}else n.texImage2D(e.TEXTURE_2D,0,Q,dt,N,K);x(b)&&b.mipmapsAutoUpdate===!0&&y(st),gt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ln(w,b,B){if(b.image.length!==6)return;let st=Xt(w,b),tt=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+B);let ht=i.get(tt);if(tt.version!==ht.__version||st===!0){n.activeTexture(e.TEXTURE0+B);let gt=ie.getPrimaries(ie.workingColorSpace),J=b.colorSpace===Qs?null:ie.getPrimaries(b.colorSpace),K=b.colorSpace===Qs||gt===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let St=0;St<6;St++)!dt&&!N?Q[St]=m(b.image[St],!0,s.maxCubemapSize):Q[St]=N?b.image[St].image:b.image[St],Q[St]=Ot(b,Q[St]);let Y=Q[0],pt=a.convert(b.format,b.colorSpace),lt=a.convert(b.type),ft=A(b.internalFormat,pt,lt,b.normalized,b.colorSpace),Dt=b.isVideoTexture!==!0,Jt=ht.__version===void 0||st===!0,at=tt.dataReady,Lt=M(b,Y);vt(e.TEXTURE_CUBE_MAP,b);let Yt;if(b.isDepthTexture){if(ft=v(b.format===Ks,b.type),Jt)if(Dt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let St=0;St<6;St++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,Y.width,Y.height,0,pt,lt,null)}else if(dt){Dt&&Jt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Lt,ft,Y.width,Y.height);for(let St=0;St<6;St++){Yt=Q[St].mipmaps;for(let ge=0;ge<Yt.length;ge++){let cn=Yt[ge];b.format!==Zi?pt!==null?Dt?at&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,ge,0,0,cn.width,cn.height,pt,cn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,ge,ft,cn.width,cn.height,0,cn.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,ge,0,0,cn.width,cn.height,pt,lt,cn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,ge,ft,cn.width,cn.height,0,pt,lt,cn.data)}}}else{if(Yt=b.mipmaps,Dt&&Jt){Yt.length>0&&Lt++;let St=Vt(Q[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Lt,ft,St.width,St.height)}for(let St=0;St<6;St++)if(N){Dt?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Q[St].width,Q[St].height,pt,lt,Q[St].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,Q[St].width,Q[St].height,0,pt,lt,Q[St].data);for(let ge=0;ge<Yt.length;ge++){let js=Yt[ge].image[St].image;Dt?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,ge+1,0,0,js.width,js.height,pt,lt,js.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,ge+1,ft,js.width,js.height,0,pt,lt,js.data)}}else{Dt?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt,lt,Q[St]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,pt,lt,Q[St]);for(let ge=0;ge<Yt.length;ge++){let cn=Yt[ge];Dt?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,ge+1,0,0,pt,lt,cn.image[St]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,ge+1,ft,pt,lt,cn.image[St])}}}x(b)&&b.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),ht.__version=tt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function De(w,b,B,st,tt,ht){let gt=a.convert(B.format,B.colorSpace),J=a.convert(B.type),K=A(B.internalFormat,gt,J,B.normalized,B.colorSpace),dt=i.get(b),N=i.get(B);if(N.__renderTarget=b,!dt.__hasExternalTextures){let Q=Math.max(1,b.width>>ht),Y=Math.max(1,b.height>>ht);tt===e.TEXTURE_3D||tt===e.TEXTURE_2D_ARRAY?n.texImage3D(tt,ht,K,Q,Y,b.depth,0,gt,J,null):n.texImage2D(tt,ht,K,Q,Y,0,gt,J,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),yt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,st,tt,N.__webglTexture,0,Be(b)):(tt===e.TEXTURE_2D||tt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,st,tt,N.__webglTexture,ht),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(w,b,B){if(e.bindRenderbuffer(e.RENDERBUFFER,w),b.depthBuffer){let st=b.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ht=v(b.stencilBuffer,tt),gt=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;yt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Be(b),ht,b.width,b.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Be(b),ht,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ht,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,w)}else{let st=b.textures;for(let tt=0;tt<st.length;tt++){let ht=st[tt],gt=a.convert(ht.format,ht.colorSpace),J=a.convert(ht.type),K=A(ht.internalFormat,gt,J,ht.normalized,ht.colorSpace);yt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Be(b),K,b.width,b.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Be(b),K,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,K,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(w,b,B){let st=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(b.depthTexture);tt.__renderTarget=b;let ht=st?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),st?rt(b.depthTexture,0):ut(b.depthTexture,0);let gt=tt.__webglTexture,J=Be(b),K=st?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,dt=b.depthTexture.format===Ks?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ws)yt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,dt,K,gt,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,dt,K,gt,0);else if(b.depthTexture.format===Ks)yt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,dt,K,gt,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,dt,K,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(w){let b=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=st}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)oe(b.__webglFramebuffer[st],w,st);else w.texture.mipmaps.length>0?oe(b.__webglFramebuffer[0],w,0):oe(b.__webglFramebuffer,w,0);else if(B){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=e.createRenderbuffer(),ot(b.__webglDepthbuffer[st],w,!1);else{let tt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[st];e.bindRenderbuffer(e.RENDERBUFFER,ht),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,ht)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),ot(b.__webglDepthbuffer,w,!1);else{let tt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ht),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,ht)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Zn(w,b,B){let st=i.get(w);b!==void 0&&De(st.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&Pn(w)}function xi(w){let b=w.texture,B=i.get(w),st=i.get(b);w.addEventListener("dispose",I),U(w);let tt=w.textures,ht=w.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=e.createTexture()),st.__version=b.version,r.memory.textures++),ht){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)B.__webglFramebuffer[J][K]=e.createFramebuffer()}else B.__webglFramebuffer[J]=e.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)B.__webglFramebuffer[J]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(gt)for(let J=0,K=tt.length;J<K;J++){let dt=i.get(tt[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=e.createTexture(),r.memory.textures++)}if(w.samples>0&&yt(w)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let K=tt[J];B.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let dt=a.convert(K.format,K.colorSpace),N=a.convert(K.type),Q=A(K.internalFormat,dt,N,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),Y=Be(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,Q,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,B.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),ot(B.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ht){n.bindTexture(e.TEXTURE_CUBE_MAP,st.__webglTexture),vt(e.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)De(B.__webglFramebuffer[J][K],w,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else De(B.__webglFramebuffer[J],w,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);x(b)?y(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(gt){for(let J=0,K=tt.length;J<K;J++){let dt=tt[J],N=i.get(dt),Q=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Q,N.__webglTexture),vt(Q,dt),De(B.__webglFramebuffer,w,dt,e.COLOR_ATTACHMENT0+J,Q,0),x(dt)&&y(Q)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(J,st.__webglTexture),vt(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)De(B.__webglFramebuffer[K],w,b,e.COLOR_ATTACHMENT0,J,K);else De(B.__webglFramebuffer,w,b,e.COLOR_ATTACHMENT0,J,0);x(b)?y(J):b.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&Pn(w)}function O(w){let b=w.textures;for(let B=0,st=b.length;B<st;B++){let tt=b[B];if(x(tt)&&tt.mipmapsAutoUpdate===!0){let ht=E(w),gt=i.get(tt).__webglTexture;n.bindTexture(ht,gt),y(ht),n.unbindTexture()}}}let Si=[];function Pe(w){if(w.samples>0){if(yt(w)===!1){let b=w.textures,B=w.width,st=w.height,tt=e.COLOR_BUFFER_BIT,ht=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,gt=i.get(w),J=b.length>1;if(J)for(let dt=0;dt<b.length;dt++)n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let N=i.get(b[dt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}e.blitFramebuffer(0,0,B,st,0,0,B,st,tt,e.NEAREST),l===!0&&(Si.length=0,Si.push(e.COLOR_ATTACHMENT0+dt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Si.push(ht),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Si))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<b.length;dt++){n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let N=i.get(b[dt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.TEXTURE_2D,N,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Be(w){return Math.min(s.maxSamples,w.samples)}function yt(w){let b=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function en(w){let b=r.render.frame;f.get(w)!==b&&(f.set(w,b),w.update())}function Ot(w,b){let B=w.colorSpace,st=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Mc&&B!==Qs&&(ie.getTransfer(B)===me?(st!==Zi||tt!==ii)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",B)),b}function Vt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=$,this.getTextureUnits=et,this.setTextureUnits=At,this.setTexture2D=ut,this.setTexture2DArray=xt,this.setTexture3D=nt,this.setTextureCube=rt,this.rebindTextures=Zn,this.setupRenderTarget=xi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=De,this.useMultisampledRTT=yt,this.dispose=H}function pD(e,t){function n(i,s=Qs){let a,r=ie.getTransfer(s);if(i===ii)return e.UNSIGNED_BYTE;if(i===nd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===id)return e.UNSIGNED_SHORT_5_5_5_1;if(i===j0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===$0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===K0)return e.BYTE;if(i===Q0)return e.SHORT;if(i===ll)return e.UNSIGNED_SHORT;if(i===ed)return e.INT;if(i===Wi)return e.UNSIGNED_INT;if(i===qi)return e.FLOAT;if(i===Yi)return e.HALF_FLOAT;if(i===t_)return e.ALPHA;if(i===e_)return e.RGB;if(i===Zi)return e.RGBA;if(i===Ws)return e.DEPTH_COMPONENT;if(i===Ks)return e.DEPTH_STENCIL;if(i===n_)return e.RED;if(i===sd)return e.RED_INTEGER;if(i===qa)return e.RG;if(i===ad)return e.RG_INTEGER;if(i===rd)return e.RGBA_INTEGER;if(i===Kc||i===Qc||i===jc||i===$c)if(r===me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Kc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Kc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$c)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===od||i===ld||i===cd||i===ud)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===od)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ld)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ud)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hd||i===fd||i===dd||i===pd||i===md||i===tu||i===gd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===hd||i===fd)return r===me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===dd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===pd)return a.COMPRESSED_R11_EAC;if(i===md)return a.COMPRESSED_SIGNED_R11_EAC;if(i===tu)return a.COMPRESSED_RG11_EAC;if(i===gd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_d||i===vd||i===yd||i===xd||i===Sd||i===Md||i===bd||i===Td||i===Ed||i===Ad||i===wd||i===Cd||i===Rd||i===Nd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===_d)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Md)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Td)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ed)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ad)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dd||i===Ld||i===Ud)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Dd)return r===me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ld)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ud)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===Id||i===eu||i===Pd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Od)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Id)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var mD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gD=`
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

}`,S_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Bc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new gs({vertexShader:mD,fragmentShader:gD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new _n(new Fc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},M_=class extends ps{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,g=null,S=typeof XRWebGLBinding<"u",_=new S_,h={},m=n.getContextAttributes(),x=null,y=null,E=[],A=[],v=new se,M=null,U=null,C=new An;C.viewport=new He;let D=new An;D.viewport=new He;let I=[C,D],k=new Qf,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=E[Z];return ut===void 0&&(ut=new jo,E[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=E[Z];return ut===void 0&&(ut=new jo,E[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=E[Z];return ut===void 0&&(ut=new jo,E[Z]=ut),ut.getHandSpace()};function X(Z){let ut=A.indexOf(Z.inputSource);if(ut===-1)return;let xt=E[ut];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||r),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let Z=0;Z<E.length;Z++){let ut=A[Z];ut!==null&&(A[Z]=null,E[Z].disconnect(ut))}R=null,H=null,_.reset();for(let Z in h)delete h[Z];if(t.setRenderTarget(x),d=null,u=null,p=null,s=null,y=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),U!==null){let Z=U.camera;Z.fov=U.fov,Z.zoom=U.zoom,Z.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await n.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,nt=null,rt=null;m.depth&&(rt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xt=m.stencil?Ks:Ws,nt=m.stencil?Lr:Wi);let Pt={colorFormat:n.RGBA8,depthFormat:rt,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new vi(u.textureWidth,u.textureHeight,{format:Zi,type:ii,depthTexture:new Zs(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new vi(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function it(Z){for(let ut=0;ut<Z.removed.length;ut++){let xt=Z.removed[ut],nt=A.indexOf(xt);nt>=0&&(A[nt]=null,E[nt].disconnect(xt))}for(let ut=0;ut<Z.added.length;ut++){let xt=Z.added[ut],nt=A.indexOf(xt);if(nt===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=A.length){A.push(xt),nt=Pt;break}else if(A[Pt]===null){A[Pt]=xt,nt=Pt;break}if(nt===-1)break}let rt=E[nt];rt&&rt.connect(xt)}}function W(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ut=Z.near,xt=Z.far;_.texture!==null&&(_.depthNear>0&&(ut=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),k.near=D.near=C.near=ut,k.far=D.far=C.far=xt,(R!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),R=k.near,H=k.far),k.layers.mask=Z.layers.mask|6,C.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let nt=Z.parent,rt=k.cameras;W(k,nt);for(let Pt=0;Pt<rt.length;Pt++)W(rt[Pt],nt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&Z.isPerspectiveCamera&&(U={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,k,nt)};function $(Z,ut,xt){xt===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ec*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(Z){return h[Z]};let et=null;function At(Z,ut){if(f=ut.getViewerPose(c||r),g=ut,f!==null){let xt=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let nt=!1;xt.length!==k.cameras.length&&(k.cameras.length=0,nt=!0);for(let q=0;q<xt.length;q++){let vt=xt[q],Xt=null;if(d!==null)Xt=d.getViewport(vt);else{let Me=p.getViewSubImage(u,vt);Xt=Me.viewport,q===0&&(t.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(y))}let Ut=I[q];Ut===void 0&&(Ut=new An,Ut.layers.enable(q),Ut.viewport=new He,I[q]=Ut),Ut.matrix.fromArray(vt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(vt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),q===0&&(k.matrix.copy(Ut.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),nt===!0&&k.cameras.push(Ut)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let q=p.getDepthInformation(xt[0]);q&&q.isValid&&q.texture&&_.init(q,s.renderState)}if(rt&&rt.includes("camera-access")&&S){t.state.unbindTexture(),p=i.getBinding();for(let q=0;q<xt.length;q++){let vt=xt[q].camera;if(vt){let Xt=h[vt];Xt||(Xt=new Bc,h[vt]=Xt);let Ut=p.getCameraImage(vt);Xt.sourceTexture=Ut}}}}for(let xt=0;xt<E.length;xt++){let nt=A[xt],rt=E[xt];nt!==null&&rt!==void 0&&rt.update(nt,ut,c||r)}et&&et(Z,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),g=null}let It=new k1;It.setAnimationLoop(At),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}},_D=new Ue,$1=new Ht;$1.set(-1,0,0,0,1,0,0,0,1);function vD(e,t){function n(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,c_(e)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function s(_,h,m,x,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(_,h):h.isMeshLambertMaterial?(a(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(_,h),p(_,h)):h.isMeshPhongMaterial?(a(_,h),f(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(_,h),u(_,h),h.isMeshPhysicalMaterial&&d(_,h,y)):h.isMeshMatcapMaterial?(a(_,h),g(_,h)):h.isMeshDepthMaterial?a(_,h):h.isMeshDistanceMaterial?(a(_,h),S(_,h)):h.isMeshNormalMaterial?a(_,h):h.isLineBasicMaterial?(r(_,h),h.isLineDashedMaterial&&o(_,h)):h.isPointsMaterial?l(_,h,m,x):h.isSpriteMaterial?c(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,n(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===qn&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,n(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===qn&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,n(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,n(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);let m=t.get(h),x=m.envMap,y=m.envMapRotation;x&&(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(_D.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply($1),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,_.aoMapTransform))}function r(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform))}function o(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function l(_,h,m,x){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*m,_.scale.value=x*.5,h.map&&(_.map.value=h.map,n(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function c(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function f(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function p(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function u(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function d(_,h,m){_.ior.value=h.ior,h.diffuseRoughness>0&&(_.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===qn&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,h){h.matcap&&(_.matcap.value=h.matcap)}function S(_,h){let m=t.get(h).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yD(e,t,n,i){let s={},a={};function r(m,x){let y=x.program;i.uniformBlockBinding(m,y,s[m.id])}function o(m,x){let y=s[m.id];y===void 0&&(g(m),y=l(m),s[m.id]=y,m.addEventListener("dispose",_));let E=x.program;i.updateUBOMapping(m,E);let A=t.render.frame;a[m.id]!==A&&(c(m),a[m.id]=A)}function l(m){let x=e.createBuffer(),y=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,y,E),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(m){let x=s[m.id],y=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,v=y.length;A<v;A++){let M=y[A];if(Array.isArray(M))for(let U=0,C=M.length;U<C;U++)f(M[U],A,U,E);else f(M,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,x,y,E){if(u(m,x,y,E)===!0){let A=m.__offset,v=m.value;if(Array.isArray(v)){let M=0;for(let U=0;U<v.length;U++){let C=v[U],D=S(C,!0);p(C,m.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,x,y){typeof m=="number"||typeof m=="boolean"?x[y]=m:m.isMatrix3?(x[y]=m.elements[0],x[y+1]=m.elements[1],x[y+2]=m.elements[2],x[y+3]=0,x[y+4]=m.elements[3],x[y+5]=m.elements[4],x[y+6]=m.elements[5],x[y+7]=0,x[y+8]=m.elements[6],x[y+9]=m.elements[7],x[y+10]=m.elements[8],x[y+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-y),y):m.toArray(x,y)}function u(m,x,y,E){let A=m.value,v=x+"_"+y;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);let M=E[v],U=!1;for(let C=0;C<A.length;C++)d(A[C],M,C)===!0&&(U=!0);return U}return d(A,E,v)}function d(m,x,y){if(x[y]===void 0)return typeof m=="number"||typeof m=="boolean"?x[y]=m:ArrayBuffer.isView(m)?x[y]=m.slice():x[y]=m.clone(),!0;{let E=x[y];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return x[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){let x=m.uniforms,y=0,E=16;for(let v=0,M=x.length;v<M;v++){let U=Array.isArray(x[v])?x[v]:[x[v]];for(let C=0,D=U.length;C<D;C++){let I=U[C],k=Array.isArray(I.value)?I.value:[I.value],R=Array.isArray(x[v])||Array.isArray(I.value),H=y;for(let G=0,it=k.length;G<it;G++){let W=k[G],$=S(W,R),et=y%E,At=et%$.boundary,It=et+At;y+=At,It!==0&&E-It<$.storage&&(y+=E-It),G===0&&(H=y),y+=$.storage}let X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((y-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}let A=y%E;return A>0&&(y+=E-A),m.__size=y,m.__cache={},this}function S(m,x){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(m){let x=m.target;x.removeEventListener("dispose",_),e.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function h(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var xD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function SD(){return ys===null&&(ys=new If(xD,16,16,qa,Yi),ys.name="DFG_LUT",ys.minFilter=Xn,ys.magFilter=Xn,ys.wrapS=ds,ys.wrapT=ds,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var Gd=class{constructor(t={}){let{canvas:n=d1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ii}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;let S=d,_=new Set([rd,ad,sd]),h=new Set([ii,Wi,ll,Lr,nd,id]),m=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,A=null,v=[],M=[],U=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,I=null,k=null,R=null,H=null;this._outputColorSpace=kn;let X=0,G=0,it=null,W=-1,$=null,et=new He,At=new He,It=null,Z=new Zt(0),ut=0,xt=n.width,nt=n.height,rt=1,Pt=null,ue=null,q=new He(0,0,xt,nt),vt=new He(0,0,xt,nt),Xt=!1,Ut=new Ha,Me=new Pf,Ie=!1,ln=!1,De=new Ue,ot=new z,oe=new He,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zn=!1;function xi(){return it===null?rt:1}let O=i;function Si(T,L){return n.getContext(T,L)}let Pe,Be,yt,en,Ot,Vt,w,b,B,st,tt,ht,gt,J,K,dt,N,Q,Y,pt,lt,ft,Dt;try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Lt,!1),n.addEventListener("webglcontextrestored",Yt,!1),n.addEventListener("webglcontextcreationerror",St,!1),O===null){let L="webgl2";if(O=Si(L,T),O===null)throw Si(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(T){throw n.removeEventListener("webglcontextlost",Lt,!1),n.removeEventListener("webglcontextrestored",Yt,!1),n.removeEventListener("webglcontextcreationerror",St,!1),zt("WebGLRenderer: "+T.message),T}function Jt(){Pe=new L2(O),Pe.init(),lt=new pD(O,Pe),Be=new S2(O,Pe,t,lt),yt=new fD(O,Pe),Be.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),k=O.createFramebuffer(),R=O.createFramebuffer(),H=O.createFramebuffer(),en=new I2(O),Ot=new jN,Vt=new dD(O,Pe,yt,Ot,Be,lt,en),w=new D2(C),b=new BC(O),ft=new y2(O,b),B=new U2(O,b,en,ft),st=new B2(O,B,b,ft,en),Q=new P2(O,Be,Vt),K=new M2(Ot),tt=new QN(C,w,Pe,Be,ft,K),ht=new vD(C,Ot),gt=new tD,J=new rD(Pe),N=new v2(C,w,yt,st,g,l),dt=new hD(C,st,Be),Dt=new yD(O,en,Be,yt),Y=new x2(O,Pe,en),pt=new O2(O,Pe,en),en.programs=tt.programs,C.capabilities=Be,C.extensions=Pe,C.properties=Ot,C.renderLists=gt,C.shadowMap=dt,C.state=yt,C.info=en}S!==ii&&(U=new z2(S,n.width,n.height,o,s,a));let at=new M_(C,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T!==void 0&&(rt=T,this.setSize(xt,nt,!1))},this.getSize=function(T){return T.set(xt,nt)},this.setSize=function(T,L,V=!0){if(at.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=T,nt=L,n.width=Math.floor(T*rt),n.height=Math.floor(L*rt),V===!0&&(n.style.width=T+"px",n.style.height=L+"px"),U!==null&&U.setSize(n.width,n.height),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(xt*rt,nt*rt).floor()},this.setDrawingBufferSize=function(T,L,V){xt=T,nt=L,rt=V,n.width=Math.floor(T*V),n.height=Math.floor(L*V),this.setViewport(0,0,T,L)},this.setEffects=function(T){if(S===ii){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let L=0;L<T.length;L++)if(T[L].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(et)},this.getViewport=function(T){return T.copy(q)},this.setViewport=function(T,L,V,P){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,L,V,P),yt.viewport(et.copy(q).multiplyScalar(xi()).round())},this.getScissor=function(T){return T.copy(vt)},this.setScissor=function(T,L,V,P){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,L,V,P),yt.scissor(At.copy(vt).multiplyScalar(xi()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){yt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){Pt=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,L=!0,V=!0){let P=0;if(T){let F=!1;if(it!==null){let _t=it.texture.format;F=_.has(_t)}if(F){let _t=it.texture.type,wt=h.has(_t),mt=N.getClearColor(),Tt=N.getClearAlpha(),Nt=mt.r,Wt=mt.g,te=mt.b;wt?(m[0]=Nt,m[1]=Wt,m[2]=te,m[3]=Tt,O.clearBufferuiv(O.COLOR,0,m)):(x[0]=Nt,x[1]=Wt,x[2]=te,x[3]=Tt,O.clearBufferiv(O.COLOR,0,x))}else P|=O.COLOR_BUFFER_BIT}L&&(P|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(P|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&O.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Lt,!1),n.removeEventListener("webglcontextrestored",Yt,!1),n.removeEventListener("webglcontextcreationerror",St,!1),N.dispose(),gt.dispose(),J.dispose(),Vt.dispose(),Ot.dispose(),w.dispose(),st.dispose(),B.dispose(),ft.dispose(),Dt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",N_),at.removeEventListener("sessionend",D_),Ja.stop()};function Lt(T){T.preventDefault(),o_("WebGLRenderer: Context Lost."),D=!0}function Yt(){o_("WebGLRenderer: Context Restored."),D=!1;let T=en.autoReset,L=dt.enabled,V=dt.autoUpdate,P=dt.needsUpdate,F=dt.type;Jt(),en.autoReset=T,dt.enabled=L,dt.autoUpdate=V,dt.needsUpdate=P,dt.type=F}function St(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let L=T.target;L.removeEventListener("dispose",ge),cn(L)}function cn(T){js(T),Ot.remove(T)}function js(T){let L=Ot.get(T).programs;L!==void 0&&(L.forEach(function(V){tt.releaseProgram(V)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,V,P,F,_t){L===null&&(L=Pn);let wt=F.isMesh&&F.matrixWorld.determinantAffine()<0,mt=yT(T,L,V,P,F);yt.setMaterial(P,wt);let Tt=V.index,Nt=1;if(P.wireframe===!0){if(Tt=B.getWireframeAttribute(V),Tt===void 0)return;Nt=2}let Wt=V.drawRange,te=V.attributes.position,Ct=Wt.start*Nt,ee=(Wt.start+Wt.count)*Nt;_t!==null&&(Ct=Math.max(Ct,_t.start*Nt),ee=Math.min(ee,(_t.start+_t.count)*Nt)),Tt!==null?(Ct=Math.max(Ct,0),ee=Math.min(ee,Tt.count)):te!=null&&(Ct=Math.max(Ct,0),ee=Math.min(ee,te.count));let Ke=ee-Ct;if(Ke<0||Ke===1/0)return;ft.setup(F,P,mt,V,Tt);let Ae,be=Y;if(Tt!==null&&(Ae=b.get(Tt),be=pt,be.setIndex(Ae)),F.isMesh)P.wireframe===!0?(yt.setLineWidth(P.wireframeLinewidth*xi()),be.setMode(O.LINES)):be.setMode(O.TRIANGLES);else if(F.isLine){let wn=P.linewidth;wn===void 0&&(wn=1),yt.setLineWidth(wn*xi()),F.isLineSegments?be.setMode(O.LINES):F.isLineLoop?be.setMode(O.LINE_LOOP):be.setMode(O.LINE_STRIP)}else F.isPoints?be.setMode(O.POINTS):F.isSprite&&be.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))be.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let wn=F._multiDrawStarts,Rt=F._multiDrawCounts,Bn=F._multiDrawCount,he=Tt?b.get(Tt).bytesPerElement:1,Ka=Ot.get(P).currentProgram.getUniforms();for(let Cn=0;Cn<Bn;Cn++)Ka.setValue(O,"_gl_DrawID",Cn),be.render(wn[Cn]/he,Rt[Cn])}else if(F.isInstancedMesh)be.renderInstances(Ct,Ke,F.count);else if(V.isInstancedBufferGeometry){let wn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Rt=Math.min(V.instanceCount,wn);be.renderInstances(Ct,Ke,Rt)}else be.render(Ct,Ke)};function R_(T,L,V,P){I!==null&&T.isNodeMaterial&&I.setObject(P,T),Ie===!0&&K.setState(T,V,!1),T.transparent===!0&&T.side===_s&&T.forceSinglePass===!1?(T.side=qn,T.needsUpdate=!0,fl(T,L,P),T.side=Wa,T.needsUpdate=!0,fl(T,L,P),T.side=_s):fl(T,L,P)}this.compile=function(T,L,V=null){V===null&&(V=T),I!==null&&I.renderStart(T,L,V),A=J.get(V),A.init(L),M.push(A),V.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),T!==V&&T.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),ln=this.localClippingEnabled,Ie=K.init(this.clippingPlanes,ln),Ie===!0&&K.setGlobalState(this.clippingPlanes,L),I!==null&&dt.render(A.state.shadowsArray,V,L);let P=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let _t=F.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){let mt=_t[wt];R_(mt,V,L,F),P.add(mt)}else R_(_t,V,L,F),P.add(_t)}),A=M.pop(),I!==null&&I.renderEnd(),P},this.compileAsync=function(T,L,V=null){let P=this.compile(T,L,V);return new Promise(F=>{function _t(){if(P.forEach(function(wt){let Tt=Ot.get(wt).currentProgram;(Tt===void 0||Tt.isReady())&&P.delete(wt)}),P.size===0){F(T);return}setTimeout(_t,10)}Pe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let $d=null;function _T(T){$d&&$d(T)}function N_(){Ja.stop()}function D_(){Ja.start()}let Ja=new k1;Ja.setAnimationLoop(_T),typeof self<"u"&&Ja.setContext(self),this.setAnimationLoop=function(T){$d=T,at.setAnimationLoop(T),T===null?Ja.stop():Ja.start()},at.addEventListener("sessionstart",N_),at.addEventListener("sessionend",D_),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(T,L);let V=at.enabled===!0&&at.isPresenting===!0,P=U!==null&&(it===null||V)&&U.begin(C,it);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(L),L=at.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,L,it),A=J.get(T,M.length),A.init(L),A.state.textureUnits=Vt.getTextureUnits(),M.push(A),De.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Me.setFromArrayCamera(L):Ut.setFromProjectionMatrix(De,Ui,L.reversedDepth),ln=this.localClippingEnabled,Ie=K.init(this.clippingPlanes,ln),E=gt.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();wt!==null&&tp(wt,L,-1/0,C.sortObjects)}tp(T,L,0,C.sortObjects),E.finish(),I!==null&&I.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(Pt,ue),Zn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Zn&&N.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&K.beginShadows();let F=A.state.shadowsArray;if(dt.render(F,T,L),Ie===!0&&K.endShadows(),(P&&U.hasRenderPass())===!1){let wt=E.opaque,mt=E.transmissive;if(A.setupLights(),L.isArrayCamera){let Tt=L.cameras;if(mt.length>0)for(let Nt=0,Wt=Tt.length;Nt<Wt;Nt++){let te=Tt[Nt];U_(wt,mt,T,te)}Zn&&N.render(T);for(let Nt=0,Wt=Tt.length;Nt<Wt;Nt++){let te=Tt[Nt];L_(E,T,te,te.viewport)}}else mt.length>0&&U_(wt,mt,T,L),Zn&&N.render(T),L_(E,T,L)}it!==null&&G===0&&(Vt.updateMultisampleRenderTarget(it),Vt.updateRenderTargetMipmap(it)),P&&U.end(C),T.isScene===!0&&T.onAfterRender(C,T,L),ft.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(A=M[M.length-1],Vt.setTextureUnits(A.state.textureUnits),Ie===!0&&K.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,I!==null&&I.renderEnd()};function tp(T,L,V,P){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let wt=L.isArrayCamera?Me:Ut;if(!T.frustumCulled||T.intersectsFrustum(wt)){P&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);let mt=st.update(T),Tt=T.material;Tt.visible&&E.push(T,mt,Tt,V,oe.z,null,L)}}else if(T.isMesh||T.isLine||T.isPoints){let wt=L.isArrayCamera?Me:Ut;if(!T.frustumCulled||T.intersectsFrustum(wt)){let mt=st.update(T),Tt=T.material;if(P&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),oe.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),oe.copy(mt.boundingSphere.center)),oe.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(Tt)){let Nt=mt.groups;for(let Wt=0,te=Nt.length;Wt<te;Wt++){let Ct=Nt[Wt],ee=Tt[Ct.materialIndex];ee&&ee.visible&&E.push(T,mt,ee,V,oe.z,Ct,L)}}else Tt.visible&&E.push(T,mt,Tt,V,oe.z,null,L)}}}let _t=T.children;for(let wt=0,mt=_t.length;wt<mt;wt++)tp(_t[wt],L,V,P)}function L_(T,L,V,P){let{opaque:F,transmissive:_t,transparent:wt}=T;A.setupLightsView(V),Ie===!0&&K.setGlobalState(C.clippingPlanes,V),P&&yt.viewport(et.copy(P)),F.length>0&&ou(F,L,V),_t.length>0&&ou(_t,L,V),wt.length>0&&ou(wt,L,V),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function U_(T,L,V,P){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[P.id]===void 0){let Ct=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[P.id]=new vi(1,1,{generateMipmaps:!0,type:Ct?Yi:ii,minFilter:Js,samples:Math.max(4,Be.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let _t=A.state.transmissionRenderTarget[P.id],wt=P.viewport||et;_t.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),Tt=C.getActiveCubeFace(),Nt=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(Z),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),Zn&&N.render(V);let Wt=C.toneMapping;C.toneMapping=vs;let te=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),A.setupLightsView(P),Ie===!0&&K.setGlobalState(C.clippingPlanes,P),ou(T,V,P),Vt.updateMultisampleRenderTarget(_t),Vt.updateRenderTargetMipmap(_t),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ee=0,Ke=L.length;ee<Ke;ee++){let Ae=L[ee],{object:be,geometry:wn,material:Rt,group:Bn}=Ae;if(Rt.side===_s&&be.layers.test(P.layers)){let he=Rt.side;Rt.side=qn,Rt.needsUpdate=!0,O_(be,V,P,wn,Rt,Bn),Rt.side=he,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Vt.updateMultisampleRenderTarget(_t),Vt.updateRenderTargetMipmap(_t))}C.setRenderTarget(mt,Tt,Nt),C.setClearColor(Z,ut),te!==void 0&&(P.viewport=te),C.toneMapping=Wt}function ou(T,L,V){let P=L.isScene===!0?L.overrideMaterial:null;for(let F=0,_t=T.length;F<_t;F++){let wt=T[F],{object:mt,geometry:Tt,group:Nt}=wt,Wt=wt.material;Wt.allowOverride===!0&&P!==null&&(Wt=P),mt.layers.test(V.layers)&&O_(mt,L,V,Tt,Wt,Nt)}}function O_(T,L,V,P,F,_t){I!==null&&F.isNodeMaterial&&I.setObject(T,F),T.onBeforeRender(C,L,V,P,F,_t),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(C,L,V,P,T,_t),F.transparent===!0&&F.side===_s&&F.forceSinglePass===!1?(F.side=qn,F.needsUpdate=!0,C.renderBufferDirect(V,L,P,F,T,_t),F.side=Wa,F.needsUpdate=!0,C.renderBufferDirect(V,L,P,F,T,_t),F.side=_s):C.renderBufferDirect(V,L,P,F,T,_t),T.onAfterRender(C,L,V,P,F,_t)}function I_(T){let L=0;for(let V of T)V.texture!==null&&L++;return L}function fl(T,L,V){L.isScene!==!0&&(L=Pn);let P=Ot.get(T),F=A.state.lights,_t=A.state.shadowsArray,wt=F.state.version,mt=tt.getParameters(T,F.state,_t,L,V,A.state.lightProbeGridArray),Tt=tt.getProgramCacheKey(mt),Nt=P.programs;P.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?L.environment:null,P.fog=L.fog;let Wt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;P.envMap=w.get(T.envMap||P.environment,Wt),P.envMapRotation=P.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",ge),Nt=new Map,P.programs=Nt,P.programVariants=new Map);let te=Nt.get(Tt);if(te!==void 0){if(P.currentProgram===te&&P.lightsStateVersion===wt)return B_(T,mt),te}else mt.uniforms=tt.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,V,mt),T.onBeforeCompile(mt,C),te=tt.acquireProgram(mt,Tt),Nt.set(Tt,te),P.uniforms=mt.uniforms;let Ct=P.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=K.uniform),B_(T,mt),P.needsLights=ST(T),P.lightsStateVersion=wt,P.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.sunLights.value=F.state.sun,Ct.sunLightShadows.value=F.state.sunShadow,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.sunShadowMatrix.value=F.state.sunShadowMatrix,Ct.sunShadowCascade.value=F.state.sunShadowCascade,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),P.numLightProbeGrids=I_(A.state.lightProbeGridArray),P.currentProgram=te,P.uniformsList=null,te}function vT(T,L,V,P,F){let _t=Ot.get(T),wt=_t.currentProgram.id+","+P+","+F,mt=_t.programVariants.get(wt);return mt===void 0?(mt=fl(T,L,V),_t.programVariants.set(wt,mt)):(_t.currentProgram=mt,_t.uniformsList=null,_t.outputColorSpace=P,_t.toneMapping=F),mt}function P_(T){if(T.uniformsList===null){let L=T.currentProgram.getUniforms();T.uniformsList=cl.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function B_(T,L){let V=Ot.get(T);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function yT(T,L,V,P,F){L.isScene!==!0&&(L=Pn),Vt.resetTextureUnits();let _t=L.fog,wt=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?L.environment:null,mt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ie.workingColorSpace,Tt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,Nt=w.get(P.envMap||wt,Tt),Wt=P.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,te=!!V.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),Ct=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,Ke=!!V.morphAttributes.color,Ae=vs;P.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ae=C.toneMapping);let be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,wn=be!==void 0?be.length:0,Rt=Ot.get(P),Bn=A.state.lights;if(Ie===!0&&(ln===!0||T!==$)){let Ve=T===$&&P.id===W;K.setState(P,T,Ve)}let he=!1,Ka=!1;P.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Bn.state.version||F.isBatchedMesh&&Rt.batching===!1||!F.isBatchedMesh&&Rt.batching===!0||F.isBatchedMesh&&Rt.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Rt.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Rt.instancing===!1||!F.isInstancedMesh&&Rt.instancing===!0||F.isSkinnedMesh&&Rt.skinning===!1||!F.isSkinnedMesh&&Rt.skinning===!0||F.isInstancedMesh&&Rt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Rt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Rt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Rt.instancingMorph===!1&&F.morphTexture!==null||Rt.envMap!==Nt||P.fog===!0&&Rt.fog!==_t||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==Wt||Rt.vertexTangents!==te||Rt.morphTargets!==Ct||Rt.morphNormals!==ee||Rt.morphColors!==Ke||Rt.morphTargetsCount!==wn||Rt.numLightProbeGrids!==I_(A.state.lightProbeGridArray)?he=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==Ae)&&(Ka=!0):(he=!0,Rt.__version=P.version);let Cn=Rt.currentProgram;(he===!0||Ka===!0)&&(Cn=Ka===!0?vT(P,L,F,mt,Ae):fl(P,L,F),I&&P.isNodeMaterial&&I.onUpdateProgram(P,Cn,Rt));let lu=!1,$s=!1,Qa=!1,le=Cn.getUniforms(),vn=Rt.uniforms;if(yt.useProgram(Cn.program)&&(lu=!0,$s=!0,Qa=!0),P.id!==W&&(W=P.id,$s=!0),lu||$!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),le.setValue(O,"projectionMatrix",T.projectionMatrix),le.setValue(O,"viewMatrix",T.matrixWorldInverse);let un=le.map.cameraPosition;un!==void 0&&un.setValue(O,ot.setFromMatrixPosition(T.matrixWorld)),Be.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&le.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,$s=!0,Qa=!0)}if(Rt.needsLights&&(Bn.state.sunShadowMap.length>0&&le.setValue(O,"sunShadowMap",Bn.state.sunShadowMap,Vt),Bn.state.directionalShadowMap.length>0&&le.setValue(O,"directionalShadowMap",Bn.state.directionalShadowMap,Vt),Bn.state.spotShadowMap.length>0&&le.setValue(O,"spotShadowMap",Bn.state.spotShadowMap,Vt),Bn.state.pointShadowMap.length>0&&le.setValue(O,"pointShadowMap",Bn.state.pointShadowMap,Vt)),F.isSkinnedMesh){le.setOptional(O,F,"bindMatrix"),le.setOptional(O,F,"bindMatrixInverse");let Ve=F.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),le.setValue(O,"boneTexture",Ve.boneTexture,Vt))}F.isBatchedMesh&&(le.setOptional(O,F,"batchingTexture"),le.setValue(O,"batchingTexture",F._matricesTexture,Vt),le.setOptional(O,F,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",F._indirectTexture,Vt),le.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",F._colorsTexture,Vt));let Oi=V.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&Q.update(F,V,Cn),($s||Rt.receiveShadow!==F.receiveShadow)&&(Rt.receiveShadow=F.receiveShadow,le.setValue(O,"receiveShadow",F.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&L.environment!==null&&(vn.envMapIntensity.value=L.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=SD()),$s){if(le.setValue(O,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&xT(vn,Qa),_t&&P.fog===!0&&ht.refreshFogUniforms(vn,_t),ht.refreshMaterialUniforms(vn,P,rt,nt,A.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ve=y,un=0;for(let Ss of A.state.lightProbeGridArray)Ss.texture!==null&&(Ve.textures[un]=Ss.texture,Ve.min[un]=Ss.boundingBox.min,Ve.max[un]=Ss.boundingBox.max,Ve.resolution[un]=Ss.resolution,un++);for(let Ss in Ve)Ve[Ss].length=un;vn.probesSH.value=Ve.textures,vn.probesMin.value=Ve.min,vn.probesMax.value=Ve.max,vn.probesResolution.value=Ve.resolution}cl.upload(O,P_(Rt),vn,Vt)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(cl.upload(O,P_(Rt),vn,Vt),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&le.setValue(O,"center",F.center),le.setValue(O,"modelViewMatrix",F.modelViewMatrix),le.setValue(O,"normalMatrix",F.normalMatrix),le.setValue(O,"modelMatrix",F.matrixWorld),P.uniformsGroups!==void 0){let Ve=P.uniformsGroups;for(let un=0,Ss=Ve.length;un<Ss;un++){let z_=Ve[un];Dt.update(z_,Cn),Dt.bind(z_,Cn)}}return Cn}function xT(T,L){T.ambientLightColor.needsUpdate=L,T.lightProbe.needsUpdate=L,T.sunLights.needsUpdate=L,T.sunLightShadows.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function ST(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(T,L,V){let P=Ot.get(T);P.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),Ot.get(T.texture).__webglTexture=L,Ot.get(T.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:V,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,L){let V=Ot.get(T);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,V=0){it=T,X=L,G=V;let P=null,F=!1,_t=!1;if(T){let mt=Ot.get(T);if(mt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),et.copy(T.viewport),At.copy(T.scissor),It=T.scissorTest,yt.viewport(et),yt.scissor(At),yt.setScissorTest(It),W=-1;return}else if(mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(mt.__hasExternalTextures)Vt.rebindTextures(T,Ot.get(T.texture).__webglTexture,Ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Wt=T.depthTexture;if(mt.__boundDepthTexture!==Wt){if(Wt!==null&&Ot.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let Nt=Ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[L])?P=Nt[L][V]:P=Nt[L],F=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?P=Ot.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?P=Nt[V]:P=Nt,et.copy(T.viewport),At.copy(T.scissor),It=T.scissorTest}else et.copy(q).multiplyScalar(rt).floor(),At.copy(vt).multiplyScalar(rt).floor(),It=Xt;if(V!==0&&(P=k),yt.bindFramebuffer(O.FRAMEBUFFER,P)&&yt.drawBuffers(T,P),yt.viewport(et),yt.scissor(At),yt.setScissorTest(It),F){let mt=Ot.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+L,mt.__webglTexture,V)}else if(_t){let mt=L;for(let Tt=0;Tt<T.textures.length;Tt++){let Nt=Ot.get(T.textures[Tt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Tt,Nt.__webglTexture,V,mt)}}else if(T!==null&&V!==0){let mt=Ot.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,V)}W=-1};function F_(T){let L=Ot.get(T);return(L.__readFormat!==T.format||L.__readType!==T.type)&&(L.__readFormat=T.format,L.__readType=T.type,L.__formatReadable=Be.textureFormatReadable(T.format),L.__typeReadable=Be.textureTypeReadable(T.type)),L}this.readRenderTargetPixels=function(T,L,V,P,F,_t,wt,mt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Tt=Tt[wt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){yt.bindFramebuffer(O.FRAMEBUFFER,Tt);try{let Nt=T.textures[mt],Wt=Nt.format,te=Nt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Ct=F_(Nt);if(Ct.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-P&&V>=0&&V<=T.height-F&&O.readPixels(L,V,P,F,lt.convert(Wt),lt.convert(te),_t)}finally{let Nt=it!==null?Ot.get(it).__webglFramebuffer:null;yt.bindFramebuffer(O.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,L,V,P,F,_t,wt,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Tt=Tt[wt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(L>=0&&L<=T.width-P&&V>=0&&V<=T.height-F){yt.bindFramebuffer(O.FRAMEBUFFER,Tt);let Nt=T.textures[mt],Wt=Nt.format,te=Nt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Ct=F_(Nt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ee),O.bufferData(O.PIXEL_PACK_BUFFER,_t.byteLength,O.STREAM_READ),O.readPixels(L,V,P,F,lt.convert(Wt),lt.convert(te),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ke=it!==null?Ot.get(it).__webglFramebuffer:null;yt.bindFramebuffer(O.FRAMEBUFFER,Ke);let Ae=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await m1(O,Ae,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ee),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_t),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ee),O.deleteSync(Ae),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,L=null,V=0){let P=Math.pow(2,-V),F=Math.floor(T.image.width*P),_t=Math.floor(T.image.height*P),wt=L!==null?L.x:0,mt=L!==null?L.y:0;Vt.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,wt,mt,F,_t),yt.unbindTexture()},this.copyTextureToTexture=function(T,L,V=null,P=null,F=0,_t=0){let wt,mt,Tt,Nt,Wt,te,Ct,ee,Ke,Ae=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(V!==null)wt=V.max.x-V.min.x,mt=V.max.y-V.min.y,Tt=V.isBox3?V.max.z-V.min.z:1,Nt=V.min.x,Wt=V.min.y,te=V.isBox3?V.min.z:0;else{let le=Math.pow(2,-F);wt=Math.floor(Ae.width*le),mt=Math.floor(Ae.height*le),T.isDataArrayTexture?Tt=Ae.depth:T.isData3DTexture?Tt=Math.floor(Ae.depth*le):Tt=1,Nt=0,Wt=0,te=0}P!==null?(Ct=P.x,ee=P.y,Ke=P.z):(Ct=0,ee=0,Ke=0);let be=lt.convert(L.format),wn=lt.convert(L.type),Rt;L.isData3DTexture?(Vt.setTexture3D(L,0),Rt=O.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Vt.setTexture2DArray(L,0),Rt=O.TEXTURE_2D_ARRAY):(Vt.setTexture2D(L,0),Rt=O.TEXTURE_2D),yt.activeTexture(O.TEXTURE0),yt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,L.flipY),yt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),yt.pixelStorei(O.UNPACK_ALIGNMENT,L.unpackAlignment);let Bn=yt.getParameter(O.UNPACK_ROW_LENGTH),he=yt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ka=yt.getParameter(O.UNPACK_SKIP_PIXELS),Cn=yt.getParameter(O.UNPACK_SKIP_ROWS),lu=yt.getParameter(O.UNPACK_SKIP_IMAGES);yt.pixelStorei(O.UNPACK_ROW_LENGTH,Ae.width),yt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae.height),yt.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),yt.pixelStorei(O.UNPACK_SKIP_ROWS,Wt),yt.pixelStorei(O.UNPACK_SKIP_IMAGES,te);let $s=T.isDataArrayTexture||T.isData3DTexture,Qa=L.isDataArrayTexture||L.isData3DTexture;if(T.isDepthTexture){let le=Ot.get(T),vn=Ot.get(L),Oi=Ot.get(le.__renderTarget),Ve=Ot.get(vn.__renderTarget);yt.bindFramebuffer(O.READ_FRAMEBUFFER,Oi.__webglFramebuffer),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let un=0;un<Tt;un++)$s&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(T).__webglTexture,F,te+un),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(L).__webglTexture,_t,Ke+un)),O.blitFramebuffer(Nt,Wt,Nt+wt,Wt+mt,Ct,ee,Ct+wt,ee+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||Ot.has(T)){let le=Ot.get(T),vn=Ot.get(L);yt.bindFramebuffer(O.READ_FRAMEBUFFER,R),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let Oi=0;Oi<Tt;Oi++)$s?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.__webglTexture,F,te+Oi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,F),Qa?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vn.__webglTexture,_t,Ke+Oi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vn.__webglTexture,_t),F!==0?O.blitFramebuffer(Nt,Wt,Nt+wt,Wt+mt,Ct,ee,Ct+wt,ee+mt,O.COLOR_BUFFER_BIT,O.NEAREST):Qa?O.copyTexSubImage3D(Rt,_t,Ct,ee,Ke+Oi,Nt,Wt,wt,mt):O.copyTexSubImage2D(Rt,_t,Ct,ee,Nt,Wt,wt,mt);yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Qa?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Rt,_t,Ct,ee,Ke,wt,mt,Tt,be,wn,Ae.data):L.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,_t,Ct,ee,Ke,wt,mt,Tt,be,Ae.data):O.texSubImage3D(Rt,_t,Ct,ee,Ke,wt,mt,Tt,be,wn,Ae):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_t,Ct,ee,wt,mt,be,wn,Ae.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_t,Ct,ee,Ae.width,Ae.height,be,Ae.data):O.texSubImage2D(O.TEXTURE_2D,_t,Ct,ee,wt,mt,be,wn,Ae);yt.pixelStorei(O.UNPACK_ROW_LENGTH,Bn),yt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he),yt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ka),yt.pixelStorei(O.UNPACK_SKIP_ROWS,Cn),yt.pixelStorei(O.UNPACK_SKIP_IMAGES,lu),_t===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&O.generateMipmap(Rt),yt.unbindTexture()},this.initRenderTarget=function(T){Ot.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){X=0,G=0,it=null,yt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),n.unpackColorSpace=ie._getUnpackColorSpace()}};var b_=13214247,bD=14926170,TD=1776415,Xd=class extends Error{constructor(){super("WebGL is not available in this browser."),this.name="CinemaUnavailable"}};function tT(e,t=.32,n=.92){return new el({color:e,roughness:t,metalness:n})}var Wd=class{constructor(t){this.canvas=t,this.mode="hero",this.targets=null,this.current=null,this.raf=0,this.running=!1,this.pointer={x:0,y:0},this.pointerTarget={x:0,y:0},this.clock=new Wc,this.doorSpin=.05,this.baseTiltX=.14,this.baseTiltY=-.18,this.reducedMotion=!1;try{this.renderer=new Gd({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{throw new Xd}if(!this.renderer.getContext())throw new Xd;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=kn,this.renderer.toneMapping=Zc,this.renderer.toneMappingExposure=.95,this.scene=new Rc,this.scene.background=new Zt(0),this.scene.fog=new Cc(0,.045),this.camera=new An(55,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,.4,7.4),this.scene.add(new Xc(2761750,1.4));let n=new kc(16767354,700,40,Math.PI/5,.5,1.6);n.position.set(5,7,6),this.scene.add(n);let i=new il(b_,60,30,1.8);i.position.set(-5,-2,-2),this.scene.add(i);let s=new il(16773824,25,25,2);s.position.set(0,-4,4),this.scene.add(s),this.door=this.buildDoor(),this.scene.add(this.door),this.particles=this.buildParticles(),this.scene.add(this.particles),this.setMode("hero"),this.current={...this.targets},this.applyMode(this.current),this.onResize=()=>this.resize(),this.onPointer=a=>{this.pointerTarget.x=(a.clientX/window.innerWidth-.5)*2,this.pointerTarget.y=(a.clientY/window.innerHeight-.5)*2},this.onVisibility=()=>{document.hidden?this.stop():this.reducedMotion||this.start()},window.addEventListener("resize",this.onResize),window.addEventListener("pointermove",this.onPointer),document.addEventListener("visibilitychange",this.onVisibility),this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches}buildDoor(){let t=new ks,n=tT(b_),i=tT(bD,.25,.95),s=new el({color:TD,roughness:.45,metalness:.85});t.add(new _n(new Cr(2.3,.14,24,96),n)),t.add(new _n(new Cr(1.82,.05,16,96),i));let a=new _n(new tl(1.78,1.78,.14,64),s);a.rotation.x=Math.PI/2,a.position.z=-.06,t.add(a);for(let l=0;l<8;l++){let c=new _n(new Ga(.1,1.62,.1),i),f=l/8*Math.PI*2;c.position.set(Math.sin(f)*.95,Math.cos(f)*.95,.05),c.rotation.z=-f,t.add(c)}let r=new _n(new tl(.52,.52,.3,48),n);r.rotation.x=Math.PI/2,r.position.z=.12,t.add(r);let o=new _n(new Cr(.52,.06,16,48),i);o.position.z=.28,t.add(o);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,f=new _n(new zc(.09,16,16),i);f.position.set(Math.sin(c)*2.3,Math.cos(c)*2.3,0),t.add(f)}return t.rotation.set(.14,-.18,0),t}buildParticles(){let n=new Float32Array(1500),i=new Float32Array(500*3),s=new Zt;for(let u=0;u<500;u++){n[u*3]=(Math.random()-.5)*22,n[u*3+1]=(Math.random()-.5)*13,n[u*3+2]=(Math.random()-.5)*10-2;let d=.35+Math.random()*.5;s.setHex(Math.random()<.8?b_:16773824).multiplyScalar(d),i[u*3]=s.r,i[u*3+1]=s.g,i[u*3+2]=s.b}let a=new ni;a.setAttribute("position",new _i(n,3)),a.setAttribute("color",new _i(i,3));let r=document.createElement("canvas");r.width=64,r.height=64;let o=r.getContext("2d"),l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.35,"rgba(255,255,255,0.7)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,64,64);let c=new Ic(r),f=new $o({size:.14,map:c,vertexColors:!0,transparent:!0,opacity:.75,blending:Yc,depthWrite:!1,sizeAttenuation:!0}),p=new Uc(a,f);return p.userData.speeds=new Float32Array(500).map(()=>.05+Math.random()*.12),p.userData.sprite=c,p}setMode(t){this.mode=t,this.targets=t==="ambient"?{doorScale:.42,doorX:5.8,doorY:-2.7,doorZ:-2.6,camZ:8.2,spin:.02,particleOpacity:.3,tiltX:.1,tiltY:-.12}:{doorScale:.82,doorX:0,doorY:1.15,doorZ:0,camZ:8,spin:.05,particleOpacity:.65,tiltX:.14,tiltY:-.18},this.current||(this.current={...this.targets})}applyMode(t){this.door.scale.setScalar(t.doorScale),this.door.position.set(t.doorX,t.doorY,t.doorZ),this.camera.position.z=t.camZ,this.particles.material.opacity=t.particleOpacity,this.doorSpin=t.spin,this.baseTiltX=t.tiltX,this.baseTiltY=t.tiltY}resize(){let t=window.innerWidth,n=window.innerHeight;this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}frame(){if(!this.running)return;this.clock.update();let t=Math.min(this.clock.getDelta(),.05),n=this.clock.getElapsed(),i=1-Math.exp(-t*2.2);for(let r of Object.keys(this.targets))this.current[r]+=(this.targets[r]-this.current[r])*i;this.applyMode(this.current),this.door.rotation.z+=this.doorSpin*t,this.door.rotation.x=this.baseTiltX+Math.sin(n*.18)*.03,this.door.rotation.y=this.baseTiltY+Math.cos(n*.14)*.04,this.pointer.x+=(this.pointerTarget.x-this.pointer.x)*.04,this.pointer.y+=(this.pointerTarget.y-this.pointer.y)*.04,this.camera.position.x=this.pointer.x*.45,this.camera.position.y=.4-this.pointer.y*.3,this.camera.lookAt(0,.2,0);let s=this.particles.geometry.attributes.position,a=this.particles.userData.speeds;for(let r=0;r<a.length;r++){let o=s.getY(r)+a[r]*t;o>6.5&&(o=-6.5),s.setY(r,o)}s.needsUpdate=!0,this.particles.rotation.y=Math.sin(n*.02)*.08,this.renderer.render(this.scene,this.camera),this.raf=requestAnimationFrame(()=>this.frame())}start(){if(!this.running){if(this.reducedMotion){this.applyMode(this.targets),this.renderer.render(this.scene,this.camera);return}this.running=!0,this.clock.reset(),this.raf=requestAnimationFrame(()=>this.frame())}}stop(){this.running=!1,cancelAnimationFrame(this.raf)}dispose(){this.stop(),window.removeEventListener("resize",this.onResize),window.removeEventListener("pointermove",this.onPointer),document.removeEventListener("visibilitychange",this.onVisibility),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>{n.map&&n.map.dispose(),n.dispose()})}),this.particles.userData.sprite&&this.particles.userData.sprite.dispose(),this.renderer.dispose()}};var aT=We(Yn());function sT({mode:e}){let t=(0,Ya.useRef)(null),n=(0,Ya.useRef)(null),[i,s]=(0,Ya.useState)(!1);return(0,Ya.useEffect)(()=>{let a=null;try{a=new Wd(t.current),n.current=a,a.setMode(e),a.start()}catch(r){console.error("Cinematic scene failed to start:",r),s(!0)}return()=>{a&&a.dispose(),n.current=null}},[]),(0,Ya.useEffect)(()=>{n.current&&n.current.setMode(e)},[e]),i?null:(0,aT.jsx)("canvas",{id:"cinemaCanvas",ref:t,className:"cinema-canvas","aria-hidden":"true"})}var Ge=We(Ki());var Oe=We(Ki());async function rT(e,t){let n=new TextEncoder,i=crypto.getRandomValues(new Uint8Array(16)),s=crypto.getRandomValues(new Uint8Array(12)),a=await crypto.subtle.importKey("raw",n.encode(t),"PBKDF2",!1,["deriveKey"]),r=await crypto.subtle.deriveKey({name:"PBKDF2",salt:i,iterations:2e5,hash:"SHA-256"},a,{name:"AES-GCM",length:256},!1,["encrypt"]),o=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:s},r,e)),l=new Uint8Array(28+o.length);return l.set(i,0),l.set(s,16),l.set(o,28),l}async function oT(e,t){let n=new TextEncoder,i=e.slice(0,16),s=e.slice(16,28),a=e.slice(28),r=await crypto.subtle.importKey("raw",n.encode(t),"PBKDF2",!1,["deriveKey"]),o=await crypto.subtle.deriveKey({name:"PBKDF2",salt:i,iterations:2e5,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["decrypt"]);return await crypto.subtle.decrypt({name:"AES-GCM",iv:s},o,a)}var AI=We(Ki()),Or=We(Yn()),hl={theme:"dark",accent:"#c9a227",app_name:"VAULT",welcome_message:"Armored vault \u2014 your files, locked down.",density:"comfortable"},lT=["#c9a227","#5b8cff","#22c55e","#f59e0b","#ef4444","#a855f7"];function wD(e){return{length:e.length>=8,letter:/[A-Za-z]/.test(e),number:/[0-9]/.test(e),special:/[!@#$%^&*_\-+=]/.test(e)}}function Yd(e){return e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":e<1024*1024*1024?(e/1024/1024).toFixed(1)+" MB":(e/1024/1024/1024).toFixed(2)+" GB"}function Zd({small:e}){return(0,Or.jsxs)("svg",{className:e?"shield-mark small":"shield-mark",viewBox:"0 0 24 26",fill:"none","aria-hidden":"true",children:[(0,Or.jsx)("path",{d:"M12 1 L22 5 V13 C22 19 17 23.5 12 25 C7 23.5 2 19 2 13 V5 Z",stroke:"#c9a227",strokeWidth:"1.6",fill:"rgba(201,162,39,.12)"}),(0,Or.jsx)("path",{d:"M8 12.5 L11 15.5 L16.5 9.5",stroke:"#c9a227",strokeWidth:"1.8",fill:"none"})]})}function Jd({password:e,id:t}){let n=wD(e);return(0,Or.jsx)("ul",{id:t,className:"checklist",children:[["length","At least 8 characters"],["letter","At least one letter"],["number","At least one number"],["special","At least one special character (! @ # $ % ^ & * _ - + =)"]].map(([s,a])=>(0,Or.jsx)("li",{"data-rule":s,className:n[s]?"done":"",children:a},s))})}var bt=We(Yn());function Kd(e){return Yd(e)}function CD(e,t){let n=document.createElement("a"),i=URL.createObjectURL(e);n.href=i,n.download=t,n.click(),URL.revokeObjectURL(i)}async function cT(e,t,n){let i=t?`/api/files/${e.file_id}/versions/${t}/download`:`/api/files/${e.file_id}/download`,s=await La(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:n})});if(!s.ok){let r=await s.json().catch(()=>({}));throw new Error(r.detail||"Download failed: "+s.status)}let a=await s.blob();if(s.headers.get("X-Client-Encrypted")==="true")try{let r=await oT(new Uint8Array(await a.arrayBuffer()),n);a=new Blob([r])}catch{throw new Error("Wrong file password \u2014 browser decryption failed.")}CD(a,e.filename)}function T_({f:e,onChanged:t,selectable:n,checked:i,onToggleSelect:s}){let[a,r]=(0,Oe.useState)(null),[o,l]=(0,Oe.useState)(""),[c,f]=(0,Oe.useState)(""),[p,u]=(0,Oe.useState)(null),[d,g]=(0,Oe.useState)(""),[S,_]=(0,Oe.useState)(""),[h,m]=(0,Oe.useState)(""),[x,y]=(0,Oe.useState)(""),[E,A]=(0,Oe.useState)(""),[v,M]=(0,Oe.useState)(""),[U,C]=(0,Oe.useState)(""),[D,I]=(0,Oe.useState)(""),[k,R]=(0,Oe.useState)(""),[H,X]=(0,Oe.useState)("");async function G(){g("");try{let nt=await ae(`/api/files/${e.file_id}/versions`);u(nt)}catch(nt){g(nt.message)}}function it(nt){let rt=a===nt?null:nt;r(rt),rt==="versions"&&G(),rt!=="share"&&(y(""),A("")),rt!=="download"&&f(""),rt==="edit"&&(M(e.filename||""),C(e.label||""),I(e.category||""),R(e.notes||""),X(""))}async function W(){X("");try{await ae(`/api/files/${e.file_id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:v,label:U,category:D,notes:k})}),r(null),t()}catch(nt){X(nt.message)}}async function $(nt){f("");try{await cT(e,nt,o),r(null),l("")}catch(rt){f(rt.message)}}async function et(nt){try{await ae(`/api/files/${e.file_id}/versions/${nt}/restore`,{method:"POST"}),t(),G()}catch(rt){g(rt.message)}}async function At(){g("");try{await ae(`/api/files/${e.file_id}/duplicate`,{method:"POST"}),t()}catch(nt){g(nt.message)}}async function It(){g("");try{await ae(`/api/files/${e.file_id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pinned:!e.pinned})}),t()}catch(nt){g(nt.message)}}async function Z(){if(window.confirm("Securely delete "+e.filename+" (all versions)?"))try{await ae("/api/files/"+e.file_id,{method:"DELETE"}),t()}catch(nt){g(nt.message)}}async function ut(){A(""),y("");try{let nt=await ae(`/api/files/${e.file_id}/share`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:h,file_password:S,expires_in_hours:72})});y(window.location.origin+nt.url)}catch(nt){A(nt.message)}}let xt=`${Yd(e.size)} \xB7 ${e.category||"\u2014"} \xB7 ${e.label||""} \xB7 v${e.current_version} \xB7 ${String(e.created_at||"").slice(0,10)}${e.client_encrypted?" \xB7 browser-encrypted":""}`;return(0,bt.jsxs)("li",{children:[n&&(0,bt.jsx)("input",{type:"checkbox",className:"rowcheck","aria-label":"Select "+e.filename,checked:!!i,onChange:()=>s&&s(e.file_id)}),(0,bt.jsx)("span",{className:"filethumb","aria-hidden":"true",children:String(e.filename||"?").charAt(0).toUpperCase()}),(0,bt.jsxs)("span",{className:"name",children:[e.pinned?"\u{1F4CC} ":"",e.filename]}),(0,bt.jsx)("span",{className:"meta",children:xt}),(0,bt.jsx)("button",{type:"button",onClick:()=>it("download"),children:"Download"}),(0,bt.jsx)("button",{type:"button",className:"ghost",onClick:()=>it("versions"),children:"Versions"}),(0,bt.jsx)("button",{type:"button",className:"ghost",onClick:()=>it("share"),children:"Share"}),(0,bt.jsx)("button",{type:"button",className:"ghost",onClick:()=>it("edit"),children:"Edit details"}),(0,bt.jsx)("button",{type:"button",className:"ghost",onClick:At,children:"Make a copy"}),(0,bt.jsx)("button",{type:"button",className:"ghost",onClick:It,children:e.pinned?"Unpin":"Pin"}),(0,bt.jsx)("button",{type:"button",className:"danger",onClick:Z,children:"Delete"}),a==="download"&&(0,bt.jsxs)("div",{className:"inlinebox",children:[(0,bt.jsxs)("label",{children:["File password",(0,bt.jsx)("input",{type:"password",placeholder:"File password",value:o,onChange:nt=>l(nt.target.value),onKeyDown:nt=>{nt.key==="Enter"&&$()}})]}),c&&(0,bt.jsx)("p",{className:"error",children:c}),(0,bt.jsx)("button",{type:"button",onClick:()=>$(),children:"Download now"})]}),a==="versions"&&(0,bt.jsxs)("div",{className:"inlinebox",children:[d&&(0,bt.jsx)("p",{className:"error",children:d}),p===null&&(0,bt.jsx)("p",{className:"muted",children:"Loading versions\u2026"}),p&&p.length===0&&(0,bt.jsx)("p",{className:"muted",children:"No versions."}),p&&p.map(nt=>(0,bt.jsxs)("div",{className:"versionrow",children:[(0,bt.jsxs)("span",{children:["v",nt.version," \u2014 ",Yd(nt.size)," \u2014 ",String(nt.created_at||"").slice(0,10)]}),(0,bt.jsx)("button",{type:"button",className:"ghost",onClick:()=>{let rt=o||window.prompt("File password for "+e.filename+":");rt!==null&&cT(e,nt.version,rt).catch(Pt=>g(Pt.message))},children:"Download"}),nt.version!==e.current_version&&(0,bt.jsx)("button",{type:"button",className:"ghost",onClick:()=>et(nt.version),children:"Restore"}),nt.version===e.current_version&&(0,bt.jsx)("span",{className:"muted",children:"current"})]},nt.version))]}),a==="edit"&&(0,bt.jsxs)("div",{className:"inlinebox",children:[(0,bt.jsxs)("label",{children:["Filename",(0,bt.jsx)("input",{type:"text",placeholder:"e.g. passport.pdf",value:v,onChange:nt=>M(nt.target.value)})]}),(0,bt.jsxs)("label",{children:["Label",(0,bt.jsx)("input",{type:"text",placeholder:"e.g. Passport scan",value:U,onChange:nt=>C(nt.target.value)})]}),(0,bt.jsxs)("label",{children:["Category",(0,bt.jsx)("input",{type:"text",placeholder:"e.g. Personal",value:D,onChange:nt=>I(nt.target.value)})]}),(0,bt.jsxs)("label",{children:["Notes",(0,bt.jsx)("input",{type:"text",placeholder:"Optional",value:k,onChange:nt=>R(nt.target.value)})]}),H&&(0,bt.jsx)("p",{className:"error",children:H}),(0,bt.jsx)("button",{type:"button",onClick:W,children:"Save details"})]}),a==="share"&&(0,bt.jsxs)("div",{className:"inlinebox",children:[(0,bt.jsxs)("label",{children:["File password (to create the share)",(0,bt.jsx)("input",{type:"password",placeholder:"File password",value:S,onChange:nt=>_(nt.target.value)})]}),(0,bt.jsxs)("label",{children:["Share password (at least 8 characters)",(0,bt.jsx)("input",{type:"password",placeholder:"Share password",value:h,onChange:nt=>m(nt.target.value)})]}),E&&(0,bt.jsx)("p",{className:"error",children:E}),x&&(0,bt.jsxs)("p",{className:"muted",children:["Share link (expires in 72 hours):",(0,bt.jsx)("br",{}),(0,bt.jsx)("code",{children:x})]}),(0,bt.jsx)("button",{type:"button",onClick:ut,children:"Create share link"})]})]})}function uT({appearance:e,onUploaded:t}){let[n,i]=(0,Oe.useState)([]),[s,a]=(0,Oe.useState)(""),[r,o]=(0,Oe.useState)(!0),[l,c]=(0,Oe.useState)(""),[f,p]=(0,Oe.useState)(""),[u,d]=(0,Oe.useState)(""),[g,S]=(0,Oe.useState)(""),[_,h]=(0,Oe.useState)(!1),m=(0,Oe.useRef)(null);function x(E){let A=Array.from(E).map(v=>({file:v,status:"queued"}));i(v=>[...v,...A])}async function y(){if(S(""),!n.length){S("Choose files first.");return}if(s.length<8){S("File password must be at least 8 characters.");return}i(E=>E.map(A=>({...A,status:"uploading\u2026"})));try{let E=new FormData;for(let C of n){let D=C.file;if(r){let I=new Uint8Array(await C.file.arrayBuffer());D=new Blob([await rT(I,s)],{type:C.file.type})}E.append("files",D,C.file.name)}E.append("password",s),E.append("label",l),E.append("category",f),E.append("notes",u),E.append("client_encrypted",r?"true":"false");let A=await ae("/api/files/upload-many",{method:"POST",body:E}),v=new Map(A.results.map(C=>[C.filename,C])),U=n.map(C=>{let D=v.get(C.file.name);return{...C,status:D&&D.status==="ok"?"done":"failed: "+(D?D.detail:"unknown")}}).filter(C=>C.status.startsWith("failed"));i(U),a(""),m.current&&(m.current.value=""),A.failed&&S(A.failed+" file(s) failed \u2014 they are still queued, fix and retry."),t()}catch(E){i(A=>A.map(v=>({...v,status:"failed: "+E.message}))),S(E.message)}}return(0,bt.jsxs)("div",{id:"panel-upload",className:"panel",children:[(0,bt.jsx)("p",{className:"num",children:"01 / Upload"}),(0,bt.jsx)("h2",{children:"Your files, armored."}),(0,bt.jsx)("p",{id:"welcomeMsg",className:"muted",children:e.welcome_message}),(0,bt.jsxs)("div",{id:"dropzone",className:_?"dropzone over":"dropzone",onClick:()=>m.current&&m.current.click(),onDragOver:E=>{E.preventDefault(),h(!0)},onDragLeave:()=>h(!1),onDrop:E=>{E.preventDefault(),h(!1),E.dataTransfer.files.length&&x(E.dataTransfer.files)},children:["Drag files here, or click to add",(0,bt.jsx)("input",{id:"fileInput",ref:m,type:"file",multiple:!0,onChange:E=>{x(E.target.files),E.target.value=""}})]}),(0,bt.jsxs)("ul",{id:"queueList",className:"filelist",children:[n.map((E,A)=>(0,bt.jsxs)("li",{children:[(0,bt.jsx)("span",{className:"filethumb","aria-hidden":"true",children:String(E.file.name||"?").charAt(0).toUpperCase()}),(0,bt.jsx)("span",{className:"name",children:E.file.name}),(0,bt.jsxs)("span",{className:"meta",children:[Kd(E.file.size)," \xB7 ",E.file.type||"unknown type"," \xB7 ",E.status]}),(0,bt.jsx)("button",{type:"button",className:"ghost",onClick:()=>i(v=>v.filter((M,U)=>U!==A)),children:"Remove"})]},E.file.name+A)),!n.length&&(0,bt.jsx)("li",{className:"muted",children:"No files queued \u2014 pick or drop some above."})]}),(0,bt.jsxs)("label",{children:["File password",(0,bt.jsx)("input",{id:"filePassword",type:"password",placeholder:"At least 8 characters",value:s,onChange:E=>a(E.target.value)})]}),(0,bt.jsxs)("label",{className:"checkline",children:[(0,bt.jsx)("input",{id:"clientEncrypt",type:"checkbox",className:"check",checked:r,onChange:E=>o(E.target.checked)}),"Encrypt in my browser first"]}),(0,bt.jsxs)("label",{children:["Label",(0,bt.jsx)("input",{id:"label",placeholder:"e.g. Passport scan",value:l,onChange:E=>c(E.target.value)})]}),(0,bt.jsxs)("label",{children:["Category",(0,bt.jsx)("input",{id:"category",placeholder:"e.g. Personal",value:f,onChange:E=>p(E.target.value)})]}),(0,bt.jsxs)("label",{children:["Notes",(0,bt.jsx)("input",{id:"notes",placeholder:"Optional",value:u,onChange:E=>d(E.target.value)})]}),(0,bt.jsx)("p",{id:"uploadError",className:"error",children:g}),(0,bt.jsx)("button",{id:"uploadBtn",type:"button",onClick:y,children:"Upload all"})]})}var Xe=We(Ki());function E_(){return typeof window<"u"&&!!window.PublicKeyCredential&&!!navigator.credentials&&typeof navigator.credentials.create=="function"&&typeof navigator.credentials.get=="function"}async function jd(){if(!E_())return!1;try{if(typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable=="function")return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch{}return!1}function Qd(e){let t=e.replace(/-/g,"+").replace(/_/g,"/"),n=t+"=".repeat((4-t.length%4)%4),i=atob(n),s=new Uint8Array(i.length);for(let a=0;a<i.length;a++)s[a]=i.charCodeAt(a);return s}function Za(e){let t="",n=e instanceof Uint8Array?e:new Uint8Array(e);for(let i=0;i<n.length;i++)t+=String.fromCharCode(n[i]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function hT(e){let t=await e("/api/auth/webauthn/register/options",{method:"POST"}),n={challenge:Qd(t.challenge),rp:t.rp,user:{id:Qd(t.user.id),name:t.user.name,displayName:t.user.displayName},pubKeyCredParams:t.pubKeyCredParams,authenticatorSelection:t.authenticatorSelection,timeout:t.timeout,attestation:t.attestation},i=await navigator.credentials.create({publicKey:n}),s=i.response,a=typeof s.getTransports=="function"?s.getTransports():[];return(await e("/api/auth/webauthn/register/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:i.id,rawId:Za(i.rawId),type:i.type,transports:a,response:{attestationObject:Za(s.attestationObject),clientDataJSON:Za(s.clientDataJSON)}})})).credential_id}async function fT(e,t){let n=await e("/api/auth/webauthn/login/options",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:t})}),i={challenge:Qd(n.challenge),rpId:n.rpId,allowCredentials:(n.allowCredentials||[]).map(r=>({type:r.type,id:Qd(r.id)})),userVerification:n.userVerification,timeout:n.timeout},s=await navigator.credentials.get({publicKey:i}),a=s.response;return e("/api/auth/webauthn/login/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:s.id,rawId:Za(s.rawId),type:s.type,response:{authenticatorData:Za(a.authenticatorData),clientDataJSON:Za(a.clientDataJSON),signature:Za(a.signature),userHandle:a.userHandle?Za(a.userHandle):null}})})}var ct=We(Yn());function dT({username:e,appearance:t,applyAppearance:n,avatarUrl:i,onAvatarChanged:s,onClose:a}){let[r,o]=(0,Xe.useState)(e),[l,c]=(0,Xe.useState)("PNG, JPEG, GIF or WebP, max 2 MB."),[f,p]=(0,Xe.useState)(""),[u,d]=(0,Xe.useState)(""),[g,S]=(0,Xe.useState)(""),[_,h]=(0,Xe.useState)(""),[m,x]=(0,Xe.useState)(""),[y,E]=(0,Xe.useState)(""),[A,v]=(0,Xe.useState)(""),[M,U]=(0,Xe.useState)("Loading\u2026"),[C,D]=(0,Xe.useState)(null),[I,k]=(0,Xe.useState)(""),[R,H]=(0,Xe.useState)(""),[X,G]=(0,Xe.useState)(""),[it,W]=(0,Xe.useState)([]),[$,et]=(0,Xe.useState)([]),[At,It]=(0,Xe.useState)(!1),[Z,ut]=(0,Xe.useState)(""),xt=(0,Xe.useRef)(null);async function nt(){try{let ot=await ae("/api/auth/2fa/status");U(ot.totp_enabled?"2FA is on \u2014 login asks for a code after your password.":"2FA is off. Turn it on for extra protection \u2014 or leave it off.")}catch{U("Could not load 2FA status.")}}async function rt(){try{W(await ae("/api/files/audit"))}catch{}}async function Pt(){try{et(await ae("/api/auth/webauthn/credentials"))}catch{et([])}}(0,Xe.useEffect)(()=>{nt(),rt(),Pt();let ot=!1;return jd().then(oe=>{ot||It(oe)}),()=>{ot=!0}},[]);async function ue(){let ot=xt.current&&xt.current.files[0];if(!ot){c("Choose an image first.");return}if(ot.size>2*1024*1024){c("That image is over 2 MB \u2014 pick a smaller one.");return}c("Uploading\u2026");try{let oe=new FormData;oe.append("avatar",ot);let Pn=await La("/api/settings/avatar",{method:"POST",body:oe}),Zn=await Pn.json().catch(()=>({}));if(!Pn.ok)throw new Error(Zn.detail||"Upload failed.");c("Photo saved."),xt.current.value="",s()}catch(oe){c(oe.message)}}async function q(){if(S(""),!f.trim()||!u){S("Enter a new username and your password.");return}if(window.confirm("Your old username will become free \u2014 anyone can take it after this. Change your username to "+f.trim()+"?"))try{let ot=await ae("/api/auth/change-username",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({new_username:f.trim(),password:u})});Jh(ot.username,ot.access_token),o(ot.username),p(""),d(""),S("Username changed to "+ot.username+". Your old username is now free for anyone to take.")}catch(ot){S(ot.message)}}async function vt(){E("");try{await ae("/api/auth/change-password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:_,new_password:m})}),E("Password changed."),h(""),x("")}catch(ot){E(ot.message)}}async function Xt(){try{let ot=await ae("/api/settings/appearance",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});n(ot),v("Saved.")}catch(ot){v(ot.message)}}async function Ut(){try{let ot=await ae("/api/auth/2fa/setup",{method:"POST"});D(ot)}catch(ot){H(ot.message)}}async function Me(){try{let ot=await ae("/api/auth/2fa/enable",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:I.trim()})});G("Backup codes (save them now, each works once): "+ot.backup_codes.join(", ")),nt()}catch(ot){H(ot.message)}}async function Ie(){let ot=window.prompt("Your account password to turn off 2FA (leave blank to use an authenticator code instead):");if(ot!==null)try{let oe=ot?{password:ot}:{code:window.prompt("Authenticator code to turn off 2FA:")||""};await ae("/api/auth/2fa/disable",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(oe)}),nt()}catch(oe){window.alert(oe.message)}}async function ln(){ut("");try{let ot=await hT(ae);return ut("Fingerprint / Face ID registered \u2014 you can now unlock with it from the login page."),Pt(),ot}catch(ot){return ot&&ot.name==="NotAllowedError"?ut("Registration was cancelled \u2014 try again when ready."):ut(ot.message||"Could not register \u2014 this device or browser may not support it."),null}}async function De(ot){if(window.confirm("Remove this passkey? Password login still works."))try{await ae("/api/auth/webauthn/credentials/"+encodeURIComponent(ot),{method:"DELETE"}),Pt()}catch(oe){ut(oe.message)}}return(0,ct.jsxs)("div",{id:"panel-settings",className:"panel",children:[(0,ct.jsxs)("div",{className:"panelhead",children:[(0,ct.jsxs)("div",{children:[(0,ct.jsx)("p",{className:"num",children:"04 / Settings"}),(0,ct.jsx)("h2",{children:"Yours."})]}),(0,ct.jsx)("button",{id:"closeSettingsBtn",type:"button",className:"ghost",onClick:a,children:"Back"})]}),(0,ct.jsxs)("p",{className:"muted",id:"whoami",children:["Signed in as ",r]}),(0,ct.jsx)("h3",{children:"Account"}),(0,ct.jsxs)("div",{className:"account",children:[i&&(0,ct.jsx)("img",{id:"avatarBig",className:"avatar big",alt:"Profile photo",src:i}),(0,ct.jsxs)("div",{children:[(0,ct.jsxs)("label",{children:["Profile photo",(0,ct.jsx)("input",{id:"avatarInput",ref:xt,type:"file",accept:"image/png,image/jpeg,image/gif,image/webp"})]}),(0,ct.jsx)("p",{id:"avatarMsg",className:"muted",children:l}),(0,ct.jsx)("button",{id:"avatarBtn",type:"button",className:"ghost",onClick:ue,children:"Upload photo"})]})]}),(0,ct.jsx)("h3",{children:"Change username"}),(0,ct.jsx)("p",{className:"muted",children:"Your username can be changed. Your old username becomes free \u2014 anyone can take it, including you if you change back."}),(0,ct.jsxs)("label",{children:["New username",(0,ct.jsx)("input",{id:"newUsername",autoComplete:"off",placeholder:"New username",value:f,onChange:ot=>p(ot.target.value)})]}),(0,ct.jsxs)("label",{children:["Your password",(0,ct.jsx)("input",{id:"usernamePassword",type:"password",autoComplete:"current-password",placeholder:"To confirm the change",value:u,onChange:ot=>d(ot.target.value)})]}),(0,ct.jsx)("p",{id:"usernameMsg",className:"muted",children:g}),(0,ct.jsx)("button",{id:"changeUsernameBtn",type:"button",className:"ghost",onClick:q,children:"Change username"}),(0,ct.jsx)("h3",{children:"Change password"}),(0,ct.jsxs)("label",{children:["Current password",(0,ct.jsx)("input",{id:"currentPassword",type:"password",autoComplete:"current-password",value:_,onChange:ot=>h(ot.target.value)})]}),(0,ct.jsxs)("label",{children:["New password",(0,ct.jsx)("input",{id:"newPassword",type:"password",autoComplete:"new-password",value:m,onChange:ot=>x(ot.target.value)})]}),(0,ct.jsx)(Jd,{password:m,id:"newPwChecklist"}),(0,ct.jsx)("p",{id:"pwChangeMsg",className:"muted",children:y}),(0,ct.jsx)("button",{id:"changePwBtn",type:"button",className:"ghost",onClick:vt,children:"Change password"}),(0,ct.jsx)("h3",{children:"Customize"}),(0,ct.jsxs)("label",{children:["Theme",(0,ct.jsxs)("select",{id:"themeSelect",value:t.theme,onChange:ot=>n({...t,theme:ot.target.value}),children:[(0,ct.jsx)("option",{value:"dark",children:"Dark"}),(0,ct.jsx)("option",{value:"light",children:"Light"}),(0,ct.jsx)("option",{value:"system",children:"System"})]})]}),(0,ct.jsx)("label",{children:"Accent colour"}),(0,ct.jsx)("div",{id:"swatches",className:"swatches",children:lT.map(ot=>(0,ct.jsx)("button",{type:"button",className:t.accent.toLowerCase()===ot.toLowerCase()?"swatch selected":"swatch",style:{background:ot},title:ot,onClick:()=>n({...t,accent:ot})},ot))}),(0,ct.jsxs)("label",{children:["Custom accent",(0,ct.jsx)("input",{id:"accentInput",type:"color",value:t.accent,onChange:ot=>n({...t,accent:ot.target.value})})]}),(0,ct.jsxs)("label",{children:["App name",(0,ct.jsx)("input",{id:"appNameInput",maxLength:"40",placeholder:"VAULT",value:t.app_name,onChange:ot=>n({...t,app_name:ot.target.value||"VAULT"})})]}),(0,ct.jsxs)("label",{children:["Welcome message",(0,ct.jsx)("input",{id:"welcomeInput",maxLength:"200",placeholder:"Armored vault \u2014 your files, locked down.",value:t.welcome_message,onChange:ot=>n({...t,welcome_message:ot.target.value})})]}),(0,ct.jsxs)("label",{children:["Layout density",(0,ct.jsxs)("select",{id:"densitySelect",value:t.density,onChange:ot=>n({...t,density:ot.target.value}),children:[(0,ct.jsx)("option",{value:"comfortable",children:"Comfortable"}),(0,ct.jsx)("option",{value:"compact",children:"Compact"})]})]}),(0,ct.jsx)("p",{id:"customMsg",className:"muted",children:A}),(0,ct.jsxs)("div",{className:"row",children:[(0,ct.jsx)("button",{id:"saveCustomBtn",type:"button",onClick:Xt,children:"Save my look"}),(0,ct.jsx)("button",{id:"resetCustomBtn",type:"button",className:"ghost",onClick:async()=>{n({...hl}),await Xt(),v("Reset to the default VAULT look.")},children:"Reset to defaults"})]}),(0,ct.jsx)("h3",{children:"Two-factor authentication"}),(0,ct.jsx)("p",{className:"muted",id:"twoFaStatus",children:M}),(0,ct.jsxs)("div",{className:"row",children:[(0,ct.jsx)("button",{id:"twoFaSetupBtn",type:"button",className:"ghost",onClick:Ut,children:"Turn on 2FA"}),(0,ct.jsx)("button",{id:"twoFaDisableBtn",type:"button",className:"ghost",onClick:Ie,children:"Turn off 2FA"})]}),C&&(0,ct.jsxs)("div",{id:"twoFaSetupBox",children:[(0,ct.jsx)("p",{className:"muted",children:"Scan the QR code in your authenticator app, or type the secret in by hand. Then enter the 6-digit code to turn 2FA on."}),C.qr_png_base64&&(0,ct.jsx)("img",{id:"twoFaQr",alt:"2FA QR code",className:"qr",src:"data:image/png;base64,"+C.qr_png_base64}),(0,ct.jsxs)("p",{children:["Secret: ",(0,ct.jsx)("code",{id:"twoFaSecret",children:C.secret})]}),(0,ct.jsxs)("label",{children:["Authenticator code",(0,ct.jsx)("input",{id:"twoFaEnableCode",inputMode:"numeric",placeholder:"123456",value:I,onChange:ot=>k(ot.target.value)})]}),(0,ct.jsx)("p",{id:"twoFaSetupError",className:"error",children:R}),(0,ct.jsx)("button",{id:"twoFaEnableBtn",type:"button",onClick:Me,children:"Turn on 2FA"}),(0,ct.jsx)("p",{id:"twoFaBackup",className:"muted",children:X})]}),(0,ct.jsx)("h3",{children:"Fingerprint / Face ID"}),(0,ct.jsx)("p",{className:"muted",children:"Unlock with your fingerprint or Face ID instead of typing your password. Your password still works, and so does 2FA if it is on."}),E_()?At?(0,ct.jsxs)("div",{children:[(0,ct.jsx)("button",{id:"passkeyRegisterBtn",type:"button",className:"ghost",onClick:ln,children:"Register fingerprint / Face ID"}),(0,ct.jsx)("p",{id:"passkeyMsg",className:"muted",children:Z}),(0,ct.jsxs)("ul",{id:"passkeyList",className:"filelist",children:[$.map(ot=>(0,ct.jsxs)("li",{children:[(0,ct.jsx)("span",{className:"name",children:ot.name||"Fingerprint / Face ID"}),(0,ct.jsxs)("span",{className:"meta",children:["Added ",String(ot.created_at||"").slice(0,10)]}),(0,ct.jsx)("button",{type:"button",className:"danger",onClick:()=>De(ot.credential_id),children:"Remove"})]},ot.credential_id)),!$.length&&(0,ct.jsx)("li",{className:"muted",children:"No passkey registered yet."})]})]}):(0,ct.jsx)("p",{className:"muted",id:"passkeyUnavailable",children:"No fingerprint reader or Face ID was found on this device \u2014 password login still works."}):(0,ct.jsx)("p",{className:"muted",id:"passkeyUnavailable",children:"This browser does not support fingerprint / Face ID unlock \u2014 password login still works."}),(0,ct.jsx)("h3",{children:"Recent activity"}),(0,ct.jsxs)("ul",{id:"auditList",className:"filelist",children:[it.slice(0,10).map((ot,oe)=>(0,ct.jsxs)("li",{children:[String(ot.timestamp||"").slice(0,19).replace("T"," ")," \xB7 ",ot.action,ot.detail?" \u2014 "+ot.detail:""]},oe)),!it.length&&(0,ct.jsx)("li",{className:"muted",children:"No activity yet."})]})]})}var Et=We(Yn());function pT({username:e,appearance:t,applyAppearance:n,onLogout:i}){let[s,a]=(0,Ge.useState)("upload"),[r,o]=(0,Ge.useState)(!1),[l,c]=(0,Ge.useState)(!1),[f,p]=(0,Ge.useState)(""),[u,d]=(0,Ge.useState)([]),[g,S]=(0,Ge.useState)(null),[_,h]=(0,Ge.useState)(""),[m,x]=(0,Ge.useState)(""),[y,E]=(0,Ge.useState)("newest"),[A,v]=(0,Ge.useState)(""),[M,U]=(0,Ge.useState)([]),[C,D]=(0,Ge.useState)(""),I=(0,Ge.useRef)(null),k=(0,Ge.useRef)(""),R=(0,Ge.useCallback)(async()=>{h("");try{let q=await ae("/api/files");d(q)}catch(q){h(q.message)}try{S(await ae("/api/files/usage"))}catch{}},[]),H=(0,Ge.useCallback)(async()=>{try{let q=await La("/api/settings/avatar");if(!q.ok)throw new Error("no avatar");let vt=await q.blob();k.current&&URL.revokeObjectURL(k.current);let Xt=URL.createObjectURL(vt);k.current=Xt,p(Xt)}catch{p("")}},[]);(0,Ge.useEffect)(()=>{let q=mc();if(!("WebSocket"in window)||!q)return;let vt=new WebSocket((window.location.protocol==="https:"?"wss://":"ws://")+window.location.host+"/ws?token="+encodeURIComponent(q));return I.current=vt,vt.onopen=()=>c(!0),vt.onclose=()=>c(!1),vt.onmessage=Xt=>{try{JSON.parse(Xt.data).type==="file_changed"&&R()}catch{}},()=>{vt.close(),I.current=null}},[R]),(0,Ge.useEffect)(()=>{R(),H()},[R,H]),(0,Ge.useEffect)(()=>{(s==="all"||s==="recent")&&R()},[s,R]),(0,Ge.useEffect)(()=>{function q(vt){r&&!vt.target.closest(".menu")&&o(!1)}return document.addEventListener("click",q),()=>document.removeEventListener("click",q)},[r]);function X(q){o(!1),a(q)}function G(q){U(vt=>vt.includes(q)?vt.filter(Xt=>Xt!==q):[...vt,q])}function it(q){let vt=q.map(Ut=>Ut.file_id),Xt=vt.length>0&&vt.every(Ut=>M.includes(Ut));U(Ut=>Xt?Ut.filter(Me=>!vt.includes(Me)):[...new Set([...Ut,...vt])])}async function W(){if(!M.length)return;let q=window.prompt("File password for the selected files (one password is applied to all of them):");if(q){D("");try{let vt=await La("/api/files/download-zip",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:M,password:q})});if(!vt.ok){let ln=await vt.json().catch(()=>({}));throw new Error(ln.detail||"Download failed: "+vt.status)}let Xt=await vt.blob(),Ut=URL.createObjectURL(Xt),Me=document.createElement("a");Me.href=Ut,Me.download="vault-files.zip",Me.click(),URL.revokeObjectURL(Ut);let Ie=vt.headers.get("X-Zip-Skipped");Ie&&D("Skipped (wrong password or browser-encrypted): "+Ie)}catch(vt){D(vt.message)}}}async function $(){D("");try{let q=await La("/api/files/export.csv");if(!q.ok){let Me=await q.json().catch(()=>({}));throw new Error(Me.detail||"Export failed: "+q.status)}let vt=await q.blob(),Xt=URL.createObjectURL(vt),Ut=document.createElement("a");Ut.href=Xt,Ut.download="vault-files.csv",Ut.click(),URL.revokeObjectURL(Xt)}catch(q){D(q.message)}}async function et(q){if(M.length){D("");try{await ae("/api/files/pin-many",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:M,pinned:q})}),R()}catch(vt){D(vt.message)}}}async function At(){if(!M.length)return;let q=window.prompt("Category for the selected files (leave empty to clear):");if(q!==null){D("");try{await ae("/api/files/category-many",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:M,category:q})}),R()}catch(vt){D(vt.message)}}}async function It(){if(M.length&&window.confirm("Make a copy of "+M.length+" selected file"+(M.length===1?"":"s")+"?")){D("");try{await ae("/api/files/duplicate-many",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:M})}),R()}catch(q){D(q.message)}}}async function Z(){if(!M.length||!window.confirm("Securely delete "+M.length+" file"+(M.length===1?"":"s")+" (all versions)?"))return;D("");let q=0;for(let vt of M)try{await ae("/api/files/"+vt,{method:"DELETE"})}catch{q+=1}U([]),q&&D(q+" file(s) could not be deleted \u2014 they are still listed."),R()}let ut=[...u].sort((q,vt)=>String(vt.created_at||"").localeCompare(String(q.created_at||""))).slice(0,10),xt=m.trim().toLowerCase(),nt=xt?u.filter(q=>[q.filename,q.label,q.category,q.notes].some(vt=>String(vt||"").toLowerCase().includes(xt))):u,rt=[...new Set(u.map(q=>String(q.category||"").trim()).filter(Boolean))].sort(),ue=[...A?nt.filter(q=>String(q.category||"").trim()===A):nt].sort((q,vt)=>!!q.pinned!=!!vt.pinned?q.pinned?-1:1:y==="oldest"?String(q.created_at||"").localeCompare(String(vt.created_at||"")):y==="name"?String(q.filename||"").localeCompare(String(vt.filename||"")):y==="name-desc"?String(vt.filename||"").localeCompare(String(q.filename||"")):y==="largest"?(vt.size||0)-(q.size||0):y==="smallest"?(q.size||0)-(vt.size||0):String(vt.created_at||"").localeCompare(String(q.created_at||"")));return(0,Et.jsxs)("section",{id:"view-dashboard",className:"view",children:[(0,Et.jsxs)("header",{className:"topbar",children:[(0,Et.jsxs)("span",{className:"brand",children:[(0,Et.jsx)(Zd,{small:!0}),(0,Et.jsx)("span",{id:"dashTitle",children:t.app_name})]}),(0,Et.jsx)("span",{id:"liveDot",className:l?"livedot":"livedot off",title:"Live sync",children:l?"live":"offline"}),(0,Et.jsxs)("div",{className:"topright",children:[f&&(0,Et.jsx)("img",{id:"avatarImg",className:"avatar",alt:"Profile photo",src:f}),(0,Et.jsxs)("div",{className:"menu",children:[(0,Et.jsx)("button",{id:"menuBtn",type:"button",className:"ghost",onClick:q=>{q.stopPropagation(),o(vt=>!vt)},children:"Menu"}),r?(0,Et.jsxs)("div",{id:"menuDrop",className:"menudrop",children:[(0,Et.jsx)("button",{id:"menuCustomize",type:"button",onClick:()=>X("settings"),children:"Customize"}),(0,Et.jsx)("button",{id:"menuRecent",type:"button",onClick:()=>X("recent"),children:"Recently added files"}),(0,Et.jsx)("button",{id:"menuAll",type:"button",onClick:()=>X("all"),children:"All files"}),(0,Et.jsx)("button",{id:"menuUpload",type:"button",onClick:()=>X("upload"),children:"Upload"}),(0,Et.jsx)("button",{id:"menuSettings",type:"button",onClick:()=>X("settings"),children:"Settings"}),(0,Et.jsx)("button",{id:"menuLogout",type:"button",onClick:i,children:"Log out"})]}):null]})]})]}),(0,Et.jsxs)("div",{className:"dash",children:[s==="upload"&&(0,Et.jsx)(uT,{appearance:t,onUploaded:R}),s==="recent"&&(0,Et.jsxs)("div",{id:"panel-recent",className:"panel",children:[(0,Et.jsxs)("div",{className:"panelhead",children:[(0,Et.jsxs)("div",{children:[(0,Et.jsx)("p",{className:"num",children:"02 / Recently added"}),(0,Et.jsx)("h2",{children:"Latest first."})]}),(0,Et.jsx)("button",{id:"closeRecentBtn",type:"button",className:"ghost",onClick:()=>a("upload"),children:"Close"})]}),(0,Et.jsx)("p",{id:"recentError",className:"error",children:_}),(0,Et.jsxs)("ul",{id:"recentList",className:"filelist",children:[ut.map(q=>(0,Et.jsx)(T_,{f:q,onChanged:R},q.file_id)),!ut.length&&(0,Et.jsx)("li",{className:"muted",children:"Nothing uploaded yet."})]})]}),s==="all"&&(0,Et.jsxs)("div",{id:"panel-all",className:"panel",children:[(0,Et.jsxs)("div",{className:"panelhead",children:[(0,Et.jsxs)("div",{children:[(0,Et.jsx)("p",{className:"num",children:"03 / All files"}),(0,Et.jsx)("h2",{children:"Everything."})]}),(0,Et.jsx)("button",{id:"closeAllBtn",type:"button",className:"ghost",onClick:()=>a("upload"),children:"Close"})]}),(0,Et.jsx)("input",{id:"search",type:"search",placeholder:"Search by name, label, category or notes",value:m,onChange:q=>x(q.target.value)}),(xt||A)&&(0,Et.jsxs)("p",{id:"matchCount",className:"muted",children:[ue.length," of ",u.length," file",u.length===1?"":"s"," match",xt?` \u201C${m.trim()}\u201D`:"",xt&&A?" in ":"",A?`category \u201C${A}\u201D`:""]}),(0,Et.jsxs)("label",{className:"sortrow",htmlFor:"sortSelect",children:["Sort",(0,Et.jsxs)("select",{id:"sortSelect",value:y,onChange:q=>E(q.target.value),children:[(0,Et.jsx)("option",{value:"newest",children:"Newest first"}),(0,Et.jsx)("option",{value:"oldest",children:"Oldest first"}),(0,Et.jsx)("option",{value:"name",children:"Name A\u2013Z"}),(0,Et.jsx)("option",{value:"name-desc",children:"Name Z\u2013A"}),(0,Et.jsx)("option",{value:"largest",children:"Largest first"}),(0,Et.jsx)("option",{value:"smallest",children:"Smallest first"})]})]}),(0,Et.jsxs)("label",{className:"sortrow",htmlFor:"categorySelect",children:["Category",(0,Et.jsxs)("select",{id:"categorySelect",value:A,onChange:q=>v(q.target.value),children:[(0,Et.jsx)("option",{value:"",children:"All categories"}),rt.map(q=>(0,Et.jsx)("option",{value:q,children:q},q))]})]}),ue.length>0&&(0,Et.jsxs)("div",{className:"bulkrow",children:[(0,Et.jsxs)("label",{className:"checkline",children:[(0,Et.jsx)("input",{id:"selectAll",type:"checkbox",className:"check",checked:ue.length>0&&ue.every(q=>M.includes(q.file_id)),onChange:()=>it(ue)}),"Select all ",ue.length," shown"]}),(0,Et.jsx)("button",{id:"exportCsvBtn",type:"button",className:"ghost",onClick:$,children:"Export list (.csv)"}),M.length>0&&(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsxs)("button",{id:"pinSelectedBtn",type:"button",className:"ghost",onClick:()=>et(!0),children:["Pin selected (",M.length,")"]}),(0,Et.jsxs)("button",{id:"unpinSelectedBtn",type:"button",className:"ghost",onClick:()=>et(!1),children:["Unpin selected (",M.length,")"]}),(0,Et.jsxs)("button",{id:"setCategorySelectedBtn",type:"button",className:"ghost",onClick:At,children:["Set category (",M.length,")"]}),(0,Et.jsxs)("button",{id:"duplicateSelectedBtn",type:"button",className:"ghost",onClick:It,children:["Make copies (",M.length,")"]}),(0,Et.jsxs)("button",{id:"downloadSelectedBtn",type:"button",onClick:W,children:["Download selected (.zip) (",M.length,")"]}),(0,Et.jsxs)("button",{id:"deleteSelectedBtn",type:"button",className:"danger",onClick:Z,children:["Delete selected (",M.length,")"]}),(0,Et.jsx)("button",{type:"button",className:"ghost",onClick:()=>U([]),children:"Clear selection"})]})]}),C&&(0,Et.jsx)("p",{id:"bulkError",className:"error",children:C}),(0,Et.jsx)("p",{id:"usageLine",className:"muted",children:g&&`Storage: ${g.file_count} file${g.file_count===1?"":"s"} \xB7 ${Kd(g.total_bytes)}`+(g.total_versions>g.file_count?` \xB7 ${g.total_versions} versions using ${Kd(g.total_version_bytes)} in total`:"")}),(0,Et.jsx)("p",{id:"listError",className:"error",children:_}),(0,Et.jsxs)("ul",{id:"fileList",className:"filelist",children:[ue.map(q=>(0,Et.jsx)(T_,{f:q,onChanged:R,selectable:!0,checked:M.includes(q.file_id),onToggleSelect:G},q.file_id)),!u.length&&(0,Et.jsx)("li",{className:"muted",children:"No files yet \u2014 upload your first one."}),u.length>0&&!ue.length&&(0,Et.jsxs)("li",{className:"muted",children:["No files match",xt?` \u201C${m.trim()}\u201D`:"",A?` in category \u201C${A}\u201D`:""," \u2014 try a different word."]})]})]}),s==="settings"&&(0,Et.jsx)(dT,{username:e,appearance:t,applyAppearance:n,avatarUrl:f,onAvatarChanged:H,onClose:()=>a("upload")})]})]})}var Gt=We(Yn());function RD(){try{return{...hl,...JSON.parse(localStorage.getItem("fv_appearance")||"{}")}}catch{return{...hl}}}function A_(e){let t=document.documentElement,n=e.theme;n==="system"&&(n=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"),t.setAttribute("data-theme",n),t.setAttribute("data-density",e.density),t.style.setProperty("--accent",e.accent),document.title=e.app_name,localStorage.setItem("fv_appearance",JSON.stringify(e))}function w_(){let[e,t]=(0,Se.useState)(mc()&&a0()?"dashboard":"login"),[n,i]=(0,Se.useState)(a0()),[s,a]=(0,Se.useState)(RD),[r,o]=(0,Se.useState)({user:"",challenge:""}),[l,c]=(0,Se.useState)(!1),f=(0,Se.useCallback)(g=>{let S={...hl,...g};a(S),A_(S)},[]);(0,Se.useEffect)(()=>{A_(s)},[s]),(0,Se.useEffect)(()=>{let g=!1;return jd().then(S=>{g||c(S)}),()=>{g=!0}},[]),(0,Se.useEffect)(()=>{let g=()=>{s.theme==="system"&&A_(s)},S=window.matchMedia("(prefers-color-scheme: light)");return S.addEventListener("change",g),()=>S.removeEventListener("change",g)},[s]);let p=(0,Se.useCallback)((g,S)=>{Jh(g,S),i(g),t("dashboard")},[]),u=(0,Se.useCallback)(()=>{lb(),i(""),t("login")},[]);async function d(){if(mc())try{let g=await ae("/api/settings/appearance");f(g)}catch{}}return(0,Se.useEffect)(()=>{e==="dashboard"&&d()},[e]),(0,Gt.jsxs)("main",{children:[(0,Gt.jsx)(sT,{mode:e==="dashboard"?"ambient":"hero"}),e==="login"&&(0,Gt.jsx)(ND,{appearance:s,biometricAvailable:l,onLogin:p,onNeed2fa:(g,S)=>{o({user:g,challenge:S}),t("twofa")},onGoRegister:()=>t("register")}),e==="register"&&(0,Gt.jsx)(DD,{onDone:g=>{t("login")},onBack:()=>t("login")}),e==="twofa"&&(0,Gt.jsx)(LD,{pending:r,onLogin:p,onBack:()=>t("login")}),e==="dashboard"&&(0,Gt.jsx)(pT,{username:n,appearance:s,applyAppearance:f,onLogout:u})]})}function ND({appearance:e,biometricAvailable:t,onLogin:n,onNeed2fa:i,onGoRegister:s}){let[a,r]=(0,Se.useState)(""),[o,l]=(0,Se.useState)(""),[c,f]=(0,Se.useState)(""),[p,u]=(0,Se.useState)(""),[d,g]=(0,Se.useState)(!1);async function S(){f(""),u(""),g(!0);try{let h=await ae("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:a.trim(),password:o})});if(h.requires_2fa){i(a.trim(),h.challenge_token||"");return}n(a.trim(),h.access_token)}catch(h){f(h.message)}finally{g(!1)}}async function _(){let h=a.trim();if(!h){f("Enter your username first, then unlock with fingerprint / Face ID.");return}f(""),u(""),g(!0);try{let m=await fT(ae,h);if(m.requires_2fa){i(h,m.challenge_token||"");return}n(h,m.access_token)}catch(m){m&&m.name==="NotAllowedError"?f("Biometric unlock was cancelled \u2014 log in with your password instead."):f(m.message||"Biometric unlock failed \u2014 log in with your password instead.")}finally{g(!1)}}return(0,Gt.jsx)("section",{id:"view-login",className:"view",children:(0,Gt.jsxs)("div",{className:"auth",children:[(0,Gt.jsx)("p",{className:"num",children:"01 / Sign in"}),(0,Gt.jsx)(Zd,{}),(0,Gt.jsx)("h1",{id:"appTitle",children:e.app_name}),(0,Gt.jsx)("p",{className:"tagline",children:"ARMORED \xB7 SECURE \xB7 YOURS"}),(0,Gt.jsxs)("label",{children:["Username",(0,Gt.jsx)("input",{id:"username",autoComplete:"username",placeholder:"Username",value:a,onChange:h=>r(h.target.value),onKeyDown:h=>{h.key==="Enter"&&S()}})]}),(0,Gt.jsxs)("label",{children:["Password",(0,Gt.jsx)("input",{id:"password",type:"password",autoComplete:"current-password",placeholder:"Password",value:o,onChange:h=>l(h.target.value),onKeyDown:h=>{h.key==="Enter"&&S()}})]}),(0,Gt.jsx)("p",{id:"loginMsg",className:"ok",children:p}),(0,Gt.jsx)("p",{id:"authError",className:"error",children:c}),(0,Gt.jsx)("button",{id:"loginBtn",type:"button",onClick:S,disabled:d,children:"Log in"}),t&&(0,Gt.jsx)("button",{id:"biometricLoginBtn",type:"button",className:"ghost",onClick:_,disabled:d,children:"Unlock with fingerprint / Face ID"}),(0,Gt.jsx)("button",{id:"registerGoBtn",type:"button",className:"ghost",onClick:s,children:"Register"})]})})}function DD({onDone:e,onBack:t}){let[n,i]=(0,Se.useState)(""),[s,a]=(0,Se.useState)(""),[r,o]=(0,Se.useState)(""),[l,c]=(0,Se.useState)(""),f=(0,Se.useRef)(null);function p(d){if(d.trim().length<3){o("");return}ae("/api/auth/username-available?username="+encodeURIComponent(d.trim())).then(g=>{o(g.available?g.username+" is available":g.reason||"Username is not available.")}).catch(()=>{})}async function u(){c("");try{await ae("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:n.trim(),password:s})}),e(n.trim())}catch(d){c(d.message)}}return(0,Gt.jsx)("section",{id:"view-register",className:"view",children:(0,Gt.jsxs)("div",{className:"auth",children:[(0,Gt.jsx)("p",{className:"num",children:"02 / Register"}),(0,Gt.jsx)("h1",{children:"Create an account"}),(0,Gt.jsxs)("label",{children:["Username",(0,Gt.jsx)("input",{id:"regUsername",autoComplete:"username",placeholder:"Username",value:n,onChange:d=>{i(d.target.value),clearTimeout(f.current),f.current=setTimeout(()=>p(d.target.value),400)}})]}),(0,Gt.jsx)("p",{id:"regUserAvail",className:"muted",children:r}),(0,Gt.jsxs)("label",{children:["Password",(0,Gt.jsx)("input",{id:"regPassword",type:"password",autoComplete:"new-password",placeholder:"Password",value:s,onChange:d=>a(d.target.value)})]}),(0,Gt.jsx)(Jd,{password:s,id:"pwChecklist"}),(0,Gt.jsx)("p",{id:"regError",className:"error",children:l}),(0,Gt.jsx)("button",{id:"registerBtn",type:"button",onClick:u,children:"Register"}),(0,Gt.jsx)("button",{id:"backToLoginBtn",type:"button",className:"ghost",onClick:t,children:"Back to log in"})]})})}function LD({pending:e,onLogin:t,onBack:n}){let[i,s]=(0,Se.useState)(""),[a,r]=(0,Se.useState)("");async function o(){r("");try{let l={challenge_token:e.challenge||void 0,username:e.user};/^\d{6}$/.test(i.trim())?l.code=i.trim():l.backup_code=i.trim();let c=await ae("/api/auth/login/2fa",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)});t(e.user,c.access_token)}catch(l){r(l.message)}}return(0,Gt.jsx)("section",{id:"view-twofa",className:"view",children:(0,Gt.jsxs)("div",{className:"auth",children:[(0,Gt.jsx)("p",{className:"num",children:"03 / Two-factor code"}),(0,Gt.jsx)("h1",{children:"Enter your code"}),(0,Gt.jsx)("p",{className:"muted",children:"Authenticator app code, or a backup code."}),(0,Gt.jsxs)("label",{children:["Code",(0,Gt.jsx)("input",{id:"twoFaCode",inputMode:"numeric",placeholder:"123456",value:i,onChange:l=>s(l.target.value),onKeyDown:l=>{l.key==="Enter"&&o()}})]}),(0,Gt.jsx)("p",{id:"twoFaError",className:"error",children:a}),(0,Gt.jsx)("button",{id:"twoFaBtn",type:"button",onClick:o,children:"Verify & log in"}),(0,Gt.jsx)("button",{id:"twoFaBackBtn",type:"button",className:"ghost",onClick:n,children:"Back to log in"})]})})}var C_=We(Yn());(0,gT.createRoot)(document.getElementById("root")).render((0,C_.jsx)(mT.default.StrictMode,{children:(0,C_.jsx)(w_,{})}));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
