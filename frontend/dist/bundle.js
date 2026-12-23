(()=>{var DT=Object.create;var qv=Object.defineProperty;var LT=Object.getOwnPropertyDescriptor;var UT=Object.getOwnPropertyNames;var OT=Object.getPrototypeOf,IT=Object.prototype.hasOwnProperty;var Qi=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var PT=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of UT(t))!IT.call(e,s)&&s!==n&&qv(e,s,{get:()=>t[s],enumerable:!(i=LT(t,s))||i.enumerable});return e};var Ze=(e,t,n)=>(n=e!=null?DT(OT(e)):{},PT(t||!e||!e.__esModule?qv(n,"default",{value:e,enumerable:!0}):n,e));var ay=Qi(kt=>{"use strict";var cp=Symbol.for("react.transitional.element"),BT=Symbol.for("react.portal"),zT=Symbol.for("react.fragment"),FT=Symbol.for("react.strict_mode"),HT=Symbol.for("react.profiler"),GT=Symbol.for("react.consumer"),VT=Symbol.for("react.context"),kT=Symbol.for("react.forward_ref"),XT=Symbol.for("react.suspense"),WT=Symbol.for("react.memo"),Qv=Symbol.for("react.lazy"),qT=Symbol.for("react.activity"),YT=Symbol.for("react.view_transition"),Yv=Symbol.iterator;function ZT(e){return e===null||typeof e!="object"?null:(e=Yv&&e[Yv]||e["@@iterator"],typeof e=="function"?e:null)}var jv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$v=Object.assign,ty={};function Gr(e,t,n){this.props=e,this.context=t,this.refs=ty,this.updater=n||jv}Gr.prototype.isReactComponent={};Gr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Gr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ey(){}ey.prototype=Gr.prototype;function up(e,t,n){this.props=e,this.context=t,this.refs=ty,this.updater=n||jv}var hp=up.prototype=new ey;hp.constructor=up;$v(hp,Gr.prototype);hp.isPureReactComponent=!0;var Zv=Array.isArray;function lp(){}var Oe={H:null,A:null,T:null,S:null},ny=Object.prototype.hasOwnProperty;function fp(e,t,n){var i=n.ref;return{$$typeof:cp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function JT(e,t){return fp(e.type,t,e.props)}function dp(e){return typeof e=="object"&&e!==null&&e.$$typeof===cp}function KT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Jv=/\/+/g;function op(e,t){return typeof e=="object"&&e!==null&&e.key!=null?KT(""+e.key):t.toString(36)}function QT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(lp,lp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Hr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case cp:case BT:r=!0;break;case Qv:return r=e._init,Hr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+op(e,0):i,Zv(s)?(n="",r!=null&&(n=r.replace(Jv,"$&/")+"/"),Hr(s,t,n,"",function(c){return c})):s!=null&&(dp(s)&&(s=JT(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Jv,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Zv(e))for(var l=0;l<e.length;l++)i=e[l],a=o+op(i,l),r+=Hr(i,t,n,a,s);else if(l=ZT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+op(i,l++),r+=Hr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Hr(QT(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function mu(e,t,n){if(e==null)return e;var i=[],s=0;return Hr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function jT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Kv=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function iy(e){var t=Oe.T,n={};n.types=t!==null?t.types:null,Oe.T=n;try{var i=e(),s=Oe.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(lp,Kv)}catch(a){Kv(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Oe.T=t}}function sy(e){var t=Oe.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else iy(sy.bind(null,e))}var $T={map:mu,forEach:function(e,t,n){mu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return mu(e,function(){t++}),t},toArray:function(e){return mu(e,function(t){return t})||[]},only:function(e){if(!dp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};kt.Activity=qT;kt.Children=$T;kt.Component=Gr;kt.Fragment=zT;kt.Profiler=HT;kt.PureComponent=up;kt.StrictMode=FT;kt.Suspense=XT;kt.ViewTransition=YT;kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oe;kt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Oe.H.useMemoCache(e)}};kt.addTransitionType=sy;kt.cache=function(e){return function(){return e.apply(null,arguments)}};kt.cacheSignal=function(){return null};kt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=$v({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!ny.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return fp(e.type,s,i)};kt.createContext=function(e){return e={$$typeof:VT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:GT,_context:e},e};kt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)ny.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return fp(e,a,s)};kt.createRef=function(){return{current:null}};kt.forwardRef=function(e){return{$$typeof:kT,render:e}};kt.isValidElement=dp;kt.lazy=function(e){return{$$typeof:Qv,_payload:{_status:-1,_result:e},_init:jT}};kt.memo=function(e,t){return{$$typeof:WT,type:e,compare:t===void 0?null:t}};kt.startTransition=iy;kt.unstable_useCacheRefresh=function(){return Oe.H.useCacheRefresh()};kt.use=function(e){return Oe.H.use(e)};kt.useActionState=function(e,t,n){return Oe.H.useActionState(e,t,n)};kt.useCallback=function(e,t){return Oe.H.useCallback(e,t)};kt.useContext=function(e){return Oe.H.useContext(e)};kt.useDebugValue=function(){};kt.useDeferredValue=function(e,t){return Oe.H.useDeferredValue(e,t)};kt.useEffect=function(e,t){return Oe.H.useEffect(e,t)};kt.useEffectEvent=function(e){return Oe.H.useEffectEvent(e)};kt.useId=function(){return Oe.H.useId()};kt.useImperativeHandle=function(e,t,n){return Oe.H.useImperativeHandle(e,t,n)};kt.useInsertionEffect=function(e,t){return Oe.H.useInsertionEffect(e,t)};kt.useLayoutEffect=function(e,t){return Oe.H.useLayoutEffect(e,t)};kt.useMemo=function(e,t){return Oe.H.useMemo(e,t)};kt.useOptimistic=function(e,t){return Oe.H.useOptimistic(e,t)};kt.useReducer=function(e,t,n){return Oe.H.useReducer(e,t,n)};kt.useRef=function(e){return Oe.H.useRef(e)};kt.useState=function(e){return Oe.H.useState(e)};kt.useSyncExternalStore=function(e,t,n){return Oe.H.useSyncExternalStore(e,t,n)};kt.useTransition=function(){return Oe.H.useTransition()};kt.version="19.3.1"});var ji=Qi((WD,ry)=>{"use strict";ry.exports=ay()});var gy=Qi(Ve=>{"use strict";function vp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<gu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function $i(e){return e.length===0?null:e[0]}function yu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>gu(o,n))l<s&&0>gu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>gu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function gu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ve.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(oy=performance,Ve.unstable_now=function(){return oy.now()}):(pp=Date,ly=pp.now(),Ve.unstable_now=function(){return pp.now()-ly});var oy,pp,ly,Ts=[],sa=[],tE=1,Ti=null,Un=3,yp=!1,yl=!1,_l=!1,_p=!1,hy=typeof setTimeout=="function"?setTimeout:null,fy=typeof clearTimeout=="function"?clearTimeout:null,cy=typeof setImmediate<"u"?setImmediate:null;function vu(e){for(var t=$i(sa);t!==null;){if(t.callback===null)yu(sa);else if(t.startTime<=e)yu(sa),t.sortIndex=t.expirationTime,vp(Ts,t);else break;t=$i(sa)}}function xp(e){if(_l=!1,vu(e),!yl)if($i(Ts)!==null)yl=!0,kr||(kr=!0,Vr());else{var t=$i(sa);t!==null&&Sp(xp,t.startTime-e)}}var kr=!1,xl=-1,dy=5,py=-1;function my(){return _p?!0:!(Ve.unstable_now()-py<dy)}function mp(){if(_p=!1,kr){var e=Ve.unstable_now();py=e;var t=!0;try{t:{yl=!1,_l&&(_l=!1,fy(xl),xl=-1),yp=!0;var n=Un;try{e:{for(vu(e),Ti=$i(Ts);Ti!==null&&!(Ti.expirationTime>e&&my());){var i=Ti.callback;if(typeof i=="function"){Ti.callback=null,Un=Ti.priorityLevel;var s=i(Ti.expirationTime<=e);if(e=Ve.unstable_now(),typeof s=="function"){Ti.callback=s,vu(e),t=!0;break e}Ti===$i(Ts)&&yu(Ts),vu(e)}else yu(Ts);Ti=$i(Ts)}if(Ti!==null)t=!0;else{var a=$i(sa);a!==null&&Sp(xp,a.startTime-e),t=!1}}break t}finally{Ti=null,Un=n,yp=!1}t=void 0}}finally{t?Vr():kr=!1}}}var Vr;typeof cy=="function"?Vr=function(){cy(mp)}:typeof MessageChannel<"u"?(gp=new MessageChannel,uy=gp.port2,gp.port1.onmessage=mp,Vr=function(){uy.postMessage(null)}):Vr=function(){hy(mp,0)};var gp,uy;function Sp(e,t){xl=hy(function(){e(Ve.unstable_now())},t)}Ve.unstable_IdlePriority=5;Ve.unstable_ImmediatePriority=1;Ve.unstable_LowPriority=4;Ve.unstable_NormalPriority=3;Ve.unstable_Profiling=null;Ve.unstable_UserBlockingPriority=2;Ve.unstable_cancelCallback=function(e){e.callback=null};Ve.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):dy=0<e?Math.floor(1e3/e):5};Ve.unstable_getCurrentPriorityLevel=function(){return Un};Ve.unstable_next=function(e){switch(Un){case 1:case 2:case 3:var t=3;break;default:t=Un}var n=Un;Un=t;try{return e()}finally{Un=n}};Ve.unstable_requestPaint=function(){_p=!0};Ve.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Un;Un=e;try{return t()}finally{Un=n}};Ve.unstable_scheduleCallback=function(e,t,n){var i=Ve.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:tE++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,vp(sa,e),$i(Ts)===null&&e===$i(sa)&&(_l?(fy(xl),xl=-1):_l=!0,Sp(xp,n-i))):(e.sortIndex=s,vp(Ts,e),yl||yp||(yl=!0,kr||(kr=!0,Vr()))),e};Ve.unstable_shouldYield=my;Ve.unstable_wrapCallback=function(e){var t=Un;return function(){var n=Un;Un=t;try{return e.apply(this,arguments)}finally{Un=n}}}});var yy=Qi((YD,vy)=>{"use strict";vy.exports=gy()});var Sy=Qi(On=>{"use strict";var eE=ji();function xy(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function aa(){}var Gn={d:{f:aa,r:function(){throw Error(xy(522))},D:aa,C:aa,L:aa,m:aa,X:aa,S:aa,M:aa},p:0,findDOMNode:null},nE=Symbol.for("react.portal"),iE=Symbol.for("react.recoverable"),_y=Symbol.for("react.optimistic_key");function sE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:nE,key:i==null?null:i===_y?_y:""+i,children:e,containerInfo:t,implementation:n}}var Sl=eE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _u(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Gn;On.browser=function(e){return{$$typeof:iE,_reason:e}};On.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(xy(299));return sE(e,t,null,n)};On.flushSync=function(e){var t=Sl.T,n=Gn.p;try{if(Sl.T=null,Gn.p=2,e)return e()}finally{Sl.T=t,Gn.p=n,Gn.d.f()}};On.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Gn.d.C(e,t))};On.prefetchDNS=function(e){typeof e=="string"&&Gn.d.D(e)};On.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=_u(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Gn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Gn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};On.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=_u(t.as,t.crossOrigin);Gn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Gn.d.M(e)};On.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=_u(n,t.crossOrigin);Gn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};On.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=_u(t.as,t.crossOrigin);Gn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Gn.d.m(e)};On.requestFormReset=function(e){Gn.d.r(e)};On.unstable_batchedUpdates=function(e,t){return e(t)};On.useFormState=function(e,t,n){return Sl.H.useFormState(e,t,n)};On.useFormStatus=function(){return Sl.H.useHostTransitionStatus()};On.version="19.3.1"});var Ty=Qi((JD,My)=>{"use strict";function by(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(by)}catch(e){console.error(e)}}by(),My.exports=Sy()});var uM=Qi(tf=>{"use strict";var cn=yy(),cx=ji(),aE=Ty();function nt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ux(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function lc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function hx(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function fx(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ey(e){if(lc(e)!==e)throw Error(nt(188))}function rE(e){var t=e.alternate;if(!t){if(t=lc(e),t===null)throw Error(nt(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Ey(s),e;if(a===i)return Ey(s),t;a=a.sibling}throw Error(nt(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(nt(189))}}if(n.alternate!==i)throw Error(nt(190))}if(n.tag!==3)throw Error(nt(188));return n.stateNode.current===n?e:t}function dx(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=dx(e),t!==null)return t;e=e.sibling}return null}function si(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&si(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function Mr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ay(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function px(e){var t=[null,null],n=Mr(e);return n===null||mx(t,e,n.child,{foundSelf:!1}),t}function mx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&mx(e,t,n.child,i))return!0;n=n.sibling}return!1}function ln(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(nt(559))}}var Kr=null,$p=null;function oE(e,t,n){return e===n?!0:e===t?(Kr=e,!0):!1}function lE(e,t,n){return e===n?($p=e,!1):e===t?($p!==null&&(Kr=e),!0):!1}function wy(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function tm(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var De=Object.assign,cE=Symbol.for("react.element"),xu=Symbol.for("react.transitional.element"),Cl=Symbol.for("react.portal"),Qr=Symbol.for("react.fragment"),gx=Symbol.for("react.strict_mode"),em=Symbol.for("react.profiler"),vx=Symbol.for("react.consumer"),as=Symbol.for("react.context"),ug=Symbol.for("react.forward_ref"),nm=Symbol.for("react.suspense"),im=Symbol.for("react.suspense_list"),hg=Symbol.for("react.memo"),ca=Symbol.for("react.lazy"),sm=Symbol.for("react.activity"),uE=Symbol.for("react.legacy_hidden"),hE=Symbol.for("react.memo_cache_sentinel"),am=Symbol.for("react.view_transition"),fE=Symbol.for("react.recoverable"),Cy=Symbol.iterator;function bl(e){return e===null||typeof e!="object"?null:(e=Cy&&e[Cy]||e["@@iterator"],typeof e=="function"?e:null)}var dE=Symbol.for("react.client.reference");function rm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===dE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Qr:return"Fragment";case em:return"Profiler";case gx:return"StrictMode";case nm:return"Suspense";case im:return"SuspenseList";case sm:return"Activity";case am:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Cl:return"Portal";case as:return e.displayName||"Context";case vx:return(e._context.displayName||"Context")+".Consumer";case ug:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case hg:return t=e.displayName||null,t!==null?t:rm(e.type)||"Memo";case ca:t=e._payload,e=e._init;try{return rm(e(t))}catch{}}return null}var Rl=Array.isArray,zt=cx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me=aE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ur={pending:!1,data:null,method:null,action:null},om=[],jr=-1;function fs(e){return{current:e}}function En(e){0>jr||(e.current=om[jr],om[jr]=null,jr--)}function Be(e,t){jr++,om[jr]=e.current,e.current=t}var cs=fs(null),ql=fs(null),ya=fs(null),rh=fs(null);function oh(e,t){switch(Be(ya,t),Be(ql,e),Be(cs,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?V_(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=V_(t),e=Fb(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}En(cs),Be(cs,e)}function _o(){En(cs),En(ql),En(ya)}function lm(e){var t=e.memoizedState;t!==null&&(Ro._currentValue=t.memoizedState,Be(rh,e)),t=cs.current;var n=Fb(t,e.type);t!==n&&(Be(ql,e),Be(cs,n))}function lh(e){ql.current===e&&(En(cs),En(ql)),rh.current===e&&(En(rh),Ro._currentValue=ur)}var bp,Ry;function oa(e){if(bp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);bp=t&&t[1]||"",Ry=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+bp+e+Ry}var Mp=!1;function Tp(e,t){if(!e||Mp)return"";Mp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(v){var u=v}Reflect.construct(e,[],p)}else{try{p.call()}catch(v){u=v}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(v){u=v}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(v){if(v&&u&&typeof v.stack=="string")return[v.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{Mp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?oa(n):""}function pE(e,t){switch(e.tag){case 26:case 27:case 5:return oa(e.type);case 16:return oa("Lazy");case 13:return e.child!==t&&t!==null?oa("Suspense Fallback"):oa("Suspense");case 19:return oa("SuspenseList");case 0:case 15:return Tp(e.type,!1);case 11:return Tp(e.type.render,!1);case 1:return Tp(e.type,!0);case 31:return oa("Activity");case 30:return oa("ViewTransition");default:return""}}function Ny(e){try{var t="",n=null;do t+=pE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var cm=Object.prototype.hasOwnProperty,fg=cn.unstable_scheduleCallback,Ep=cn.unstable_cancelCallback,mE=cn.unstable_shouldYield,gE=cn.unstable_requestPaint,di=cn.unstable_now,vE=cn.unstable_getCurrentPriorityLevel,yx=cn.unstable_ImmediatePriority,_x=cn.unstable_UserBlockingPriority,ch=cn.unstable_NormalPriority,yE=cn.unstable_LowPriority,xx=cn.unstable_IdlePriority,_E=cn.log,xE=cn.unstable_setDisableYieldValue,cc=null,pi=null;function fa(e){if(typeof _E=="function"&&xE(e),pi&&typeof pi.setStrictMode=="function")try{pi.setStrictMode(cc,e)}catch{}}var mi=Math.clz32?Math.clz32:ME,SE=Math.log,bE=Math.LN2;function ME(e){return e>>>=0,e===0?32:31-(SE(e)/bE|0)|0}var Su=256,bu=262144,Mu=4194304;function ar(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ih(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=ar(i):(r&=o,r!==0?s=ar(r):n||(n=o&~e,n!==0&&(s=ar(n))))):(o=i&~a,o!==0?s=ar(o):r!==0?s=ar(r):n||(n=i&~e,n!==0&&(s=ar(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function uc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Sx(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-mi(n),s=1<<i;t|=e[i],n&=~s}return t}function TE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bx(){var e=Mu;return Mu<<=1,(Mu&62914560)===0&&(Mu=4194304),e}function Ap(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function hc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function EE(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-mi(n),p=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&Mx(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function Mx(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-mi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Tx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-mi(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Ex(e,t){var n=t&-t;return n=(n&42)!==0?1:dg(n),(n&(e.suspendedLanes|t))!==0?0:n}function dg(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function pg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ax(){var e=me.p;return e!==0?e:(e=window.event,e===void 0?32:oM(e.type))}function Dy(e,t){var n=me.p;try{return me.p=e,t()}finally{me.p=n}}var Bs=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Bs,ai="__reactProps$"+Bs,Lo="__reactContainer$"+Bs,Ly="__reactEvents$"+Bs,AE="__reactListeners$"+Bs,wE="__reactHandles$"+Bs,Uy="__reactResources$"+Bs,fc="__reactMarker$"+Bs,uh="__reactLoad$"+Bs;function Ph(e){delete e[Mn],delete e[ai],delete e[AE],delete e[wE]}function lr(e){var t;if(t=e[Mn])return t;for(var n=e.parentNode;n;){if(t=n[Lo]||n[Mn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=K_(e);e!==null;){if(n=e[Mn])return n;e=K_(e)}return t}e=n,n=e.parentNode}return null}function Uo(e){if(e=e[Mn]||e[Lo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Nl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(nt(33))}function lo(e){var t=e[Uy];return t||(t=e[Uy]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function gn(e){e[fc]=!0}function wx(e){e[uh]=void 0}var Cx=new Set,Rx={};function Tr(e,t){xo(e,t),xo(e+"Capture",t)}function xo(e,t){for(Rx[e]=t,e=0;e<t.length;e++)Cx.add(t[e])}var CE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Oy={},Iy={};function RE(e){return cm.call(Iy,e)?!0:cm.call(Oy,e)?!1:CE.test(e)?Iy[e]=!0:(Oy[e]=!0,!1)}var fe=!1;function Py(){var e=fe;return fe=!1,e}function Gu(e,t,n){if(RE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Tu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Es(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ci(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Nx(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function NE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function um(e){if(!e._valueTracker){var t=Nx(e)?"checked":"value";e._valueTracker=NE(e,t,""+e[t])}}function Dx(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Nx(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var DE=/[\n"\\]/g;function Ri(e){return e.replace(DE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function hm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ci(t)):e.value!==""+ci(t)&&(e.value=""+ci(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?wp(e,ci(e.value)):wp(e,ci(t)):n!=null?wp(e,ci(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ci(o):e.removeAttribute("name")}function Lx(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){um(e);return}n=n!=null?""+ci(n):"",t=t!=null?""+ci(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),um(e)}function wp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function co(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ci(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Ux(e,t,n){if(t!=null&&(t=""+ci(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ci(n):""}function Ox(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(nt(92));if(Rl(i)){if(1<i.length)throw Error(nt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ci(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),um(e)}function So(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var LE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function By(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||LE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Ix(e,t,n){if(t!=null&&typeof t!="object")throw Error(nt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",fe=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(By(e,s,i),fe=!0)}else for(var a in t)t.hasOwnProperty(a)&&By(e,a,t[a])}function mg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var UE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),OE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Vu(e){return OE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function rs(){}var fm=null;function gg(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $r=null,uo=null;function zy(e){var t=Uo(e);if(t&&(e=t.stateNode)){var n=e[ai]||null;t:switch(e=t.stateNode,t.type){case"input":if(hm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ri(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[ai]||null;if(!s)throw Error(nt(90));hm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Dx(i)}break t;case"textarea":Ux(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&co(e,!!n.multiple,t,!1)}}}var Cp=!1;function Px(e,t,n){if(Cp)return e(t,n);Cp=!0;try{var i=e(t);return i}finally{if(Cp=!1,($r!==null||uo!==null)&&(Kh(),$r&&(t=$r,e=uo,uo=$r=null,zy(t),e)))for(t=0;t<e.length;t++)zy(e[t])}}function Yl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[ai]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(nt(231,t,typeof n));return n}var Ds=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),dm=!1;if(Ds)try{Xr={},Object.defineProperty(Xr,"passive",{get:function(){dm=!0}}),window.addEventListener("test",Xr,Xr),window.removeEventListener("test",Xr,Xr)}catch{dm=!1}var Xr,da=null,vg=null,ku=null;function Bx(){if(ku)return ku;var e,t=vg,n=t.length,i,s="value"in da?da.value:da.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return ku=s.slice(e,1<i?1-i:void 0)}function Xu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Eu(){return!0}function Fy(){return!1}function Wn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Eu:Fy,this.isPropagationStopped=Fy,this}return De(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Eu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Eu)},persist:function(){},isPersistent:Eu}),t}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bh=Wn(Ua),dc=De({},Ua,{view:0,detail:0}),IE=Wn(dc),Rp,Np,Ml,zh=De({},dc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ml&&(Ml&&e.type==="mousemove"?(Rp=e.screenX-Ml.screenX,Np=e.screenY-Ml.screenY):Np=Rp=0,Ml=e),Rp)},movementY:function(e){return"movementY"in e?e.movementY:Np}}),Hy=Wn(zh),PE=De({},zh,{dataTransfer:0}),BE=Wn(PE),zE=De({},dc,{relatedTarget:0}),Dp=Wn(zE),FE=De({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),HE=Wn(FE),GE=De({},Ua,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),VE=Wn(GE),kE=De({},Ua,{data:0}),Gy=Wn(kE),XE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},WE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function YE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qE[e])?!!t[e]:!1}function yg(){return YE}var ZE=De({},dc,{key:function(e){if(e.key){var t=XE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?WE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yg,charCode:function(e){return e.type==="keypress"?Xu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),JE=Wn(ZE),KE=De({},zh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vy=Wn(KE),QE=De({},Ua,{submitter:0}),jE=Wn(QE),$E=De({},dc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yg}),tA=Wn($E),eA=De({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),nA=Wn(eA),iA=De({},zh,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sA=Wn(iA),aA=De({},Ua,{newState:0,oldState:0,source:0}),rA=Wn(aA),oA=[9,13,27,32],_g=Ds&&"CompositionEvent"in window,Ul=null;Ds&&"documentMode"in document&&(Ul=document.documentMode);var lA=Ds&&"TextEvent"in window&&!Ul,zx=Ds&&(!_g||Ul&&8<Ul&&11>=Ul),ky=" ",Xy=!1;function Fx(e,t){switch(e){case"keyup":return oA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var to=!1;function cA(e,t){switch(e){case"compositionend":return Hx(t);case"keypress":return t.which!==32?null:(Xy=!0,ky);case"textInput":return e=t.data,e===ky&&Xy?null:e;default:return null}}function uA(e,t){if(to)return e==="compositionend"||!_g&&Fx(e,t)?(e=Bx(),ku=vg=da=null,to=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zx&&t.locale!=="ko"?null:t.data;default:return null}}var hA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wy(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!hA[e.type]:t==="textarea"}function Gx(e,t,n,i){$r?uo?uo.push(i):uo=[i]:$r=i,t=Lh(t,"onChange"),0<t.length&&(n=new Bh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Ol=null,Zl=null;function fA(e){Pb(e,0)}function Fh(e){var t=Nl(e);if(Dx(t))return e}function qy(e,t){if(e==="change")return t}var Vx=!1;Ds&&(Ds?(wu="oninput"in document,wu||(Lp=document.createElement("div"),Lp.setAttribute("oninput","return;"),wu=typeof Lp.oninput=="function"),Au=wu):Au=!1,Vx=Au&&(!document.documentMode||9<document.documentMode));var Au,wu,Lp;function Yy(){Ol&&(Ol.detachEvent("onpropertychange",kx),Zl=Ol=null)}function kx(e){if(e.propertyName==="value"&&Fh(Zl)){var t=[];Gx(t,Zl,e,gg(e)),Px(fA,t)}}function dA(e,t,n){e==="focusin"?(Yy(),Ol=t,Zl=n,Ol.attachEvent("onpropertychange",kx)):e==="focusout"&&Yy()}function pA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fh(Zl)}function mA(e,t){if(e==="click")return Fh(t)}function gA(e,t){if(e==="input"||e==="change")return Fh(t)}function vA(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var vi=typeof Object.is=="function"?Object.is:vA;function Jl(e,t){if(vi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!cm.call(t,s)||!vi(e[s],t[s]))return!1}return!0}function pm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zy(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Jy(e,t){var n=Zy(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Zy(n)}}function Xx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Wx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=pm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=pm(e.document)}return t}function xg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var yA=Ds&&"documentMode"in document&&11>=document.documentMode,eo=null,mm=null,Il=null,gm=!1;function Ky(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;gm||eo==null||eo!==pm(i)||(i=eo,"selectionStart"in i&&xg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Il&&Jl(Il,i)||(Il=i,i=Lh(mm,"onSelect"),0<i.length&&(t=new Bh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=eo)))}function ir(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var no={animationend:ir("Animation","AnimationEnd"),animationiteration:ir("Animation","AnimationIteration"),animationstart:ir("Animation","AnimationStart"),transitionrun:ir("Transition","TransitionRun"),transitionstart:ir("Transition","TransitionStart"),transitioncancel:ir("Transition","TransitionCancel"),transitionend:ir("Transition","TransitionEnd")},Up={},qx={};Ds&&(qx=document.createElement("div").style,"AnimationEvent"in window||(delete no.animationend.animation,delete no.animationiteration.animation,delete no.animationstart.animation),"TransitionEvent"in window||delete no.transitionend.transition);function Er(e){if(Up[e])return Up[e];if(!no[e])return e;var t=no[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in qx)return Up[e]=t[n];return e}var Yx=Er("animationend"),Zx=Er("animationiteration"),Jx=Er("animationstart"),_A=Er("transitionrun"),xA=Er("transitionstart"),SA=Er("transitioncancel"),Kx=Er("transitionend"),Qx=new Map,vm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");vm.push("scrollEnd");function Vi(e,t){Qx.set(e,t),Tr(t,[e])}var bA=0;function Ls(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Gi.identifierPrefix;var n=bA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Qy(e){if(e==null||typeof e=="string")return e;var t=null,n=yo;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function zs(e,t){return e=Qy(e),t=Qy(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var hh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ai=[],io=0,Sg=0;function Hh(){for(var e=io,t=Sg=io=0;t<e;){var n=Ai[t];Ai[t++]=null;var i=Ai[t];Ai[t++]=null;var s=Ai[t];Ai[t++]=null;var a=Ai[t];if(Ai[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&jx(n,s,a)}}function Gh(e,t,n,i){Ai[io++]=e,Ai[io++]=t,Ai[io++]=n,Ai[io++]=i,Sg|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function bg(e,t,n,i){return Gh(e,t,n,i),fh(e)}function Ar(e,t){return Gh(e,null,null,t),fh(e)}function jx(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-mi(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function fh(e){if(50<Wl)throw Wl=0,th=null,Error(nt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var so={};function MA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(e,t,n,i){return new MA(e,t,n,i)}function Mg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Rs(e,t){var n=e.alternate;return n===null?(n=ni(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function $x(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wu(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")Mg(i)&&(r=1);else if(typeof i=="string")r=Jw(e,n,cs.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case sm:return e=ni(31,n,t,s),e.elementType=sm,e.lanes=a,e;case Qr:return hr(n.children,s,a,t);case gx:r=8,s|=24;break;case em:return e=ni(12,n,t,s|2),e.elementType=em,e.lanes=a,e;case nm:return e=ni(13,n,t,s),e.elementType=nm,e.lanes=a,e;case im:return e=ni(19,n,t,s),e.elementType=im,e.lanes=a,e;case uE:case am:return e=s|32,e=ni(30,n,t,e),e.elementType=am,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case as:r=10;break t;case vx:r=9;break t;case ug:r=11;break t;case hg:r=14;break t;case ca:r=16,i=null;break t}r=29,n=Error(nt(130,e===null?"null":typeof e,"")),i=null}return t=ni(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function hr(e,t,n,i){return e=ni(7,e,i,t),e.lanes=n,e}function Op(e,t,n){return e=ni(6,e,null,t),e.lanes=n,e}function tS(e){var t=ni(18,null,null,0);return t.stateNode=e,t}function Ip(e,t,n){return t=ni(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var jy=new WeakMap;function Ni(e,t){if(typeof e=="object"&&e!==null){var n=jy.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ny(t)},jy.set(e,t),t)}return{value:e,source:t,stack:Ny(t)}}var ao=[],ro=0,dh=null,Kl=0,wi=[],Ci=0,Ca=null,os=1,ls="";function ws(e,t){ao[ro++]=Kl,ao[ro++]=dh,dh=e,Kl=t}function eS(e,t,n){wi[Ci++]=os,wi[Ci++]=ls,wi[Ci++]=Ca,Ca=e;var i=os;e=ls;var s=32-mi(i)-1;i&=~(1<<s),n+=1;var a=32-mi(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,os=1<<32-mi(t)+s|n<<s|i,ls=a+e}else os=1<<a|n<<s|i,ls=e}function Vh(e){e.return!==null&&(ws(e,1),eS(e,1,0))}function Tg(e){for(;e===dh;)dh=ao[--ro],ao[ro]=null,Kl=ao[--ro],ao[ro]=null;for(;e===Ca;)Ca=wi[--Ci],wi[Ci]=null,ls=wi[--Ci],wi[Ci]=null,os=wi[--Ci],wi[Ci]=null}function nS(e,t){wi[Ci++]=os,wi[Ci++]=ls,wi[Ci++]=Ca,os=t.id,ls=t.overflow,Ca=e}var vn=null,Pe=null,$t=!1,_a=null,Di=!1,ym=Error(nt(519));function Ra(e){var t=Error(nt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ql(Ni(t,e)),ym}function $y(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[Mn]=e,t[ai]=i,n){case"dialog":te("cancel",t),te("close",t);break;case"iframe":case"object":case"embed":te("load",t);break;case"video":case"audio":for(n=0;n<ec.length;n++)te(ec[n],t);break;case"source":te("error",t);break;case"img":case"image":case"link":te("error",t),te("load",t);break;case"details":te("toggle",t);break;case"input":te("invalid",t),Lx(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":te("invalid",t);break;case"textarea":te("invalid",t),Ox(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||zb(t.textContent,n)?(i.popover!=null&&(te("beforetoggle",t),te("toggle",t)),i.onScroll!=null&&te("scroll",t),i.onScrollEnd!=null&&te("scrollend",t),i.onClick!=null&&(t.onclick=rs),t=!0):t=!1,t||Ra(e,!0)}function ph(e){for(vn=e.return;vn;)switch(vn.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:vn=vn.return}}function Wr(e){if(e!==vn)return!1;if(!$t)return ph(e),$t=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||ng(e.type,e.memoizedProps)),n=!n),n&&Pe&&Ra(e),ph(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(317));Pe=J_(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(317));Pe=J_(e)}else t===27?(t=Pe,Oa(e.type)?(e=rg,rg=null,Pe=e):Pe=t):Pe=vn?Li(e.stateNode.nextSibling):null;return!0}function mr(){Pe=vn=null,$t=!1}function Pp(){var e=_a;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),_a=null),e}function Ql(e){_a===null?_a=[e]:_a.push(e)}var _m=fs(null),wr=null,Cs=null;function pa(e,t,n){Be(_m,t._currentValue),t._currentValue=n}function Ns(e){e._currentValue=_m.current,En(_m)}function qu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function xm(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),qu(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(nt(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),qu(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),qu(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function gr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(nt(387));if(r=r.memoizedProps,r!==null){var o=s.type;vi(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===rh.current){if(r=s.alternate,r===null)throw Error(nt(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Ro):e=[Ro])}s=s.return}return e!==null&&xm(t,e,n,i),t.flags|=262144,e!==null}function mh(e){for(e=e.firstContext;e!==null;){if(!vi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vr(e){wr=e,Cs=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Tn(e){return iS(wr,e)}function Cu(e,t){return wr===null&&vr(e),iS(e,t)}function iS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Cs===null){if(e===null)throw Error(nt(308));Cs=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Cs=Cs.next=t;return n}var TA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},EA=cn.unstable_scheduleCallback,AA=cn.unstable_NormalPriority,sn={$$typeof:as,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Eg(){return{controller:new TA,data:new Map,refCount:0}}function pc(e){e.refCount--,e.refCount===0&&EA(AA,function(){e.controller.abort()})}function t_(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Dl=null;function wA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Pl=null,Sm=0,yr=0,ho=null;function CA(e,t){if(Pl===null){var n=Pl=[];Sm=0,yr=$g(),ho={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Sm++,t.then(e_,e_),t}function e_(){if(--Sm===0&&(Dl=null,Pl!==null)){ho!==null&&(ho.status="fulfilled");var e=Pl;Pl=null,yr=0,ho=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function RA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var n_=zt.S;zt.S=function(e,t){if(Sb=di(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&CA(e,t),Dl!==null)for(var n=Ao;n!==null;)t_(n,Dl),n=n.next;if(n=e.types,n!==null){for(var i=Ao;i!==null;)t_(i,n),i=i.next;if(yr!==0){i=Dl,i===null&&(i=Dl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}n_!==null&&n_(e,t)};var fr=fs(null);function Ag(){var e=fr.current;return e!==null?e:Ne.pooledCache}function Yu(e,t){t===null?Be(fr,fr.current):Be(fr,t.pool)}function sS(){var e=Ag();return e===null?null:{parent:sn._currentValue,pool:e}}var Oo=Error(nt(460)),wg=Error(nt(474)),kh=Error(nt(542)),gh={then:function(){}};function i_(e){return e=e.status,e==="fulfilled"||e==="rejected"}function aS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(rs,rs),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,a_(e),e===void 0&&!("reason"in t)?Error(nt(600)):e;default:if(typeof t.status=="string")t.then(rs,rs);else{if(e=Ne,e!==null&&100<e.shellSuspendCounter)throw Error(nt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,a_(e),e}throw dr=t,Oo}}function rr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(dr=n,Oo):n}}var dr=null;function s_(){if(dr===null)throw Error(nt(459));var e=dr;return dr=null,e}function a_(e){if(e===Oo||e===kh)throw Error(nt(483))}var fo=null,jl=0;function Ru(e){var t=jl;return jl+=1,fo===null&&(fo=[]),aS(fo,e,t)}function ra(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Nu(e,t){throw t.$$typeof===cE?Error(nt(525)):(e=Object.prototype.toString.call(t),Error(nt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function rS(e){function t(h,m){if(e){var x=h.deletions;x===null?(h.deletions=[m],h.flags|=16):x.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function s(h,m){return h=Rs(h,m),h.index=0,h.sibling=null,h}function a(h,m,x){return h.index=x,e?(x=h.alternate,x!==null?(x=x.index,x<m?(h.flags|=2,m):x):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,m,x,_){return m===null||m.tag!==6?(m=Op(x,h.mode,_),m.return=h,m):(m=s(m,x),m.return=h,m)}function l(h,m,x,_){var E=x.type;return E===Qr?(h=f(h,m,x.props.children,_,x.key),ra(h,x),h):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ca&&rr(E)===m.type)?(m=s(m,x.props),ra(m,x),m.return=h,m):(m=Wu(x.type,x.key,x.props,null,h.mode,_),ra(m,x),m.return=h,m)}function c(h,m,x,_){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=Ip(x,h.mode,_),m.return=h,m):(m=s(m,x.children||[]),m.return=h,m)}function f(h,m,x,_,E){return m===null||m.tag!==7?(m=hr(x,h.mode,_,E),m.return=h,m):(m=s(m,x),m.return=h,m)}function p(h,m,x){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Op(""+m,h.mode,x),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case xu:return x=Wu(m.type,m.key,m.props,null,h.mode,x),ra(x,m),x.return=h,x;case Cl:return m=Ip(m,h.mode,x),m.return=h,m;case ca:return m=rr(m),p(h,m,x)}if(Rl(m)||bl(m))return m=hr(m,h.mode,x,null),m.return=h,m;if(typeof m.then=="function")return p(h,Ru(m),x);if(m.$$typeof===as)return p(h,Cu(h,m),x);Nu(h,m)}return null}function u(h,m,x,_){var E=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return E!==null?null:o(h,m,""+x,_);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case xu:return x.key===E?l(h,m,x,_):null;case Cl:return x.key===E?c(h,m,x,_):null;case ca:return x=rr(x),u(h,m,x,_)}if(Rl(x)||bl(x))return E!==null?null:f(h,m,x,_,null);if(typeof x.then=="function")return u(h,m,Ru(x),_);if(x.$$typeof===as)return u(h,m,Cu(h,x),_);Nu(h,x)}return null}function d(h,m,x,_,E){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return h=h.get(x)||null,o(m,h,""+_,E);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case xu:return h=h.get(_.key===null?x:_.key)||null,l(m,h,_,E);case Cl:return h=h.get(_.key===null?x:_.key)||null,c(m,h,_,E);case ca:return _=rr(_),d(h,m,x,_,E)}if(Rl(_)||bl(_))return h=h.get(x)||null,f(m,h,_,E,null);if(typeof _.then=="function")return d(h,m,x,Ru(_),E);if(_.$$typeof===as)return d(h,m,x,Cu(m,_),E);Nu(m,_)}return null}function v(h,m,x,_){for(var E=null,A=null,y=m,M=m=0,I=null;y!==null&&M<x.length;M++){y.index>M?(I=y,y=null):I=y.sibling;var w=u(h,y,x[M],_);if(w===null){y===null&&(y=I);break}e&&y&&w.alternate===null&&t(h,y),m=a(w,m,M),A===null?E=w:A.sibling=w,A=w,y=I}if(M===x.length)return n(h,y),$t&&ws(h,M),E;if(y===null){for(;M<x.length;M++)y=p(h,x[M],_),y!==null&&(m=a(y,m,M),A===null?E=y:A.sibling=y,A=y);return $t&&ws(h,M),E}for(y=i(y);M<x.length;M++)I=d(y,h,M,x[M],_),I!==null&&(e&&(w=I.alternate,w!==null&&y.delete(w.key===null?M:w.key)),m=a(I,m,M),A===null?E=I:A.sibling=I,A=I);return e&&y.forEach(function(U){return t(h,U)}),$t&&ws(h,M),E}function S(h,m,x,_){if(x==null)throw Error(nt(151));for(var E=null,A=null,y=m,M=m=0,I=null,w=x.next();y!==null&&!w.done;M++,w=x.next()){y.index>M?(I=y,y=null):I=y.sibling;var U=u(h,y,w.value,_);if(U===null){y===null&&(y=I);break}e&&y&&U.alternate===null&&t(h,y),m=a(U,m,M),A===null?E=U:A.sibling=U,A=U,y=I}if(w.done)return n(h,y),$t&&ws(h,M),E;if(y===null){for(;!w.done;M++,w=x.next())w=p(h,w.value,_),w!==null&&(m=a(w,m,M),A===null?E=w:A.sibling=w,A=w);return $t&&ws(h,M),E}for(y=i(y);!w.done;M++,w=x.next())w=d(y,h,M,w.value,_),w!==null&&(e&&(I=w.alternate,I!==null&&y.delete(I.key===null?M:I.key)),m=a(w,m,M),A===null?E=w:A.sibling=w,A=w);return e&&y.forEach(function(B){return t(h,B)}),$t&&ws(h,M),E}function g(h,m,x,_){if(typeof x=="object"&&x!==null&&x.type===Qr&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case xu:t:{for(var E=x.key;m!==null;){if(m.key===E){if(E=x.type,E===Qr){if(m.tag===7){n(h,m.sibling),_=s(m,x.props.children),ra(_,x),_.return=h,h=_;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ca&&rr(E)===m.type){n(h,m.sibling),_=s(m,x.props),ra(_,x),_.return=h,h=_;break t}n(h,m);break}else t(h,m);m=m.sibling}x.type===Qr?(_=hr(x.props.children,h.mode,_,x.key),ra(_,x),_.return=h,h=_):(_=Wu(x.type,x.key,x.props,null,h.mode,_),ra(_,x),_.return=h,h=_)}return r(h);case Cl:t:{for(E=x.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(h,m.sibling),_=s(m,x.children||[]),_.return=h,h=_;break t}else{n(h,m);break}else t(h,m);m=m.sibling}_=Ip(x,h.mode,_),_.return=h,h=_}return r(h);case ca:return x=rr(x),g(h,m,x,_)}if(Rl(x))return v(h,m,x,_);if(bl(x)){if(E=bl(x),typeof E!="function")throw Error(nt(150));return x=E.call(x),S(h,m,x,_)}if(typeof x.then=="function")return g(h,m,Ru(x),_);if(x.$$typeof===as)return g(h,m,Cu(h,x),_);Nu(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,m!==null&&m.tag===6?(n(h,m.sibling),_=s(m,x),_.return=h,h=_):(n(h,m),_=Op(x,h.mode,_),_.return=h,h=_),r(h)):n(h,m)}return function(h,m,x,_){try{jl=0;var E=g(h,m,x,_);return fo=null,E}catch(y){if(y===Oo||y===kh)throw y;var A=ni(29,y,null,h.mode);return A.lanes=_,A.return=h,A}}}var _r=rS(!0),oS=rS(!1),ua=!1;function Cg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function xa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Sa(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(pe&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=fh(e),jx(e,null,n),t}return Gh(e,i,t,n),fh(e)}function Bl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Tx(e,n)}}function Bp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Mm=!1;function zl(){if(Mm){var e=ho;if(e!==null)throw e}}function Fl(e,t,n,i){Mm=!1;var s=e.updateQueue;ua=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(se&u)===u:(i&u)===u){u!==0&&u===yr&&(Mm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,S=o;u=t;var g=n;switch(S.tag){case 1:if(v=S.payload,typeof v=="function"){p=v.call(g,p,u);break t}p=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,u=typeof v=="function"?v.call(g,p,u):v,u==null)break t;p=De({},p,u);break t;case 2:ua=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),La|=r,e.lanes=r,e.memoizedState=p}}function lS(e,t){if(typeof e!="function")throw Error(nt(191,e));e.call(t)}function cS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)lS(n[e],t)}var Na=fs(null),vh=fs(0);function r_(e,t){e=Ps,Be(vh,e),Be(Na,t),Ps=e|t.baseLanes}function Tm(){Be(vh,Ps),Be(Na,Na.current)}function Rg(){Ps=vh.current,En(Na),En(vh)}var Cn=fs(null),In=null;function ba(e){var t=e.alternate;Be(An,An.current&1),Be(Cn,e),In===null&&(t===null||Na.current!==null||t.memoizedState!==null)&&(In=e)}function Em(e){Be(An,An.current),Be(Cn,e),In===null&&(In=e)}function uS(e){e.tag===22?(Be(An,An.current),Be(Cn,e),In===null&&(In=e)):Ma()}function Ma(){Be(An,An.current),Be(Cn,Cn.current)}function ui(e){En(Cn),In===e&&(In=null),En(An)}var An=fs(0);function $l(e,t){Be(Cn,Cn.current),Be(An,t)}function Ng(e){En(An),En(Cn),In===e&&(In=null)}function yh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ag(n)||i0(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Us=0,Wt=null,Ae=null,nn=null,_h=!1,po=!1,xr=!1,xh=0,tc=0,mo=null,NA=0;function Je(){throw Error(nt(321))}function Dg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!vi(e[n],t[n]))return!1;return!0}function Lg(e,t,n,i,s,a){return Us=a,Wt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,zt.H=e===null||e.memoizedState===null?GS:VS,xr=!1,a=n(i,s),xr=!1,po&&(a=fS(t,n,i,s)),hS(e),a}function hS(e){zt.H=Sh;var t=Ae!==null&&Ae.next!==null;if(Us=0,nn=Ae=Wt=null,_h=!1,tc=0,mo=null,t)throw Error(nt(300));e===null||an||(e=e.dependencies,e!==null&&mh(e)&&(an=!0))}function fS(e,t,n,i){Wt=e;var s=0;do{if(po&&(mo=null),tc=0,po=!1,25<=s)throw Error(nt(301));if(s+=1,nn=Ae=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}zt.H=zA,a=t(n,i)}while(po);return a}function DA(){var e=zt.H,t=e.useState()[0];return t=typeof t.then=="function"?mc(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(Wt.flags|=1024),t}function Ug(){var e=xh!==0;return xh=0,e}function Og(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ig(e){if(_h){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_h=!1}Us=0,nn=Ae=Wt=null,po=!1,tc=xh=0,mo=null}function Xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Wt.memoizedState=nn=e:nn=nn.next=e,nn}function $e(){if(Ae===null){var e=Wt.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=nn===null?Wt.memoizedState:nn.next;if(t!==null)nn=t,Ae=e;else{if(e===null)throw Wt.alternate===null?Error(nt(467)):Error(nt(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},nn===null?Wt.memoizedState=nn=e:nn=nn.next=e}return nn}function Xh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mc(e){var t=tc;return tc+=1,mo===null&&(mo=[]),e=aS(mo,e,t),t=Wt,(nn===null?t.memoizedState:nn.next)===null&&(t=t.alternate,zt.H=t===null||t.memoizedState===null?GS:VS),e}function Wh(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return mc(e);if(e.$$typeof===fE)return;if(e.$$typeof===as)return Tn(e)}throw Error(nt(438,String(e)))}function Pg(e){var t=null,n=Wt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Wt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Xh(),Wt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=hE;return t.index++,n}function Os(e,t){return typeof t=="function"?t(e):t}function Zu(e){var t=$e();return Bg(t,Ae,e)}function Bg(e,t,n){var i=e.queue;if(i===null)throw Error(nt(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(se&p)===p:(Us&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===yr&&(f=!0);else if((Us&u)===u){c=c.next,u===yr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Wt.lanes|=u,La|=u;p=c.action,xr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Wt.lanes|=p,La|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!vi(a,e.memoizedState)&&(an=!0,f&&(n=ho,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function zp(e){var t=$e(),n=t.queue;if(n===null)throw Error(nt(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);vi(a,t.memoizedState)||(an=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function dS(e,t,n){var i=Wt,s=$e(),a=$t;if(a){if(n===void 0)throw Error(nt(407));n=n()}else n=t();var r=!vi((Ae||s).memoizedState,n);if(r&&(s.memoizedState=n,an=!0),s=s.queue,zg(gS.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||nn!==null&&(nn.memoizedState.tag&1)!==0,bo(e?9:8,{destroy:void 0},mS.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Ne===null)throw Error(nt(349));a||(Us&127)!==0||pS(i,t,n)}return n}function pS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Wt.updateQueue,t===null?(t=Xh(),Wt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function mS(e,t,n,i){t.value=n,t.getSnapshot=i,vS(t)&&yS(e)}function gS(e,t,n){return n(function(){vS(t)&&yS(e)})}function vS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!vi(e,n)}catch{return!0}}function yS(e){var t=Ar(e,2);t!==null&&ii(t,e,2)}function Am(e){var t=Xn();if(typeof e=="function"){var n=e;if(e=n(),xr){fa(!0);try{n()}finally{fa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:e},t}function _S(e,t,n,i){return e.baseState=n,Bg(e,Ae,typeof i=="function"?i:Os)}function LA(e,t,n,i,s){if(Yh(e))throw Error(nt(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};zt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,xS(t,a)):(a.next=n.next,t.pending=n.next=a)}}function xS(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=zt.T,r={};r.types=a!==null?a.types:null,zt.T=r;try{var o=n(s,i),l=zt.S;l!==null&&l(r,o),o_(e,t,o)}catch(c){wm(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),zt.T=a}}else try{a=n(s,i),o_(e,t,a)}catch(c){wm(e,t,c)}}function o_(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){l_(e,t,i)},function(i){return wm(e,t,i)}):l_(e,t,n)}function l_(e,t,n){t.status="fulfilled",t.value=n,SS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,xS(e,n)))}function wm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,SS(t),t=t.next;while(t!==i)}e.action=null}function SS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function bS(e,t){return t}function c_(e,t){if($t){var n=Ne.formState;if(n!==null){t:{var i=Wt;if($t){if(Pe){e:{for(var s=Pe,a=Di;s.nodeType!==8;){if(!a){s=null;break e}if(s=Li(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Pe=Li(s.nextSibling),i=s.data==="F!";break t}}Ra(i)}i=!1}i&&(t=n[0])}}return n=Xn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bS,lastRenderedState:t},n.queue=i,n=zS.bind(null,Wt,i),i.dispatch=n,i=Am(!1),a=Vg.bind(null,Wt,!1,i.queue),i=Xn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=LA.bind(null,Wt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function u_(e){var t=$e();return MS(t,Ae,e)}function MS(e,t,n){if(t=Bg(e,t,bS)[0],e=Zu(Os)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=mc(t)}catch(r){throw r===Oo?kh:r}else i=t;t=$e();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Wt.flags|=2048,bo(9,{destroy:void 0},UA.bind(null,s,n),null)),[i,a,e]}function UA(e,t){e.action=t}function h_(e){var t=$e(),n=Ae;if(n!==null)return MS(t,n,e);$e(),t=t.memoizedState,n=$e();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function bo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Wt.updateQueue,t===null&&(t=Xh(),Wt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function TS(){return $e().memoizedState}function Ju(e,t,n,i){var s=Xn();Wt.flags|=e,s.memoizedState=bo(1|t,{destroy:void 0},n,i===void 0?null:i)}function qh(e,t,n,i){var s=$e();i=i===void 0?null:i;var a=s.memoizedState.inst;Ae!==null&&i!==null&&Dg(i,Ae.memoizedState.deps)?s.memoizedState=bo(t,a,n,i):(Wt.flags|=e,s.memoizedState=bo(1|t,a,n,i))}function f_(e,t){Ju(8390656,8,e,t)}function zg(e,t){qh(2048,8,e,t)}function OA(e){Wt.flags|=4;var t=Wt.updateQueue;if(t===null)t=Xh(),Wt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ES(e){var t=$e().memoizedState;return OA({ref:t,nextImpl:e}),function(){if((pe&2)!==0)throw Error(nt(440));return t.impl.apply(void 0,arguments)}}function AS(e,t){return qh(4,2,e,t)}function wS(e,t){return qh(4,4,e,t)}function CS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function RS(e,t,n){n=n!=null?n.concat([e]):null,qh(4,4,CS.bind(null,t,e),n)}function Fg(){}function NS(e,t){var n=$e();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Dg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function DS(e,t){var n=$e();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Dg(t,i[1]))return i[0];if(i=e(),xr){fa(!0);try{e()}finally{fa(!1)}}return n.memoizedState=[i,t],i}function Hg(e,t,n){return n===void 0||(Us&1073741824)!==0&&(se&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Mb(),Wt.lanes|=e,La|=e,n)}function LS(e,t,n,i){return vi(n,t)?n:Na.current!==null?(e=Hg(e,n,i),vi(e,t)||(an=!0),e):(Us&106)===0||(Us&1073741824)!==0&&(se&261930)===0?(an=!0,e.memoizedState=n):(e=Mb(),Wt.lanes|=e,La|=e,t)}function US(e,t,n,i,s){var a=me.p;me.p=a!==0&&8>a?a:8;var r=zt.T,o={};o.types=r!==null?r.types:null,zt.T=o,Vg(e,!1,t,n);try{var l=s(),c=zt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=RA(l,i);Hl(e,t,f,gi(e))}else Hl(e,t,i,gi(e))}catch(p){Hl(e,t,{then:function(){},status:"rejected",reason:p},gi())}finally{me.p=a,r!==null&&o.types!==null&&(r.types=o.types),zt.T=r}}function IA(){}function Cm(e,t,n,i){if(e.tag!==5)throw Error(nt(476));var s=OS(e).queue;US(e,s,t,ur,n===null?IA:function(){return IS(e),n(i)})}function OS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ur,baseState:ur,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:ur},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function IS(e){var t=OS(e);t.next===null&&(t=e.alternate.memoizedState),Hl(e,t.next.queue,{},gi())}function Gg(){return Tn(Ro)}function PS(){return $e().memoizedState}function BS(){return $e().memoizedState}function PA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=gi();e=xa(n);var i=Sa(t,e,n);i!==null&&(ii(i,t,n),Bl(i,t,n)),t={cache:Eg()},e.payload=t;return}t=t.return}}function BA(e,t,n){var i=gi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Yh(e)?FS(t,n):(n=bg(e,t,n,i),n!==null&&(ii(n,e,i),HS(n,t,i)))}function zS(e,t,n){var i=gi();Hl(e,t,n,i)}function Hl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Yh(e))FS(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,vi(o,r))return Gh(e,t,s,0),Ne===null&&Hh(),!1}catch{}if(n=bg(e,t,s,i),n!==null)return ii(n,e,i),HS(n,t,i),!0}return!1}function Vg(e,t,n,i){if(i={lane:2,revertLane:$g(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Yh(e)){if(t)throw Error(nt(479))}else t=bg(e,n,i,2),t!==null&&ii(t,e,2)}function Yh(e){var t=e.alternate;return e===Wt||t!==null&&t===Wt}function FS(e,t){po=_h=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function HS(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Tx(e,n)}}var Sh={readContext:Tn,use:Wh,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je,useEffectEvent:Je},GS={readContext:Tn,use:Wh,useCallback:function(e,t){return Xn().memoizedState=[e,t===void 0?null:t],e},useContext:Tn,useEffect:f_,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ju(4194308,4,CS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ju(4194308,4,e,t)},useInsertionEffect:function(e,t){Ju(4,2,e,t)},useMemo:function(e,t){var n=Xn();t=t===void 0?null:t;var i=e();if(xr){fa(!0);try{e()}finally{fa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Xn();if(n!==void 0){var s=n(t);if(xr){fa(!0);try{n(t)}finally{fa(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=BA.bind(null,Wt,e),[i.memoizedState,e]},useRef:function(e){var t=Xn();return e={current:e},t.memoizedState=e},useState:function(e){e=Am(e);var t=e.queue,n=zS.bind(null,Wt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Fg,useDeferredValue:function(e,t){var n=Xn();return Hg(n,e,t)},useTransition:function(){var e=Am(!1);return e=US.bind(null,Wt,e.queue,!0,!1),Xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Wt,s=Xn();if($t){if(n===void 0)throw Error(nt(407));n=n()}else{if(n=t(),Ne===null)throw Error(nt(349));(se&127)!==0||pS(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,f_(gS.bind(null,i,a,e),[e]),i.flags|=2048,bo(9,{destroy:void 0},mS.bind(null,i,a,n,t),null),n},useId:function(){var e=Xn(),t=Ne.identifierPrefix;if($t){var n=ls,i=os;n=(i&~(1<<32-mi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=xh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=NA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Gg,useFormState:c_,useActionState:c_,useOptimistic:function(e){var t=Xn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Vg.bind(null,Wt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Pg,useCacheRefresh:function(){return Xn().memoizedState=PA.bind(null,Wt)},useEffectEvent:function(e){var t=Xn(),n={impl:e};return t.memoizedState=n,function(){if((pe&2)!==0)throw Error(nt(440));return n.impl.apply(void 0,arguments)}}},VS={readContext:Tn,use:Wh,useCallback:NS,useContext:Tn,useEffect:zg,useImperativeHandle:RS,useInsertionEffect:AS,useLayoutEffect:wS,useMemo:DS,useReducer:Zu,useRef:TS,useState:function(){return Zu(Os)},useDebugValue:Fg,useDeferredValue:function(e,t){var n=$e();return LS(n,Ae.memoizedState,e,t)},useTransition:function(){var e=Zu(Os)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:mc(e),t]},useSyncExternalStore:dS,useId:PS,useHostTransitionStatus:Gg,useFormState:u_,useActionState:u_,useOptimistic:function(e,t){var n=$e();return _S(n,Ae,e,t)},useMemoCache:Pg,useCacheRefresh:BS,useEffectEvent:ES},zA={readContext:Tn,use:Wh,useCallback:NS,useContext:Tn,useEffect:zg,useImperativeHandle:RS,useInsertionEffect:AS,useLayoutEffect:wS,useMemo:DS,useReducer:zp,useRef:TS,useState:function(){return zp(Os)},useDebugValue:Fg,useDeferredValue:function(e,t){var n=$e();return Ae===null?Hg(n,e,t):LS(n,Ae.memoizedState,e,t)},useTransition:function(){var e=zp(Os)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:mc(e),t]},useSyncExternalStore:dS,useId:PS,useHostTransitionStatus:Gg,useFormState:h_,useActionState:h_,useOptimistic:function(e,t){var n=$e();return Ae!==null?_S(n,Ae,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Pg,useCacheRefresh:BS,useEffectEvent:ES};function Fp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:De({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Rm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=gi(),s=xa(i);s.payload=t,n!=null&&(s.callback=n),t=Sa(e,s,i),t!==null&&(ii(t,e,i),Bl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=gi(),s=xa(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Sa(e,s,i),t!==null&&(ii(t,e,i),Bl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=gi(),i=xa(n);i.tag=2,t!=null&&(i.callback=t),t=Sa(e,i,n),t!==null&&(ii(t,e,n),Bl(t,e,n))}};function d_(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Jl(n,i)||!Jl(s,a):!0}function p_(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Rm.enqueueReplaceState(t,t.state,null)}function Sr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=De({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function kS(e){hh(e)}function XS(e){console.error(e)}function WS(e){hh(e)}function bh(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function m_(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Nm(e,t,n){return n=xa(n),n.tag=3,n.payload={element:null},n.callback=function(){bh(e,t)},n}function qS(e){return e=xa(e),e.tag=3,e}function YS(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){m_(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){m_(t,n,i),typeof s!="function"&&(Ta===null?Ta=new Set([this]):Ta.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function FA(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&gr(t,n,s,!0),n=Cn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return In===null?Nh():n.alternate===null&&Ke===0&&(Ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===gh?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),qp(e,i,s)),!1;case 22:return n.flags|=65536,i===gh?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),qp(e,i,s)),!1}throw Error(nt(435,n.tag))}return qp(e,i,s),Nh(),!1}if($t)return t=Cn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==ym&&(e=Error(nt(422),{cause:i}),Ql(Ni(e,n)))):(i!==ym&&(t=Error(nt(423),{cause:i}),Ql(Ni(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ni(i,n),s=Nm(e.stateNode,i,s),Bp(e,s),Ke!==4&&(Ke=2)),!1;var a=Error(nt(520),{cause:i});if(a=Ni(a,n),Xl===null?Xl=[a]:Xl.push(a),Ke!==4&&(Ke=2),t===null)return!0;i=Ni(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Nm(n.stateNode,i,e),Bp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ta===null||!Ta.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=qS(s),YS(s,e,n,i),Bp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var kg=Error(nt(461)),an=!1;function on(e,t,n,i){t.child=e===null?oS(t,null,n,i):_r(t,e.child,n,i)}function g_(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return vr(t),i=Lg(e,t,n,r,a,s),o=Ug(),e!==null&&!an?(Og(e,t,s),Is(e,t,s)):($t&&o&&Vh(t),t.flags|=1,on(e,t,i,s),t.child)}function v_(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Mg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,ZS(e,t,a,i,s)):(e=Wu(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Wg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Jl,n(r,i)&&e.ref===t.ref)return Is(e,t,s)}return t.flags|=1,e=Rs(a,i),e.ref=t.ref,e.return=t,t.child=e}function ZS(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Jl(a,i)&&e.ref===t.ref)if(an=!1,t.pendingProps=i=a,Wg(e,s))(e.flags&131072)!==0&&(an=!0);else return t.lanes=e.lanes,Is(e,t,s)}return Dm(e,t,n,i,s)}function JS(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return y_(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Yu(t,a!==null?a.cachePool:null),a!==null?r_(t,a):Tm(),uS(t);else return i=t.lanes=536870912,y_(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Yu(t,a.cachePool),r_(t,a),Ma(),t.memoizedState=null):(e!==null&&Yu(t,null),Tm(),Ma());return on(e,t,s,n),t.child}function Gl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function y_(e,t,n,i,s){var a=Ag();return a=a===null?null:{parent:sn._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Yu(t,null),Tm(),uS(t),e!==null&&gr(e,t,i,!0),t.childLanes=s,null}function Ku(e,t){return t=Zh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function __(e,t,n){return _r(t,e.child,null,n),e=Ku(t,t.pendingProps),e.flags|=2,ui(t),t.memoizedState=null,e}function HA(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if($t){if(i.mode==="hidden")return e=Ku(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Gl(null,e);if(Em(t),(e=Pe)?(e=Jb(e,Di),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ca!==null?{id:os,overflow:ls}:null,retryLane:536870912,hydrationErrors:null},n=tS(e),n.return=t,t.child=n,vn=t,Pe=null)):e=null,e===null)throw Ra(t);return t.lanes=536870912,null}return Ku(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(Em(t),s)if(t.flags&256)t.flags&=-257,t=__(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(nt(558));else if(an||gr(e,t,n,!1),s=(n&e.childLanes)!==0,an||s){if(Na.current===null){if(i=Ne,i!==null&&(r=Ex(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Ar(e,r),ii(i,e,r),kg;Nh()}t=__(e,t,n)}else e=a.treeContext,Pe=Li(r.nextSibling),vn=t,$t=!0,_a=null,Di=!1,e!==null&&nS(t,e),t=Ku(t,i),t.flags|=134221824;return t}return e=Rs(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Yr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(nt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Dm(e,t,n,i,s){return vr(t),n=Lg(e,t,n,i,void 0,s),i=Ug(),e!==null&&!an?(Og(e,t,s),Is(e,t,s)):($t&&i&&Vh(t),t.flags|=1,on(e,t,n,s),t.child)}function x_(e,t,n,i,s,a){return vr(t),t.updateQueue=null,n=fS(t,i,n,s),hS(e),i=Ug(),e!==null&&!an?(Og(e,t,a),Is(e,t,a)):($t&&i&&Vh(t),t.flags|=1,on(e,t,n,a),t.child)}function S_(e,t,n,i,s){if(vr(t),t.stateNode===null){var a=so,r=n.contextType;typeof r=="object"&&r!==null&&(a=Tn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Rm,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Cg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?Tn(r):so,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Fp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Rm.enqueueReplaceState(a,a.state,null),Fl(t,i,a,s),zl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Sr(n,o);a.props=l;var c=a.context,f=n.contextType;r=so,typeof f=="object"&&f!==null&&(r=Tn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&p_(t,a,i,r),ua=!1;var u=t.memoizedState;a.state=u,Fl(t,i,a,s),zl(),c=t.memoizedState,o||u!==c||ua?(typeof p=="function"&&(Fp(t,n,p,i),c=t.memoizedState),(l=ua||d_(t,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,bm(e,t),r=t.memoizedProps,f=Sr(n,r),a.props=f,p=t.pendingProps,u=a.context,c=n.contextType,l=so,typeof c=="object"&&c!==null&&(l=Tn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&p_(t,a,i,l),ua=!1,u=t.memoizedState,a.state=u,Fl(t,i,a,s),zl();var d=t.memoizedState;r!==p||u!==d||ua||e!==null&&e.dependencies!==null&&mh(e.dependencies)?(typeof o=="function"&&(Fp(t,n,o,i),d=t.memoizedState),(f=ua||d_(t,n,f,i,u,d,l)||e!==null&&e.dependencies!==null&&mh(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Yr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=_r(t,e.child,null,s),t.child=_r(t,null,n,s)):on(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Is(e,t,s),e}function b_(e,t,n,i){return mr(),t.flags|=256,on(e,t,n,i),t.child}var Lm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Um(e){return{baseLanes:e,cachePool:sS()}}function Om(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=fi),e}function KS(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(An.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if($t){if(s?ba(t):Ma(),(e=Pe)?(e=Jb(e,Di),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ca!==null?{id:os,overflow:ls}:null,retryLane:536870912,hydrationErrors:null},n=tS(e),n.return=t,t.child=n,vn=t,Pe=null)):e=null,e===null)throw Ra(t);return i0(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Ma(),s=t.mode,a=Zh({mode:"hidden",children:a},s),i=hr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=Um(n),i.childLanes=Om(e,r,n),t.memoizedState=Lm,Gl(null,i)):(ba(t),Xg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return GA(e,t,a,r,i,l,o,n)}return s?(Ma(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Rs(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Rs(l,s):(s=hr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Gl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=Um(n):(a=s.cachePool,a!==null?(o=sn._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=sS(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Om(e,r,n),t.memoizedState=Lm,Gl(e.child,i)):(ba(t),n=e.child,e=n.sibling,n=Rs(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Xg(e,t){return t=Zh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Zh(e,t){return e=ni(22,e,null,t),e.lanes=0,e}function Du(e,t,n){return _r(t,e.child,null,n),e=Xg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function GA(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(ba(t),t.flags&=-257,Du(e,t,o)):t.memoizedState!==null?(Ma(),t.child=e.child,t.flags|=128,null):(Ma(),a=s.fallback,r=t.mode,s=Zh({mode:"visible",children:s.children},r),a=hr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,_r(t,e.child,null,o),s=t.child,s.memoizedState=Um(o),s.childLanes=Om(e,i,o),t.memoizedState=Lm,Gl(null,s));if(ba(t),i0(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(nt(419)),s.stack="",s.digest=i,Ql({value:s,source:null,stack:null})),Du(e,t,o)}if(an||gr(e,t,o,!1),i=(o&e.childLanes)!==0,an||i){if(Na.current!==null)return Du(e,t,o);if(i=Ne,i!==null&&(s=Ex(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Ar(e,s),ii(i,e,s),kg;return ag(a)||Nh(),Du(e,t,o)}return ag(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Pe=Li(a.nextSibling),vn=t,$t=!0,_a=null,Di=!1,e!==null&&nS(t,e),t=Xg(t,s.children),t.flags|=134221824,t)}function M_(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),qu(e.return,t,n)}function T_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&yh(n)===null&&(t=e),e=e.sibling}return t}function Lu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Hp(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Im(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=An.current;if(t.flags&128)return $l(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,$l(t,r),s==="backwards"&&e!==null?(Hp(e),on(e,t,i,n),Hp(e)):on(e,t,i,n),i=$t?Kl:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&M_(e,n,t);else if(e.tag===19)M_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=T_(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Hp(t)),Lu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&yh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Lu(t,!0,n,null,a,i);break;case"together":Lu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=T_(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Lu(t,!1,s,n,a,i)}return t.child}function E_(e,t,n){var i=t.pendingProps;return pa(t,t.type,i.value),on(e,t,i.children,n),t.child}function Is(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),La|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(gr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(nt(153));if(t.child!==null){for(e=t.child,n=Rs(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Rs(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Wg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&mh(e)))}function VA(e,t,n){switch(t.tag){case 3:oh(t,t.stateNode.containerInfo),pa(t,sn,e.memoizedState.cache),mr();break;case 27:case 5:lm(t);break;case 4:oh(t,t.stateNode.containerInfo);break;case 10:pa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Em(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return ba(t),t.flags|=128,null;i=gr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?KS(e,t,n):(ba(t),e=Is(e,t,n),e!==null?e.sibling:null)}ba(t);break;case 19:if(t.flags&128)return Im(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(gr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return Im(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),$l(t,An.current),i)break;return null;case 22:return t.lanes=0,JS(e,t,n,t.pendingProps);case 24:pa(t,sn,e.memoizedState.cache)}return Is(e,t,n)}function QS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)an=!0;else{if(!Wg(e,n)&&(t.flags&128)===0)return an=!1,VA(e,t,n);an=(e.flags&131072)!==0}else an=!1,$t&&(t.flags&1048576)!==0&&eS(t,Kl,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=rr(t.elementType),t.type=e,typeof e=="function")Mg(e)?(i=Sr(e,i),t.tag=1,t=S_(null,t,e,i,n)):(t.tag=0,t=Dm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===ug){t.tag=11,t=g_(null,t,e,i,n);break t}else if(s===hg){t.tag=14,t=v_(null,t,e,i,n);break t}else if(s===as){t.tag=10,t.type=e,t=E_(null,t,n);break t}}throw t=rm(e)||e,Error(nt(306,t,""))}}return t;case 0:return Dm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Sr(i,t.pendingProps),S_(e,t,i,s,n);case 3:t:{if(oh(t,t.stateNode.containerInfo),e===null)throw Error(nt(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,bm(e,t),Fl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,pa(t,sn,i),i!==a.cache&&xm(t,[sn],n,!0),zl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=b_(e,t,i,n);break t}else if(i!==s){s=Ni(Error(nt(424)),t),Ql(s),t=b_(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Pe=Li(e.firstChild),vn=t,$t=!0,_a=null,Di=!0,n=oS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(mr(),i===s){t=Is(e,t,n);break t}on(e,t,i,n)}t=t.child}return t;case 26:return Yr(e,t),e===null?(n=j_(t.type,null,t.pendingProps,null))?t.memoizedState=n:$t||(t.stateNode=Hb(t.type,t.pendingProps,ya.current,t)):t.memoizedState=j_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return lm(t),e===null&&$t&&(i=t.stateNode=Kb(t.type,t.pendingProps,ya.current),vn=t,Di=!0,s=Pe,Oa(t.type)?(rg=s,Pe=Li(i.firstChild)):Pe=s),on(e,t,t.pendingProps.children,n),Yr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&$t&&((s=i=Pe)&&(i=Ow(i,t.type,t.pendingProps,Di),i!==null?(t.stateNode=i,vn=t,Pe=Li(i.firstChild),Di=!1,s=!0):s=!1),s||Ra(t)),lm(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,ng(s,a)?i=null:r!==null&&ng(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=Lg(e,t,DA,null,null,n),Ro._currentValue=s),Yr(e,t),on(e,t,i,n),t.child;case 6:return e===null&&$t&&((e=n=Pe)&&(n=Iw(n,t.pendingProps,Di),n!==null?(t.stateNode=n,vn=t,Pe=null,e=!0):e=!1),e||Ra(t)),null;case 13:return KS(e,t,n);case 4:return oh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=_r(t,null,i,n):on(e,t,i,n),t.child;case 11:return g_(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Yr(e,t),on(e,t,i,n),t.child;case 8:return on(e,t,t.pendingProps.children,n),t.child;case 12:return on(e,t,t.pendingProps.children,n),t.child;case 10:return E_(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,vr(t),s=Tn(s),i=i(s),t.flags|=1,on(e,t,i,n),t.child;case 14:return v_(e,t,t.type,t.pendingProps,n);case 15:return ZS(e,t,t.type,t.pendingProps,n);case 19:return Im(e,t,n);case 31:return HA(e,t,n);case 22:return JS(e,t,n,t.pendingProps);case 24:return vr(t),i=Tn(sn),e===null?(s=Ag(),s===null&&(s=Ne,a=Eg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Cg(t),pa(t,sn,s)):((e.lanes&n)!==0&&(bm(e,t),Fl(t,null,null,n),zl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),pa(t,sn,i)):(i=a.cache,pa(t,sn,i),i!==s.cache&&xm(t,[sn],n,!0))),on(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:$t&&Vh(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Yr(e,t),on(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(nt(156,t.tag))}function As(e){e.flags|=4}function Gp(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?ex(t,i):ex(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(Ab())e.flags|=8192;else throw dr=gh,wg}else e.flags&=-16777217}function A_(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!tM(t))if(Ab())e.flags|=8192;else throw dr=gh,wg}function Uu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?bx():536870912,e.lanes|=t,Mo|=t)}function Tl(e,t){if(!$t)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ie(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function kA(e,t,n){var i=t.pendingProps;switch(Tg(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ie(t),null;case 1:return Ie(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Ns(sn),_o(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Wr(t)?As(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Pp())),Ie(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(As(t),a!==null?(Ie(t),A_(t,a)):(Ie(t),Gp(t,s,null,i,n))):a?a!==e.memoizedState?(As(t),Ie(t),A_(t,a)):(Ie(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&As(t),Ie(t),Gp(t,s,e,i,n)),null;case 27:if(lh(t),n=ya.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&As(t);else{if(!i){if(t.stateNode===null)throw Error(nt(166));return Ie(t),t.subtreeFlags&=-33554433,null}e=cs.current,Wr(t)?$y(t,e):(e=Kb(s,i,n),t.stateNode=e,As(t))}return Ie(t),t.subtreeFlags&=-33554433,null;case 5:if(lh(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&As(t);else{if(!i){if(t.stateNode===null)throw Error(nt(166));return Ie(t),t.subtreeFlags&=-33554433,null}if(a=cs.current,Wr(t))$y(t,a);else{var r=ic(ya.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Mn]=t,a[ai]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(wn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&As(t)}}return Ie(t),t.subtreeFlags&=-33554433,Gp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&As(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(nt(166));if(e=ya.current,Wr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=vn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[Mn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||zb(e.nodeValue,n)),e||Ra(t,!0)}else e=ic(e).createTextNode(i),e[Mn]=t,t.stateNode=e}return Ie(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Wr(t),n!==null){if(e===null){if(!i)throw Error(nt(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(557));e[Mn]=t}else mr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ie(t),e=!1}else n=Pp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ui(t),t):(ui(t),null);if((t.flags&128)!==0)throw Error(nt(558))}return Ie(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Wr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(nt(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(nt(317));s[Mn]=t}else mr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ie(t),s=!1}else s=Pp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ui(t),t):(ui(t),null)}return ui(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Uu(t,t.updateQueue),Ie(t),null);case 4:return _o(),e===null&&t0(t.stateNode.containerInfo),t.flags|=67108864,Ie(t),null;case 10:return Ns(t.type),Ie(t),null;case 19:if(Ng(t),i=t.memoizedState,i===null)return Ie(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Tl(i,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=yh(e),a!==null){for(t.flags|=128,Tl(i,!1),e=a.updateQueue,t.updateQueue=e,Uu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)$x(n,e),n=n.sibling;return $l(t,An.current&1|2),$t&&ws(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&di()>Ch&&(t.flags|=128,s=!0,Tl(i,!1),t.lanes=4194304)}else{if(!s)if(e=yh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Uu(t,e),Tl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!$t)return Ie(t),null}else 2*di()-i.renderingStartTime>Ch&&n!==536870912&&(t.flags|=128,s=!0,Tl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=di(),e.sibling=null,a=An.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||$t?$l(t,a):(n=a,Be(Cn,t),Be(An,n),In===null&&(In=t)),$t&&ws(t,i.treeForkCount),e}return Ie(t),null;case 22:case 23:return ui(t),Rg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ie(t),t.subtreeFlags&6&&(t.flags|=8192)):Ie(t),n=t.updateQueue,n!==null&&Uu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&En(fr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ns(sn),Ie(t),null;case 25:return null;case 30:return t.flags|=33554432,Ie(t),null}throw Error(nt(156,t.tag))}function XA(e,t){switch(Tg(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ns(sn),_o(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return lh(t),null;case 31:if(t.memoizedState!==null){if(ui(t),t.alternate===null)throw Error(nt(340));mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ui(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(nt(340));mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ng(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return _o(),null;case 10:return Ns(t.type),null;case 22:case 23:return ui(t),Rg(),e!==null&&En(fr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ns(sn),null;case 25:return null;default:return null}}function jS(e,t){switch(Tg(t),t.tag){case 3:Ns(sn),_o();break;case 26:case 27:case 5:lh(t);break;case 4:_o();break;case 31:t.memoizedState!==null&&ui(t);break;case 13:ui(t);break;case 19:Ng(t);break;case 10:Ns(t.type);break;case 22:case 23:ui(t),Rg(),e!==null&&En(fr);break;case 24:Ns(sn)}}function gc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Te(t,t.return,o)}}function Da(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){Te(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Te(t,t.return,f)}}function $S(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{cS(t,n)}catch(i){Te(e,e.return,i)}}}function tb(e,t,n){n.props=Sr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Te(e,t,i)}}function is(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Ls(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=Xb(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new yi(e);si(e.child,!1,Lw,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Te(e,t,o)}}function bn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Te(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Te(e,t,s)}else n.current=null}function Mh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Zb(e.stateNode,t[n])}function w_(e){for(var t=e.return;t!==null&&(Yg(t)&&Zb(e.stateNode,t.stateNode),!qg(t));)t=t.return}function Vl(e){for(var t=e.return;t!==null&&(Yg(t)&&Uw(e.stateNode,t.stateNode),!qg(t));)t=t.return}function qg(e){return e.tag===5||e.tag===3||e.tag===27}function Yg(e){return e&&e.tag===7&&e.stateNode!==null}function Pm(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Te(e,e.return,s)}}function Vp(e,t,n){try{var i=e.stateNode;pw(i,e.type,n,t),i[ai]=t}catch(s){Te(e,e.return,s)}}function eb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Oa(e.type)||e.tag===4}function kp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||eb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Oa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rs)),Mh(e,i),fe=!0;else if(s!==4&&(s===27&&(Mh(e,i),i=null,Oa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Bm(e,t,n,i),e=e.sibling;e!==null;)Bm(e,t,n,i),e=e.sibling}function Th(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Mh(e,i),fe=!0;else if(s!==4&&(s===27&&(Mh(e,i),i=null,Oa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Th(e,t,n,i),e=e.sibling;e!==null;)Th(e,t,n,i),e=e.sibling}function nb(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);wn(t,i,n),t[Mn]=e,t[ai]=n}catch(a){Te(e,e.return,a)}}var Eh=!1,hi=null;function C_(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Eh=!0)}var ss=null;function R_(){var e=ss;return ss=null,e}var ei=0;function Io(e,t,n,i,s){return ei=0,ib(e.child,t,n,i,s)}function ib(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=ig(r);i.push(o),o.view&&(a=!0)}else a||ig(r).view&&(a=!0);Eh=!0,Gb(r,ei===0?t:t+"_"+ei,n),ei++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||ib(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function hs(e,t){for(;e!==null;)e.tag===5?Vb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||hs(e.child,t)),e=e.sibling}function Qu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Qu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(nt(544));var n=t.name;t=zs(t.default,t.share),t!=="none"&&(Io(e,n,t,null,!1)||hs(e.child,!1))}e=e.sibling}}function zm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Ls(i,n),a=zs(i.default,n.paired?i.share:i.enter);a!=="none"?Io(e,s,a,null,!1)?(Qu(e),n.paired||t||To(e,i.onEnter)):hs(e.child,!1):Qu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zm(e,t),e=e.sibling;else Qu(e)}function Fm(e){if(hi!==null&&hi.size!==0){var t=hi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=zs(n.default,n.share);if(a!=="none"&&(Io(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,To(e,n.onShare)):hs(e.child,!1)),t.delete(i),t.size===0)break}}}Fm(e)}e=e.sibling}}}function Hm(e){if(e.tag===30){var t=e.memoizedProps,n=Ls(t,e.stateNode),i=hi!==null?hi.get(n):void 0,s=zs(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Io(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,hi.delete(n),To(e,t.onShare)):To(e,t.onExit):hs(e.child,!1)),hi!==null&&Fm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hm(e),e=e.sibling;else hi!==null&&Fm(e)}function sb(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ls(t,e.stateNode);t=zs(t.default,t.update),e.flags&=-5,t!=="none"&&Io(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&sb(e);e=e.sibling}}function Gm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,hs(e.child,!1))}Gm(e)}e=e.sibling}}function ju(e){if(e.tag===30)e.stateNode.paired=null,hs(e.child,!1),Gm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ju(e),e=e.sibling;else Gm(e)}function ab(e){for(e=e.child;e!==null;)e.tag===30?hs(e.child,!1):(e.subtreeFlags&33554432)!==0&&ab(e),e=e.sibling}function Zg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&ei<a.length){var c=a[ei],f=ig(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var u=f.rect;p=p.y!==u.y||p.x!==u.x||p.height!==u.height||p.width!==u.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Gb(l,ei===0?n:n+"_"+ei,s),o&&(e.flags&4)!==0||(ss===null&&(ss=[]),ss.push(l,ei===0?i:i+"_"+ei,t.memoizedProps)),ei++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Zg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function rb(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Ls(n,i),a=zs(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(xw)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;ei=0,s=Zg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||To(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&rb(e,t);e=e.sibling}}var pn=!1,ye=!1,ts=!1,Xp=!1,N_=typeof WeakSet=="function"?WeakSet:Set,mn=null,es=!1,Ll=!1,Ah=!1,Vm=!1;function WA(e,t,n){if(e=e.containerInfo,tg=No,e=Wx(e),xg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,u=e,d=null;e:for(;;){for(var v;u!==i||a!==0&&u.nodeType!==3||(l=o+a),u!==r||s!==0&&u.nodeType!==3||(c=o+s),u.nodeType===3&&(o+=u.nodeValue.length),(v=u.firstChild)!==null;)d=u,u=v;for(;;){if(u===e)break e;if(d===i&&++f===a&&(l=o),d===r&&++p===s&&(c=o),(v=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=v}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(eg={focusedElem:e,selectionRange:i},No=!1,n=(n&335544064)===n,mn=t,t=n?9270:1024;mn!==null;){if(e=mn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&Hm(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&C_(e),Ou(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Hm(i),Ou(n);continue}else if(i!==null&&i.memoizedState!==null){n&&C_(e),Ou(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,mn=i):(n&&sb(e),Ou(n))}}hi=null}function Ou(e){for(;mn!==null;){var t=mn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=Sr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){Te(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)sg(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":sg(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Ls(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=zs(s.default,s.update),s!=="none"&&Io(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(nt(163))}if(i=t.sibling,i!==null){i.return=t.return,mn=i;break}mn=t.return}}function ob(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ns(e,n),i&4&&gc(5,n);break;case 1:if(ns(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Te(n,n.return,r)}else{var s=Sr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Te(n,n.return,r)}}i&64&&$S(n),i&512&&is(n,n.return);break;case 3:if(ns(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{cS(e,t)}catch(r){Te(n,n.return,r)}}break;case 27:t===null&&i&4&&nb(n);case 26:case 5:ns(e,n),t===null&&i&4&&Pm(n),i&512&&is(n,n.return);break;case 12:ns(e,n);break;case 31:ns(e,n),i&4&&hb(e,n);break;case 13:ns(e,n),i&4&&fb(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=iw.bind(null,n),Pw(e,n))));break;case 22:if(i=n.memoizedState!==null||pn,!i){var a=t!==null&&t.memoizedState!==null||ye;t=pn,s=ye,pn=i,(ye=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),zi(e,n,i)):ns(e,n),pn=t,ye=s}break;case 30:ns(e,n),i&512&&is(n,n.return);break;case 7:i&512&&is(n,n.return);default:ns(e,n)}}function km(e,t){for(e=e.child;e!==null;)lb(e,t),e=e.sibling}function lb(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Te(e,e.return,l)}Xm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,fe=!0}catch(l){Te(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?q_(o,!0):q_(e.stateNode,!1)}catch(l){Te(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&km(e,t);break;default:km(e,t)}}function Xm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:lb(n,i);break t;case 22:n.memoizedState===null&&Xm(n,i);break t;default:Xm(n,i)}}e=e.sibling}}function cb(e){var t=e.alternate;t!==null&&(e.alternate=null,cb(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ph(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ke=null,$n=!1;function Bi(e,t,n){for(n=n.child;n!==null;)ub(e,t,n),n=n.sibling}function ub(e,t,n){if(pi&&typeof pi.onCommitFiberUnmount=="function")try{pi.onCommitFiberUnmount(cc,n)}catch{}switch(n.tag){case 26:ye||bn(n,t),Bi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ye&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ye||bn(n,t),Vl(n);var i=ke,s=$n;Oa(n.type)&&(ke=n.stateNode,$n=!1),Bi(e,t,n),Qb(n.stateNode,n.type,n.memoizedProps),ke=i,$n=s;break;case 5:ye||bn(n,t),Vl(n);case 6:if(n.tag===6&&Vl(n),i=ke,s=$n,ke=null,Bi(e,t,n),ke=i,$n=s,ke!==null)if($n)try{(ke.nodeType===9?ke.body:ke.nodeName==="HTML"?ke.ownerDocument.body:ke).removeChild(n.stateNode),fe=!0}catch(a){Te(n,t,a)}else try{ke.removeChild(n.stateNode),fe=!0}catch(a){Te(n,t,a)}break;case 18:ke!==null&&($n?(e=ke,W_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Do(e)):W_(ke,n.stateNode));break;case 4:i=ke,s=$n,ke=n.stateNode.containerInfo,$n=!0,Bi(e,t,n),ke=i,$n=s;break;case 0:case 11:case 14:case 15:Da(2,n,t),ye||Da(4,n,t),Bi(e,t,n);break;case 1:ye||(bn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&tb(n,t,i)),Bi(e,t,n);break;case 21:Bi(e,t,n);break;case 22:ye=(i=ye)||n.memoizedState!==null,Bi(e,t,n),ye=i;break;case 30:bn(n,t),Bi(e,t,n);break;case 7:ye||bn(n,t),Bi(e,t,n);break;default:Bi(e,t,n)}}function hb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Do(e)}catch(n){Te(t,t.return,n)}}}function fb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Do(e)}catch(n){Te(t,t.return,n)}}function qA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new N_),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new N_),t;default:throw Error(nt(435,e.tag))}}function Iu(e,t){var n=qA(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=sw.bind(null,e,i);i.then(s,s)}})}function Vn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Oa(l.type)){ke=l.stateNode,$n=!1;break t}break;case 5:ke=l.stateNode,$n=!1;break t;case 3:case 4:ke=l.stateNode.containerInfo,$n=!0;break t}l=l.return}if(ke===null)throw Error(nt(160));ub(r,o,a),ke=null,$n=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)db(t,e,n),t=t.sibling}var Fi=null;function db(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Vn(t,e,n),kn(e),s&4&&(Da(3,e,e.return),gc(3,e),Da(5,e,e.return));break;case 1:Vn(t,e,n),kn(e),s&512&&(ye||i===null||bn(i,i.return)),s&64&&pn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Fi,Vn(t,e,n),kn(e),s&512&&(ye||i===null||bn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(pn)e.stateNode=Hb(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[fc]||i[Mn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),wn(i,t,n),i[Mn]=e,gn(i),t=i;break t;case"link":if(a=tx("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),wn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=tx("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),wn(i,t,n),s.head.appendChild(i);break;default:throw Error(nt(468,t))}i[Mn]=e,gn(i),t=i}e.stateNode=t}else pn||og(a,e.type,e.stateNode);else e.stateNode=$_(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||ye||t.parentNode.removeChild(t)):s.count--,n===null?pn||og(a,e.type,e.stateNode):$_(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Vp(e,e.memoizedProps,i.memoizedProps);break;case 27:Vn(t,e,n),kn(e),s&512&&(ye||i===null||bn(i,i.return)),i!==null&&s&4&&Vp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ts,ts=!1,Vn(t,e,n),ts=a,kn(e),s&512&&(ye||i===null||bn(i,i.return)),e.flags&32){t=e.stateNode;try{So(t,""),fe=!0}catch(f){Te(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Vp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Xp=!0);break;case 6:if(Vn(t,e,n),kn(e),s&4){if(e.stateNode===null)throw Error(nt(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,fe=!0}catch(f){Te(e,e.return,f)}}break;case 3:if(fe=!1,nh=null,a=Fi,Fi=sc(t.containerInfo),Vn(t,e,n),Fi=a,kn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Do(t.containerInfo)}catch(f){Te(e,e.return,f)}Xp&&(Xp=!1,pb(e)),fe=!1;break;case 4:s=ts,ts=pn,i=Py(),a=Fi,Fi=sc(e.stateNode.containerInfo),Vn(t,e,n),kn(e),Fi=a,fe&&Ll&&(Ah=!0),fe=i,ts=s;break;case 12:Vn(t,e,n),kn(e);break;case 31:Vn(t,e,n),kn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 13:Vn(t,e,n),kn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Jh=di()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=pn,l=ye,c=ts;pn=o||a,ts=c||a,ye=l||r,Vn(t,e,n),ye=l,ts=c,pn=o,kn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||pn||ye||(t=r||ye,n=pn,i=ye,pn=a||pn,ye=t,la(e,2),pn=n,ye=i),!a&&ts||km(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Iu(e,n))));break;case 19:Vn(t,e,n),kn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 30:s&512&&(ye||i===null||bn(i,i.return)),s=Py(),a=Ll,r=(n&335544064)===n,o=e.memoizedProps,Ll=r&&zs(o.default,o.update)!=="none",Vn(t,e,n),kn(e),r&&i!==null&&fe&&(e.flags|=4),Ll=a,fe=s;break;case 21:break;case 7:s&512&&(ye||i===null||bn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Vn(t,e,n),kn(e)}}function kn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(eb(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Yg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(qg(s))break;s=s.return}var r=i;if(n==null)throw Error(nt(160));switch(n.tag){case 27:var o=n.stateNode,l=kp(e);Th(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(So(c,""),n.flags&=-33);var f=kp(e);Th(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,u=kp(e);Bm(e,u,p,r);break;default:throw Error(nt(161))}}catch(d){Te(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function pb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;pb(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,No=!0,t.reset(),No=!1),e=e.sibling}}function qr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)mb(t,e),t=t.sibling;else rb(t,!1)}function mb(e,t){var n=e.alternate;if(n===null)zm(e,!1);else switch(e.tag){case 3:if(Vm=es=!1,R_(),qr(t,e),!es&&!Ah){if(e=ss,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];Vb(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Vm=!0}ss=null;break;case 5:qr(t,e);break;case 4:i=es,es=!1,qr(t,e),es&&(Ah=!0),es=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?zm(e,!1):qr(t,e));break;case 30:i=es,s=R_(),es=!1,qr(t,e),es&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Ls(a,r),r=Ls(n.memoizedProps,r);var o=zs(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ei=0,t=Zg(e,n,t,r,o,a,!0),ei!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(To(e,e.memoizedProps.onUpdate),ss=s):s!==null&&(s.push.apply(s,ss),ss=s),es=(e.flags&32)!==0?!0:i;break;default:qr(t,e)}}function ns(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)ob(e,t.alternate,t),t=t.sibling}function la(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Da(4,n,n.return),la(n,i);break;case 1:bn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&tb(n,n.return,s),la(n,i);break;case 27:(i&2)!==0&&Qb(n.stateNode,n.type,n.memoizedProps);case 5:bn(n,n.return),n.tag!==5&&n.tag!==27||Vl(n),la(n,i);break;case 6:Vl(n);break;case 26:bn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||ye||s.parentNode.removeChild(s),la(n,i);break;case 22:n.memoizedState===null&&la(n,i);break;case 30:bn(n,n.return),la(n,i);break;case 7:bn(n,n.return);default:la(n,i)}e=e.sibling}}function zi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:zi(s,a,n),gc(4,a);break;case 1:if(zi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){Te(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)lS(c[s],l)}catch(f){Te(i,i.return,f)}}o&&r&64&&$S(a),is(a,a.return);break;case 27:(n&2)!==0&&nb(a);case 5:a.tag!==5&&a.tag!==27||w_(a),zi(s,a,n),o&&i===null&&r&4&&Pm(a),is(a,a.return);break;case 6:w_(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||pn||og(sc(l.ownerDocument),a.type,l),zi(s,a,n),o&&i===null&&r&4&&Pm(a),is(a,a.return);break;case 12:zi(s,a,n);break;case 31:zi(s,a,n),o&&r&4&&hb(s,a);break;case 13:zi(s,a,n),o&&r&4&&fb(s,a);break;case 22:a.memoizedState===null&&zi(s,a,n),is(a,a.return);break;case 30:zi(s,a,n),is(a,a.return);break;case 7:is(a,a.return);default:zi(s,a,n)}t=t.sibling}}function Jg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&pc(n))}function Kg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pc(e))}function Ei(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)gb(e,t,n,i),t=t.sibling;else s&&ab(t)}function gb(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ju(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ei(e,t,n,i),a&2048&&gc(9,t);break;case 1:Ei(e,t,n,i);break;case 3:Ei(e,t,n,i),s&&Vm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&pc(a)));break;case 12:if(a&2048){Ei(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Te(t,t.return,c)}}else Ei(e,t,n,i);break;case 31:Ei(e,t,n,i);break;case 13:Ei(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&ju(o),r._visibility&2?Ei(e,t,n,i):kl(e,t)):(s&&o!==null&&o.memoizedState!==null&&ju(t),r._visibility&2?Ei(e,t,n,i):(r._visibility|=2,Zr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Jg(o,t);break;case 24:Ei(e,t,n,i),a&2048&&Kg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(hs(a.child,!0),hs(t.child,!0))),Ei(e,t,n,i);break;default:Ei(e,t,n,i)}}function Zr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Zr(a,r,o,l,s),gc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Zr(a,r,o,l,s):kl(a,r):(f._visibility|=2,Zr(a,r,o,l,s)),s&&c&2048&&Jg(r.alternate,r);break;case 24:Zr(a,r,o,l,s),s&&c&2048&&Kg(r.alternate,r);break;default:Zr(a,r,o,l,s)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:kl(n,i),s&2048&&Jg(i.alternate,i);break;case 24:kl(n,i),s&2048&&Kg(i.alternate,i);break;default:kl(n,i)}t=t.sibling}}var or=8192;function sr(e,t,n){if(e.subtreeFlags&or)for(e=e.child;e!==null;)vb(e,t,n),e=e.sibling}function vb(e,t,n){switch(e.tag){case 26:sr(e,t,n),e.flags&or&&(e.memoizedState!==null?Kw(n,Fi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&nx(n,e)));break;case 5:sr(e,t,n),e.flags&or&&(e=e.stateNode,(t&335544128)===t&&nx(n,e));break;case 3:case 4:var i=Fi;Fi=sc(e.stateNode.containerInfo),sr(e,t,n),Fi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=or,or=16777216,sr(e,t,n),or=i):sr(e,t,n));break;case 30:if((e.flags&or)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,hi===null&&(hi=new Map),hi.set(i,s)}sr(e,t,n);break;default:sr(e,t,n)}}function yb(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function El(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];mn=i,xb(i,e)}yb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_b(e),e=e.sibling}function _b(e){switch(e.tag){case 0:case 11:case 15:El(e),e.flags&2048&&Da(9,e,e.return);break;case 3:El(e);break;case 12:El(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,$u(e)):El(e);break;default:El(e)}}function $u(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];mn=i,xb(i,e)}yb(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Da(8,t,t.return),$u(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,$u(t));break;default:$u(t)}e=e.sibling}}function xb(e,t){for(;mn!==null;){var n=mn;switch(n.tag){case 0:case 11:case 15:Da(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:pc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,mn=i;else t:for(n=e;mn!==null;){i=mn;var s=i.sibling,a=i.return;if(cb(i),i===n){mn=null;break t}if(s!==null){s.return=a,mn=s;break t}mn=a}}}var YA={getCacheForType:function(e){var t=Tn(sn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Tn(sn).controller.signal}},ZA=typeof WeakMap=="function"?WeakMap:Map,pe=0,Ne=null,ee=null,se=0,be=0,li=null,ma=!1,Po=!1,Qg=!1,Ps=0,Ke=0,La=0,pr=0,wh=0,fi=0,Mo=0,Xl=null,ti=null,Wm=!1,Jh=0,Sb=0,Ch=1/0,Rh=null,Ta=null,Ye=0,Gi=null,br=null,us=0,qm=0,Ym=null,bb=null,go=null,vo=null,yo=null,Wl=0,th=null;function gi(){return(pe&2)!==0&&se!==0?se&-se:zt.T!==null?$g():Ax()}function Mb(){if(fi===0)if((se&536870912)===0||$t){var e=bu;bu<<=1,(bu&3932160)===0&&(bu=262144),fi=e}else fi=536870912;return e=Cn.current,e!==null&&(e.flags|=32),fi}function To(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Xb(Ls(e.memoizedProps,n))),vo===null&&(vo=[]),vo.push(t.bind(null,i))}}function ii(e,t,n){(e===Ne&&(be===2||be===9)||e.cancelPendingCommit!==null)&&(Eo(e,0),ga(e,se,fi,!1)),hc(e,n),((pe&2)===0||e!==Ne)&&(e===Ne&&((pe&2)===0&&(pr|=n),Ke===4&&ga(e,se,fi,!1)),ds(e))}function Tb(e,t,n){if((pe&6)!==0)throw Error(nt(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||uc(e,t),s=i?QA(e,t):Wp(e,t,!0),a=i;do{if(s===0){Po&&!i&&ga(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!JA(n)){s=Wp(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Xl;var l=o.current.memoizedState.isDehydrated;if(l&&(Eo(o,r).flags|=256),r=Wp(o,r,!1),r!==2&&r!==6){if(Qg&&!l){o.errorRecoveryDisabledLanes|=a,pr|=a,s=4;break t}a=ti,ti=s,a!==null&&(ti===null?ti=a:ti.push.apply(ti,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Eo(e,0),ga(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(nt(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ga(i,t,fi,!ma);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(nt(329))}if((t&62914560)===t&&(s=Jh+300-di(),10<s)){if(ga(i,t,fi,!ma),Ih(i,0,!0)!==0)break t;us=t,i.timeoutHandle=e0(D_.bind(null,i,n,ti,Rh,Wm,t,fi,pr,Mo,ma,a,"Throttled",-0,0),s);break t}D_(i,n,ti,Rh,Wm,t,fi,pr,Mo,ma,a,null,-0,0)}}break}while(!0);ds(e)}function D_(e,t,n,i,s,a,r,o,l,c,f,p,u,d){e.timeoutHandle=-1;var v=t.subtreeFlags,S=(a&335544064)===a;if(p=null,(S||v&8192||(v&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:rs},hi=null,vb(t,a,p),S&&(v=p,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(v.count++,v.waitingForViewTransition=!0,v=ac.bind(v),S.finished.then(v,v))),v=(a&62914560)===a?Jh-di():(a&4194048)===a?Sb-di():0,v=Qw(p,v),v!==null)){us=a,e.cancelPendingCommit=v(U_.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,u,d)),ga(e,a,r,!c);return}U_(e,t,a,n,i,s,r,o,l,c,f,p)}function JA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!vi(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ga(e,t,n,i){t=Sx(e,t),t&=~wh,t&=~pr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-mi(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Mx(e,n,t)}function Kh(){return(pe&6)===0?(vc(0,!1),!1):!0}function jg(){if(ee!==null){if(be===0)var e=ee.return;else e=ee,Cs=wr=null,Ig(e),fo=null,jl=0,e=ee;for(;e!==null;)jS(e.alternate,e),e=e.return;ee=null}}function Eo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),us=0,jg(),Ne=e,ee=n=Rs(e.current,null),se=t,be=0,li=null,ma=!1,Po=uc(e,t),Qg=!1,Mo=fi=wh=pr=La=Ke=0,ti=Xl=null,Wm=!1,Ps=Sx(e,t),Hh(),n}function Eb(e,t){Wt=null,zt.H=Sh,t===Oo||t===kh?(t=s_(),be=3):t===wg?(t=s_(),be=4):be=t===kg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,li=t,ee===null&&(Ke=1,bh(e,Ni(t,e.current)))}function Ab(){var e=Cn.current;return e===null?!0:(se&4194048)===se?In===null:(se&62914560)===se||(se&536870912)!==0?e===In:!1}function wb(){var e=zt.H;return zt.H=Sh,e===null?Sh:e}function Cb(){var e=zt.A;return zt.A=YA,e}function Nh(){Ke=4,ma||(se&4194048)!==se&&Cn.current!==null||(Po=!0),(La&134217727)===0&&(pr&134217727)===0||Ne===null||ga(Ne,se,fi,!1)}function Wp(e,t,n){var i=pe;pe|=2;var s=wb(),a=Cb();(Ne!==e||se!==t)&&(Rh=null,Eo(e,t)),t=!1;var r=Ke;t:do try{if(be!==0&&ee!==null){var o=ee,l=li;switch(be){case 8:jg(),r=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(t=!0);var c=be;if(be=0,li=null,oo(e,o,l,c),n&&Po){r=0;break t}break;default:c=be,be=0,li=null,oo(e,o,l,c)}}KA(),r=Ke;break}catch(f){Eb(e,f)}while(!0);return t&&e.shellSuspendCounter++,Cs=wr=null,pe=i,zt.H=s,zt.A=a,ee===null&&(Ne=null,se=0,Hh()),r}function KA(){for(;ee!==null;)Rb(ee)}function QA(e,t){var n=pe;pe|=2;var i=wb(),s=Cb();Ne!==e||se!==t?(Rh=null,Ch=di()+500,Eo(e,t)):Po=uc(e,t);t:do try{if(be!==0&&ee!==null){t=ee;var a=li;e:switch(be){case 1:be=0,li=null,oo(e,t,a,1);break;case 2:case 9:if(i_(a)){be=0,li=null,L_(t);break}t=function(){be!==2&&be!==9||Ne!==e||(be=7),ds(e)},a.then(t,t);break t;case 3:be=7;break t;case 4:be=5;break t;case 7:i_(a)?(be=0,li=null,L_(t)):(be=0,li=null,oo(e,t,a,7));break;case 5:var r=null;switch(ee.tag){case 26:r=ee.memoizedState;case 5:case 27:var o=ee;if(r?tM(r):o.stateNode.complete){be=0,li=null;var l=o.sibling;if(l!==null)ee=l;else{var c=o.return;c!==null?(ee=c,Qh(c)):ee=null}break e}}be=0,li=null,oo(e,t,a,5);break;case 6:be=0,li=null,oo(e,t,a,6);break;case 8:jg(),Ke=6;break t;default:throw Error(nt(462))}}jA();break}catch(f){Eb(e,f)}while(!0);return Cs=wr=null,zt.H=i,zt.A=s,pe=n,ee!==null?0:(Ne=null,se=0,Hh(),Ke)}function jA(){for(;ee!==null&&!mE();)Rb(ee)}function Rb(e){var t=QS(e.alternate,e,Ps);e.memoizedProps=e.pendingProps,t===null?Qh(e):ee=t}function L_(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=x_(n,t,t.pendingProps,t.type,void 0,se);break;case 11:t=x_(n,t,t.pendingProps,t.type.render,t.ref,se);break;case 5:Ig(t);var i=t;i===vn&&($t?(ph(i),i.tag===5&&i.stateNode!=null&&(Pe=i.stateNode)):(ph(i),$t=!0));default:jS(n,t),t=ee=$x(t,Ps),t=QS(n,t,Ps)}e.memoizedProps=e.pendingProps,t===null?Qh(e):ee=t}function oo(e,t,n,i){Cs=wr=null,Ig(t),fo=null,jl=0;var s=t.return;try{if(FA(e,s,t,n,se)){Ke=1,bh(e,Ni(n,e.current)),ee=null;return}}catch(a){if(s!==null)throw ee=s,a;Ke=1,bh(e,Ni(n,e.current)),ee=null;return}t.flags&32768?($t||i===1?e=!0:Po||(se&536870912)!==0?e=!1:(ma=e=!0,(i===2||i===9||i===3||i===6)&&(i=Cn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Nb(t,e)):Qh(t)}function Qh(e){var t=e;do{if((t.flags&32768)!==0){Nb(t,ma);return}e=t.return;var n=kA(t.alternate,t,Ps);if(n!==null){ee=n;return}if(t=t.sibling,t!==null){ee=t;return}ee=t=e}while(t!==null);Ke===0&&(Ke=5)}function Nb(e,t){do{var n=XA(e.alternate,e);if(n!==null){n.flags&=32767,ee=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ee=e;return}ee=e=n}while(e!==null);Ke=6,ee=null}function U_(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do jh();while(Ye!==0);if((pe&6)!==0)throw Error(nt(327));if(t!==null){if(t===e.current)throw Error(nt(177));e===Ne&&(ee=Ne=null,se=0),br=t,Gi=e,us=n,Ym=s,bb=i,$A(e,t,n,r,o,l,p)}}function $A(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(qm=o,o|=Sg,EE(e,n,o,i,s,a),vo=null,(n&335544064)===n?(yo=wA(e),i=10262):(yo=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,aw(ch,function(){return Qm(),null})):(e.callbackNode=null,e.callbackPriority=0),Eh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=zt.T,zt.T=null,s=me.p,me.p=2,a=pe,pe|=4;try{WA(e,t,n)}finally{pe=a,me.p=s,zt.T=i}}Ye=1,Eh?go=Mw(r,e.containerInfo,yo,Zm,Jm,ew,Km,Qm,tw,null,null):(Zm(),Jm(),Km())}function tw(e){if(Ye!==0){var t=Gi.onRecoverableError;t(e,{componentStack:null})}}function ew(){Ye===3&&(Ye=0,mb(br,Gi),Ye=4)}function Zm(){if(Ye===1){Ye=0;var e=Gi,t=br,n=us,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=zt.T,zt.T=null;var s=me.p;me.p=2;var a=pe;pe|=4;try{Ll=Ah=!1,db(t,e,n),n=eg;var r=Wx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Xx(o.ownerDocument.documentElement,o)){if(l!==null&&xg(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),v=o.textContent.length,S=Math.min(l.start,v),g=l.end===void 0?S:Math.min(l.end,v);!d.extend&&S>g&&(r=g,g=S,S=r);var h=Jy(o,S),m=Jy(o,g);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var x=p.createRange();x.setStart(h.node,h.offset),d.removeAllRanges(),S>g?(d.addRange(x),d.extend(m.node,m.offset)):(x.setEnd(m.node,m.offset),d.addRange(x))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var _=p[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}No=!!tg,eg=tg=null}finally{pe=a,me.p=s,zt.T=i}}e.current=t,Ye=2}}function Jm(){if(Ye===2){Ye=0;var e=Gi,t=br,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=zt.T,zt.T=null;var i=me.p;me.p=2;var s=pe;pe|=4;try{ob(e,t.alternate,t)}finally{pe=s,me.p=i,zt.T=n}}Ye=3}}function Km(){if(Ye===4||Ye===3){Ye=0;var e=go;go=null,gE();var t=Gi,n=br,i=us,s=bb,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Ye=5:(Ye=0,br=Gi=null,Db(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Ta=null),pg(i),n=n.stateNode,pi&&typeof pi.onCommitFiberRoot=="function")try{pi.onCommitFiberRoot(cc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=zt.T,a=me.p,me.p=2,zt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{zt.T=n,me.p=a}}if(s=vo,r=yo,yo=null,s!==null&&(vo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(us&3)!==0&&jh(),ds(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===th?Wl++:(Wl=0,th=t):(Wl=0,th=null),vc(0,!1)}}function Db(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,pc(t)))}function jh(){return go!==null&&(go.skipTransition(),go=null),Zm(),Jm(),Km(),Qm()}function Qm(){if(Ye!==5)return!1;var e=Gi,t=qm;qm=0;var n=pg(us),i=zt.T,s=me.p;try{me.p=32>n?32:n,zt.T=null,n=Ym,Ym=null;var a=Gi,r=us;if(Ye=0,br=Gi=null,us=0,(pe&6)!==0)throw Error(nt(331));var o=pe;if(pe|=4,_b(a.current),gb(a,a.current,r,n),pe=o,vc(0,!1),pi&&typeof pi.onPostCommitFiberRoot=="function")try{pi.onPostCommitFiberRoot(cc,a)}catch{}return!0}finally{me.p=s,zt.T=i,Db(e,t)}}function O_(e,t,n){t=Ni(n,t),t=Nm(e.stateNode,t,2),e=Sa(e,t,2),e!==null&&(hc(e,2),ds(e))}function Te(e,t,n){if(e.tag===3)O_(e,e,n);else for(;t!==null;){if(t.tag===3){O_(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ta===null||!Ta.has(i))){e=Ni(n,e),n=qS(2),i=Sa(t,n,2),i!==null&&(YS(n,i,t,e),hc(i,2),ds(i));break}}t=t.return}}function qp(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new ZA;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Qg=!0,s.add(n),e=nw.bind(null,e,t,n),t.then(e,e))}function nw(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ne===e&&(se&n)===n&&((Ke===4||Ke===3&&(se&62914560)===se&&300>di()-Jh)&&(pe&2)===0?Eo(e,0):wh|=n,Mo===se&&(Mo=0)),ds(e)}function Lb(e,t){t===0&&(t=bx()),e=Ar(e,t),e!==null&&(hc(e,t),ds(e))}function iw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Lb(e,n)}function sw(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(nt(314))}i!==null&&i.delete(t),Lb(e,n)}function aw(e,t){return fg(e,t)}var Ao=null,Jr=null,jm=!1,Dh=!1,Yp=!1,va=0;function ds(e){e!==Jr&&e.next===null&&(Jr===null?Ao=Jr=e:Jr=Jr.next=e),Dh=!0,jm||(jm=!0,ow())}function vc(e,t){if(!Yp&&Dh){Yp=!0;do for(var n=!1,i=Ao;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-mi(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,I_(i,a))}else a=se,a=Ih(i,i===Ne?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||uc(i,a)||(n=!0,I_(i,a));i=i.next}while(n);Yp=!1}}function rw(){Ub()}function Ub(){Dh=jm=!1;var e=0;va!==0&&gw()&&(e=va);for(var t=di(),n=null,i=Ao;i!==null;){var s=i.next,a=Ob(i,t);a===0?(i.next=null,n===null?Ao=s:n.next=s,s===null&&(Jr=n)):(n=i,(e!==0||(a&3)!==0)&&(Dh=!0)),i=s}Ye!==0&&Ye!==5||vc(e,!1),va!==0&&(va=0)}function Ob(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-mi(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=TE(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ne,n=se,n=Ih(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(be===2||be===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Ep(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||uc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Ep(i),pg(n)){case 2:case 8:n=_x;break;case 32:n=ch;break;case 268435456:n=xx;break;default:n=ch}return i=Ib.bind(null,e),n=fg(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Ep(i),e.callbackPriority=2,e.callbackNode=null,2}function Ib(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(jh()&&e.callbackNode!==n)return null;var i=se;return i=Ih(e,e===Ne?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Tb(e,i,t),Ob(e,di()),e.callbackNode!=null&&e.callbackNode===n?Ib.bind(null,e):null)}function I_(e,t){if(jh())return null;Tb(e,t,!0)}function ow(){yw(function(){(pe&6)!==0?fg(yx,rw):Ub()})}function $g(){if(va===0){var e=yr;e===0&&(e=Su,Su<<=1,(Su&261888)===0&&(Su=256)),va=e}return va}function P_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Vu(e)}function lw(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=P_((s[ai]||null).action),r=i.submitter;r&&(t=(t=r[ai]||null)?P_(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Bh("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(va!==0){var l=new FormData(s,r);Cm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Cm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Pu=0;Pu<vm.length;Pu++)Bu=vm[Pu],B_=Bu.toLowerCase(),z_=Bu[0].toUpperCase()+Bu.slice(1),Vi(B_,"on"+z_);var Bu,B_,z_,Pu;Vi(Yx,"onAnimationEnd");Vi(Zx,"onAnimationIteration");Vi(Jx,"onAnimationStart");Vi("dblclick","onDoubleClick");Vi("focusin","onFocus");Vi("focusout","onBlur");Vi(_A,"onTransitionRun");Vi(xA,"onTransitionStart");Vi(SA,"onTransitionCancel");Vi(Kx,"onTransitionEnd");xo("onMouseEnter",["mouseout","mouseover"]);xo("onMouseLeave",["mouseout","mouseover"]);xo("onPointerEnter",["pointerout","pointerover"]);xo("onPointerLeave",["pointerout","pointerover"]);Tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ec="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ec));function Pb(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){hh(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){hh(f)}s.currentTarget=null,a=l}}}}function te(e,t){var n=t[Ly];n===void 0&&(n=t[Ly]=new Set);var i=e+"__bubble";n.has(i)||(Bb(t,e,2,!1),n.add(i))}function Zp(e,t,n){var i=0;t&&(i|=4),Bb(n,e,i,t)}var zu="_reactListening"+Math.random().toString(36).slice(2);function t0(e){if(!e[zu]){e[zu]=!0,Cx.forEach(function(n){n!=="selectionchange"&&(cw.has(n)||Zp(n,!1,e),Zp(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zu]||(t[zu]=!0,Zp("selectionchange",!1,t))}}function Bb(e,t,n,i){switch(oM(t)){case 2:var s=eC;break;case 8:s=nC;break;default:s=o0}n=s.bind(null,t,n,e),s=void 0,!dm||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Jp(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=lr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Px(function(){var c=a,f=gg(n),p=[];t:{var u=Qx.get(e);if(u!==void 0){var d=Bh,v=e;switch(e){case"keypress":if(Xu(n)===0)break t;case"keydown":case"keyup":d=JE;break;case"focusin":v="focus",d=Dp;break;case"focusout":v="blur",d=Dp;break;case"beforeblur":case"afterblur":d=Dp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Hy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=BE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=tA;break;case Yx:case Zx:case Jx:d=HE;break;case Kx:d=nA;break;case"scroll":case"scrollend":d=IE;break;case"wheel":d=sA;break;case"copy":case"cut":case"paste":d=VE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Vy;break;case"submit":d=jE;break;case"toggle":case"beforetoggle":d=rA}var S=(t&4)!==0,g=!S&&(e==="scroll"||e==="scrollend"),h=S?u!==null?u+"Capture":null:u;S=[];for(var m=c,x;m!==null;){var _=m;if(x=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||x===null||h===null||(_=Yl(m,h),_!=null&&S.push(nc(m,_,x))),g)break;m=m.return}0<S.length&&(u=new d(u,v,null,n,f),p.push({event:u,listeners:S}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",d&&n!==fm&&(v=n.relatedTarget||n.fromElement)&&(lr(v)||v[Lo]))break t;(u||d)&&(v=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,u?(d=n.relatedTarget||n.toElement,u=c,d=d?lr(d):null,d!==null&&(g=lc(d),S=d.tag,d!==g||S!==5&&S!==27&&S!==6)&&(d=null)):(u=null,d=c),u!==d&&(S=Hy,_="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(S=Vy,_="onPointerLeave",h="onPointerEnter",m="pointer"),g=u==null?v:Nl(u),x=d==null?v:Nl(d),v=new S(_,m+"leave",u,n,f),v.target=g,v.relatedTarget=x,_=null,lr(f)===c&&(S=new S(h,m+"enter",d,n,f),S.target=x,S.relatedTarget=g,_=S),g=_,S=u&&d?tm(u,d,uw):null,u!==null&&F_(p,v,u,S,!1),d!==null&&g!==null&&F_(p,g,d,S,!0)))}t:{if(u=c?Nl(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var E=qy;else if(Wy(u))if(Vx)E=gA;else{E=pA;var A=dA}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&mg(c.elementType)&&(E=qy):E=mA;if(E&&(E=E(e,c))){Gx(p,E,n,f);break t}A&&A(e,u,c)}switch(A=c?Nl(c):window,e){case"focusin":(Wy(A)||A.contentEditable==="true")&&(eo=A,mm=c,Il=null);break;case"focusout":Il=mm=eo=null;break;case"mousedown":gm=!0;break;case"contextmenu":case"mouseup":case"dragend":gm=!1,Ky(p,n,f);break;case"selectionchange":if(yA)break;case"keydown":case"keyup":Ky(p,n,f)}var y;if(_g)t:{switch(e){case"compositionstart":var M="onCompositionStart";break t;case"compositionend":M="onCompositionEnd";break t;case"compositionupdate":M="onCompositionUpdate";break t}M=void 0}else to?Fx(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(zx&&n.locale!=="ko"&&(to||M!=="onCompositionStart"?M==="onCompositionEnd"&&to&&(y=Bx()):(da=f,vg="value"in da?da.value:da.textContent,to=!0)),A=Lh(c,M),0<A.length&&(M=new Gy(M,e,null,n,f),p.push({event:M,listeners:A}),y?M.data=y:(y=Hx(n),y!==null&&(M.data=y)))),(y=lA?cA(e,n):uA(e,n))&&(M=Lh(c,"onBeforeInput"),0<M.length&&(A=new Gy("onBeforeInput","beforeinput",null,n,f),p.push({event:A,listeners:M}),A.data=y)),lw(p,e,c,n,f)}Pb(p,t)})}function nc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Lh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Yl(e,n),s!=null&&i.unshift(nc(e,s,a)),s=Yl(e,t),s!=null&&i.push(nc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function uw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function F_(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Yl(n,a),c!=null&&r.unshift(nc(n,c,l))):s||(c=Yl(n,a),c!=null&&r.push(nc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var hw=/\r\n?/g,fw=/\u0000|\uFFFD/g;function H_(e){return(typeof e=="string"?e:""+e).replace(hw,`
`).replace(fw,"")}function zb(e,t){return t=H_(t),H_(e)===t}function Me(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||So(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&So(e,""+i);else return;break;case"className":Tu(e,"class",i);break;case"tabIndex":Tu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Tu(e,n,i);break;case"style":Ix(e,i,a);return;case"data":if(t!=="object"){Tu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Vu(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Me(e,t,"name",s.name,s,null),Me(e,t,"formEncType",s.formEncType,s,null),Me(e,t,"formMethod",s.formMethod,s,null),Me(e,t,"formTarget",s.formTarget,s,null)):(Me(e,t,"encType",s.encType,s,null),Me(e,t,"method",s.method,s,null),Me(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Vu(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=rs);return;case"onScroll":i!=null&&te("scroll",e);return;case"onScrollEnd":i!=null&&te("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(nt(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Vu(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":te("beforetoggle",e),te("toggle",e),Gu(e,"popover",i);break;case"xlinkActuate":Es(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Es(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Es(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Es(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Es(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Es(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Es(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Es(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Es(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Gu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=UE.get(n)||n,Gu(e,n,i);else return}fe=!0}function $m(e,t,n,i,s,a){switch(n){case"style":Ix(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(nt(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")So(e,i);else if(typeof i=="number"||typeof i=="bigint")So(e,""+i);else return;break;case"onScroll":i!=null&&te("scroll",e);return;case"onScrollEnd":i!=null&&te("scrollend",e);return;case"onClick":i!=null&&(e.onclick=rs);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Rx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[ai]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}fe=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Gu(e,n,i)}return}fe=!0}function wn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":te("error",e),te("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,t));default:Me(e,t,a,r,n,null)}}s&&Me(e,t,"srcSet",n.srcSet,n,null),i&&Me(e,t,"src",n.src,n,null);return;case"input":te("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(nt(137,t));break;default:Me(e,t,i,f,n,null)}}Lx(e,a,o,l,c,r,s,!1);return;case"select":te("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Me(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?co(e,!!i,t,!1):n!=null&&co(e,!!i,n,!0);return;case"textarea":te("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(nt(91));break;default:Me(e,t,r,o,n,null)}Ox(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Me(e,t,l,i,n,null));return;case"dialog":te("beforetoggle",e),te("toggle",e),te("cancel",e),te("close",e);break;case"iframe":case"object":te("load",e);break;case"video":case"audio":for(i=0;i<ec.length;i++)te(ec[i],e);break;case"image":te("error",e),te("load",e);break;case"details":te("toggle",e);break;case"embed":case"source":case"link":te("error",e),te("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,t));default:Me(e,t,c,i,n,null)}return;default:if(mg(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&$m(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Me(e,t,o,i,n,null))}var dw={};function pw(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||Me(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":d!==p&&(fe=!0),a=d;break;case"name":d!==p&&(fe=!0),s=d;break;case"checked":d!==p&&(fe=!0),c=d;break;case"defaultChecked":d!==p&&(fe=!0),f=d;break;case"value":d!==p&&(fe=!0),r=d;break;case"defaultValue":d!==p&&(fe=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(nt(137,t));break;default:d!==p&&Me(e,t,u,d,i,p)}}hm(e,r,o,l,c,f,a,s);return;case"select":d=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||Me(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(fe=!0),u=a;break;case"defaultValue":a!==l&&(fe=!0),o=a;break;case"multiple":a!==l&&(fe=!0),r=a;default:a!==l&&Me(e,t,s,a,i,l)}t=o,n=r,i=d,u!=null?co(e,!!n,u,!1):!!i!=!!n&&(t!=null?co(e,!!n,t,!0):co(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Me(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(fe=!0),u=s;break;case"defaultValue":s!==a&&(fe=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(nt(91));break;default:s!==a&&Me(e,t,r,s,i,a)}Ux(e,u,d);return;case"option":for(var v in n)u=n[v],n.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:Me(e,t,v,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?(u!==d&&(fe=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):Me(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&Me(e,t,S,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(nt(137,t));break;default:Me(e,t,c,u,i,d)}return;default:if(mg(t)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&$m(e,t,g,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||$m(e,t,f,u,i,d);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&Me(e,t,h,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||Me(e,t,p,u,i,d)}function G_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&G_(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&G_(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var tg=null,eg=null;function ic(e){return e.nodeType===9?e:e.ownerDocument}function V_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fb(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Hb(e,t,n,i){return n=ic(n).createElement(e),n[Mn]=i,n[ai]=t,wn(n,e,t),gn(n),n}function ng(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Kp=null;function gw(){var e=window.event;return e&&e.type==="popstate"?e===Kp?!1:(Kp=e,!0):(Kp=null,!1)}var e0=typeof setTimeout=="function"?setTimeout:void 0,vw=typeof clearTimeout=="function"?clearTimeout:void 0,k_=typeof Promise=="function"?Promise:void 0,X_=typeof requestAnimationFrame=="function"?requestAnimationFrame:e0,yw=typeof queueMicrotask=="function"?queueMicrotask:typeof k_<"u"?function(e){return k_.resolve(null).then(e).catch(_w)}:e0;function _w(e){setTimeout(function(){throw e})}function Oa(e){return e==="head"}function W_(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Do(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")jp(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,jp(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[fc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&jp(e.ownerDocument.body);n=s}while(n);Do(t)}function q_(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Gb(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Vb(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function kb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ig(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return kb(t,n,e)}function xw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return kb(t,n,e)}function Sw(e){return e.documentElement.clientHeight}function bw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Mw(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var u=c.defaultView,d=u.navigation&&u.navigation.transition,v=c.fonts.status;i();var S=[];if(v==="loaded"&&(Sw(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),v=S.length,e!==null)for(var g=e.suspenseyImages,h=0,m=0;m<g.length;m++){var x=g[m];if(!x.complete){var _=x.getBoundingClientRect();if(0<_.bottom&&0<_.right&&_.top<u.innerHeight&&_.left<u.innerWidth){if(h+=eM(x),h>ih){S.length=v;break}x=new Promise(bw.bind(x)),S.push(x)}}}if(0<S.length)return u=Promise.race([Promise.all(S),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(d?Promise.allSettled([d.finished,u]):u).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),d=0;d<u.length;d++){var v=u[d],S=v.effect,g=S.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(v),v=S.getKeyframes();for(var h=g=void 0,m=!0,x=0;x<v.length;x++){var _=v[x],E=_.width;if(g===void 0)g=E;else if(g!==E){m=!1;break}if(E=_.height,h===void 0)h=E;else if(h!==E){m=!1;break}delete _.width,delete _.height,_.transform==="none"&&delete _.transform}m&&g!==void 0&&h!==void 0&&(S.setKeyframes(v),m=getComputedStyle(S.target,S.pseudoElement),m.width!==g||m.height!==h)&&(m=v[0],m.width=g,m.height=h,m=v[v.length-1],m.width=g,m.height=h,S.setKeyframes(v))}}r()},function(u){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var u=0;u<p.length;u++)p[u].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function cr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}cr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:De({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};cr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};cr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Xb(e){return{name:e,group:new cr("group",e),imagePair:new cr("image-pair",e),old:new cr("old",e),new:new cr("new",e)}}function yi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}yi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Wb(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=wo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),si(this._fragmentFiber.child,!1,Tw,e,o,i)}this._eventListeners=a}};function Tw(e,t,n,i){return ln(e).addEventListener(t,n,i),!1}yi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=Wb(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=wo(s.optionsOrUseCapture),si(this._fragmentFiber.child,!1,Ew,e,n,s),i.splice(t,1),a!==null&&a()}};function Ew(e,t,n,i){return ln(e).removeEventListener(t,n,i),!1}function wo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Y_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Wb(e,t,n,i){if(e.length===0)return-1;i=Y_(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&Y_(a.optionsOrUseCapture)===i)return s}return-1}yi.prototype.dispatchEvent=function(e){var t=Mr(this._fragmentFiber);if(t===null)return!0;t=ln(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,wo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,wo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};yi.prototype.focus=function(e){si(this._fragmentFiber.child,!0,qb,e,void 0,void 0)};function qb(e,t){return e.tag===6?!1:(e=ln(e),Bw(e,t))}yi.prototype.focusLast=function(e){var t=[];si(this._fragmentFiber.child,!0,n0,t,void 0,void 0);for(var n=t.length-1;0<=n&&!qb(t[n],e);n--);};function n0(e,t){return t.push(e),!1}yi.prototype.blur=function(){var e=Mr(this._fragmentFiber);e!==null&&(e=ln(e),e=ic(e).activeElement,e!==null&&si(this._fragmentFiber.child,!1,Aw,e,void 0,void 0))};function Aw(e,t){return e.tag===6?!1:(e=ln(e),e===t||e.contains(t)?(t.blur(),!0):!1)}yi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),si(this._fragmentFiber.child,!1,ww,e,void 0,void 0)};function ww(e,t){return e.tag===6||(e=ln(e),t.observe(e)),!1}yi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),si(this._fragmentFiber.child,!1,Cw,e,void 0,void 0);for(var n=t=0;n<Hi.length;n++){var i=Hi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Hi[t++]=i}Hi.length=t}};function Cw(e,t){return e.tag===6||(e=ln(e),t.unobserve(e)),!1}var Hi=[],Qp=!1;function Rw(e,t,n){Hi.push({fragmentInstance:e,observer:t,instance:n}),Qp||(Qp=!0,zw(function(){Qp=!1;var i=Hi;Hi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}yi.prototype.getClientRects=function(){var e=[];return si(this._fragmentFiber.child,!1,Nw,e,void 0,void 0),e};function Nw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=ln(e),t.push.apply(t,e.getClientRects());return!1}yi.prototype.getRootNode=function(e){var t=Mr(this._fragmentFiber);return t===null?this:ln(t).getRootNode(e)};yi.prototype.compareDocumentPosition=function(e){var t=Mr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];si(this._fragmentFiber.child,!1,n0,n,void 0,void 0);var i=ln(t);if(n.length===0){if(n=i,Ay(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=px(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=ln(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ln(n[0]),s=ln(n[n.length-1]);var a=Ay(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Dw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Dw(e,t,n,i,s){var a=lr(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=Mr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=tm(n,a,wy),t===null?t=!1:(si(t,!0,oE,a,n),a=Kr,Kr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=tm(i,a,wy),t===null?t=!1:(si(t,!0,lE,a,i),a=Kr,$p=Kr=null,t=a!==null)),t):!1}function Z_(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}yi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(nt(566));var t=[];si(this._fragmentFiber.child,!1,n0,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=px(this._fragmentFiber);if(i=n?i[1]||i[0]||Mr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=ln(i),Z_(e,n);return}if(i=ln(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=ln(s),Z_(s,n)):ln(s).scrollIntoView(e),i+=n?-1:1}};function Lw(e,t){return e=ln(e),Yb(e,t),!1}function Yb(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Zb(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,wo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Hi.length;o++){var l=Hi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Hi[r++]=l)}Hi.length=r,a.observe(e)}),Yb(e,t))}function Uw(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,wo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?Rw(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function sg(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":sg(n),Ph(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Ow(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[fc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Li(e.nextSibling),e===null)break}return null}function Iw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Li(e.nextSibling),e===null))return null;return e}function Jb(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Li(e.nextSibling),e===null))return null;return e}function ag(e){return e.data==="$?"||e.data==="$~"}function i0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Pw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Li(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var rg=null;function J_(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Li(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function K_(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Bw(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function zw(e){X_(function(){X_(function(t){return e(t)})})}function Kb(e,t,n){switch(t=ic(n),e){case"html":if(e=t.documentElement,!e)throw Error(nt(452));return e;case"head":if(e=t.head,!e)throw Error(nt(453));return e;case"body":if(e=t.body,!e)throw Error(nt(454));return e;default:throw Error(nt(451))}}function Qb(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&Me(e,t,i,null,dw,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===rs&&(e.onclick=null),Ph(e)}function jp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ph(e)}var Ui=new Map,Q_=new Set;function sc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Fs=me.d;me.d={f:Fw,r:Hw,D:Gw,C:Vw,L:kw,m:Xw,X:qw,S:Ww,M:Yw};function Fw(){var e=Fs.f(),t=Kh();return e||t}function Hw(e){var t=Uo(e);t!==null&&t.tag===5&&t.type==="form"?IS(t):Fs.r(e)}var Bo=typeof document>"u"?null:document;function jb(e,t,n){var i=Bo;if(i&&typeof t=="string"&&t){var s=Ri(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Q_.has(s)||(Q_.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),wn(t,"link",e),gn(t),i.head.appendChild(t)))}}function Gw(e){Fs.D(e),jb("dns-prefetch",e,null)}function Vw(e,t){Fs.C(e,t),jb("preconnect",e,t)}function kw(e,t,n){Fs.L(e,t,n);var i=Bo;if(i&&e&&t){var s='link[rel="preload"][as="'+Ri(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ri(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ri(n.imageSizes)+'"]')):s+='[href="'+Ri(e)+'"]';var a=s;switch(t){case"style":a=Co(e);break;case"script":a=zo(e)}if(!(Ui.has(a)||(e=De({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ui.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(yc(a))||t==="script"&&i.querySelector(_c(a))))){var r=i.createElement("link");wn(r,"link",e),t==="style"&&(r[uh]=!0,r.onload=r.onerror=function(){wx(r)}),gn(r),i.head.appendChild(r)}}}function Xw(e,t){Fs.m(e,t);var n=Bo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ri(i)+'"][href="'+Ri(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=zo(e)}if(!Ui.has(a)&&(e=De({rel:"modulepreload",href:e},t),Ui.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(_c(a)))return}i=n.createElement("link"),wn(i,"link",e),gn(i),n.head.appendChild(i)}}}function Ww(e,t,n){Fs.S(e,t,n);var i=Bo;if(i&&e){var s=lo(i).hoistableStyles,a=Co(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(yc(a)))o.loading=5;else{e=De({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ui.get(a))&&s0(e,n);var l=r=i.createElement("link");gn(l),wn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,eh(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function qw(e,t){Fs.X(e,t);var n=Bo;if(n&&e){var i=lo(n).hoistableScripts,s=zo(e),a=i.get(s);a||(a=n.querySelector(_c(s)),a||(e=De({src:e,async:!0},t),(t=Ui.get(s))&&a0(e,t),a=n.createElement("script"),gn(a),wn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Yw(e,t){Fs.M(e,t);var n=Bo;if(n&&e){var i=lo(n).hoistableScripts,s=zo(e),a=i.get(s);a||(a=n.querySelector(_c(s)),a||(e=De({src:e,async:!0,type:"module"},t),(t=Ui.get(s))&&a0(e,t),a=n.createElement("script"),gn(a),wn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function j_(e,t,n,i){var s=(s=ya.current)?sc(s):null;if(!s)throw Error(nt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Co(n.href),t=lo(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Co(n.href);var a=lo(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(yc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Ui.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ui.set(e,a)),Zw(s,e,a,r.state))),t&&i===null)throw Error(nt(528,""));return r}if(t&&i!==null)throw Error(nt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=zo(n),t=lo(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(nt(444,e))}}function Co(e){return'href="'+Ri(e)+'"'}function yc(e){return'link[rel="stylesheet"]['+e+"]"}function $b(e){return De({},e,{"data-precedence":e.precedence,precedence:null})}function Zw(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[uh]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[uh]=!0,t.onload=t.onerror=wx.bind(null,t),wn(t,"link",n),gn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function zo(e){return'[src="'+Ri(e)+'"]'}function _c(e){return"script[async]"+e}function $_(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ri(n.href)+'"]');if(i)return t.instance=i,gn(i),i;var s=De({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),gn(i),wn(i,"style",s),eh(i,n.precedence,e),t.instance=i;case"stylesheet":s=Co(n.href);var a=e.querySelector(yc(s));if(a)return t.state.loading|=4,t.instance=a,gn(a),a;i=$b(n),(s=Ui.get(s))&&s0(i,s),a=(e.ownerDocument||e).createElement("link"),gn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),wn(a,"link",i),t.state.loading|=4,eh(a,n.precedence,e),t.instance=a;case"script":return a=zo(n.src),(s=e.querySelector(_c(a)))?(t.instance=s,gn(s),s):(i=n,(s=Ui.get(a))&&(i=De({},n),a0(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),gn(s),wn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(nt(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,eh(i,n.precedence,e));return t.instance}function eh(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function s0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function a0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var nh=null;function tx(e,t,n){if(nh===null){var i=new Map,s=nh=new Map;s.set(n,i)}else s=nh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[fc]||a[Mn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function og(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Jw(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function ex(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function tM(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function eM(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function nx(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=eM(t),e.suspenseyImages.push(t)),e=jw.bind(e),t.decode().then(e,e))}function Kw(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Co(i.href),a=t.querySelector(yc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ac.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,gn(a);return}a=t.ownerDocument||t,i=$b(i),(s=Ui.get(s))&&s0(i,s),a=a.createElement("link"),gn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),wn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ac.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ih=0;function Qw(e,t){return e.stylesheets&&e.count===0&&sh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&sh(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&ih===0&&(ih=62500*mw());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&sh(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>ih?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function nM(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)sh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ac(){this.count--,nM(this)}function jw(){this.imgCount--,nM(this)}var Uh=null;function sh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Uh=new Map,t.forEach($w,e),Uh=null,ac.call(e))}function $w(e,t){if(!(t.state.loading&4)){var n=Uh.get(e);if(n)var i=n.get(null);else{n=new Map,Uh.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=ac.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Ro={$$typeof:as,Provider:null,Consumer:null,_currentValue:ur,_currentValue2:ur,_threadCount:0};function tC(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ap(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ap(0),this.hiddenUpdates=Ap(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function iM(e,t,n,i,s,a,r,o,l,c,f,p){return e=new tC(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=ni(3,null,null,t),e.current=a,a.stateNode=e,t=Eg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Cg(a),e}function sM(e){return e?(e=so,e):so}function aM(e,t,n,i,s,a){s=sM(s),i.context===null?i.context=s:i.pendingContext=s,i=xa(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Sa(e,i,t),n!==null&&(ii(n,e,t),Bl(n,e,t))}function ix(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function r0(e,t){ix(e,t),(e=e.alternate)&&ix(e,t)}function rM(e){if(e.tag===13||e.tag===31){var t=Ar(e,67108864);t!==null&&ii(t,e,67108864),r0(e,67108864)}}function sx(e){if(e.tag===13||e.tag===31){var t=gi();t=dg(t);var n=Ar(e,t);n!==null&&ii(n,e,t),r0(e,t)}}var No=!0;function eC(e,t,n,i){var s=zt.T;zt.T=null;var a=me.p;try{me.p=2,o0(e,t,n,i)}finally{me.p=a,zt.T=s}}function nC(e,t,n,i){var s=zt.T;zt.T=null;var a=me.p;try{me.p=8,o0(e,t,n,i)}finally{me.p=a,zt.T=s}}function o0(e,t,n,i){if(No){var s=lg(i);if(s===null)Jp(e,t,i,Oh,n),ax(e,i);else if(sC(s,e,t,n,i))i.stopPropagation();else if(ax(e,i),t&4&&-1<iC.indexOf(e)){for(;s!==null;){var a=Uo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=ar(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-mi(r);o.entanglements[1]|=l,r&=~l}ds(a),(pe&6)===0&&(Ch=di()+500,vc(0,!1))}}break;case 31:case 13:o=Ar(a,2),o!==null&&ii(o,a,2),Kh(),r0(a,2)}if(a=lg(i),a===null&&Jp(e,t,i,Oh,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Jp(e,t,i,null,n)}}function lg(e){return e=gg(e),l0(e)}var Oh=null;function l0(e){if(Oh=null,e=lr(e),e!==null){var t=lc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=hx(t),e!==null)return e;e=null}else if(n===31){if(e=fx(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Oh=e,null}function oM(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(vE()){case yx:return 2;case _x:return 8;case ch:case yE:return 32;case xx:return 268435456;default:return 32}default:return 32}}var cg=!1,Ea=null,Aa=null,wa=null,rc=new Map,oc=new Map,ha=[],iC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ax(e,t){switch(e){case"focusin":case"focusout":Ea=null;break;case"dragenter":case"dragleave":Aa=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":rc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":oc.delete(t.pointerId)}}function Al(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Uo(t),t!==null&&rM(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function sC(e,t,n,i,s){switch(t){case"focusin":return Ea=Al(Ea,e,t,n,i,s),!0;case"dragenter":return Aa=Al(Aa,e,t,n,i,s),!0;case"mouseover":return wa=Al(wa,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return rc.set(a,Al(rc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,oc.set(a,Al(oc.get(a)||null,e,t,n,i,s)),!0}return!1}function lM(e){var t=lr(e.target);if(t!==null){var n=lc(t);if(n!==null){if(t=n.tag,t===13){if(t=hx(n),t!==null){e.blockedOn=t,Dy(e.priority,function(){sx(n)});return}}else if(t===31){if(t=fx(n),t!==null){e.blockedOn=t,Dy(e.priority,function(){sx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ah(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=lg(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);fm=i,n.target.dispatchEvent(i),fm=null}else return t=Uo(n),t!==null&&rM(t),e.blockedOn=n,!1;t.shift()}return!0}function rx(e,t,n){ah(e)&&n.delete(t)}function aC(){cg=!1,Ea!==null&&ah(Ea)&&(Ea=null),Aa!==null&&ah(Aa)&&(Aa=null),wa!==null&&ah(wa)&&(wa=null),rc.forEach(rx),oc.forEach(rx)}function Fu(e,t){e.blockedOn===t&&(e.blockedOn=null,cg||(cg=!0,cn.unstable_scheduleCallback(cn.unstable_NormalPriority,aC)))}var Hu=null;function ox(e){Hu!==e&&(Hu=e,cn.unstable_scheduleCallback(cn.unstable_NormalPriority,function(){Hu===e&&(Hu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(l0(i||n)===null)continue;break}var a=Uo(n);a!==null&&(e.splice(t,3),t-=3,Cm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Do(e){function t(l){return Fu(l,e)}Ea!==null&&Fu(Ea,e),Aa!==null&&Fu(Aa,e),wa!==null&&Fu(wa,e),rc.forEach(t),oc.forEach(t);for(var n=0;n<ha.length;n++){var i=ha[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ha.length&&(n=ha[0],n.blockedOn===null);)lM(n),n.blockedOn===null&&ha.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[ai]||null;if(typeof a=="function")r||ox(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[ai]||null)o=r.formAction;else if(l0(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),ox(n)}}}function cM(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function c0(e){this._internalRoot=e}$h.prototype.render=c0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(nt(409));var n=t.current,i=gi();aM(n,i,e,t,null,null)};$h.prototype.unmount=c0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;aM(e.current,2,null,e,null,null),Kh(),t[Lo]=null}};function $h(e){this._internalRoot=e}$h.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ax();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ha.length&&t!==0&&t<ha[n].priority;n++);ha.splice(n,0,e),n===0&&lM(e)}};var lx=cx.version;if(lx!=="19.3.1")throw Error(nt(527,lx,"19.3.1"));me.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(nt(188)):(e=Object.keys(e).join(","),Error(nt(268,e)));return e=rE(t),e=e!==null?dx(e):null,e=e===null?null:e.stateNode,e};var rC={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:zt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(wl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!wl.isDisabled&&wl.supportsFiber))try{cc=wl.inject(rC),pi=wl}catch{}var wl;tf.createRoot=function(e,t){if(!ux(e))throw Error(nt(299));var n=!1,i="",s=kS,a=XS,r=WS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=iM(e,1,!1,null,null,n,i,null,s,a,r,cM),e[Lo]=t.current,t0(e),new c0(t)};tf.hydrateRoot=function(e,t,n){if(!ux(e))throw Error(nt(299));var i=!1,s="",a=kS,r=XS,o=WS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=iM(e,1,!0,t,n??null,i,s,l,a,r,o,cM),t.context=sM(null),n=t.current,i=gi(),i=dg(i),s=xa(i),s.callback=null,Sa(n,s,i),n=i,t.current.lanes=n,hc(t,n),ds(t),e[Lo]=t.current,t0(e),new $h(t)};tf.version="19.3.1"});var dM=Qi((QD,fM)=>{"use strict";function hM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hM)}catch(e){console.error(e)}}hM(),fM.exports=uM()});var lT=Qi(jd=>{"use strict";var OD=Symbol.for("react.transitional.element"),ID=Symbol.for("react.fragment");function oT(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:OD,type:e,key:i,ref:t!==void 0?t:null,props:n}}jd.Fragment=ID;jd.jsx=oT;jd.jsxs=oT});var Kn=Qi((DI,cT)=>{"use strict";cT.exports=lT()});var TT=Ze(ji()),ET=Ze(dM());var ge=Ze(ji());var Ia=localStorage.getItem("fv_token")||"",u0=localStorage.getItem("fv_user")||"";function xc(){return Ia}function h0(){return u0}function ef(e,t){Ia=t,u0=e,localStorage.setItem("fv_token",Ia),localStorage.setItem("fv_user",e)}function pM(){Ia="",u0="",localStorage.removeItem("fv_token"),localStorage.removeItem("fv_user")}async function Yt(e,t={}){let n=await fetch(e,{...t,headers:{...t.headers||{},...Ia?{Authorization:"Bearer "+Ia}:{}}}),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.detail||"Request failed: "+n.status);return i}function Hs(e,t={}){return fetch(e,{...t,headers:{...t.headers||{},...Ia?{Authorization:"Bearer "+Ia}:{}}})}var Ka=Ze(ji());var HM=0,k0=1,GM=2;var Qc=1,VM=2,ul=3,Za=0,Jn=1,_s=2,Or=0,hl=1,jc=2,X0=3,W0=4,kM=5;var Ir=100,XM=101,WM=102,qM=103,YM=104,ZM=200,JM=201,KM=202,QM=203,q0=204,Y0=205,jM=206,$M=207,t1=208,e1=209,n1=210,i1=211,s1=212,a1=213,r1=214,wf=0,Cf=1,Rf=2,$o=3,Nf=4,Df=5,Lf=6,Uf=7,Z0=0,o1=1,l1=2,xs=0,J0=1,K0=2,Q0=3,$c=4,j0=5,$0=6,tv=7;var ev=300,Pr=301,fl=302,sd=303,ad=304,Of=1e3,ms=1001,If=1002,_n=1003,c1=1004;var tu=1005;var Yn=1006,rd=1007;var js=1008;var oi=1009,nv=1010,iv=1011,dl=1012,od=1013,Yi=1014,Zi=1015,Ji=1016,ld=1017,cd=1018,Br=1020,sv=35902,av=35899,rv=1021,ov=1022,Ki=1023,Zs=1026,$s=1027,lv=1028,ud=1029,Ja=1030,hd=1031;var fd=1033,eu=33776,nu=33777,iu=33778,su=33779,dd=35840,pd=35841,md=35842,gd=35843,vd=36196,yd=37492,_d=37496,xd=37488,Sd=37489,au=37490,bd=37491,Md=37808,Td=37809,Ed=37810,Ad=37811,wd=37812,Cd=37813,Rd=37814,Nd=37815,Dd=37816,Ld=37817,Ud=37818,Od=37819,Id=37820,Pd=37821,Bd=36492,zd=36494,Fd=36495,Hd=36283,Gd=36284,ru=36285,Vd=36286;var Ac=2300,Pf=2301,Ef=2302,O0=2303,I0=2400,P0=2401,B0=2402;var u1=3200;var kd=0,h1=1,ta="",qn="srgb",wc="srgb-linear",Cc="linear",_e="srgb";var Af=7680;var f1=519,d1=512,p1=513,m1=514,cv=515,g1=516,v1=517,uv=518,hv=519,y1=35044;var fv="300 es",Ii=2e3,tl=2001;function oC(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lC(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Rc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function _1(){let e=Rc("canvas");return e.style.display="block",e}var mM={},el=null;function dv(...e){let t="THREE."+e.shift();el?el("log",t,...e):console.log(t,...e)}function x1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Bt(...e){e=x1(e);let t="THREE."+e.shift();if(el)el("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ht(...e){e=x1(e);let t="THREE."+e.shift();if(el)el("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ec(...e){let t=e.join(" ");t in mM||(mM[t]=!0,Bt(...e))}function S1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var b1={[wf]:wf,[Rf]:Lf,[Nf]:Nf,[$o]:Df,[Cf]:Cf,[Lf]:Rf,[Uf]:Uf,[Df]:$o},gs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var f0=Math.PI/180,Nc=180/Math.PI;function ou(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[e&255]+Pn[e>>8&255]+Pn[e>>16&255]+Pn[e>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[n&63|128]+Pn[n>>8&255]+"-"+Pn[n>>16&255]+Pn[n>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function ce(e,t,n){return Math.max(t,Math.min(n,e))}function cC(e,t){return(e%t+t)%t}function d0(e,t,n){return(1-n)*e+n*t}function M1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function pv(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uC(e,t){if(t.constructor===Float32Array)return e;let n=pv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function hC(e,t){if(t.constructor===Float32Array)return e;let n=pv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var re=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],u=a[r+0],d=a[r+1],v=a[r+2],S=a[r+3];if(p!==S||l!==u||c!==d||f!==v){let g=l*u+c*d+f*v+p*S;g<0&&(u=-u,d=-d,v=-v,S=-S,g=-g);let h=1-o;if(g<.9995){let m=Math.acos(g),x=Math.sin(m);h=Math.sin(h*m)/x,o=Math.sin(o*m)/x,l=l*h+u*o,c=c*h+d*o,f=f*h+v*o,p=p*h+S*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+v*o,p=p*h+S*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],u=a[r+1],d=a[r+2],v=a[r+3];return t[n]=o*v+f*p+l*d-c*u,t[n+1]=l*v+f*u+c*p-o*d,t[n+2]=c*v+f*d+o*u-l*p,t[n+3]=f*v-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),u=l(i/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*f*p+c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p-u*d*v;break;case"YXZ":this._x=u*f*p+c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p+u*d*v;break;case"ZXY":this._x=u*f*p-c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p-u*d*v;break;case"ZYX":this._x=u*f*p-c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p+u*d*v;break;case"YZX":this._x=u*f*p+c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p-u*d*v;break;case"XZY":this._x=u*f*p-c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p+u*d*v;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(gM.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(gM.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this.z=ce(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this.z=ce(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return p0.copy(this).projectOnVector(t),this.sub(p0)}reflect(t){return this.sub(p0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},p0=new k,gM=new vs,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],v=i[8],S=s[0],g=s[3],h=s[6],m=s[1],x=s[4],_=s[7],E=s[2],A=s[5],y=s[8];return a[0]=r*S+o*m+l*E,a[3]=r*g+o*x+l*A,a[6]=r*h+o*_+l*y,a[1]=c*S+f*m+p*E,a[4]=c*g+f*x+p*A,a[7]=c*h+f*_+p*y,a[2]=u*S+d*m+v*E,a[5]=u*g+d*x+v*A,a[8]=u*h+d*_+v*y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,u=o*l-f*a,d=c*a-r*l,v=n*p+i*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=p*S,t[1]=(s*c-f*i)*S,t[2]=(o*i-s*r)*S,t[3]=u*S,t[4]=(f*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=d*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Ec("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(m0.makeScale(t,n)),this}rotate(t){return Ec("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(m0.makeRotation(-t)),this}translate(t,n){return Ec("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(m0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},m0=new Gt,vM=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yM=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fC(){let e={enabled:!0,workingColorSpace:wc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===_e&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_e&&(s.r=jo(s.r),s.g=jo(s.g),s.b=jo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ta?Cc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[wc]:{primaries:t,whitePoint:i,transfer:Cc,toXYZ:vM,fromXYZ:yM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:vM,fromXYZ:yM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),e}var ae=fC();function Ys(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function jo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Fo,Bf=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fo===void 0&&(Fo=Rc("canvas")),Fo.width=t.width,Fo.height=t.height;let s=Fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Rc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ys(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ys(n[i]/255)*255):n[i]=Ys(n[i]);return{data:n,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dC=0,nl=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dC++}),this.uuid=ou(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(g0(s[r].image)):a.push(g0(s[r]))}else a=g0(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function g0(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Bf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var pC=0,v0=new k,Zn=class e extends gs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ms,s=ms,a=Yn,r=js,o=Ki,l=oi,c=e.DEFAULT_ANISOTROPY,f=ta){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pC++}),this.uuid=ou(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(v0).x}get height(){return this.source.getSize(v0).y}get depth(){return this.source.getSize(v0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Bt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Bt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ev)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Of:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case If:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Of:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case If:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=ev;Zn.DEFAULT_ANISOTROPY=1;var Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],v=l[9],S=l[2],g=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+S)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,_=(d+1)/2,E=(h+1)/2,A=(f+u)/4,y=(p+S)/4,M=(v+g)/4;return x>_&&x>E?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=A/i,a=y/i):_>E?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=A/s,a=M/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=y/a,s=M/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-v)*(g-v)+(p-S)*(p-S)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(p-S)/m,this.z=(u-f)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this.z=ce(this.z,t.z,n.z),this.w=ce(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this.z=ce(this.z,t,n),this.w=ce(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zf=class extends gs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Xe(0,0,t,n),this.scissorTest=!1,this.viewport=new Xe(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Zn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new nl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends zf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Dc=class extends Zn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ff=class extends Zn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var He=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,f,p,u,d,v,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,u,d,v,S,g)}set(t,n,i,s,a,r,o,l,c,f,p,u,d,v,S,g){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=v,h[11]=S,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Ho.setFromMatrixColumn(t,0).length(),a=1/Ho.setFromMatrixColumn(t,1).length(),r=1/Ho.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*f,d=r*p,v=o*f,S=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+v*c,n[5]=u-S*c,n[9]=-o*l,n[2]=S-u*c,n[6]=v+d*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*f,d=l*p,v=c*f,S=c*p;n[0]=u+S*o,n[4]=v*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=d*o-v,n[6]=S+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*f,d=l*p,v=c*f,S=c*p;n[0]=u-S*o,n[4]=-r*p,n[8]=v+d*o,n[1]=d+v*o,n[5]=r*f,n[9]=S-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*f,d=r*p,v=o*f,S=o*p;n[0]=l*f,n[4]=v*c-d,n[8]=u*c+S,n[1]=l*p,n[5]=S*c+u,n[9]=d*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,v=o*l,S=o*c;n[0]=l*f,n[4]=S-u*p,n[8]=v*p+d,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+v,n[10]=u-S*p}else if(t.order==="XZY"){let u=r*l,d=r*c,v=o*l,S=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=u*p+S,n[5]=r*f,n[9]=d*p-v,n[2]=v*p-d,n[6]=o*f,n[10]=S*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mC,t,gC)}lookAt(t,n,i){let s=this.elements;return _i.subVectors(t,n),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Pa.crossVectors(i,_i),Pa.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Pa.crossVectors(i,_i)),Pa.normalize(),nf.crossVectors(_i,Pa),s[0]=Pa.x,s[4]=nf.x,s[8]=_i.x,s[1]=Pa.y,s[5]=nf.y,s[9]=_i.y,s[2]=Pa.z,s[6]=nf.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],v=i[2],S=i[6],g=i[10],h=i[14],m=i[3],x=i[7],_=i[11],E=i[15],A=s[0],y=s[4],M=s[8],I=s[12],w=s[1],U=s[5],B=s[9],W=s[13],R=s[2],G=s[6],Y=s[10],X=s[14],lt=s[3],Z=s[7],st=s[11],ot=s[15];return a[0]=r*A+o*w+l*R+c*lt,a[4]=r*y+o*U+l*G+c*Z,a[8]=r*M+o*B+l*Y+c*st,a[12]=r*I+o*W+l*X+c*ot,a[1]=f*A+p*w+u*R+d*lt,a[5]=f*y+p*U+u*G+d*Z,a[9]=f*M+p*B+u*Y+d*st,a[13]=f*I+p*W+u*X+d*ot,a[2]=v*A+S*w+g*R+h*lt,a[6]=v*y+S*U+g*G+h*Z,a[10]=v*M+S*B+g*Y+h*st,a[14]=v*I+S*W+g*X+h*ot,a[3]=m*A+x*w+_*R+E*lt,a[7]=m*y+x*U+_*G+E*Z,a[11]=m*M+x*B+_*Y+E*st,a[15]=m*I+x*W+_*X+E*ot,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],d=t[14],v=t[3],S=t[7],g=t[11],h=t[15],m=l*d-c*u,x=o*d-c*p,_=o*u-l*p,E=r*d-c*f,A=r*u-l*f,y=r*p-o*f;return n*(S*m-g*x+h*_)-i*(v*m-g*E+h*A)+s*(v*x-S*E+h*y)-a*(v*_-S*A+g*y)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],d=t[11],v=t[12],S=t[13],g=t[14],h=t[15],m=n*o-i*r,x=n*l-s*r,_=n*c-a*r,E=i*l-s*o,A=i*c-a*o,y=s*c-a*l,M=f*S-p*v,I=f*g-u*v,w=f*h-d*v,U=p*g-u*S,B=p*h-d*S,W=u*h-d*g,R=m*W-x*B+_*U+E*w-A*I+y*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/R;return t[0]=(o*W-l*B+c*U)*G,t[1]=(s*B-i*W-a*U)*G,t[2]=(S*y-g*A+h*E)*G,t[3]=(u*A-p*y-d*E)*G,t[4]=(l*w-r*W-c*I)*G,t[5]=(n*W-s*w+a*I)*G,t[6]=(g*_-v*y-h*x)*G,t[7]=(f*y-u*_+d*x)*G,t[8]=(r*B-o*w+c*M)*G,t[9]=(i*w-n*B-a*M)*G,t[10]=(v*A-S*_+h*m)*G,t[11]=(p*_-f*A-d*m)*G,t[12]=(o*I-r*U-l*M)*G,t[13]=(n*U-i*I+s*M)*G,t[14]=(S*x-v*E-g*m)*G,t[15]=(f*E-p*x+u*m)*G,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,u=a*c,d=a*f,v=a*p,S=r*f,g=r*p,h=o*p,m=l*c,x=l*f,_=l*p,E=i.x,A=i.y,y=i.z;return s[0]=(1-(S+h))*E,s[1]=(d+_)*E,s[2]=(v-x)*E,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(u+h))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(v+x)*y,s[9]=(g-m)*y,s[10]=(1-(u+S))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Ho.set(s[0],s[1],s[2]).length(),o=Ho.set(s[4],s[5],s[6]).length(),l=Ho.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ki.copy(this);let c=1/r,f=1/o,p=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=f,ki.elements[5]*=f,ki.elements[6]*=f,ki.elements[8]*=p,ki.elements[9]*=p,ki.elements[10]*=p,n.setFromRotationMatrix(ki),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Ii,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),v,S;if(l)v=a/(r-a),S=r*a/(r-a);else if(o===Ii)v=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===tl)v=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ii,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),v,S;if(l)v=1/(r-a),S=r/(r-a);else if(o===Ii)v=-2/(r-a),S=-(r+a)/(r-a);else if(o===tl)v=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Ho=new k,ki=new He,mC=new k(0,0,0),gC=new k(1,1,1),Pa=new k,nf=new k,_i=new k,_M=new He,xM=new vs,Js=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return _M.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_M,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return xM.setFromEuler(this),this.setFromQuaternion(xM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Js.DEFAULT_ORDER="XYZ";var Lc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vC=0,SM=new k,Go=new vs,Gs=new He,sf=new k,Sc=new k,yC=new k,_C=new vs,bM=new k(1,0,0),MM=new k(0,1,0),TM=new k(0,0,1),EM={type:"added"},xC={type:"removed"},Vo={type:"childadded",child:null},y0={type:"childremoved",child:null},zn=class e extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vC++}),this.uuid=ou(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new k,n=new Js,i=new vs,s=new k(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Gt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Go.setFromAxisAngle(t,n),this.quaternion.multiply(Go),this}rotateOnWorldAxis(t,n){return Go.setFromAxisAngle(t,n),this.quaternion.premultiply(Go),this}rotateX(t){return this.rotateOnAxis(bM,t)}rotateY(t){return this.rotateOnAxis(MM,t)}rotateZ(t){return this.rotateOnAxis(TM,t)}translateOnAxis(t,n){return SM.copy(t).applyQuaternion(this.quaternion),this.position.add(SM.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(bM,t)}translateY(t){return this.translateOnAxis(MM,t)}translateZ(t){return this.translateOnAxis(TM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?sf.copy(t):sf.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gs.lookAt(Sc,sf,this.up):Gs.lookAt(sf,Sc,this.up),this.quaternion.setFromRotationMatrix(Gs),s&&(Gs.extractRotation(s.matrixWorld),Go.setFromRotationMatrix(Gs),this.quaternion.premultiply(Go.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(EM),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(xC),y0.child=t,this.dispatchEvent(y0),y0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(EM),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sc,t,yC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sc,_C,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),u=r(t.skeletons),d=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zn.DEFAULT_UP=new k(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qs=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},SC={type:"move"},il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let g=n.getJointPose(S,i),h=this._getHandJoint(c,S);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(SC)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new qs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},T1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ba={h:0,s:0,l:0},af={h:0,s:0,l:0};function _0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Zt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ae.workingColorSpace){return this.r=t,this.g=n,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ae.workingColorSpace){if(t=cC(t,1),n=ce(n,0,1),i=ce(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=_0(r,a,t+1/3),this.g=_0(r,a,t),this.b=_0(r,a,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,n=qn){function i(a){a!==void 0&&parseFloat(a)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=qn){let i=T1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}copyLinearToSRGB(t){return this.r=jo(t.r),this.g=jo(t.g),this.b=jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return ae.workingToColorSpace(Bn.copy(this),t),Math.round(ce(Bn.r*255,0,255))*65536+Math.round(ce(Bn.g*255,0,255))*256+Math.round(ce(Bn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ae.workingColorSpace){ae.workingToColorSpace(Bn.copy(this),n);let i=Bn.r,s=Bn.g,a=Bn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=ae.workingColorSpace){return ae.workingToColorSpace(Bn.copy(this),n),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=qn){ae.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,i=Bn.g,s=Bn.b;return t!==qn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ba),this.setHSL(Ba.h+t,Ba.s+n,Ba.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ba),t.getHSL(af);let i=d0(Ba.h,af.h,n),s=d0(Ba.s,af.s,n),a=d0(Ba.l,af.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Zt;Zt.NAMES=T1;var Uc=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oc=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Js,this.environmentIntensity=1,this.environmentRotation=new Js,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Xi=new k,Vs=new k,x0=new k,ks=new k,ko=new k,Xo=new k,AM=new k,S0=new k,b0=new k,M0=new k,T0=new Xe,E0=new Xe,A0=new Xe,Ga=class e{constructor(t=new k,n=new k,i=new k){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Xi.subVectors(t,n),s.cross(Xi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Xi.subVectors(s,n),Vs.subVectors(i,n),x0.subVectors(t,n);let r=Xi.dot(Xi),o=Xi.dot(Vs),l=Xi.dot(x0),c=Vs.dot(Vs),f=Vs.dot(x0),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,v=(r*f-o*l)*u;return a.set(1-d-v,v,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ks.x),l.addScaledVector(r,ks.y),l.addScaledVector(o,ks.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return T0.setScalar(0),E0.setScalar(0),A0.setScalar(0),T0.fromBufferAttribute(t,n),E0.fromBufferAttribute(t,i),A0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(T0,a.x),r.addScaledVector(E0,a.y),r.addScaledVector(A0,a.z),r}static isFrontFacing(t,n,i,s){return Xi.subVectors(i,n),Vs.subVectors(t,n),Xi.cross(Vs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),Xi.cross(Vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;ko.subVectors(s,i),Xo.subVectors(a,i),S0.subVectors(t,i);let l=ko.dot(S0),c=Xo.dot(S0);if(l<=0&&c<=0)return n.copy(i);b0.subVectors(t,s);let f=ko.dot(b0),p=Xo.dot(b0);if(f>=0&&p<=f)return n.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(ko,r);M0.subVectors(t,a);let d=ko.dot(M0),v=Xo.dot(M0);if(v>=0&&d<=v)return n.copy(a);let S=d*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(Xo,o);let g=f*v-d*p;if(g<=0&&p-f>=0&&d-v>=0)return AM.subVectors(a,s),o=(p-f)/(p-f+(d-v)),n.copy(s).addScaledVector(AM,o);let h=1/(g+S+u);return r=S*h,o=u*h,n.copy(i).addScaledVector(ko,r).addScaledVector(Xo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Va=class{constructor(t=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Wi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Wi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Wi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Wi):Wi.fromBufferAttribute(a,r),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rf.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rf.copy(i.boundingBox)),rf.applyMatrix4(t.matrixWorld),this.union(rf)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bc),of.subVectors(this.max,bc),Wo.subVectors(t.a,bc),qo.subVectors(t.b,bc),Yo.subVectors(t.c,bc),za.subVectors(qo,Wo),Fa.subVectors(Yo,qo),Cr.subVectors(Wo,Yo);let n=[0,-za.z,za.y,0,-Fa.z,Fa.y,0,-Cr.z,Cr.y,za.z,0,-za.x,Fa.z,0,-Fa.x,Cr.z,0,-Cr.x,-za.y,za.x,0,-Fa.y,Fa.x,0,-Cr.y,Cr.x,0];return!w0(n,Wo,qo,Yo,of)||(n=[1,0,0,0,1,0,0,0,1],!w0(n,Wo,qo,Yo,of))?!1:(lf.crossVectors(za,Fa),n=[lf.x,lf.y,lf.z],w0(n,Wo,qo,Yo,of))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xs=[new k,new k,new k,new k,new k,new k,new k,new k],Wi=new k,rf=new Va,Wo=new k,qo=new k,Yo=new k,za=new k,Fa=new k,Cr=new k,bc=new k,of=new k,lf=new k,Rr=new k;function w0(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Rr.fromArray(e,a);let o=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=t.dot(Rr),c=n.dot(Rr),f=i.dot(Rr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var rn=new k,cf=new re,bC=0,Si=class extends gs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bC++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=y1,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=t!==void 0?pv(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)cf.fromBufferAttribute(this,n),cf.applyMatrix3(t),this.setXY(n,cf.x,cf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix3(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyMatrix4(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.applyNormalMatrix(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)rn.fromBufferAttribute(this,n),rn.transformDirection(t),this.setXYZ(n,rn.x,rn.y,rn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):uC(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):hC(t,this.array)}};var Ic=class extends Si{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Pc=class extends Si{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var tn=class extends Si{constructor(t,n,i){super(new Float32Array(t),n,i)}},MC=new Va,Mc=new k,C0=new k,Lr=class{constructor(t=new k,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):MC.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mc.subVectors(t,this.center);let n=Mc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Mc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(C0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mc.copy(t.center).add(C0)),this.expandByPoint(Mc.copy(t.center).sub(C0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},TC=0,Oi=new He,R0=new zn,Zo=new k,xi=new Va,Tc=new Va,yn=new k,ri=class e extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TC++}),this.uuid=ou(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oC(t)?Pc:Ic)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Gt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,n,i){return Oi.makeTranslation(t,n,i),this.applyMatrix4(Oi),this}scale(t,n,i){return Oi.makeScale(t,n,i),this.applyMatrix4(Oi),this}lookAt(t){return R0.lookAt(t),R0.updateMatrix(),this.applyMatrix4(R0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Va);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];xi.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Tc.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(xi.min,Tc.min),xi.expandByPoint(yn),yn.addVectors(xi.max,Tc.max),xi.expandByPoint(yn)):(xi.expandByPoint(Tc.min),xi.expandByPoint(Tc.max))}xi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)yn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(yn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)yn.fromBufferAttribute(o,c),l&&(Zo.fromBufferAttribute(t,c),yn.add(Zo)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Si(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new k,l[I]=new k;let f=new k,p=new k,u=new k,d=new re,v=new re,S=new re,g=new k,h=new k;function m(I,w,U){c[I]=c[w]=c[U]=1,f.fromBufferAttribute(i,I),p.fromBufferAttribute(i,w),u.fromBufferAttribute(i,U),d.fromBufferAttribute(a,I),v.fromBufferAttribute(a,w),S.fromBufferAttribute(a,U),p.sub(f),u.sub(f),v.sub(d),S.sub(d);let B=1/(v.x*S.y-S.x*v.y);isFinite(B)&&(g.copy(p).multiplyScalar(S.y).addScaledVector(u,-v.y).multiplyScalar(B),h.copy(u).multiplyScalar(v.x).addScaledVector(p,-S.x).multiplyScalar(B),o[I].add(g),o[w].add(g),o[U].add(g),l[I].add(h),l[w].add(h),l[U].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,w=x.length;I<w;++I){let U=x[I],B=U.start,W=U.count;for(let R=B,G=B+W;R<G;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let _=new k,E=new k,A=new k,y=new k;function M(I){A.fromBufferAttribute(s,I),y.copy(A);let w=o[I];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),E.crossVectors(y,w);let B=E.dot(l[I])<0?-1:1;r.setXYZW(I,_.x,_.y,_.z,B)}for(let I=0,w=i.count;I<w;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Si(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new k,a=new k,r=new k,o=new k,l=new k,c=new k,f=new k,p=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),S=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)yn.fromBufferAttribute(t,n),yn.normalize(),t.setXYZ(n,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,v=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*f;for(let h=0;h<f;h++)u[v++]=c[d++]}return new Si(u,f,p)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var N0=new k,EC=new k,AC=new Gt,qi=class{constructor(t=new k(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=N0.subVectors(i,n).cross(EC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(N0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||AC.getNormalMatrix(t),s=this.coplanarPoint(N0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wC=0,Ks=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wC++}),this.uuid=ou(),this.name="",this.type="Material",this.blending=hl,this.side=Za,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=q0,this.blendDst=Y0,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Af,this.stencilZFail=Af,this.stencilZPass=Af,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Bt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Bt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ws=new k,D0=new k,uf=new k,hf=new k,Bc=class{constructor(t=new k,n=new k(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ws)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ws.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ws.copy(this.origin).addScaledVector(this.direction,n),Ws.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){D0.copy(t).add(n).multiplyScalar(.5),uf.copy(n).sub(t).normalize(),hf.copy(this.origin).sub(D0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(uf),o=hf.dot(this.direction),l=-hf.dot(uf),c=hf.lengthSq(),f=Math.abs(1-r*r),p,u,d,v;if(f>0)if(p=r*l-o,u=r*o-l,v=a*f,p>=0)if(u>=-v)if(u<=v){let S=1/f;p*=S,u*=S,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-v?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=v?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(D0).addScaledVector(uf,u),d}intersectSphere(t,n){if(t.radius<0)return null;Ws.subVectors(t.center,this.origin);let i=Ws.dot(this.direction),s=Ws.dot(Ws)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ws)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,u=t.y-r.y,d=t.z-r.z,v=n.x-r.x,S=n.y-r.y,g=n.z-r.z,h=i.x-r.x,m=i.y-r.y,x=i.z-r.z,_=Math.abs(l),E=Math.abs(c),A=Math.abs(f),y,M,I,w,U,B,W,R,G,Y,X,lt;if(_>=E&&_>=A?(I=l,B=p,G=v,lt=h,l>=0?(y=c,M=f,w=u,U=d,W=S,R=g,Y=m,X=x):(y=f,M=c,w=d,U=u,W=g,R=S,Y=x,X=m)):E>=A?(I=c,B=u,G=S,lt=m,c>=0?(y=f,M=l,w=d,U=p,W=g,R=v,Y=x,X=h):(y=l,M=f,w=p,U=d,W=v,R=g,Y=h,X=x)):(I=f,B=d,G=g,lt=x,f>=0?(y=l,M=c,w=p,U=u,W=v,R=S,Y=h,X=m):(y=c,M=l,w=u,U=p,W=S,R=v,Y=m,X=h)),I===0)return null;let Z=y/I,st=M/I,ot=1/I,wt=w-Z*B,Pt=U-st*B,j=W-Z*G,mt=R-st*G,Et=Y-Z*lt,Q=X-st*lt,ht=Et*mt-Q*j,Lt=wt*Q-Pt*Et,Ge=j*Pt-mt*wt;if(s){if(ht<0||Lt<0||Ge<0)return null}else if((ht<0||Lt<0||Ge<0)&&(ht>0||Lt>0||Ge>0))return null;let St=ht+Lt+Ge;if(St===0)return null;let ue=ot*(ht*B+Lt*G+Ge*lt);return(St>0?ue<0:ue>0)?null:this.at(ue/St,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hf=class extends Ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.combine=Z0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wM=new He,Nr=new Bc,ff=new Lr,CM=new k,df=new k,pf=new k,mf=new k,L0=new k,gf=new k,RM=new k,vf=new k,xn=class extends zn{constructor(t=new ri,n=new Hf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){gf.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(L0.fromBufferAttribute(p,t),r?gf.addScaledVector(L0,f):gf.addScaledVector(L0.sub(n),f))}n.add(gf)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ff.copy(i.boundingSphere),ff.applyMatrix4(a),Nr.copy(t.ray).recast(t.near),!(ff.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(ff,CM)===null||Nr.origin.distanceToSquared(CM)>(t.far-t.near)**2))&&(wM.copy(a).invert(),Nr.copy(t.ray).applyMatrix4(wM),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Nr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,S=u.length;v<S;v++){let g=u[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=m,E=x;_<E;_+=3){let A=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);s=yf(this,h,t,i,c,f,p,A,y,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let g=v,h=S;g<h;g+=3){let m=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);s=yf(this,r,t,i,c,f,p,m,x,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,S=u.length;v<S;v++){let g=u[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=m,E=x;_<E;_+=3){let A=_,y=_+1,M=_+2;s=yf(this,h,t,i,c,f,p,A,y,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let g=v,h=S;g<h;g+=3){let m=g,x=g+1,_=g+2;s=yf(this,r,t,i,c,f,p,m,x,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function CC(e,t,n,i,s,a,r,o){let l;if(t.side===Jn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Za,o),l===null)return null;vf.copy(o),vf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vf);return c<n.near||c>n.far?null:{distance:c,point:vf.clone(),object:e}}function yf(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,df),e.getVertexPosition(l,pf),e.getVertexPosition(c,mf);let f=CC(e,t,n,i,df,pf,mf,RM);if(f){let p=new k;Ga.getBarycoord(RM,df,pf,mf,p),s&&(f.uv=Ga.getInterpolatedAttribute(s,o,l,c,p,new re)),a&&(f.uv1=Ga.getInterpolatedAttribute(a,o,l,c,p,new re)),r&&(f.normal=Ga.getInterpolatedAttribute(r,o,l,c,p,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Ga.getNormal(df,pf,mf,u.normal),f.face=u,f.barycoord=p}return f}var Gf=class extends Zn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=_n,f=_n,p,u){super(null,r,o,l,c,f,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=new Lr,RC=new re(.5,.5),_f=new k,ka=class{constructor(t=new qi,n=new qi,i=new qi,s=new qi,a=new qi,r=new qi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ii,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],u=a[6],d=a[7],v=a[8],S=a[9],g=a[10],h=a[11],m=a[12],x=a[13],_=a[14],E=a[15];if(s[0].setComponents(c-r,d-f,h-v,E-m).normalize(),s[1].setComponents(c+r,d+f,h+v,E+m).normalize(),s[2].setComponents(c+o,d+p,h+S,E+x).normalize(),s[3].setComponents(c-o,d-p,h-S,E-x).normalize(),i)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,d-u,h-g,E-_).normalize();else if(s[4].setComponents(c-l,d-u,h-g,E-_).normalize(),n===Ii)s[5].setComponents(c+l,d+u,h+g,E+_).normalize();else if(n===tl)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){Dr.center.set(0,0,0);let n=RC.distanceTo(t.center);return Dr.radius=.7071067811865476+n,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(_f.x=s.normal.x>0?t.max.x:t.min.x,_f.y=s.normal.y>0?t.max.y:t.min.y,_f.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_f)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},NM=new He,Vf=class e{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];NM.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new ka),i[s].setFromProjectionMatrix(NM,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new ka),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var sl=class extends Ks{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},DM=new He,z0=new Bc,xf=new Lr,Sf=new k,zc=class extends zn{constructor(t=new ri,n=new sl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xf.copy(i.boundingSphere),xf.applyMatrix4(s),xf.radius+=a,t.ray.intersectsSphere(xf)===!1)return;DM.copy(s).invert(),z0.copy(t.ray).applyMatrix4(DM);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let v=u,S=d;v<S;v++){let g=c.getX(v);Sf.fromBufferAttribute(p,g),LM(Sf,g,l,s,t,n,this)}}else{let u=Math.max(0,r.start),d=Math.min(p.count,r.start+r.count);for(let v=u,S=d;v<S;v++)Sf.fromBufferAttribute(p,v),LM(Sf,v,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function LM(e,t,n,i,s,a,r){let o=z0.distanceSqToPoint(e);if(o<n){let l=new k;z0.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var Fc=class extends Zn{constructor(t=[],n=Pr,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hc=class extends Zn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qs=class extends Zn{constructor(t,n,i=Yi,s,a,r,o=_n,l=_n,c,f=Zs,p=1){if(f!==Zs&&f!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Gc=class extends Qs{constructor(t,n=Yi,i=Pr,s,a,r=_n,o=_n,l,c=Zs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vc=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xa=class e extends ri{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],u=0,d=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(p,2));function v(S,g,h,m,x,_,E,A,y,M,I){let w=_/y,U=E/M,B=_/2,W=E/2,R=A/2,G=y+1,Y=M+1,X=0,lt=0,Z=new k;for(let st=0;st<Y;st++){let ot=st*U-W;for(let wt=0;wt<G;wt++){let Pt=wt*w-B;Z[S]=Pt*m,Z[g]=ot*x,Z[h]=R,c.push(Z.x,Z.y,Z.z),Z[S]=0,Z[g]=0,Z[h]=A>0?1:-1,f.push(Z.x,Z.y,Z.z),p.push(wt/y),p.push(1-st/M),X+=1}}for(let st=0;st<M;st++)for(let ot=0;ot<y;ot++){let wt=u+ot+G*st,Pt=u+ot+G*(st+1),j=u+(ot+1)+G*(st+1),mt=u+(ot+1)+G*st;l.push(wt,Pt,mt),l.push(Pt,j,mt),lt+=6}o.addGroup(d,lt,I),d+=lt,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var al=class e extends ri{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],u=[],d=[],v=0,S=[],g=i/2,h=0;m(),r===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new tn(p,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(d,2));function m(){let _=new k,E=new k,A=0,y=(n-t)/i;for(let M=0;M<=a;M++){let I=[],w=M/a,U=w*(n-t)+t;for(let B=0;B<=s;B++){let W=B/s,R=W*l+o,G=Math.sin(R),Y=Math.cos(R);E.x=U*G,E.y=-w*i+g,E.z=U*Y,p.push(E.x,E.y,E.z),_.set(G,y,Y).normalize(),u.push(_.x,_.y,_.z),d.push(W,1-w),I.push(v++)}S.push(I)}for(let M=0;M<s;M++)for(let I=0;I<a;I++){let w=S[I][M],U=S[I+1][M],B=S[I+1][M+1],W=S[I][M+1];(t>0||I!==0)&&(f.push(w,U,W),A+=3),(n>0||I!==a-1)&&(f.push(U,B,W),A+=3)}c.addGroup(h,A,0),h+=A}function x(_){let E=v,A=new re,y=new k,M=0,I=_===!0?t:n,w=_===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),v++;let U=v;for(let B=0;B<=s;B++){let R=B/s*l+o,G=Math.cos(R),Y=Math.sin(R);y.x=I*Y,y.y=g*w,y.z=I*G,p.push(y.x,y.y,y.z),u.push(0,w,0),A.x=G*.5+.5,A.y=Y*.5*w+.5,d.push(A.x,A.y),v++}for(let B=0;B<s;B++){let W=E+B,R=U+B;_===!0?f.push(R,R+1,W):f.push(R+1,R,W),M+=3}c.addGroup(h,M,_===!0?1:2),h+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kc=class e extends ri{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=n/l,d=[],v=[],S=[],g=[];for(let h=0;h<f;h++){let m=h*u-r;for(let x=0;x<c;x++){let _=x*p-a;v.push(_,-m,0),S.push(0,0,1),g.push(x/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let x=m+c*h,_=m+c*(h+1),E=m+1+c*(h+1),A=m+1+c*h;d.push(x,_,A),d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new tn(v,3)),this.setAttribute("normal",new tn(S,3)),this.setAttribute("uv",new tn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xc=class e extends ri{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new k,u=new k,d=[],v=[],S=[],g=[];for(let h=0;h<=i;h++){let m=[],x=h/i,_=r+x*o,E=t*Math.cos(_),A=Math.sqrt(t*t-E*E),y=0;h===0&&r===0?y=.5/n:h===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){let I=M/n,w=s+I*a;p.x=-A*Math.cos(w),p.y=E,p.z=A*Math.sin(w),v.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),g.push(I+y,1-x),m.push(c++)}f.push(m)}for(let h=0;h<i;h++)for(let m=0;m<n;m++){let x=f[h][m+1],_=f[h][m],E=f[h+1][m],A=f[h+1][m+1];(h!==0||r>0)&&d.push(x,_,A),(h!==i-1||l<Math.PI)&&d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new tn(v,3)),this.setAttribute("normal",new tn(S,3)),this.setAttribute("uv",new tn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ur=class e extends ri{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],u=new k,d=new k,v=new k;for(let S=0;S<=i;S++){let g=r+S/i*o;for(let h=0;h<=s;h++){let m=h/s*a;d.x=(t+n*Math.cos(g))*Math.cos(m),d.y=(t+n*Math.cos(g))*Math.sin(m),d.z=n*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(m),u.y=t*Math.sin(m),v.subVectors(d,u).normalize(),f.push(v.x,v.y,v.z),p.push(h/s),p.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=s;g++){let h=(s+1)*S+g-1,m=(s+1)*(S-1)+g-1,x=(s+1)*(S-1)+g,_=(s+1)*S+g;l.push(h,m,_),l.push(m,x,_)}this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function zr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(UM(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(UM(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Fn(e){let t={};for(let n=0;n<e.length;n++){let i=zr(e[n]);for(let s in i)t[s]=i[s]}return t}function UM(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function NC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var E1={clone:zr,merge:Fn},DC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ys=class extends Ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DC,this.fragmentShader=LC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=NC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new He().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kf=class extends ys{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rl=class extends Ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kd,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xf=class extends Ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wf=class extends Ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function bf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Wa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qf=class extends Wa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I0,endingEnd:I0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case P0:a=t,o=2*n-i;break;case B0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case P0:r=t,l=2*i-n;break;case B0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(i-n)/(s-n),S=v*v,g=S*v,h=-u*g+2*u*S-u*v,m=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*v+1,x=(-1-d)*g+(1.5+d)*S+.5*v,_=d*g-d*S;for(let E=0;E!==o;++E)a[E]=h*r[f+E]+m*r[c+E]+x*r[l+E]+_*r[p+E];return a}},Yf=class extends Wa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*f;return a}},Zf=class extends Wa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jf=class extends Wa{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let v=(i-n)/(s-n),S=1-v;for(let g=0;g!==o;++g)a[g]=r[c+g]*S+r[l+g]*v;return a}let u=o*2,d=t-1;for(let v=0;v!==o;++v){let S=r[c+v],g=r[l+v],h=d*u+v*2,m=p[h],x=p[h+1],_=t*u+v*2,E=f[_],A=f[_+1],y=OC(i,n,m,E,s);a[v]=A1(y,S,x,A,g)}return a}};function A1(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function UC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function OC(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=A1(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=UC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Mi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jo(n,this.TimeBufferType),this.values=Jo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Jo(t.times,Array),values:Jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),bf(t.settings)&&(i.settings={inTangents:Jo(t.settings.inTangents,Array),outTangents:Jo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Jf(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Ac:n=this.InterpolantFactoryMethodDiscrete;break;case Pf:n=this.InterpolantFactoryMethodLinear;break;case Ef:n=this.InterpolantFactoryMethodSmooth;break;case O0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ac;case this.InterpolantFactoryMethodLinear:return Pf;case this.InterpolantFactoryMethodSmooth:return Ef;case this.InterpolantFactoryMethodBezier:return O0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;bf(this.settings)&&(OM(this.settings.inTangents,t),OM(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;bf(this.settings)&&(IM(this.settings.inTangents,t),IM(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&lC(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ef,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let v=0;v!==i;++v){let S=n[p+v];if(S!==n[u+v]||S!==n[d+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,bf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function OM(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function IM(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Pf;var qa=class extends Mi{constructor(t,n,i){super(t,n,i)}};qa.prototype.ValueTypeName="bool";qa.prototype.ValueBufferType=Array;qa.prototype.DefaultInterpolation=Ac;qa.prototype.InterpolantFactoryMethodLinear=void 0;qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Kf=class extends Mi{constructor(t,n,i,s){super(t,n,i,s)}};Kf.prototype.ValueTypeName="color";var Qf=class extends Mi{constructor(t,n,i,s){super(t,n,i,s)}};Qf.prototype.ValueTypeName="number";var jf=class extends Wa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)vs.slerpFlat(a,0,r,c-o,r,c,l);return a}},Wc=class extends Mi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new jf(this.times,this.values,this.getValueSize(),t)}};Wc.prototype.ValueTypeName="quaternion";Wc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Mi{constructor(t,n,i){super(t,n,i)}};Ya.prototype.ValueTypeName="string";Ya.prototype.ValueBufferType=Array;Ya.prototype.DefaultInterpolation=Ac;Ya.prototype.InterpolantFactoryMethodLinear=void 0;Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var $f=class extends Mi{constructor(t,n,i,s){super(t,n,i,s)}};$f.prototype.ValueTypeName="vector";var td=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],v=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},w1=new td,ed=class{constructor(t){this.manager=t!==void 0?t:w1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ed.DEFAULT_MATERIAL_NAME="__DEFAULT";var ol=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var U0=new He,PM=new k,BM=new k,qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;PM.setFromMatrixPosition(t.matrixWorld),n.position.copy(PM),BM.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(BM),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){U0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(U0,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===tl||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(U0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mf=new k,Tf=new vs,ps=new k,Yc=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mf,Tf,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mf,Tf,ps.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Mf,Tf,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mf,Tf,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ha=new k,zM=new re,FM=new re,Rn=class extends Yc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Nc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(f0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nc*2*Math.atan(Math.tan(f0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z)}getViewSize(t,n){return this.getViewBounds(t,zM,FM),n.subVectors(FM,zM)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(f0*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},F0=class extends qc{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=Nc*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||n.far;(i!==n.fov||s!==n.aspect||a!==n.far)&&(n.fov=i,n.aspect=s,n.far=a,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Zc=class extends ol{constructor(t,n,i=0,s=Math.PI/3,a=0,r=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new F0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(t).uuid),n.object.shadow=this.shadow.toJSON(),n}},H0=class extends qc{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},ll=class extends ol{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new H0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},nd=class extends Yc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Jc=class extends ol{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ko=-90,Qo=1,cl=class extends zn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ko,Qo,t,n);s.layers=this.layers,this.add(s);let a=new Rn(Ko,Qo,t,n);a.layers=this.layers,this.add(a);let r=new Rn(Ko,Qo,t,n);r.layers=this.layers,this.add(r);let o=new Rn(Ko,Qo,t,n);o.layers=this.layers,this.add(o);let l=new Rn(Ko,Qo,t,n);l.layers=this.layers,this.add(l);let c=new Rn(Ko,Qo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,u,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},id=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Kc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=IC.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function IC(){this._document.hidden===!1&&this.reset()}var gv="\\[\\]\\.:\\/",PC=new RegExp("["+gv+"]","g"),vv="[^"+gv+"]",BC="[^"+gv.replace("\\.","")+"]",zC=/((?:WC+[\/:])*)/.source.replace("WC",vv),FC=/(WCOD+)?/.source.replace("WCOD",BC),HC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vv),GC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vv),VC=new RegExp("^"+zC+FC+HC+GC+"$"),kC=["material","materials","bones","map"],G0=class{constructor(t,n,i){let s=i||Fe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Fe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(PC,"")}static parseTrackName(t){let n=VC.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);kC.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=G0;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $D=new Float32Array(1);var V0=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};function yv(e,t,n,i){let s=XC(i);switch(n){case rv:return e*t;case lv:return e*t/s.components*s.byteLength;case ud:return e*t/s.components*s.byteLength;case Ja:return e*t*2/s.components*s.byteLength;case hd:return e*t*2/s.components*s.byteLength;case ov:return e*t*3/s.components*s.byteLength;case Ki:return e*t*4/s.components*s.byteLength;case fd:return e*t*4/s.components*s.byteLength;case eu:case nu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case iu:case su:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pd:case gd:return Math.max(e,16)*Math.max(t,8)/4;case dd:case md:return Math.max(e,8)*Math.max(t,8)/2;case vd:case yd:case xd:case Sd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _d:case au:case bd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Md:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Td:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ed:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ad:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Cd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Rd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Nd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Dd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ld:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ud:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Od:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Id:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Pd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Bd:case zd:case Fd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Hd:case Gd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ru:case Vd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function XC(e){switch(e){case oi:case nv:return{byteLength:1,components:1};case dl:case iv:case Ji:return{byteLength:2,components:1};case ld:case cd:return{byteLength:2,components:4};case Yi:case od:case Zi:return{byteLength:4,components:1};case sv:case av:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function J1(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function qC(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){let v=p[u],S=p[d];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++u,p[u]=S)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){let S=p[d];e.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var YC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZC=`#ifdef USE_ALPHAHASH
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
#endif`,JC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$C=`#ifdef USE_AOMAP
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
#endif`,tR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eR=`#ifdef USE_BATCHING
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
#endif`,nR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rR=`#ifdef USE_IRIDESCENCE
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
#endif`,oR=`#ifdef USE_BUMPMAP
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
#endif`,lR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gR=`#define PI 3.141592653589793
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
} // validated`,vR=`vec3 transformedNormal = objectNormal;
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
#endif`,yR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_R=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bR="gl_FragColor = linearToOutputTexel( gl_FragColor );",MR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TR=`#ifdef USE_ENVMAP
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
#endif`,ER=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AR=`#ifdef USE_ENVMAP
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
#endif`,wR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CR=`#ifdef USE_ENVMAP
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
#endif`,RR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UR=`#ifdef USE_GRADIENTMAP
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
}`,OR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BR=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zR=`#ifdef USE_ENVMAP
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
#endif`,FR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kR=`PhysicalMaterial material;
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
#endif`,XR=`uniform sampler2D dfgLUT;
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
}`,WR=`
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
#endif`,qR=`#if defined( RE_IndirectDiffuse )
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
#endif`,YR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,JR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,KR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$R=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n3=`#if defined( USE_POINTS_UV )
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
#endif`,i3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r3=`#if defined( USE_MORPHCOLORS )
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
#endif`,o3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l3=`#ifdef USE_MORPHTARGETS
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
#endif`,c3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m3=`#ifdef USE_NORMALMAP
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
#endif`,g3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D3=`float getShadowMask() {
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
}`,L3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U3=`#ifdef USE_SKINNING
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
#endif`,O3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I3=`#ifdef USE_SKINNING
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
#endif`,P3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H3=`#ifdef USE_TRANSMISSION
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
#endif`,G3=`#ifdef USE_TRANSMISSION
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
#endif`,V3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y3=`uniform sampler2D t2D;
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
}`,Z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J3=`uniform float backgroundBlurriness;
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j3=`#include <common>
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
}`,$3=`#if DEPTH_PACKING == 3200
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
}`,t2=`#define DISTANCE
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
}`,e2=`#define DISTANCE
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,o2=`uniform vec3 diffuse;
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
}`,l2=`#define LAMBERT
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
}`,c2=`#define LAMBERT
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
}`,u2=`#define MATCAP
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
}`,h2=`#define MATCAP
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
}`,f2=`#define NORMAL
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
}`,d2=`#define NORMAL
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
}`,p2=`#define PHONG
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
}`,m2=`#define PHONG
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
}`,g2=`#define STANDARD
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
}`,v2=`#define STANDARD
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
}`,y2=`#define TOON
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
}`,_2=`#define TOON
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
}`,x2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,M2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,E2=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:YC,alphahash_pars_fragment:ZC,alphamap_fragment:JC,alphamap_pars_fragment:KC,alphatest_fragment:QC,alphatest_pars_fragment:jC,aomap_fragment:$C,aomap_pars_fragment:tR,batching_pars_vertex:eR,batching_vertex:nR,begin_vertex:iR,beginnormal_vertex:sR,bsdfs:aR,iridescence_fragment:rR,bumpmap_pars_fragment:oR,clipping_planes_fragment:lR,clipping_planes_pars_fragment:cR,clipping_planes_pars_vertex:uR,clipping_planes_vertex:hR,color_fragment:fR,color_pars_fragment:dR,color_pars_vertex:pR,color_vertex:mR,common:gR,defaultnormal_vertex:vR,displacementmap_pars_vertex:yR,displacementmap_vertex:_R,emissivemap_fragment:xR,emissivemap_pars_fragment:SR,colorspace_fragment:bR,colorspace_pars_fragment:MR,envmap_fragment:TR,envmap_common_pars_fragment:ER,envmap_pars_fragment:AR,envmap_pars_vertex:wR,envmap_physical_pars_fragment:zR,envmap_vertex:CR,fog_vertex:RR,fog_pars_vertex:NR,fog_fragment:DR,fog_pars_fragment:LR,gradientmap_pars_fragment:UR,lightmap_pars_fragment:OR,lights_lambert_fragment:IR,lights_lambert_pars_fragment:PR,lights_pars_begin:BR,lights_toon_fragment:FR,lights_toon_pars_fragment:HR,lights_phong_fragment:GR,lights_phong_pars_fragment:VR,lights_physical_fragment:kR,lights_physical_pars_fragment:XR,lights_fragment_begin:WR,lights_fragment_maps:qR,lights_fragment_end:YR,lightprobes_pars_fragment:ZR,logdepthbuf_fragment:JR,logdepthbuf_pars_fragment:KR,logdepthbuf_pars_vertex:QR,logdepthbuf_vertex:jR,map_fragment:$R,map_pars_fragment:t3,map_particle_fragment:e3,map_particle_pars_fragment:n3,metalnessmap_fragment:i3,metalnessmap_pars_fragment:s3,morphinstance_vertex:a3,morphcolor_vertex:r3,morphnormal_vertex:o3,morphtarget_pars_vertex:l3,morphtarget_vertex:c3,normal_fragment_begin:u3,normal_fragment_maps:h3,normal_pars_fragment:f3,normal_pars_vertex:d3,normal_vertex:p3,normalmap_pars_fragment:m3,clearcoat_normal_fragment_begin:g3,clearcoat_normal_fragment_maps:v3,clearcoat_pars_fragment:y3,iridescence_pars_fragment:_3,opaque_fragment:x3,packing:S3,premultiplied_alpha_fragment:b3,project_vertex:M3,dithering_fragment:T3,dithering_pars_fragment:E3,roughnessmap_fragment:A3,roughnessmap_pars_fragment:w3,shadowmap_pars_fragment:C3,shadowmap_pars_vertex:R3,shadowmap_vertex:N3,shadowmask_pars_fragment:D3,skinbase_vertex:L3,skinning_pars_vertex:U3,skinning_vertex:O3,skinnormal_vertex:I3,specularmap_fragment:P3,specularmap_pars_fragment:B3,tonemapping_fragment:z3,tonemapping_pars_fragment:F3,transmission_fragment:H3,transmission_pars_fragment:G3,uv_pars_fragment:V3,uv_pars_vertex:k3,uv_vertex:X3,worldpos_vertex:W3,background_vert:q3,background_frag:Y3,backgroundCube_vert:Z3,backgroundCube_frag:J3,cube_vert:K3,cube_frag:Q3,depth_vert:j3,depth_frag:$3,distance_vert:t2,distance_frag:e2,equirect_vert:n2,equirect_frag:i2,linedashed_vert:s2,linedashed_frag:a2,meshbasic_vert:r2,meshbasic_frag:o2,meshlambert_vert:l2,meshlambert_frag:c2,meshmatcap_vert:u2,meshmatcap_frag:h2,meshnormal_vert:f2,meshnormal_frag:d2,meshphong_vert:p2,meshphong_frag:m2,meshphysical_vert:g2,meshphysical_frag:v2,meshtoon_vert:y2,meshtoon_frag:_2,points_vert:x2,points_frag:S2,shadow_vert:b2,shadow_frag:M2,sprite_vert:T2,sprite_frag:E2},Tt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},bs={basic:{uniforms:Fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Fn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Fn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Fn([Tt.points,Tt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Fn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Fn([Tt.common,Tt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Fn([Tt.sprite,Tt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Fn([Tt.common,Tt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Fn([Tt.lights,Tt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};bs.physical={uniforms:Fn([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Xd={r:0,b:0,g:0},A2=new He,K1=new Gt;K1.set(-1,0,0,0,1,0,0,0,1);function w2(e,t,n,i,s,a){let r=new Zt(0),o=s===!0?0:1,l,c,f=null,p=0,u=null;function d(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){let _=m.backgroundBlurriness>0;x=t.get(x,_)}return x}function v(m){let x=!1,_=d(m);_===null?g(r,o):_&&_.isColor&&(g(_,1),x=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(m,x){let _=d(x);_&&_.isCubeTexture?(c===void 0&&(c=new xn(new Xa(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:zr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A2.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(K1),c.material.toneMapped=ae.getTransfer(_.colorSpace)!==_e,(f!==_||p!==_.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=_,p=_.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new xn(new kc(2,2),new ys({name:"BackgroundMaterial",uniforms:zr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:Za,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ae.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||p!==_.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=_,p=_.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,x){m.getRGB(Xd,mv(e)),n.buffers.color.setClear(Xd.r,Xd.g,Xd.b,x,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,x=1){r.set(m),o=x,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:v,addToRenderList:S,dispose:h}}function C2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(U,B,W,R,G){let Y=!1,X=p(U,R,W,B);a!==X&&(a=X,c(a.object)),Y=d(U,R,W,G),Y&&v(U,R,W,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,_(U,B,W,R),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function c(U){return e.bindVertexArray(U)}function f(U){return e.deleteVertexArray(U)}function p(U,B,W,R){let G=R.wireframe===!0,Y=i[B.id];Y===void 0&&(Y={},i[B.id]=Y);let X=U.isInstancedMesh===!0?U.id:0,lt=Y[X];lt===void 0&&(lt={},Y[X]=lt);let Z=lt[W.id];Z===void 0&&(Z={},lt[W.id]=Z);let st=Z[G];return st===void 0&&(st=u(l()),Z[G]=st),st}function u(U){let B=[],W=[],R=[];for(let G=0;G<n;G++)B[G]=0,W[G]=0,R[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:R,object:U,attributes:{},index:null}}function d(U,B,W,R){let G=a.attributes,Y=B.attributes,X=0,lt=W.getAttributes();for(let Z in lt)if(lt[Z].location>=0){let ot=G[Z],wt=Y[Z];if(wt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),ot===void 0||ot.attribute!==wt||wt&&ot.data!==wt.data)return!0;X++}return a.attributesNum!==X||a.index!==R}function v(U,B,W,R){let G={},Y=B.attributes,X=0,lt=W.getAttributes();for(let Z in lt)if(lt[Z].location>=0){let ot=Y[Z];ot===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let wt={};wt.attribute=ot,ot&&ot.data&&(wt.data=ot.data),G[Z]=wt,X++}a.attributes=G,a.attributesNum=X,a.index=R}function S(){let U=a.newAttributes;for(let B=0,W=U.length;B<W;B++)U[B]=0}function g(U){h(U,0)}function h(U,B){let W=a.newAttributes,R=a.enabledAttributes,G=a.attributeDivisors;W[U]=1,R[U]===0&&(e.enableVertexAttribArray(U),R[U]=1),G[U]!==B&&(e.vertexAttribDivisor(U,B),G[U]=B)}function m(){let U=a.newAttributes,B=a.enabledAttributes;for(let W=0,R=B.length;W<R;W++)B[W]!==U[W]&&(e.disableVertexAttribArray(W),B[W]=0)}function x(U,B,W,R,G,Y,X){X===!0?e.vertexAttribIPointer(U,B,W,G,Y):e.vertexAttribPointer(U,B,W,R,G,Y)}function _(U,B,W,R){S();let G=R.attributes,Y=W.getAttributes(),X=B.defaultAttributeValues;for(let lt in Y){let Z=Y[lt];if(Z.location>=0){let st=G[lt];if(st===void 0&&(lt==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),lt==="instanceColor"&&U.instanceColor&&(st=U.instanceColor)),st!==void 0){let ot=st.normalized,wt=st.itemSize,Pt=t.get(st);if(Pt===void 0)continue;let j=Pt.buffer,mt=Pt.type,Et=Pt.bytesPerElement,Q=mt===e.INT||mt===e.UNSIGNED_INT||st.gpuType===od;if(st.isInterleavedBufferAttribute){let ht=st.data,Lt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Ge=st.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let St=0;St<Z.locationSize;St++)h(Z.location+St,ht.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let St=0;St<Z.locationSize;St++)g(Z.location+St);e.bindBuffer(e.ARRAY_BUFFER,j);for(let St=0;St<Z.locationSize;St++)x(Z.location+St,wt/Z.locationSize,mt,ot,Lt*Et,(Ge+wt/Z.locationSize*St)*Et,Q)}else{if(st.isInstancedBufferAttribute){for(let ht=0;ht<Z.locationSize;ht++)h(Z.location+ht,st.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ht=0;ht<Z.locationSize;ht++)g(Z.location+ht);e.bindBuffer(e.ARRAY_BUFFER,j);for(let ht=0;ht<Z.locationSize;ht++)x(Z.location+ht,wt/Z.locationSize,mt,ot,wt*Et,wt/Z.locationSize*ht*Et,Q)}}else if(X!==void 0){let ot=X[lt];if(ot!==void 0)switch(ot.length){case 2:e.vertexAttrib2fv(Z.location,ot);break;case 3:e.vertexAttrib3fv(Z.location,ot);break;case 4:e.vertexAttrib4fv(Z.location,ot);break;default:e.vertexAttrib1fv(Z.location,ot)}}}}m()}function E(){I();for(let U in i){let B=i[U];for(let W in B){let R=B[W];for(let G in R){let Y=R[G];for(let X in Y)f(Y[X].object),delete Y[X];delete R[G]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let W in B){let R=B[W];for(let G in R){let Y=R[G];for(let X in Y)f(Y[X].object),delete Y[X];delete R[G]}}delete i[U.id]}function y(U){for(let B in i){let W=i[B];for(let R in W){let G=W[R];if(G[U.id]===void 0)continue;let Y=G[U.id];for(let X in Y)f(Y[X].object),delete Y[X];delete G[U.id]}}}function M(U){for(let B in i){let W=i[B],R=U.isInstancedMesh===!0?U.id:0,G=W[R];if(G!==void 0){for(let Y in G){let X=G[Y];for(let lt in X)f(X[lt].object),delete X[lt];delete G[Y]}delete W[R],Object.keys(W).length===0&&delete i[B]}}}function I(){w(),r=!0,a!==s&&(a=s,c(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function R2(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function N2(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){return!(y!==Ki&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==oi&&y!==Zi&&!M&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Bt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:_,maxSamples:E,samples:A}}function D2(e){let t=this,n=null,i=0,s=!1,a=!1,r=new qi,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=f(p,u,0)},this.setState=function(p,u,d){let v=p.clippingPlanes,S=p.clipIntersection,g=p.clipShadows,h=e.get(p);if(!s||v===null||v.length===0||a&&!g)a?f(null):c();else{let m=a?0:i,x=m*4,_=h.clippingState||null;l.value=_,_=f(v,u,x,d);for(let E=0;E!==x;++E)_[E]=n[E];h.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,u,d,v){let S=p!==null?p.length:0,g=null;if(S!==0){if(g=l.value,v!==!0||g===null){let h=d+S*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let x=0,_=d;x!==S;++x,_+=4)r.copy(p[x]).applyMatrix4(m,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var uu=class extends bi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xa(5,5,5),a=new ys({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Or});a.uniforms.tEquirect.value=n;let r=new xn(s,a),o=n.minFilter;return n.minFilter===js&&(n.minFilter=Yn),new cl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},C1=256,L2=3,U2=20,Q1=256,j1=16,O2=3,I2=new k,P2=new Zt,qd=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cl(1,10,null),this._boxMesh=new xn(new Xa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=I2}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(P2));let g=new cl(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=S,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(C1,M1(t))}_fromTexture(t,n){t.mapping===Pr||t.mapping===fl?this._setSize(t.image.length===0?C1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=R1(t,!1,!1),i=Math.log2(t)-L2;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=R1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Pr||t.mapping===fl?(this._cubemapMaterial===null&&(this._cubemapMaterial=D1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=N1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B2(),this._integrationMaterial=z2());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/j1);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-O2)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(Q1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=F2());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};function R1(e,t,n){return new uu(e,{minFilter:js,generateMipmaps:t,type:Ji,colorSpace:wc,depthBuffer:n})}function hu(e,t,n){return new ys({name:e,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:n,side:Jn,blending:Or,depthTest:!1,depthWrite:!1})}function B2(){return hu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q1}u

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
	`)}function z2(){return hu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:j1}},`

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
	`)}function F2(){return hu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U2}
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
	`)}function N1(){return hu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function D1(){return hu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H2(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){let d=u.mapping;if(d===sd||d===ad)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new uu(v.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===sd||d===ad,S=d===Pr||d===fl;if(v||S){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new qd(e)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let m=u.image;return v&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new qd(e)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===sd?u.mapping=Pr:d===ad&&(u.mapping=fl),u}function l(u){let d=0,v=6;for(let S=0;S<v;S++)u[S]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function G2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Ec("WebGLRenderer: "+i+" extension not supported."),s}}}function V2(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let S=a.get(v);S&&(t.remove(S),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function f(v){let S=v.attributes;for(let g in S)t.update(S[g],e.ARRAY_BUFFER)}function p(v){let S=v.index,g=v.attributes.position,h=0;if(g===void 0)return;let m=S!==null?S.array.length:g.array.length/3-1,x=g.count>=65535?Pc:Ic,_=new x(Math.ceil(m/3)*6,1),E=_.array;if(S!==null){let y=S.array;h=S.version;for(let M=0,I=0;M<m;M+=3){let w=y[M+0],U=y[M+1],B=y[M+2];E[I++]=w,E[I++]=U,E[I++]=U,E[I++]=B,E[I++]=B,E[I++]=w}}else{h=g.version;for(let y=0,M=0;y<m;y+=3){let I=y+0,w=y+1,U=y+2;E[M++]=I,E[M++]=w,E[M++]=w,E[M++]=U,E[M++]=U,E[M++]=I}}_.version=h;let A=a.get(v);A&&t.remove(A),a.set(v,_)}function u(v){let S=a.get(v);if(S){let g=v.index;g!==null&&S.version<g.version&&p(v)}else p(v);return a.get(v)}function d(){for(let v in s){let S=s[v].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function k2(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,a,p*r,d),n.update(u,i,d))}function f(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,d);let S=0;for(let g=0;g<d;g++)S+=u[g];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function X2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Ht("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function W2(e,t,n){let i=new WeakMap,s=new Xe;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let I=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],x=0;d===!0&&(x=1),v===!0&&(x=2),S===!0&&(x=3);let _=o.attributes.position.count*x,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*E*4*p),y=new Dc(A,_,E,p);y.type=Zi,y.needsUpdate=!0;let M=x*4;for(let w=0;w<p;w++){let U=g[w],B=h[w],W=m[w],R=_*E*4*w;for(let G=0;G<U.count;G++){let Y=G*M;d===!0&&(s.fromBufferAttribute(U,G),A[R+Y+0]=s.x,A[R+Y+1]=s.y,A[R+Y+2]=s.z,A[R+Y+3]=0),v===!0&&(s.fromBufferAttribute(B,G),A[R+Y+4]=s.x,A[R+Y+5]=s.y,A[R+Y+6]=s.z,A[R+Y+7]=0),S===!0&&(s.fromBufferAttribute(W,G),A[R+Y+8]=s.x,A[R+Y+9]=s.y,A[R+Y+10]=s.z,A[R+Y+11]=W.itemSize===4?s.w:1)}}u={count:p,texture:y,size:new re(_,E)},i.set(o,u),o.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function q2(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return u}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}var Y2={[J0]:"LINEAR_TONE_MAPPING",[K0]:"REINHARD_TONE_MAPPING",[Q0]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[$0]:"AGX_TONE_MAPPING",[tv]:"NEUTRAL_TONE_MAPPING",[j0]:"CUSTOM_TONE_MAPPING"};function Z2(e,t,n,i,s,a){let r=new bi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ri;f.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new tn([0,2,0,0,2,0],2));let p=new kf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xn(f,p),d=new nd(-1,1,1,-1,0,1),v=null,S=null,g=!1,h,m=null,x=[],_=!1;this.setSize=function(E,A){r.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let y=0;y<x.length;y++){let M=x[y];M.setSize&&M.setSize(E,A)}},this.setEffects=function(E){x=E,_=x.length>0&&x[0].isRenderPass===!0;let A=r.width,y=r.height;x.length>0&&o===null&&(o=new bi(A,y,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),l=new bi(A,y,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&x.some(I=>I.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&c===null&&(c=new Qs(A,y),a===!0&&(c.format=$s,c.type=Br)),r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let I=0;I<x.length;I++){let w=x[I];w.setSize&&w.setSize(A,y),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===xs&&x.length===0)return!1;if(m=A,A!==null){let y=A.width,M=A.height;(r.width!==y||r.height!==M)&&this.setSize(y,M)}return _===!1&&E.setRenderTarget(r),h=E.toneMapping,E.toneMapping=xs,!0},this.hasRenderPass=function(){return _},this.end=function(E,A){E.toneMapping=h,g=!0;let y=r,M=o;for(let I=0;I<x.length;I++){let w=x[I];w.enabled!==!1&&(w.render(E,M,y,A),w.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(v!==E.outputColorSpace||S!==E.toneMapping){v=E.outputColorSpace,S=E.toneMapping,p.defines={},ae.getTransfer(v)===_e&&(p.defines.SRGB_TRANSFER="");let I=Y2[S];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(m),E.render(u,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var $1=new Zn,tT=new Qs(1,1),eT=new Gc(1),nT=new Dc,iT=new Ff,sT=new Fc,L1=[],U1=[],O1=new Float32Array(16),I1=new Float32Array(9),P1=new Float32Array(4);function ml(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=L1[s];if(a===void 0&&(a=new Float32Array(s),L1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function un(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function hn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Zd(e,t){let n=U1[t];n===void 0&&(n=new Int32Array(t),U1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function J2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function K2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2fv(this.addr,t),hn(n,t)}}function Q2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;e.uniform3fv(this.addr,t),hn(n,t)}}function j2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4fv(this.addr,t),hn(n,t)}}function $2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;P1.set(i),e.uniformMatrix2fv(this.addr,!1,P1),hn(n,i)}}function tN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;I1.set(i),e.uniformMatrix3fv(this.addr,!1,I1),hn(n,i)}}function eN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;O1.set(i),e.uniformMatrix4fv(this.addr,!1,O1),hn(n,i)}}function nN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function iN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2iv(this.addr,t),hn(n,t)}}function sN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3iv(this.addr,t),hn(n,t)}}function aN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4iv(this.addr,t),hn(n,t)}}function rN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function oN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2uiv(this.addr,t),hn(n,t)}}function lN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3uiv(this.addr,t),hn(n,t)}}function cN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4uiv(this.addr,t),hn(n,t)}}function Jd(e){return e.version===0&&(e.compareFunction=hv,e.needsUpdate=!0),e}function uN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Jd(tT):a=$1,n.setTexture2D(t||a,s)}function hN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||iT,s)}function fN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Jd(eT):a=sT,n.setTextureCube(t||a,s)}function dN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||nT,s)}function pN(e){switch(e){case 5126:return J2;case 35664:return K2;case 35665:return Q2;case 35666:return j2;case 35674:return $2;case 35675:return tN;case 35676:return eN;case 5124:case 35670:return nN;case 35667:case 35671:return iN;case 35668:case 35672:return sN;case 35669:case 35673:return aN;case 5125:return rN;case 36294:return oN;case 36295:return lN;case 36296:return cN;case 35678:case 36198:case 36298:case 36306:case 35682:return uN;case 35679:case 36299:case 36307:return hN;case 35680:case 36300:case 36308:case 36293:return fN;case 36289:case 36303:case 36311:case 36292:return dN}}function mN(e,t){e.uniform1fv(this.addr,t)}function gN(e,t){let n=ml(t,this.size,2);e.uniform2fv(this.addr,n)}function vN(e,t){let n=ml(t,this.size,3);e.uniform3fv(this.addr,n)}function yN(e,t){let n=ml(t,this.size,4);e.uniform4fv(this.addr,n)}function _N(e,t){let n=ml(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xN(e,t){let n=ml(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function SN(e,t){let n=ml(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bN(e,t){e.uniform1iv(this.addr,t)}function MN(e,t){e.uniform2iv(this.addr,t)}function TN(e,t){e.uniform3iv(this.addr,t)}function EN(e,t){e.uniform4iv(this.addr,t)}function AN(e,t){e.uniform1uiv(this.addr,t)}function wN(e,t){e.uniform2uiv(this.addr,t)}function CN(e,t){e.uniform3uiv(this.addr,t)}function RN(e,t){e.uniform4uiv(this.addr,t)}function NN(e,t,n){let i=this.cache,s=t.length,a=Zd(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=Jd(tT):r=$1;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function DN(e,t,n){let i=this.cache,s=t.length,a=Zd(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||iT,a[r])}function LN(e,t,n){let i=this.cache,s=t.length,a=Zd(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Jd(eT):r=sT;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function UN(e,t,n){let i=this.cache,s=t.length,a=Zd(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||nT,a[r])}function ON(e){switch(e){case 5126:return mN;case 35664:return gN;case 35665:return vN;case 35666:return yN;case 35674:return _N;case 35675:return xN;case 35676:return SN;case 5124:case 35670:return bN;case 35667:case 35671:return MN;case 35668:case 35672:return TN;case 35669:case 35673:return EN;case 5125:return AN;case 36294:return wN;case 36295:return CN;case 36296:return RN;case 35678:case 36198:case 36298:case 36306:case 35682:return NN;case 35679:case 36299:case 36307:return DN;case 35680:case 36300:case 36308:case 36293:return LN;case 36289:case 36303:case 36311:case 36292:return UN}}var Sv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=pN(n.type)}},bv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ON(n.type)}},Mv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},_v=/(\w+)(\])?(\[|\.)?/g;function B1(e,t){e.seq.push(t),e.map[t.id]=t}function IN(e,t,n){let i=e.name,s=i.length;for(_v.lastIndex=0;;){let a=_v.exec(i),r=_v.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){B1(n,c===void 0?new Sv(o,e,t):new bv(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new Mv(o),B1(n,p)),n=p}}}var pl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);IN(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function z1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var PN=37297,BN=0;function zN(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var F1=new Gt;function FN(e){ae._getMatrix(F1,ae.workingColorSpace,e);let t=`mat3( ${F1.elements.map(n=>n.toFixed(4))} )`;switch(ae.getTransfer(e)){case Cc:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function H1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+zN(e.getShaderSource(t),o)}else return a}function HN(e,t){let n=FN(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GN={[J0]:"Linear",[K0]:"Reinhard",[Q0]:"Cineon",[$c]:"ACESFilmic",[$0]:"AgX",[tv]:"Neutral",[j0]:"Custom"};function VN(e,t){let n=GN[t];return n===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Wd=new k;function kN(){ae.getLuminanceCoefficients(Wd);let e=Wd.x.toFixed(4),t=Wd.y.toFixed(4),n=Wd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XN(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cu).join(`
`)}function WN(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function qN(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function cu(e){return e!==""}function G1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function V1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var YN=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tv(e){return e.replace(YN,ZN)}function ZN(e,t){let n=Qt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tv(n)}var JN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k1(e){return e.replace(JN,KN)}function KN(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function X1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var QN={[Qc]:"SHADOWMAP_TYPE_PCF",[ul]:"SHADOWMAP_TYPE_VSM"};function jN(e){return QN[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $N={[fl]:"ENVMAP_MODE_REFRACTION"};function tD(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":$N[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eD={[Z0]:"ENVMAP_BLENDING_MULTIPLY",[o1]:"ENVMAP_BLENDING_MIX",[l1]:"ENVMAP_BLENDING_ADD"};function nD(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":eD[e.combine]||"ENVMAP_BLENDING_NONE"}function iD(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=jN(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=tD(n),p=nD(n),u=XN(n),d=WN(a),v=s.createProgram(),S,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(cu).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(cu).join(`
`),g.length>0&&(g+=`
`)):(S=[X1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cu).join(`
`),g=[X1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xs?"#define TONE_MAPPING":"",n.toneMapping!==xs?Qt.tonemapping_pars_fragment:"",n.toneMapping!==xs?VN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,HN("linearToOutputTexel",n.outputColorSpace),kN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(cu).join(`
`)),r=Tv(r),r=G1(r,n),r=V1(r,n),o=Tv(o),o=G1(o,n),o=V1(o,n),r=k1(r),o=k1(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===fv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===fv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=h+S+r,x=h+g+o,_=z1(s,s.VERTEX_SHADER,m),E=z1(s,s.FRAGMENT_SHADER,x);s.attachShader(v,_),s.attachShader(v,E),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(w){if(e.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(_)||"",W=s.getShaderInfoLog(E)||"",R=U.trim(),G=B.trim(),Y=W.trim(),X=!0,lt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,_,E);else{let Z=H1(s,_,"vertex"),st=H1(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+Z+`
`+st)}else R!==""?Bt("WebGLProgram: Program Info Log:",R):(G===""||Y==="")&&(lt=!1);lt&&(w.diagnostics={runnable:X,programLog:R,vertexShader:{log:G,prefix:S},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(_),s.deleteShader(E),y=new pl(s,v),M=qN(s,v)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,PN)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=BN++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=E,this}var sD=0,Ev=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Av(t),n.set(t,i)),i}},Av=class{constructor(t){this.id=sD++,this.code=t,this.usedTimes=0}};function aD(e){return e===Ja||e===au||e===ru}function rD(e,t,n,i,s,a){let r=new Lc,o=new Ev,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,M,I,w,U,B){let W=w.fog,R=U.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=t.get(y.envMap||G,Y),lt=u[y.type],Z=i.precision;y.precision!==null&&(Z=i.getMaxPrecision(y.precision),Z!==y.precision&&Bt("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));let st=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ot=st!==void 0?st.length:0,wt=0;R.morphAttributes.position!==void 0&&(wt=1),R.morphAttributes.normal!==void 0&&(wt=2),R.morphAttributes.color!==void 0&&(wt=3);let Pt,j,mt,Et;if(lt){let Mt=bs[lt];Pt=Mt.vertexShader,j=Mt.fragmentShader}else{Pt=y.vertexShader,j=y.fragmentShader;let Mt=o.getVertexShaderStage(y),Se=o.getFragmentShaderStage(y);o.update(y,Mt,Se),mt=Mt.id,Et=Se.id}let Q=e.getRenderTarget(),ht=e.state.buffers.depth.getReversed(),Lt=U.isInstancedMesh===!0,Ge=U.isBatchedMesh===!0,St=!!y.map,ue=!!y.matcap,oe=!!X,Kt=oe&&X.isPMREMTexture===!0,ze=!!y.aoMap,we=!!y.lightMap,ve=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,_t=!!y.displacementMap,Vt=!!y.emissiveMap,le=!!y.metalnessMap,Nn=!!y.roughnessMap,Qn=y.anisotropy>0,P=y.clearcoat>0,jn=y.diffuseRoughness>0,Le=y.dispersion>0,Ce=y.retroreflectivity>0,bt=y.iridescence>0,je=y.sheen>0,Ot=y.transmission>0,Ft=Qn&&!!y.anisotropyMap,C=P&&!!y.clearcoatMap,b=P&&!!y.clearcoatNormalMap,F=P&&!!y.clearcoatRoughnessMap,ct=jn&&!!y.diffuseRoughnessMap,et=bt&&!!y.iridescenceMap,pt=bt&&!!y.iridescenceThicknessMap,gt=je&&!!y.sheenColorMap,J=je&&!!y.sheenRoughnessMap,$=!!y.specularMap,dt=!!y.specularColorMap,D=!!y.specularIntensityMap,tt=Ot&&!!y.transmissionMap,K=Ot&&!!y.thicknessMap,N=!!y.gradientMap,z=!!y.alphaMap,at=y.alphaTest>0,vt=!!y.alphaHash,It=!!y.extensions,ut=xs;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ut=e.toneMapping);let Ut=Kt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,qt={shaderID:lt,shaderType:y.type,shaderName:y.name,vertexShader:Pt,fragmentShader:j,defines:y.defines,customVertexShaderID:mt,customFragmentShaderID:Et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:Ge,batchingColor:Ge&&U._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&U.instanceColor!==null,instancingMorph:Lt&&U.morphTexture!==null,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:St,matcap:ue,envMap:oe,envMapMode:oe&&X.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Ut.length-1:null,envMapSize:Kt?Ut[0].width:null,aoMap:ze,lightMap:we,bumpMap:ve,normalMap:xe,displacementMap:_t,emissiveMap:Vt,normalMapObjectSpace:xe&&y.normalMapType===h1,normalMapTangentSpace:xe&&y.normalMapType===kd,packedNormalMap:xe&&y.normalMapType===kd&&aD(y.normalMap.format),metalnessMap:le,roughnessMap:Nn,anisotropy:Qn,anisotropyMap:Ft,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:F,diffuseRoughness:jn,diffuseRoughnessMap:ct,dispersion:Le,retroreflection:Ce,iridescence:bt,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:je,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:$,specularColorMap:dt,specularIntensityMap:D,transmission:Ot,transmissionMap:tt,thicknessMap:K,gradientMap:N,opaque:y.transparent===!1&&y.blending===hl&&y.alphaToCoverage===!1,alphaMap:z,alphaTest:at,alphaHash:vt,combine:y.combine,mapUv:St&&d(y.map.channel),aoMapUv:ze&&d(y.aoMap.channel),lightMapUv:we&&d(y.lightMap.channel),bumpMapUv:ve&&d(y.bumpMap.channel),normalMapUv:xe&&d(y.normalMap.channel),displacementMapUv:_t&&d(y.displacementMap.channel),emissiveMapUv:Vt&&d(y.emissiveMap.channel),metalnessMapUv:le&&d(y.metalnessMap.channel),roughnessMapUv:Nn&&d(y.roughnessMap.channel),anisotropyMapUv:Ft&&d(y.anisotropyMap.channel),clearcoatMapUv:C&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(y.sheenRoughnessMap.channel),specularMapUv:$&&d(y.specularMap.channel),specularColorMapUv:dt&&d(y.specularColorMap.channel),specularIntensityMapUv:D&&d(y.specularIntensityMap.channel),transmissionMapUv:tt&&d(y.transmissionMap.channel),thicknessMapUv:K&&d(y.thicknessMap.channel),alphaMapUv:z&&d(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(xe||Qn),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!R.attributes.uv&&(St||z),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ht,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:St&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:Vt&&y.emissiveMap.isVideoTexture===!0&&ae.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_s,flipSided:y.side===Jn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:It&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&y.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function S(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(M,y),h(M,y),M.push(e.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function h(y,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function m(y){let M=u[y.type],I;if(M){let w=bs[M];I=E1.clone(w.uniforms)}else I=y.uniforms;return I}function x(y,M){let I=f.get(M);return I!==void 0?++I.usedTimes:(I=new iD(e,M,y,s),c.push(I),f.set(M,I)),I}function _(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:m,acquireProgram:x,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:A}}function oD(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function lD(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function W1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function q1(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,S,g,h){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:v,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:h},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=v,m.materialVariant=r(u),m.groupOrder=S,m.renderOrder=u.renderOrder,m.z=g,m.group=h),t++,m}function l(u,d,v,S,g,h,m){m.reversedDepth===!0&&(g=-g);let x=o(u,d,v,S,g,h);v.transmission>0?i.push(x):v.transparent===!0?s.push(x):n.push(x)}function c(u,d,v,S,g,h){let m=o(u,d,v,S,g,h);v.transmission>0?i.unshift(m):v.transparent===!0?s.unshift(m):n.unshift(m)}function f(u,d){n.length>1&&n.sort(u||lD),i.length>1&&i.sort(d||W1),s.length>1&&s.sort(d||W1)}function p(){for(let u=t,d=e.length;u<d;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function cD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new q1,e.set(i,[r])):s>=a.length?(r=new q1,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function uD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new Zt};break;case"SpotLight":n={position:new k,direction:new k,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":n={color:new Zt,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=n,n}}}function hD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var fD=0;function dD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function pD(e){let t=new uD,n=hD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,a=new He,r=new He;function o(c){let f=0,p=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let d=0,v=0,S=0,g=0,h=0,m=0,x=0,_=0,E=0,A=0,y=0,M=0,I=0,w=0;c.sort(dD);for(let B=0,W=c.length;B<W;B++){let R=c[B],G=R.color,Y=R.intensity,X=R.distance,lt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ja?lt=R.shadow.map.texture:lt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=G.r*Y,p+=G.g*Y,u+=G.b*Y;else if(R.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(R.sh.coefficients[Z],Y);w++}else if(R.isSunLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let st=R.shadow,ot=n.get(R);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[v]=ot,i.sunShadowMap[v]=lt;let wt=st.getViewportCount();for(let Pt=0;Pt<wt;Pt++)i.sunShadowMatrix[S+Pt]=st.getMatrix(Pt),i.sunShadowCascade[S+Pt]=st._cascadeData[Pt];S+=wt,v++}i.sun[d]=Z,d++}else if(R.isDirectionalLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let st=R.shadow,ot=n.get(R);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,i.directionalShadow[g]=ot,i.directionalShadowMap[g]=lt,i.directionalShadowMatrix[g]=R.shadow.matrix,E++}i.directional[g]=Z,g++}else if(R.isSpotLight){let Z=t.get(R);Z.position.setFromMatrixPosition(R.matrixWorld),Z.color.copy(G).multiplyScalar(Y),Z.distance=X,Z.coneCos=Math.cos(R.angle),Z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Z.decay=R.decay,i.spot[m]=Z;let st=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,st.updateMatrices(R),R.castShadow&&I++),i.spotLightMatrix[m]=st.matrix,R.castShadow){let ot=n.get(R);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,i.spotShadow[m]=ot,i.spotShadowMap[m]=lt,y++}m++}else if(R.isRectAreaLight){let Z=t.get(R);Z.color.copy(G).multiplyScalar(Y),Z.halfWidth.set(R.width*.5,0,0),Z.halfHeight.set(0,R.height*.5,0),i.rectArea[x]=Z,x++}else if(R.isPointLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),Z.distance=R.distance,Z.decay=R.decay,R.castShadow){let st=R.shadow,ot=n.get(R);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,ot.shadowCameraNear=st.camera.near,ot.shadowCameraFar=st.camera.far,i.pointShadow[h]=ot,i.pointShadowMap[h]=lt,i.pointShadowMatrix[h]=R.shadow.matrix,A++}i.point[h]=Z,h++}else if(R.isHemisphereLight){let Z=t.get(R);Z.skyColor.copy(R.color).multiplyScalar(Y),Z.groundColor.copy(R.groundColor).multiplyScalar(Y),i.hemi[_]=Z,_++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let U=i.hash;(U.sunLength!==d||U.directionalLength!==g||U.pointLength!==h||U.spotLength!==m||U.rectAreaLength!==x||U.hemiLength!==_||U.numSunShadows!==v||U.numDirectionalShadows!==E||U.numPointShadows!==A||U.numSpotShadows!==y||U.numSpotMaps!==M||U.numLightProbes!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=x,i.point.length=h,i.hemi.length=_,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=w,U.sunLength=d,U.directionalLength=g,U.pointLength=h,U.spotLength=m,U.rectAreaLength=x,U.hemiLength=_,U.numSunShadows=v,U.numDirectionalShadows=E,U.numPointShadows=A,U.numSpotShadows=y,U.numSpotMaps=M,U.numLightProbes=w,i.version=fD++)}function l(c,f){let p=0,u=0,d=0,v=0,S=0,g=0,h=f.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let _=c[m];if(_.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(h),p++}else if(_.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),u++}else if(_.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),v++}else if(_.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(h),r.identity(),a.copy(_.matrixWorld),a.premultiply(h),r.extractRotation(a),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),S++}else if(_.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(h),d++}else if(_.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function Y1(e){let t=new pD(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function mD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new Y1(e),t.set(s,[o])):a>=r.length?(o=new Y1(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var gD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vD=`uniform sampler2D shadow_pass;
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
}`,yD=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],_D=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Z1=new He,lu=new k,xv=new k;function xD(e,t,n){let i=new ka,s=new re,a=new re,r=new Xe,o=new Xf,l=new Wf,c={},f=n.maxTextureSize,p={[Za]:Jn,[Jn]:Za,[_s]:_s},u=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:gD,fragmentShader:vD}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new ri;v.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new xn(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let h=this.type;this.render=function(A,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===VM&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qc);let I=e.getRenderTarget(),w=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),B=e.state;B.setBlending(Or),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=h!==this.type;W&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(G=>G.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,G=A.length;R<G;R++){let Y=A[R],X=Y.shadow;if(X===void 0){Bt("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let lt=X.getFrameExtents();s.multiply(lt),a.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/lt.x),s.x=a.x*lt.x,X.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/lt.y),s.y=a.y*lt.y,X.mapSize.y=a.y));let Z=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||W===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ul){if(Y.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new bi(s.x,s.y,{format:Ja,type:Ji,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new Qs(s.x,s.y,Zi),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=Zs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=_n,X.map.depthTexture.magFilter=_n}else Y.isPointLight?(X.map=new uu(s.x),X.map.depthTexture=new Gc(s.x,Yi)):(X.map=new bi(s.x,s.y),X.map.depthTexture=new Qs(s.x,s.y,Yi)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=Zs,this.type===Qc?(X.map.depthTexture.compareFunction=Z?uv:cv,X.map.depthTexture.minFilter=Yn,X.map.depthTexture.magFilter=Yn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=_n,X.map.depthTexture.magFilter=_n);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let st=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,M);let ot=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let wt=0;wt<st;wt++){let Pt=X.getCamera(wt);if(Y.isPointLight){let j=X.camera,mt=X.matrix,Et=Y.distance||j.far;Et!==j.far&&(j.far=Et,j.updateProjectionMatrix()),lu.setFromMatrixPosition(Y.matrixWorld),j.position.copy(lu),xv.copy(j.position),xv.add(yD[wt]),j.up.copy(_D[wt]),j.lookAt(xv),j.updateMatrixWorld(),mt.makeTranslation(-lu.x,-lu.y,-lu.z),Z1.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Z1,j.coordinateSystem,j.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,wt),e.clear();else{wt===0&&(e.setRenderTarget(X.map),e.clear());let j=X.getViewport(wt);r.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),B.viewport(r)}i=X.getFrustum(wt),_(y,M,Pt,Y,ot,this.type)}X.isPointLightShadow!==!0&&this.type===ul&&m(X,M),X.needsUpdate=!1}h=this.type,g.needsUpdate=!1,e.setRenderTarget(I,w,U)};function m(A,y){let M=t.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new bi(s.x,s.y,{format:Ja,type:Ji}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(y,null,M,u,S,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(y,null,M,d,S,null)}function x(A,y,M,I){let w=null,U=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)w=U;else if(w=M.isPointLight===!0?l:o,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=w.uuid,W=y.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let G=R[W];G===void 0&&(G=w.clone(),R[W]=G,y.addEventListener("dispose",E)),w=G}if(w.visible=y.visible,w.wireframe=y.wireframe,I===ul?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:p[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let B=e.properties.get(w);B.light=M}return w}function _(A,y,M,I,w,U){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===ul)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let R=t.update(A),G=A.material;if(Array.isArray(G)){let Y=R.groups;for(let X=0,lt=Y.length;X<lt;X++){let Z=Y[X],st=G[Z.materialIndex];if(st&&st.visible){let ot=x(A,st,I,U);A.onBeforeShadow(e,A,y,M,R,ot,Z),e.renderBufferDirect(M,null,R,ot,A,Z),A.onAfterShadow(e,A,y,M,R,ot,Z)}}}else if(G.visible){let Y=x(A,G,I,U);A.onBeforeShadow(e,A,y,M,R,Y,null),e.renderBufferDirect(M,null,R,Y,A,null),A.onAfterShadow(e,A,y,M,R,Y,null)}}let W=A.children;for(let R=0,G=W.length;R<G;R++)_(W[R],y,M,I,w,U)}function E(A){A.target.removeEventListener("dispose",E);for(let M in c){let I=c[M],w=A.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function SD(e,t){function n(){let D=!1,tt=new Xe,K=null,N=new Xe(0,0,0,0);return{setMask:function(z){K!==z&&!D&&(e.colorMask(z,z,z,z),K=z)},setLocked:function(z){D=z},setClear:function(z,at,vt,It,ut){ut===!0&&(z*=It,at*=It,vt*=It),tt.set(z,at,vt,It),N.equals(tt)===!1&&(e.clearColor(z,at,vt,It),N.copy(tt))},reset:function(){D=!1,K=null,N.set(-1,0,0,0)}}}function i(){let D=!1,tt=!1,K=null,N=null,z=null;return{setReversed:function(at){if(tt!==at){let vt=t.get("EXT_clip_control");at?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),tt=at;let It=z;z=null,this.setClear(It)}},getReversed:function(){return tt},setTest:function(at){at?ht(e.DEPTH_TEST):Lt(e.DEPTH_TEST)},setMask:function(at){K!==at&&!D&&(e.depthMask(at),K=at)},setFunc:function(at){if(tt&&(at=b1[at]),N!==at){switch(at){case wf:e.depthFunc(e.NEVER);break;case Cf:e.depthFunc(e.ALWAYS);break;case Rf:e.depthFunc(e.LESS);break;case $o:e.depthFunc(e.LEQUAL);break;case Nf:e.depthFunc(e.EQUAL);break;case Df:e.depthFunc(e.GEQUAL);break;case Lf:e.depthFunc(e.GREATER);break;case Uf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}N=at}},setLocked:function(at){D=at},setClear:function(at){z!==at&&(z=at,tt&&(at=1-at),e.clearDepth(at))},reset:function(){D=!1,K=null,N=null,z=null,tt=!1}}}function s(){let D=!1,tt=null,K=null,N=null,z=null,at=null,vt=null,It=null,ut=null;return{setTest:function(Ut){D||(Ut?ht(e.STENCIL_TEST):Lt(e.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!D&&(e.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,qt,Mt){(K!==Ut||N!==qt||z!==Mt)&&(e.stencilFunc(Ut,qt,Mt),K=Ut,N=qt,z=Mt)},setOp:function(Ut,qt,Mt){(at!==Ut||vt!==qt||It!==Mt)&&(e.stencilOp(Ut,qt,Mt),at=Ut,vt=qt,It=Mt)},setLocked:function(Ut){D=Ut},setClear:function(Ut){ut!==Ut&&(e.clearStencil(Ut),ut=Ut)},reset:function(){D=!1,tt=null,K=null,N=null,z=null,at=null,vt=null,It=null,ut=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},u={},d=new WeakMap,v=[],S=null,g=!1,h=null,m=null,x=null,_=null,E=null,A=null,y=null,M=new Zt(0,0,0),I=0,w=!1,U=null,B=null,W=null,R=null,G=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,lt=0,Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=lt>=1):Z.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=lt>=2);let st=null,ot={},wt=e.getParameter(e.SCISSOR_BOX),Pt=e.getParameter(e.VIEWPORT),j=new Xe().fromArray(wt),mt=new Xe().fromArray(Pt);function Et(D,tt,K,N){let z=new Uint8Array(4),at=e.createTexture();e.bindTexture(D,at),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let vt=0;vt<K;vt++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(tt,0,e.RGBA,1,1,N,0,e.RGBA,e.UNSIGNED_BYTE,z):e.texImage2D(tt+vt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,z);return at}let Q={};Q[e.TEXTURE_2D]=Et(e.TEXTURE_2D,e.TEXTURE_2D,1),Q[e.TEXTURE_CUBE_MAP]=Et(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[e.TEXTURE_2D_ARRAY]=Et(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Q[e.TEXTURE_3D]=Et(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ht(e.DEPTH_TEST),r.setFunc($o),ve(!1),xe(k0),ht(e.CULL_FACE),ze(Or);function ht(D){f[D]!==!0&&(e.enable(D),f[D]=!0)}function Lt(D){f[D]!==!1&&(e.disable(D),f[D]=!1)}function Ge(D,tt){return u[D]!==tt?(e.bindFramebuffer(D,tt),u[D]=tt,D===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=tt),D===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=tt),!0):!1}function St(D,tt){let K=v,N=!1;if(D){K=d.get(tt),K===void 0&&(K=[],d.set(tt,K));let z=D.textures;if(K.length!==z.length||K[0]!==e.COLOR_ATTACHMENT0){for(let at=0,vt=z.length;at<vt;at++)K[at]=e.COLOR_ATTACHMENT0+at;K.length=z.length,N=!0}}else K[0]!==e.BACK&&(K[0]=e.BACK,N=!0);N&&e.drawBuffers(K)}function ue(D){return S!==D?(e.useProgram(D),S=D,!0):!1}let oe={[Ir]:e.FUNC_ADD,[XM]:e.FUNC_SUBTRACT,[WM]:e.FUNC_REVERSE_SUBTRACT};oe[qM]=e.MIN,oe[YM]=e.MAX;let Kt={[ZM]:e.ZERO,[JM]:e.ONE,[KM]:e.SRC_COLOR,[q0]:e.SRC_ALPHA,[n1]:e.SRC_ALPHA_SATURATE,[t1]:e.DST_COLOR,[jM]:e.DST_ALPHA,[QM]:e.ONE_MINUS_SRC_COLOR,[Y0]:e.ONE_MINUS_SRC_ALPHA,[e1]:e.ONE_MINUS_DST_COLOR,[$M]:e.ONE_MINUS_DST_ALPHA,[i1]:e.CONSTANT_COLOR,[s1]:e.ONE_MINUS_CONSTANT_COLOR,[a1]:e.CONSTANT_ALPHA,[r1]:e.ONE_MINUS_CONSTANT_ALPHA};function ze(D,tt,K,N,z,at,vt,It,ut,Ut){if(D===Or){g===!0&&(Lt(e.BLEND),g=!1);return}if(g===!1&&(ht(e.BLEND),g=!0),D!==kM){if(D!==h||Ut!==w){if((m!==Ir||E!==Ir)&&(e.blendEquation(e.FUNC_ADD),m=Ir,E=Ir),Ut)switch(D){case hl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case jc:e.blendFunc(e.ONE,e.ONE);break;case X0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case W0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ht("WebGLState: Invalid blending: ",D);break}else switch(D){case hl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case jc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case X0:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case W0:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",D);break}x=null,_=null,A=null,y=null,M.set(0,0,0),I=0,h=D,w=Ut}return}z=z||tt,at=at||K,vt=vt||N,(tt!==m||z!==E)&&(e.blendEquationSeparate(oe[tt],oe[z]),m=tt,E=z),(K!==x||N!==_||at!==A||vt!==y)&&(e.blendFuncSeparate(Kt[K],Kt[N],Kt[at],Kt[vt]),x=K,_=N,A=at,y=vt),(It.equals(M)===!1||ut!==I)&&(e.blendColor(It.r,It.g,It.b,ut),M.copy(It),I=ut),h=D,w=!1}function we(D,tt){D.side===_s?Lt(e.CULL_FACE):ht(e.CULL_FACE);let K=D.side===Jn;tt&&(K=!K),ve(K),D.blending===hl&&D.transparent===!1?ze(Or):ze(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let N=D.stencilWrite;o.setTest(N),N&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ht(e.SAMPLE_ALPHA_TO_COVERAGE):Lt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(D){U!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),U=D)}function xe(D){D!==HM?(ht(e.CULL_FACE),D!==B&&(D===k0?e.cullFace(e.BACK):D===GM?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Lt(e.CULL_FACE),B=D}function _t(D){D!==W&&(X&&e.lineWidth(D),W=D)}function Vt(D,tt,K){D?(ht(e.POLYGON_OFFSET_FILL),(R!==tt||G!==K)&&(R=tt,G=K,r.getReversed()&&(tt=-tt,K=-K),e.polygonOffset(tt,K))):Lt(e.POLYGON_OFFSET_FILL)}function le(D){D?ht(e.SCISSOR_TEST):Lt(e.SCISSOR_TEST)}function Nn(D){D===void 0&&(D=e.TEXTURE0+Y-1),st!==D&&(e.activeTexture(D),st=D)}function Qn(D,tt,K){K===void 0&&(st===null?K=e.TEXTURE0+Y-1:K=st);let N=ot[K];N===void 0&&(N={type:void 0,texture:void 0},ot[K]=N),(N.type!==D||N.texture!==tt)&&(st!==K&&(e.activeTexture(K),st=K),e.bindTexture(D,tt||Q[D]),N.type=D,N.texture=tt)}function P(){let D=ot[st];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function jn(){try{e.compressedTexImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function Le(){try{e.compressedTexImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function bt(){try{e.texSubImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function Ot(){try{e.compressedTexSubImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function Ft(){try{e.texStorage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function C(){try{e.texStorage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function b(){try{e.texImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function F(){try{e.texImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function ct(D){return p[D]!==void 0?p[D]:e.getParameter(D)}function et(D,tt){p[D]!==tt&&(e.pixelStorei(D,tt),p[D]=tt)}function pt(D){j.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function gt(D){mt.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function J(D,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let N=K.get(D);N===void 0&&(N=e.getUniformBlockIndex(tt,D.name),e.uniformBlockBinding(tt,N,N),K.set(D,N))}function $(D,tt,K){let z=c.get(tt).get(D);l[z]!==K&&(e.bindBufferBase(e.UNIFORM_BUFFER,z,K),l[z]=K)}function dt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},st=null,ot={},u={},l={},d=new WeakMap,v=[],S=null,g=!1,h=null,m=null,x=null,_=null,E=null,A=null,y=null,M=new Zt(0,0,0),I=0,w=!1,U=null,B=null,W=null,R=null,G=null,j.set(0,0,e.canvas.width,e.canvas.height),mt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ht,disable:Lt,bindFramebuffer:Ge,drawBuffers:St,useProgram:ue,setBlending:ze,setMaterial:we,setFlipSided:ve,setCullFace:xe,setLineWidth:_t,setPolygonOffset:Vt,setScissorTest:le,activeTexture:Nn,bindTexture:Qn,unbindTexture:P,compressedTexImage2D:jn,compressedTexImage3D:Le,texImage2D:b,texImage3D:F,pixelStorei:et,getParameter:ct,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Ft,texStorage3D:C,texSubImage2D:Ce,texSubImage3D:bt,compressedTexSubImage2D:je,compressedTexSubImage3D:Ot,scissor:pt,viewport:gt,reset:dt}}function bD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,f=new WeakMap,p=new Set,u,d=new WeakMap,v=new Set,S=new FinalizationRegistry(C=>v.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(C,b){return g?new OffscreenCanvas(C,b):Rc("canvas")}function m(C,b,F){let ct=1,et=Ft(C);if((et.width>F||et.height>F)&&(ct=F/Math.max(et.width,et.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pt=Math.floor(ct*et.width),gt=Math.floor(ct*et.height);u===void 0&&(u=h(pt,gt));let J=b?h(pt,gt):u;return J.width=pt,J.height=gt,J.getContext("2d").drawImage(C,0,0,pt,gt),Bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+gt+")."),J}else return"data"in C&&Bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function x(C){return C.generateMipmaps}function _(C){e.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(C,b,F,ct,et,pt=!1){if(C!==null){if(e[C]!==void 0)return e[C];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;ct&&(gt=t.get("EXT_texture_norm16"),gt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===e.RED&&(F===e.FLOAT&&(J=e.R32F),F===e.HALF_FLOAT&&(J=e.R16F),F===e.UNSIGNED_BYTE&&(J=e.R8),F===e.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),F===e.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),b===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(J=e.R8UI),F===e.UNSIGNED_SHORT&&(J=e.R16UI),F===e.UNSIGNED_INT&&(J=e.R32UI),F===e.BYTE&&(J=e.R8I),F===e.SHORT&&(J=e.R16I),F===e.INT&&(J=e.R32I)),b===e.RG&&(F===e.FLOAT&&(J=e.RG32F),F===e.HALF_FLOAT&&(J=e.RG16F),F===e.UNSIGNED_BYTE&&(J=e.RG8),F===e.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),F===e.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(J=e.RG8UI),F===e.UNSIGNED_SHORT&&(J=e.RG16UI),F===e.UNSIGNED_INT&&(J=e.RG32UI),F===e.BYTE&&(J=e.RG8I),F===e.SHORT&&(J=e.RG16I),F===e.INT&&(J=e.RG32I)),b===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(J=e.RGB8UI),F===e.UNSIGNED_SHORT&&(J=e.RGB16UI),F===e.UNSIGNED_INT&&(J=e.RGB32UI),F===e.BYTE&&(J=e.RGB8I),F===e.SHORT&&(J=e.RGB16I),F===e.INT&&(J=e.RGB32I)),b===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),F===e.UNSIGNED_INT&&(J=e.RGBA32UI),F===e.BYTE&&(J=e.RGBA8I),F===e.SHORT&&(J=e.RGBA16I),F===e.INT&&(J=e.RGBA32I)),b===e.RGB&&(F===e.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),F===e.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),b===e.RGBA){let $=pt?Cc:ae.getTransfer(et);F===e.FLOAT&&(J=e.RGBA32F),F===e.HALF_FLOAT&&(J=e.RGBA16F),F===e.UNSIGNED_BYTE&&(J=$===_e?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),F===e.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(C,b){let F;return C?b===null||b===Yi||b===Br?F=e.DEPTH24_STENCIL8:b===Zi?F=e.DEPTH32F_STENCIL8:b===dl&&(F=e.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yi||b===Br?F=e.DEPTH_COMPONENT24:b===Zi?F=e.DEPTH_COMPONENT32F:b===dl&&(F=e.DEPTH_COMPONENT16),F}function M(C,b){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==Yn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function I(C){let b=new WeakRef(C);i.get(C).__ref=b,v.add(b),S.register(C,b,b)}function w(C){let b=i.get(C).__ref;b!==void 0&&(v.delete(b),S.unregister(b))}function U(C){W(C.target)}function B(C){R(C.target)}function W(C){C.removeEventListener("dispose",U),w(C),Y(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&p.delete(C)}function R(C){C.removeEventListener("dispose",B),w(C),lt(C)}function G(){for(let C of v){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):W(b))}v.clear(),p.clear()}function Y(C){let b=i.get(C);if(b.__webglInit===void 0)return;let F=C.source,ct=d.get(F);if(ct){let et=ct[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&X(C),Object.keys(ct).length===0&&d.delete(F)}i.remove(C)}function X(C){let b=i.get(C);e.deleteTexture(b.__webglTexture);let F=C.source,ct=d.get(F);delete ct[b.__cacheKey],r.memory.textures--}function lt(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let F=C.depthTexture;if(F&&F.renderTarget===C&&W(F),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let pt=0;pt<b.__webglFramebuffer[et].length;pt++)e.deleteFramebuffer(b.__webglFramebuffer[et][pt]);else e.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)e.deleteFramebuffer(b.__webglFramebuffer[et]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ct=C.textures;for(let et=0,pt=ct.length;et<pt;et++){let gt=i.get(ct[et]);gt.__webglTexture&&(e.deleteTexture(gt.__webglTexture),r.memory.textures--),i.remove(ct[et])}i.remove(C)}let Z=0;function st(){Z=0}function ot(){return Z}function wt(C){Z=C}function Pt(){let C=Z;return C>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,C}function j(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function mt(C,b){let F=i.get(C);if(C.isVideoTexture&&je(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){let ct=C.image;if(ct===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(F,C,b);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+b)}function Et(C,b){let F=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){we(F,C,b);return}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+b)}function Q(C,b){let F=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){we(F,C,b);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+b)}function ht(C,b){let F=i.get(C);if(C.version>0&&F.__version!==C.version){ve(F,C,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+b)}let Lt={[Of]:e.REPEAT,[ms]:e.CLAMP_TO_EDGE,[If]:e.MIRRORED_REPEAT},Ge={[_n]:e.NEAREST,[c1]:e.NEAREST_MIPMAP_NEAREST,[tu]:e.NEAREST_MIPMAP_LINEAR,[Yn]:e.LINEAR,[rd]:e.LINEAR_MIPMAP_NEAREST,[js]:e.LINEAR_MIPMAP_LINEAR},St={[d1]:e.NEVER,[hv]:e.ALWAYS,[p1]:e.LESS,[cv]:e.LEQUAL,[m1]:e.EQUAL,[uv]:e.GEQUAL,[g1]:e.GREATER,[v1]:e.NOTEQUAL};function ue(C,b){if(b.type===Zi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Yn||b.magFilter===rd||b.magFilter===tu||b.magFilter===js||b.minFilter===Yn||b.minFilter===rd||b.minFilter===tu||b.minFilter===js)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,Lt[b.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Lt[b.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Lt[b.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Ge[b.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Ge[b.minFilter]),b.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,St[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_n||b.minFilter!==tu&&b.minFilter!==js||b.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function oe(C,b){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",U),I(b));let ct=b.source,et=d.get(ct);et===void 0&&(et={},d.set(ct,et));let pt=j(b);if(pt!==C.__cacheKey){et[pt]===void 0&&(et[pt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,F=!0),et[pt].usedTimes++;let gt=et[C.__cacheKey];gt!==void 0&&(et[C.__cacheKey].usedTimes--,gt.usedTimes===0&&X(b)),C.__cacheKey=pt,C.__webglTexture=et[pt].texture}return F}function Kt(C,b,F){return Math.floor(Math.floor(C/F)/b)}function ze(C,b,F,ct){let pt=C.updateRanges;if(pt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,F,ct,b.data);else{pt.sort((D,tt)=>D.start-tt.start);let gt=0;for(let D=1;D<pt.length;D++){let tt=pt[gt],K=pt[D],N=tt.start+tt.count,z=Kt(K.start,b.width,4),at=Kt(tt.start,b.width,4);K.start<=N+1&&z===at&&Kt(K.start+K.count-1,b.width,4)===z?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++gt,pt[gt]=K)}pt.length=gt+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),dt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let D=0,tt=pt.length;D<tt;D++){let K=pt[D],N=Math.floor(K.start/4),z=Math.ceil(K.count/4),at=N%b.width,vt=Math.floor(N/b.width),It=z,ut=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,at),n.pixelStorei(e.UNPACK_SKIP_ROWS,vt),n.texSubImage2D(e.TEXTURE_2D,0,at,vt,It,ut,F,ct,b.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,dt)}}function we(C,b,F){let ct=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ct=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ct=e.TEXTURE_3D);let et=oe(C,b),pt=b.source;n.bindTexture(ct,C.__webglTexture,e.TEXTURE0+F);let gt=i.get(pt);if(pt.version!==gt.__version||et===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ut=ae.getPrimaries(ae.workingColorSpace),Ut=b.colorSpace===ta?null:ae.getPrimaries(b.colorSpace),qt=b.colorSpace===ta||ut===Ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let $=m(b.image,!1,s.maxTextureSize);$=Ot(b,$);let dt=a.convert(b.format,b.colorSpace),D=a.convert(b.type),tt=A(b.internalFormat,dt,D,b.normalized,b.colorSpace,b.isVideoTexture);ue(ct,b);let K,N=b.mipmaps,z=b.isVideoTexture!==!0,at=gt.__version===void 0||et===!0,vt=pt.dataReady,It=M(b,$);if(b.isDepthTexture)tt=y(b.format===$s,b.type),at&&(z?n.texStorage2D(e.TEXTURE_2D,1,tt,$.width,$.height):n.texImage2D(e.TEXTURE_2D,0,tt,$.width,$.height,0,dt,D,null));else if(b.isDataTexture)if(N.length>0){z&&at&&n.texStorage2D(e.TEXTURE_2D,It,tt,N[0].width,N[0].height);for(let ut=0,Ut=N.length;ut<Ut;ut++)K=N[ut],z?vt&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,K.width,K.height,dt,D,K.data):n.texImage2D(e.TEXTURE_2D,ut,tt,K.width,K.height,0,dt,D,K.data);b.generateMipmaps=!1}else z?(at&&n.texStorage2D(e.TEXTURE_2D,It,tt,$.width,$.height),vt&&ze(b,$,dt,D)):n.texImage2D(e.TEXTURE_2D,0,tt,$.width,$.height,0,dt,D,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&at&&n.texStorage3D(e.TEXTURE_2D_ARRAY,It,tt,N[0].width,N[0].height,$.depth);for(let ut=0,Ut=N.length;ut<Ut;ut++)if(K=N[ut],b.format!==Ki)if(dt!==null)if(z){if(vt)if(b.layerUpdates.size>0){let qt=yv(K.width,K.height,b.format,b.type);for(let Mt of b.layerUpdates){let Se=K.data.subarray(Mt*qt/K.data.BYTES_PER_ELEMENT,(Mt+1)*qt/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,Mt,K.width,K.height,1,dt,Se)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,K.width,K.height,$.depth,dt,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ut,tt,K.width,K.height,$.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?vt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,K.width,K.height,$.depth,dt,D,K.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ut,tt,K.width,K.height,$.depth,0,dt,D,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{z&&at&&n.texStorage2D(e.TEXTURE_2D,It,tt,N[0].width,N[0].height);for(let ut=0,Ut=N.length;ut<Ut;ut++)K=N[ut],b.format!==Ki?dt!==null?z?vt&&n.compressedTexSubImage2D(e.TEXTURE_2D,ut,0,0,K.width,K.height,dt,K.data):n.compressedTexImage2D(e.TEXTURE_2D,ut,tt,K.width,K.height,0,K.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?vt&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,K.width,K.height,dt,D,K.data):n.texImage2D(e.TEXTURE_2D,ut,tt,K.width,K.height,0,dt,D,K.data)}else if(b.isDataArrayTexture)if(z){if(at&&n.texStorage3D(e.TEXTURE_2D_ARRAY,It,tt,$.width,$.height,$.depth),vt)if(b.layerUpdates.size>0){let ut=yv($.width,$.height,b.format,b.type);for(let Ut of b.layerUpdates){let qt=$.data.subarray(Ut*ut/$.data.BYTES_PER_ELEMENT,(Ut+1)*ut/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ut,$.width,$.height,1,dt,D,qt)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,D,$.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,tt,$.width,$.height,$.depth,0,dt,D,$.data);else if(b.isData3DTexture)z?(at&&n.texStorage3D(e.TEXTURE_3D,It,tt,$.width,$.height,$.depth),vt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,D,$.data)):n.texImage3D(e.TEXTURE_3D,0,tt,$.width,$.height,$.depth,0,dt,D,$.data);else if(b.isFramebufferTexture){if(at)if(z)n.texStorage2D(e.TEXTURE_2D,It,tt,$.width,$.height);else{let ut=$.width,Ut=$.height;for(let qt=0;qt<It;qt++)n.texImage2D(e.TEXTURE_2D,qt,tt,ut,Ut,0,dt,D,null),ut>>=1,Ut>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let ut=e.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),$.parentNode!==ut){ut.appendChild($),p.add(b),ut.onpaint=Ut=>{let qt=Ut.changedElements;for(let Mt of p)qt.includes(Mt.image)&&(Mt.needsUpdate=!0)},ut.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,$);else{let qt=e.RGBA,Mt=e.RGBA,Se=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,qt,Mt,Se,$)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(N.length>0){if(z&&at){let ut=Ft(N[0]);n.texStorage2D(e.TEXTURE_2D,It,tt,ut.width,ut.height)}for(let ut=0,Ut=N.length;ut<Ut;ut++)K=N[ut],z?vt&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,dt,D,K):n.texImage2D(e.TEXTURE_2D,ut,tt,dt,D,K);b.generateMipmaps=!1}else if(z){if(at){let ut=Ft($);n.texStorage2D(e.TEXTURE_2D,It,tt,ut.width,ut.height)}vt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,D,$)}else n.texImage2D(e.TEXTURE_2D,0,tt,dt,D,$);x(b)&&b.mipmapsAutoUpdate===!0&&_(ct),gt.__version=pt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ve(C,b,F){if(b.image.length!==6)return;let ct=oe(C,b),et=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+F);let pt=i.get(et);if(et.version!==pt.__version||ct===!0){n.activeTexture(e.TEXTURE0+F);let gt=ae.getPrimaries(ae.workingColorSpace),J=b.colorSpace===ta?null:ae.getPrimaries(b.colorSpace),$=b.colorSpace===ta||gt===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,tt=[];for(let Mt=0;Mt<6;Mt++)!dt&&!D?tt[Mt]=m(b.image[Mt],!0,s.maxCubemapSize):tt[Mt]=D?b.image[Mt].image:b.image[Mt],tt[Mt]=Ot(b,tt[Mt]);let K=tt[0],N=a.convert(b.format,b.colorSpace),z=a.convert(b.type),at=A(b.internalFormat,N,z,b.normalized,b.colorSpace),vt=b.isVideoTexture!==!0,It=pt.__version===void 0||ct===!0,ut=et.dataReady,Ut=M(b,K);ue(e.TEXTURE_CUBE_MAP,b);let qt;if(b.isDepthTexture){if(at=y(b.format===$s,b.type),It)if(vt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,at,K.width,K.height);else for(let Mt=0;Mt<6;Mt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,at,K.width,K.height,0,N,z,null)}else if(dt){vt&&It&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,at,K.width,K.height);for(let Mt=0;Mt<6;Mt++){qt=tt[Mt].mipmaps;for(let Se=0;Se<qt.length;Se++){let fn=qt[Se];b.format!==Ki?N!==null?vt?ut&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Se,0,0,fn.width,fn.height,N,fn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Se,at,fn.width,fn.height,0,fn.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Se,0,0,fn.width,fn.height,N,z,fn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Se,at,fn.width,fn.height,0,N,z,fn.data)}}}else{if(qt=b.mipmaps,vt&&It){qt.length>0&&Ut++;let Mt=Ft(tt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,at,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(D){vt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,tt[Mt].width,tt[Mt].height,N,z,tt[Mt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,at,tt[Mt].width,tt[Mt].height,0,N,z,tt[Mt].data);for(let Se=0;Se<qt.length;Se++){let na=qt[Se].image[Mt].image;vt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Se+1,0,0,na.width,na.height,N,z,na.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Se+1,at,na.width,na.height,0,N,z,na.data)}}else{vt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,N,z,tt[Mt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,at,N,z,tt[Mt]);for(let Se=0;Se<qt.length;Se++){let fn=qt[Se];vt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Se+1,0,0,N,z,fn.image[Mt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Se+1,at,N,z,fn.image[Mt])}}}x(b)&&b.mipmapsAutoUpdate===!0&&_(e.TEXTURE_CUBE_MAP),pt.__version=et.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function xe(C,b,F,ct,et,pt){let gt=a.convert(F.format,F.colorSpace),J=a.convert(F.type),$=A(F.internalFormat,gt,J,F.normalized,F.colorSpace),dt=i.get(b),D=i.get(F);if(D.__renderTarget=b,!dt.__hasExternalTextures){let tt=Math.max(1,b.width>>pt),K=Math.max(1,b.height>>pt);et===e.TEXTURE_3D||et===e.TEXTURE_2D_ARRAY?n.texImage3D(et,pt,$,tt,K,b.depth,0,gt,J,null):n.texImage2D(et,pt,$,tt,K,0,gt,J,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),bt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ct,et,D.__webglTexture,0,Ce(b)):(et===e.TEXTURE_2D||et>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ct,et,D.__webglTexture,pt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(C,b,F){if(e.bindRenderbuffer(e.RENDERBUFFER,C),b.depthBuffer){let ct=b.depthTexture,et=ct&&ct.isDepthTexture?ct.type:null,pt=y(b.stencilBuffer,et),gt=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;bt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(b),pt,b.width,b.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(b),pt,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,pt,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,C)}else{let ct=b.textures;for(let et=0;et<ct.length;et++){let pt=ct[et],gt=a.convert(pt.format,pt.colorSpace),J=a.convert(pt.type),$=A(pt.internalFormat,gt,J,pt.normalized,pt.colorSpace);bt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(b),$,b.width,b.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(b),$,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,$,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Vt(C,b,F){let ct=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(b.depthTexture);et.__renderTarget=b;let pt=ct?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||pt.width!==b.width||pt.height!==b.height)&&(pt.width=b.width,pt.height=b.height,b.depthTexture.needsUpdate=!0),ct?ht(b.depthTexture,0):mt(b.depthTexture,0);let gt=et.__webglTexture,J=Ce(b),$=ct?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,dt=b.depthTexture.format===$s?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zs)bt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,dt,$,gt,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,dt,$,gt,0);else if(b.depthTexture.format===$s)bt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,dt,$,gt,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,dt,$,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(C){let b=i.get(C),F=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ct=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ct){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ct.removeEventListener("dispose",et)};ct.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=ct}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let ct=0;ct<6;ct++)Vt(b.__webglFramebuffer[ct],C,ct);else C.texture.mipmaps.length>0?Vt(b.__webglFramebuffer[0],C,0):Vt(b.__webglFramebuffer,C,0);else if(F){b.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[ct]),b.__webglDepthbuffer[ct]===void 0)b.__webglDepthbuffer[ct]=e.createRenderbuffer(),_t(b.__webglDepthbuffer[ct],C,!1);else{let et=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[ct];e.bindRenderbuffer(e.RENDERBUFFER,pt),e.framebufferRenderbuffer(e.FRAMEBUFFER,et,e.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),_t(b.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,pt),e.framebufferRenderbuffer(e.FRAMEBUFFER,et,e.RENDERBUFFER,pt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Nn(C,b,F){let ct=i.get(C);b!==void 0&&xe(ct.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&le(C)}function Qn(C){let b=C.texture,F=i.get(C),ct=i.get(b);C.addEventListener("dispose",B),I(C);let et=C.textures,pt=C.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(ct.__webglTexture===void 0&&(ct.__webglTexture=e.createTexture()),ct.__version=b.version,r.memory.textures++),pt){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let $=0;$<b.mipmaps.length;$++)F.__webglFramebuffer[J][$]=e.createFramebuffer()}else F.__webglFramebuffer[J]=e.createFramebuffer()}else{if(b.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)F.__webglFramebuffer[J]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(gt)for(let J=0,$=et.length;J<$;J++){let dt=i.get(et[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=e.createTexture(),r.memory.textures++)}if(C.samples>0&&bt(C)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let $=et[J];F.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[J]);let dt=a.convert($.format,$.colorSpace),D=a.convert($.type),tt=A($.internalFormat,dt,D,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),K=Ce(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,tt,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,F.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),_t(F.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pt){n.bindTexture(e.TEXTURE_CUBE_MAP,ct.__webglTexture),ue(e.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)xe(F.__webglFramebuffer[J][$],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else xe(F.__webglFramebuffer[J],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);x(b)?_(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(gt){for(let J=0,$=et.length;J<$;J++){let dt=et[J],D=i.get(dt),tt=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(tt,D.__webglTexture),ue(tt,dt),xe(F.__webglFramebuffer,C,dt,e.COLOR_ATTACHMENT0+J,tt,0),x(dt)&&_(tt)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(J,ct.__webglTexture),ue(J,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)xe(F.__webglFramebuffer[$],C,b,e.COLOR_ATTACHMENT0,J,$);else xe(F.__webglFramebuffer,C,b,e.COLOR_ATTACHMENT0,J,0);x(b)?_(J):b.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&le(C)}function P(C){let b=C.textures;for(let F=0,ct=b.length;F<ct;F++){let et=b[F];if(x(et)&&et.mipmapsAutoUpdate===!0){let pt=E(C),gt=i.get(et).__webglTexture;n.bindTexture(pt,gt),_(pt),n.unbindTexture()}}}let jn=[];function Le(C){if(C.samples>0){if(bt(C)===!1){let b=C.textures,F=C.width,ct=C.height,et=e.COLOR_BUFFER_BIT,pt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,gt=i.get(C),J=b.length>1;if(J)for(let dt=0;dt<b.length;dt++)n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let D=i.get(b[dt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,D,0)}e.blitFramebuffer(0,0,F,ct,0,0,F,ct,et,e.NEAREST),l===!0&&(jn.length=0,jn.push(e.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&jn.push(pt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,jn))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<b.length;dt++){n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let D=i.get(b[dt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.TEXTURE_2D,D,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Ce(C){return Math.min(s.maxSamples,C.samples)}function bt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function je(C){let b=r.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function Ot(C,b){let F=C.colorSpace,ct=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==wc&&F!==ta&&(ae.getTransfer(F)===_e?(ct!==Ki||et!==oi)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",F)),b}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=st,this.getTextureUnits=ot,this.setTextureUnits=wt,this.setTexture2D=mt,this.setTexture2DArray=Et,this.setTexture3D=Q,this.setTextureCube=ht,this.rebindTextures=Nn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=bt,this.dispose=G}function MD(e,t){function n(i,s=ta){let a,r=ae.getTransfer(s);if(i===oi)return e.UNSIGNED_BYTE;if(i===ld)return e.UNSIGNED_SHORT_4_4_4_4;if(i===cd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===sv)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===av)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===nv)return e.BYTE;if(i===iv)return e.SHORT;if(i===dl)return e.UNSIGNED_SHORT;if(i===od)return e.INT;if(i===Yi)return e.UNSIGNED_INT;if(i===Zi)return e.FLOAT;if(i===Ji)return e.HALF_FLOAT;if(i===rv)return e.ALPHA;if(i===ov)return e.RGB;if(i===Ki)return e.RGBA;if(i===Zs)return e.DEPTH_COMPONENT;if(i===$s)return e.DEPTH_STENCIL;if(i===lv)return e.RED;if(i===ud)return e.RED_INTEGER;if(i===Ja)return e.RG;if(i===hd)return e.RG_INTEGER;if(i===fd)return e.RGBA_INTEGER;if(i===eu||i===nu||i===iu||i===su)if(r===_e)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===eu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===iu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===su)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===eu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===iu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===su)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dd||i===pd||i===md||i===gd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===dd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===md)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vd||i===yd||i===_d||i===xd||i===Sd||i===au||i===bd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===vd||i===yd)return r===_e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===_d)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===xd)return a.COMPRESSED_R11_EAC;if(i===Sd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===au)return a.COMPRESSED_RG11_EAC;if(i===bd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Md||i===Td||i===Ed||i===Ad||i===wd||i===Cd||i===Rd||i===Nd||i===Dd||i===Ld||i===Ud||i===Od||i===Id||i===Pd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Md)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Td)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ed)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ad)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wd)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cd)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rd)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nd)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dd)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ld)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ud)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Od)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Id)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pd)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bd||i===zd||i===Fd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Bd)return r===_e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hd||i===Gd||i===ru||i===Vd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Hd)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Gd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var TD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ED=`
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

}`,wv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Vc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ys({vertexShader:TD,fragmentShader:ED,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xn(new kc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cv=class extends gs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,v=null,S=typeof XRWebGLBinding<"u",g=new wv,h={},m=n.getContextAttributes(),x=null,_=null,E=[],A=[],y=new re,M=null,I=null,w=new Rn;w.viewport=new Xe;let U=new Rn;U.viewport=new Xe;let B=[w,U],W=new id,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let mt=E[j];return mt===void 0&&(mt=new il,E[j]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(j){let mt=E[j];return mt===void 0&&(mt=new il,E[j]=mt),mt.getGripSpace()},this.getHand=function(j){let mt=E[j];return mt===void 0&&(mt=new il,E[j]=mt),mt.getHandSpace()};function Y(j){let mt=A.indexOf(j.inputSource);if(mt===-1)return;let Et=E[mt];Et!==void 0&&(Et.update(j.inputSource,j.frame,c||r),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",lt);for(let j=0;j<E.length;j++){let mt=A[j];mt!==null&&(A[j]=null,E[j].disconnect(mt))}R=null,G=null,g.reset();for(let j in h)delete h[j];if(t.setRenderTarget(x),d=null,u=null,p=null,s=null,_=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",lt),m.xrCompatible!==!0&&await n.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Q=null,ht=null;m.depth&&(ht=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Et=m.stencil?$s:Zs,Q=m.stencil?Br:Yi);let Lt={colorFormat:n.RGBA8,depthFormat:ht,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new bi(u.textureWidth,u.textureHeight,{format:Ki,type:oi,depthTexture:new Qs(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new bi(d.framebufferWidth,d.framebufferHeight,{format:Ki,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function lt(j){for(let mt=0;mt<j.removed.length;mt++){let Et=j.removed[mt],Q=A.indexOf(Et);Q>=0&&(A[Q]=null,E[Q].disconnect(Et))}for(let mt=0;mt<j.added.length;mt++){let Et=j.added[mt],Q=A.indexOf(Et);if(Q===-1){for(let Lt=0;Lt<E.length;Lt++)if(Lt>=A.length){A.push(Et),Q=Lt;break}else if(A[Lt]===null){A[Lt]=Et,Q=Lt;break}if(Q===-1)break}let ht=E[Q];ht&&ht.connect(Et)}}function Z(j,mt){mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let mt=j.near,Et=j.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),W.near=U.near=w.near=mt,W.far=U.far=w.far=Et,(R!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),R=W.near,G=W.far),W.layers.mask=j.layers.mask|6,w.layers.mask=W.layers.mask&-5,U.layers.mask=W.layers.mask&-3;let Q=j.parent,ht=W.cameras;Z(W,Q);for(let Lt=0;Lt<ht.length;Lt++)Z(ht[Lt],Q);W.projectionMatrix.copy(w.projectionMatrix),W.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),st(j,W,Q)};function st(j,mt,Et){Et===null?j.matrix.copy(mt.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Nc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(j){return h[j]};let ot=null;function wt(j,mt){if(f=mt.getViewerPose(c||r),v=mt,f!==null){let Et=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Q=!1;Et.length!==W.cameras.length&&(W.cameras.length=0,Q=!0);for(let St=0;St<Et.length;St++){let ue=Et[St],oe=null;if(d!==null)oe=d.getViewport(ue);else{let ze=p.getViewSubImage(u,ue);oe=ze.viewport,St===0&&(t.setRenderTargetTextures(_,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(_))}let Kt=B[St];Kt===void 0&&(Kt=new Rn,Kt.layers.enable(St),Kt.viewport=new Xe,B[St]=Kt),Kt.matrix.fromArray(ue.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ue.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(oe.x,oe.y,oe.width,oe.height),St===0&&(W.matrix.copy(Kt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Q===!0&&W.cameras.push(Kt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let St=p.getDepthInformation(Et[0]);St&&St.isValid&&St.texture&&g.init(St,s.renderState)}if(ht&&ht.includes("camera-access")&&S){t.state.unbindTexture(),p=i.getBinding();for(let St=0;St<Et.length;St++){let ue=Et[St].camera;if(ue){let oe=h[ue];oe||(oe=new Vc,h[ue]=oe);let Kt=p.getCameraImage(ue);oe.sourceTexture=Kt}}}}for(let Et=0;Et<E.length;Et++){let Q=A[Et],ht=E[Et];Q!==null&&ht!==void 0&&ht.update(Q,mt,c||r)}ot&&ot(j,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),v=null}let Pt=new J1;Pt.setAnimationLoop(wt),this.setAnimationLoop=function(j){ot=j},this.dispose=function(){}}},AD=new He,aT=new Gt;aT.set(-1,0,0,0,1,0,0,0,1);function wD(e,t){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,mv(e)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,m,x,_){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(g,h):h.isMeshLambertMaterial?(a(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(g,h),p(g,h)):h.isMeshPhongMaterial?(a(g,h),f(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(g,h),u(g,h),h.isMeshPhysicalMaterial&&d(g,h,_)):h.isMeshMatcapMaterial?(a(g,h),v(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),S(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(r(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,m,x):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Jn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Jn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let m=t.get(h),x=m.envMap,_=m.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(AD.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(aT),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function r(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,x){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=x*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function p(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,m){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function S(g,h){let m=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function CD(e,t,n,i){let s={},a={};function r(m,x){let _=x.program;i.uniformBlockBinding(m,_,s[m.id])}function o(m,x){let _=s[m.id];_===void 0&&(v(m),_=l(m),s[m.id]=_,m.addEventListener("dispose",g));let E=x.program;i.updateUBOMapping(m,E);let A=t.render.frame;a[m.id]!==A&&(c(m),a[m.id]=A)}function l(m){let x=e.createBuffer(),_=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,_,E),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(m){let x=s[m.id],_=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,y=_.length;A<y;A++){let M=_[A];if(Array.isArray(M))for(let I=0,w=M.length;I<w;I++)f(M[I],A,I,E);else f(M,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,x,_,E){if(u(m,x,_,E)===!0){let A=m.__offset,y=m.value;if(Array.isArray(y)){let M=0;for(let I=0;I<y.length;I++){let w=y[I],U=S(w,!0);p(w,m.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,x,_){typeof m=="number"||typeof m=="boolean"?x[_]=m:m.isMatrix3?(x[_]=m.elements[0],x[_+1]=m.elements[1],x[_+2]=m.elements[2],x[_+3]=0,x[_+4]=m.elements[3],x[_+5]=m.elements[4],x[_+6]=m.elements[5],x[_+7]=0,x[_+8]=m.elements[6],x[_+9]=m.elements[7],x[_+10]=m.elements[8],x[_+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-_),_):m.toArray(x,_)}function u(m,x,_,E){let A=m.value,y=x+"_"+_;if(Array.isArray(A)){E[y]===void 0&&(E[y]=[]);let M=E[y],I=!1;for(let w=0;w<A.length;w++)d(A[w],M,w)===!0&&(I=!0);return I}return d(A,E,y)}function d(m,x,_){if(x[_]===void 0)return typeof m=="number"||typeof m=="boolean"?x[_]=m:ArrayBuffer.isView(m)?x[_]=m.slice():x[_]=m.clone(),!0;{let E=x[_];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return x[_]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function v(m){let x=m.uniforms,_=0,E=16;for(let y=0,M=x.length;y<M;y++){let I=Array.isArray(x[y])?x[y]:[x[y]];for(let w=0,U=I.length;w<U;w++){let B=I[w],W=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(x[y])||Array.isArray(B.value),G=_;for(let X=0,lt=W.length;X<lt;X++){let Z=W[X],st=S(Z,R),ot=_%E,wt=ot%st.boundary,Pt=ot+wt;_+=wt,Pt!==0&&E-Pt<st.storage&&(_+=E-Pt),X===0&&(G=_),_+=st.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((_-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let A=_%E;return A>0&&(_+=E-A),m.__size=_,m.__cache={},this}function S(m,x){let _={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(_.boundary=4,_.storage=4):m.isVector2?(_.boundary=8,_.storage=8):m.isVector3||m.isColor?(_.boundary=16,_.storage=12):m.isVector4?(_.boundary=16,_.storage=16):m.isMatrix3?(_.boundary=16,_.storage=48):m.isMatrix4?(_.boundary=16,_.storage=64):m.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(_.boundary=16,_.storage=m.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(m){let x=m.target;x.removeEventListener("dispose",g),e.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function h(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var RD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ss=null;function ND(){return Ss===null&&(Ss=new Gf(RD,16,16,Ja,Ji),Ss.name="DFG_LUT",Ss.minFilter=Yn,Ss.magFilter=Yn,Ss.wrapS=ms,Ss.wrapT=ms,Ss.generateMipmaps=!1,Ss.needsUpdate=!0),Ss}var Yd=class{constructor(t={}){let{canvas:n=_1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=oi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let S=d,g=new Set([fd,hd,ud]),h=new Set([oi,Yi,dl,Br,ld,cd]),m=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,A=null,y=[],M=[],I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,U=!1,B=null,W=null,R=null,G=null;this._outputColorSpace=qn;let Y=0,X=0,lt=null,Z=-1,st=null,ot=new Xe,wt=new Xe,Pt=null,j=new Zt(0),mt=0,Et=n.width,Q=n.height,ht=1,Lt=null,Ge=null,St=new Xe(0,0,Et,Q),ue=new Xe(0,0,Et,Q),oe=!1,Kt=new ka,ze=new Vf,we=!1,ve=!1,xe=new He,_t=new k,Vt=new Xe,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Qn(){return lt===null?ht:1}let P=i;function jn(T,O){return n.getContext(T,O)}let Le,Ce,bt,je,Ot,Ft,C,b,F,ct,et,pt,gt,J,$,dt,D,tt,K,N,z,at,vt;try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Ut,!1),n.addEventListener("webglcontextrestored",qt,!1),n.addEventListener("webglcontextcreationerror",Mt,!1),P===null){let O="webgl2";if(P=jn(O,T),P===null)throw jn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(T){throw n.removeEventListener("webglcontextlost",Ut,!1),n.removeEventListener("webglcontextrestored",qt,!1),n.removeEventListener("webglcontextcreationerror",Mt,!1),Ht("WebGLRenderer: "+T.message),T}function It(){Le=new G2(P),Le.init(),z=new MD(P,Le),Ce=new N2(P,Le,t,z),bt=new SD(P,Le),Ce.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),W=P.createFramebuffer(),R=P.createFramebuffer(),G=P.createFramebuffer(),je=new X2(P),Ot=new oD,Ft=new bD(P,Le,bt,Ot,Ce,z,je),C=new H2(w),b=new qC(P),at=new C2(P,b),F=new V2(P,b,je,at),ct=new q2(P,F,b,at,je),tt=new W2(P,Ce,Ft),$=new D2(Ot),et=new rD(w,C,Le,Ce,at,$),pt=new wD(w,Ot),gt=new cD,J=new mD(Le),D=new w2(w,C,bt,ct,v,l),dt=new xD(w,ct,Ce),vt=new CD(P,je,Ce,bt),K=new R2(P,Le,je),N=new k2(P,Le,je),je.programs=et.programs,w.capabilities=Ce,w.extensions=Le,w.properties=Ot,w.renderLists=gt,w.shadowMap=dt,w.state=bt,w.info=je}S!==oi&&(I=new Z2(S,n.width,n.height,o,s,a));let ut=new Cv(w,P);this.xr=ut,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T!==void 0&&(ht=T,this.setSize(Et,Q,!1))},this.getSize=function(T){return T.set(Et,Q)},this.setSize=function(T,O,q=!0){if(ut.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=T,Q=O,n.width=Math.floor(T*ht),n.height=Math.floor(O*ht),q===!0&&(n.style.width=T+"px",n.style.height=O+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Et*ht,Q*ht).floor()},this.setDrawingBufferSize=function(T,O,q){Et=T,Q=O,ht=q,n.width=Math.floor(T*q),n.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(S===oi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,O,q,H){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,O,q,H),bt.viewport(ot.copy(St).multiplyScalar(Qn()).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,O,q,H){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,O,q,H),bt.scissor(wt.copy(ue).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(T){bt.setScissorTest(oe=T)},this.setOpaqueSort=function(T){Lt=T},this.setTransparentSort=function(T){Ge=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let H=0;if(T){let V=!1;if(lt!==null){let xt=lt.texture.format;V=g.has(xt)}if(V){let xt=lt.texture.type,Ct=h.has(xt),yt=D.getClearColor(),At=D.getClearAlpha(),Dt=yt.r,Xt=yt.g,ne=yt.b;Ct?(m[0]=Dt,m[1]=Xt,m[2]=ne,m[3]=At,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Dt,x[1]=Xt,x[2]=ne,x[3]=At,P.clearBufferiv(P.COLOR,0,x))}else H|=P.COLOR_BUFFER_BIT}O&&(H|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Ut,!1),n.removeEventListener("webglcontextrestored",qt,!1),n.removeEventListener("webglcontextcreationerror",Mt,!1),D.dispose(),gt.dispose(),J.dispose(),Ft.dispose(),Ot.dispose(),C.dispose(),ct.dispose(),F.dispose(),at.dispose(),vt.dispose(),et.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Pv),ut.removeEventListener("sessionend",Bv),tr.stop()};function Ut(T){T.preventDefault(),dv("WebGLRenderer: Context Lost."),U=!0}function qt(){dv("WebGLRenderer: Context Restored."),U=!1;let T=je.autoReset,O=dt.enabled,q=dt.autoUpdate,H=dt.needsUpdate,V=dt.type;It(),je.autoReset=T,dt.enabled=O,dt.autoUpdate=q,dt.needsUpdate=H,dt.type=V}function Mt(T){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Se(T){let O=T.target;O.removeEventListener("dispose",Se),fn(O)}function fn(T){na(T),Ot.remove(T)}function na(T){let O=Ot.get(T).programs;O!==void 0&&(O.forEach(function(q){et.releaseProgram(q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,H,V,xt){O===null&&(O=le);let Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,yt=CT(T,O,q,H,V);bt.setMaterial(H,Ct);let At=q.index,Dt=1;if(H.wireframe===!0){if(At=F.getWireframeAttribute(q),At===void 0)return;Dt=2}let Xt=q.drawRange,ne=q.attributes.position,Rt=Xt.start*Dt,ie=(Xt.start+Xt.count)*Dt;xt!==null&&(Rt=Math.max(Rt,xt.start*Dt),ie=Math.min(ie,(xt.start+xt.count)*Dt)),At!==null?(Rt=Math.max(Rt,0),ie=Math.min(ie,At.count)):ne!=null&&(Rt=Math.max(Rt,0),ie=Math.min(ie,ne.count));let en=ie-Rt;if(en<0||en===1/0)return;at.setup(V,H,yt,q,At);let Ue,Re=K;if(At!==null&&(Ue=b.get(At),Re=N,Re.setIndex(Ue)),V.isMesh)H.wireframe===!0?(bt.setLineWidth(H.wireframeLinewidth*Qn()),Re.setMode(P.LINES)):Re.setMode(P.TRIANGLES);else if(V.isLine){let Dn=H.linewidth;Dn===void 0&&(Dn=1),bt.setLineWidth(Dn*Qn()),V.isLineSegments?Re.setMode(P.LINES):V.isLineLoop?Re.setMode(P.LINE_LOOP):Re.setMode(P.LINE_STRIP)}else V.isPoints?Re.setMode(P.POINTS):V.isSprite&&Re.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Re.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Dn=V._multiDrawStarts,Nt=V._multiDrawCounts,Hn=V._multiDrawCount,de=At?b.get(At).bytesPerElement:1,er=Ot.get(H).currentProgram.getUniforms();for(let Ln=0;Ln<Hn;Ln++)er.setValue(P,"_gl_DrawID",Ln),Re.render(Dn[Ln]/de,Nt[Ln])}else if(V.isInstancedMesh)Re.renderInstances(Rt,en,V.count);else if(q.isInstancedBufferGeometry){let Dn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,Dn);Re.renderInstances(Rt,en,Nt)}else Re.render(Rt,en)};function Iv(T,O,q,H){B!==null&&T.isNodeMaterial&&B.setObject(H,T),we===!0&&$.setState(T,q,!1),T.transparent===!0&&T.side===_s&&T.forceSinglePass===!1?(T.side=Jn,T.needsUpdate=!0,vl(T,O,H),T.side=Za,T.needsUpdate=!0,vl(T,O,H),T.side=_s):vl(T,O,H)}this.compile=function(T,O,q=null){q===null&&(q=T),B!==null&&B.renderStart(T,O,q),A=J.get(q),A.init(O),M.push(A),q.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),ve=this.localClippingEnabled,we=$.init(this.clippingPlanes,ve),we===!0&&$.setGlobalState(this.clippingPlanes,O),B!==null&&dt.render(A.state.shadowsArray,q,O);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xt=V.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let yt=xt[Ct];Iv(yt,q,O,V),H.add(yt)}else Iv(xt,q,O,V),H.add(xt)}),A=M.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(T,O,q=null){let H=this.compile(T,O,q);return new Promise(V=>{function xt(){if(H.forEach(function(Ct){let At=Ot.get(Ct).currentProgram;(At===void 0||At.isReady())&&H.delete(Ct)}),H.size===0){V(T);return}setTimeout(xt,10)}Le.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ap=null;function AT(T){ap&&ap(T)}function Pv(){tr.stop()}function Bv(){tr.start()}let tr=new J1;tr.setAnimationLoop(AT),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(T){ap=T,ut.setAnimationLoop(T),T===null?tr.stop():tr.start()},ut.addEventListener("sessionstart",Pv),ut.addEventListener("sessionend",Bv),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(T,O);let q=ut.enabled===!0&&ut.isPresenting===!0,H=I!==null&&(lt===null||q)&&I.begin(w,lt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(O),O=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,O,lt),A=J.get(T,M.length),A.init(O),A.state.textureUnits=Ft.getTextureUnits(),M.push(A),xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ze.setFromArrayCamera(O):Kt.setFromProjectionMatrix(xe,Ii,O.reversedDepth),ve=this.localClippingEnabled,we=$.init(this.clippingPlanes,ve),E=gt.get(T,y.length),E.init(),y.push(E),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ct=w.xr.getDepthSensingMesh();Ct!==null&&rp(Ct,O,-1/0,w.sortObjects)}rp(T,O,0,w.sortObjects),E.finish(),B!==null&&B.updateLights(A.state.lightsArray),w.sortObjects===!0&&E.sort(Lt,Ge),Nn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Nn&&D.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),we===!0&&$.beginShadows();let V=A.state.shadowsArray;if(dt.render(V,T,O),we===!0&&$.endShadows(),(H&&I.hasRenderPass())===!1){let Ct=E.opaque,yt=E.transmissive;if(A.setupLights(),O.isArrayCamera){let At=O.cameras;if(yt.length>0)for(let Dt=0,Xt=At.length;Dt<Xt;Dt++){let ne=At[Dt];Fv(Ct,yt,T,ne)}Nn&&D.render(T);for(let Dt=0,Xt=At.length;Dt<Xt;Dt++){let ne=At[Dt];zv(E,T,ne,ne.viewport)}}else yt.length>0&&Fv(Ct,yt,T,O),Nn&&D.render(T),zv(E,T,O)}lt!==null&&X===0&&(Ft.updateMultisampleRenderTarget(lt),Ft.updateRenderTargetMipmap(lt)),H&&I.end(w),T.isScene===!0&&T.onAfterRender(w,T,O),at.resetDefaultState(),Z=-1,st=null,M.pop(),M.length>0?(A=M[M.length-1],Ft.setTextureUnits(A.state.textureUnits),we===!0&&$.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,B!==null&&B.renderEnd()};function rp(T,O,q,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Ct=O.isArrayCamera?ze:Kt;if(!T.frustumCulled||T.intersectsFrustum(Ct)){H&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let yt=ct.update(T),At=T.material;At.visible&&E.push(T,yt,At,q,Vt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Ct=O.isArrayCamera?ze:Kt;if(!T.frustumCulled||T.intersectsFrustum(Ct)){let yt=ct.update(T),At=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Vt.copy(yt.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(At)){let Dt=yt.groups;for(let Xt=0,ne=Dt.length;Xt<ne;Xt++){let Rt=Dt[Xt],ie=At[Rt.materialIndex];ie&&ie.visible&&E.push(T,yt,ie,q,Vt.z,Rt,O)}}else At.visible&&E.push(T,yt,At,q,Vt.z,null,O)}}}let xt=T.children;for(let Ct=0,yt=xt.length;Ct<yt;Ct++)rp(xt[Ct],O,q,H)}function zv(T,O,q,H){let{opaque:V,transmissive:xt,transparent:Ct}=T;A.setupLightsView(q),we===!0&&$.setGlobalState(w.clippingPlanes,q),H&&bt.viewport(ot.copy(H)),V.length>0&&du(V,O,q),xt.length>0&&du(xt,O,q),Ct.length>0&&du(Ct,O,q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Fv(T,O,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let Rt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new bi(1,1,{generateMipmaps:!0,type:Rt?Ji:oi,minFilter:js,samples:Math.max(4,Ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let xt=A.state.transmissionRenderTarget[H.id],Ct=H.viewport||ot;xt.setSize(Ct.z*w.transmissionResolutionScale,Ct.w*w.transmissionResolutionScale);let yt=w.getRenderTarget(),At=w.getActiveCubeFace(),Dt=w.getActiveMipmapLevel();w.setRenderTarget(xt),w.getClearColor(j),mt=w.getClearAlpha(),mt<1&&w.setClearColor(16777215,.5),w.clear(),Nn&&D.render(q);let Xt=w.toneMapping;w.toneMapping=xs;let ne=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),we===!0&&$.setGlobalState(w.clippingPlanes,H),du(T,q,H),Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ie=0,en=O.length;ie<en;ie++){let Ue=O[ie],{object:Re,geometry:Dn,material:Nt,group:Hn}=Ue;if(Nt.side===_s&&Re.layers.test(H.layers)){let de=Nt.side;Nt.side=Jn,Nt.needsUpdate=!0,Hv(Re,q,H,Dn,Nt,Hn),Nt.side=de,Nt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt))}w.setRenderTarget(yt,At,Dt),w.setClearColor(j,mt),ne!==void 0&&(H.viewport=ne),w.toneMapping=Xt}function du(T,O,q){let H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,xt=T.length;V<xt;V++){let Ct=T[V],{object:yt,geometry:At,group:Dt}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&H!==null&&(Xt=H),yt.layers.test(q.layers)&&Hv(yt,O,q,At,Xt,Dt)}}function Hv(T,O,q,H,V,xt){B!==null&&V.isNodeMaterial&&B.setObject(T,V),T.onBeforeRender(w,O,q,H,V,xt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(w,O,q,H,T,xt),V.transparent===!0&&V.side===_s&&V.forceSinglePass===!1?(V.side=Jn,V.needsUpdate=!0,w.renderBufferDirect(q,O,H,V,T,xt),V.side=Za,V.needsUpdate=!0,w.renderBufferDirect(q,O,H,V,T,xt),V.side=_s):w.renderBufferDirect(q,O,H,V,T,xt),T.onAfterRender(w,O,q,H,V,xt)}function Gv(T){let O=0;for(let q of T)q.texture!==null&&O++;return O}function vl(T,O,q){O.isScene!==!0&&(O=le);let H=Ot.get(T),V=A.state.lights,xt=A.state.shadowsArray,Ct=V.state.version,yt=et.getParameters(T,V.state,xt,O,q,A.state.lightProbeGridArray),At=et.getProgramCacheKey(yt),Dt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,Xt),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Se),Dt=new Map,H.programs=Dt,H.programVariants=new Map);let ne=Dt.get(At);if(ne!==void 0){if(H.currentProgram===ne&&H.lightsStateVersion===Ct)return kv(T,yt),ne}else yt.uniforms=et.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,q,yt),T.onBeforeCompile(yt,w),ne=et.acquireProgram(yt,At),Dt.set(At,ne),H.uniforms=yt.uniforms;let Rt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=$.uniform),kv(T,yt),H.needsLights=NT(T),H.lightsStateVersion=Ct,H.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.sunLights.value=V.state.sun,Rt.sunLightShadows.value=V.state.sunShadow,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.sunShadowMatrix.value=V.state.sunShadowMatrix,Rt.sunShadowCascade.value=V.state.sunShadowCascade,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Gv(A.state.lightProbeGridArray),H.currentProgram=ne,H.uniformsList=null,ne}function wT(T,O,q,H,V){let xt=Ot.get(T),Ct=xt.currentProgram.id+","+H+","+V,yt=xt.programVariants.get(Ct);return yt===void 0?(yt=vl(T,O,q),xt.programVariants.set(Ct,yt)):(xt.currentProgram=yt,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=V),yt}function Vv(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=pl.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function kv(T,O){let q=Ot.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function CT(T,O,q,H,V){O.isScene!==!0&&(O=le),Ft.resetTextureUnits();let xt=O.fog,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,yt=lt===null?w.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ae.workingColorSpace,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Dt=C.get(H.envMap||Ct,At),Xt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ne=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Rt=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,en=!!q.morphAttributes.color,Ue=xs;H.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ue=w.toneMapping);let Re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Dn=Re!==void 0?Re.length:0,Nt=Ot.get(H),Hn=A.state.lights;if(we===!0&&(ve===!0||T!==st)){let qe=T===st&&H.id===Z;$.setState(H,T,qe)}let de=!1,er=!1;H.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Hn.state.version||V.isBatchedMesh&&Nt.batching===!1||!V.isBatchedMesh&&Nt.batching===!0||V.isBatchedMesh&&Nt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Nt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Nt.instancing===!1||!V.isInstancedMesh&&Nt.instancing===!0||V.isSkinnedMesh&&Nt.skinning===!1||!V.isSkinnedMesh&&Nt.skinning===!0||V.isInstancedMesh&&Nt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Nt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Nt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Nt.instancingMorph===!1&&V.morphTexture!==null||Nt.envMap!==Dt||H.fog===!0&&Nt.fog!==xt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==$.numPlanes||Nt.numIntersection!==$.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==ne||Nt.morphTargets!==Rt||Nt.morphNormals!==ie||Nt.morphColors!==en||Nt.morphTargetsCount!==Dn||Nt.numLightProbeGrids!==Gv(A.state.lightProbeGridArray)?de=!0:(Nt.outputColorSpace!==yt||Nt.toneMapping!==Ue)&&(er=!0):(de=!0,Nt.__version=H.version);let Ln=Nt.currentProgram;(de===!0||er===!0)&&(Ln=er===!0?wT(H,O,V,yt,Ue):vl(H,O,V),B&&H.isNodeMaterial&&B.onUpdateProgram(H,Ln,Nt));let pu=!1,ia=!1,nr=!1,he=Ln.getUniforms(),Sn=Nt.uniforms;if(bt.useProgram(Ln.program)&&(pu=!0,ia=!0,nr=!0),H.id!==Z&&(Z=H.id,ia=!0),pu||st!==T){bt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(P,"projectionMatrix",T.projectionMatrix),he.setValue(P,"viewMatrix",T.matrixWorldInverse);let dn=he.map.cameraPosition;dn!==void 0&&dn.setValue(P,_t.setFromMatrixPosition(T.matrixWorld)),Ce.logarithmicDepthBuffer&&he.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&he.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),st!==T&&(st=T,ia=!0,nr=!0)}if(Nt.needsLights&&(Hn.state.sunShadowMap.length>0&&he.setValue(P,"sunShadowMap",Hn.state.sunShadowMap,Ft),Hn.state.directionalShadowMap.length>0&&he.setValue(P,"directionalShadowMap",Hn.state.directionalShadowMap,Ft),Hn.state.spotShadowMap.length>0&&he.setValue(P,"spotShadowMap",Hn.state.spotShadowMap,Ft),Hn.state.pointShadowMap.length>0&&he.setValue(P,"pointShadowMap",Hn.state.pointShadowMap,Ft)),V.isSkinnedMesh){he.setOptional(P,V,"bindMatrix"),he.setOptional(P,V,"bindMatrixInverse");let qe=V.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),he.setValue(P,"boneTexture",qe.boneTexture,Ft))}V.isBatchedMesh&&(he.setOptional(P,V,"batchingTexture"),he.setValue(P,"batchingTexture",V._matricesTexture,Ft),he.setOptional(P,V,"batchingIdTexture"),he.setValue(P,"batchingIdTexture",V._indirectTexture,Ft),he.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&he.setValue(P,"batchingColorTexture",V._colorsTexture,Ft));let Pi=q.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&tt.update(V,q,Ln),(ia||Nt.receiveShadow!==V.receiveShadow)&&(Nt.receiveShadow=V.receiveShadow,he.setValue(P,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Sn.envMapIntensity.value=O.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=ND()),ia){if(he.setValue(P,"toneMappingExposure",w.toneMappingExposure),Nt.needsLights&&RT(Sn,nr),xt&&H.fog===!0&&pt.refreshFogUniforms(Sn,xt),pt.refreshMaterialUniforms(Sn,H,ht,Q,A.state.transmissionRenderTarget[T.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let qe=_,dn=0;for(let Ms of A.state.lightProbeGridArray)Ms.texture!==null&&(qe.textures[dn]=Ms.texture,qe.min[dn]=Ms.boundingBox.min,qe.max[dn]=Ms.boundingBox.max,qe.resolution[dn]=Ms.resolution,dn++);for(let Ms in qe)qe[Ms].length=dn;Sn.probesSH.value=qe.textures,Sn.probesMin.value=qe.min,Sn.probesMax.value=qe.max,Sn.probesResolution.value=qe.resolution}pl.upload(P,Vv(Nt),Sn,Ft)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pl.upload(P,Vv(Nt),Sn,Ft),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&he.setValue(P,"center",V.center),he.setValue(P,"modelViewMatrix",V.modelViewMatrix),he.setValue(P,"normalMatrix",V.normalMatrix),he.setValue(P,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let qe=H.uniformsGroups;for(let dn=0,Ms=qe.length;dn<Ms;dn++){let Wv=qe[dn];vt.update(Wv,Ln),vt.bind(Wv,Ln)}}return Ln}function RT(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function NT(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(T,O,q){let H=Ot.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(T.texture).__webglTexture=O,Ot.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let q=Ot.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){lt=T,Y=O,X=q;let H=null,V=!1,xt=!1;if(T){let yt=Ot.get(T);if(yt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(P.FRAMEBUFFER,yt.__webglFramebuffer),ot.copy(T.viewport),wt.copy(T.scissor),Pt=T.scissorTest,bt.viewport(ot),bt.scissor(wt),bt.setScissorTest(Pt),Z=-1;return}else if(yt.__webglFramebuffer===void 0)Ft.setupRenderTarget(T);else if(yt.__hasExternalTextures)Ft.rebindTextures(T,Ot.get(T.texture).__webglTexture,Ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(yt.__boundDepthTexture!==Xt){if(Xt!==null&&Ot.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(T)}}let At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(xt=!0);let Dt=Ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Dt[O])?H=Dt[O][q]:H=Dt[O],V=!0):T.samples>0&&Ft.useMultisampledRTT(T)===!1?H=Ot.get(T).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[q]:H=Dt,ot.copy(T.viewport),wt.copy(T.scissor),Pt=T.scissorTest}else ot.copy(St).multiplyScalar(ht).floor(),wt.copy(ue).multiplyScalar(ht).floor(),Pt=oe;if(q!==0&&(H=W),bt.bindFramebuffer(P.FRAMEBUFFER,H)&&bt.drawBuffers(T,H),bt.viewport(ot),bt.scissor(wt),bt.setScissorTest(Pt),V){let yt=Ot.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,q)}else if(xt){let yt=O;for(let At=0;At<T.textures.length;At++){let Dt=Ot.get(T.textures[At]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+At,Dt.__webglTexture,q,yt)}}else if(T!==null&&q!==0){let yt=Ot.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yt.__webglTexture,q)}Z=-1};function Xv(T){let O=Ot.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Ce.textureFormatReadable(T.format),O.__typeReadable=Ce.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,q,H,V,xt,Ct,yt=0){if(!(T&&T.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(At=At[Ct],Array.isArray(At)&&(At=At[0])),At){bt.bindFramebuffer(P.FRAMEBUFFER,At);try{let Dt=T.textures[yt],Xt=Dt.format,ne=Dt.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+yt);let Rt=Xv(Dt);if(Rt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&q>=0&&q<=T.height-V&&P.readPixels(O,q,H,V,z.convert(Xt),z.convert(ne),xt)}finally{let Dt=lt!==null?Ot.get(lt).__webglFramebuffer:null;bt.bindFramebuffer(P.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,H,V,xt,Ct,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(At=At[Ct],Array.isArray(At)&&(At=At[0])),At)if(O>=0&&O<=T.width-H&&q>=0&&q<=T.height-V){bt.bindFramebuffer(P.FRAMEBUFFER,At);let Dt=T.textures[yt],Xt=Dt.format,ne=Dt.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+yt);let Rt=Xv(Dt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ie),P.bufferData(P.PIXEL_PACK_BUFFER,xt.byteLength,P.STREAM_READ),P.readPixels(O,q,H,V,z.convert(Xt),z.convert(ne),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let en=lt!==null?Ot.get(lt).__webglFramebuffer:null;bt.bindFramebuffer(P.FRAMEBUFFER,en);let Ue=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await S1(P,Ue,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ie),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,xt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ie),P.deleteSync(Ue),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){let H=Math.pow(2,-q),V=Math.floor(T.image.width*H),xt=Math.floor(T.image.height*H),Ct=O!==null?O.x:0,yt=O!==null?O.y:0;Ft.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Ct,yt,V,xt),bt.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,H=null,V=0,xt=0){let Ct,yt,At,Dt,Xt,ne,Rt,ie,en,Ue=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(q!==null)Ct=q.max.x-q.min.x,yt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Xt=q.min.y,ne=q.isBox3?q.min.z:0;else{let he=Math.pow(2,-V);Ct=Math.floor(Ue.width*he),yt=Math.floor(Ue.height*he),T.isDataArrayTexture?At=Ue.depth:T.isData3DTexture?At=Math.floor(Ue.depth*he):At=1,Dt=0,Xt=0,ne=0}H!==null?(Rt=H.x,ie=H.y,en=H.z):(Rt=0,ie=0,en=0);let Re=z.convert(O.format),Dn=z.convert(O.type),Nt;O.isData3DTexture?(Ft.setTexture3D(O,0),Nt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ft.setTexture2DArray(O,0),Nt=P.TEXTURE_2D_ARRAY):(Ft.setTexture2D(O,0),Nt=P.TEXTURE_2D),bt.activeTexture(P.TEXTURE0),bt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),bt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),bt.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let Hn=bt.getParameter(P.UNPACK_ROW_LENGTH),de=bt.getParameter(P.UNPACK_IMAGE_HEIGHT),er=bt.getParameter(P.UNPACK_SKIP_PIXELS),Ln=bt.getParameter(P.UNPACK_SKIP_ROWS),pu=bt.getParameter(P.UNPACK_SKIP_IMAGES);bt.pixelStorei(P.UNPACK_ROW_LENGTH,Ue.width),bt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ue.height),bt.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),bt.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),bt.pixelStorei(P.UNPACK_SKIP_IMAGES,ne);let ia=T.isDataArrayTexture||T.isData3DTexture,nr=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let he=Ot.get(T),Sn=Ot.get(O),Pi=Ot.get(he.__renderTarget),qe=Ot.get(Sn.__renderTarget);bt.bindFramebuffer(P.READ_FRAMEBUFFER,Pi.__webglFramebuffer),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let dn=0;dn<At;dn++)ia&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.get(T).__webglTexture,V,ne+dn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.get(O).__webglTexture,xt,en+dn)),P.blitFramebuffer(Dt,Xt,Dt+Ct,Xt+yt,Rt,ie,Rt+Ct,ie+yt,P.DEPTH_BUFFER_BIT,P.NEAREST);bt.bindFramebuffer(P.READ_FRAMEBUFFER,null),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ot.has(T)){let he=Ot.get(T),Sn=Ot.get(O);bt.bindFramebuffer(P.READ_FRAMEBUFFER,R),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,G);for(let Pi=0;Pi<At;Pi++)ia?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,he.__webglTexture,V,ne+Pi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,he.__webglTexture,V),nr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Sn.__webglTexture,xt,en+Pi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Sn.__webglTexture,xt),V!==0?P.blitFramebuffer(Dt,Xt,Dt+Ct,Xt+yt,Rt,ie,Rt+Ct,ie+yt,P.COLOR_BUFFER_BIT,P.NEAREST):nr?P.copyTexSubImage3D(Nt,xt,Rt,ie,en+Pi,Dt,Xt,Ct,yt):P.copyTexSubImage2D(Nt,xt,Rt,ie,Dt,Xt,Ct,yt);bt.bindFramebuffer(P.READ_FRAMEBUFFER,null),bt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else nr?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Nt,xt,Rt,ie,en,Ct,yt,At,Re,Dn,Ue.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Nt,xt,Rt,ie,en,Ct,yt,At,Re,Ue.data):P.texSubImage3D(Nt,xt,Rt,ie,en,Ct,yt,At,Re,Dn,Ue):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,xt,Rt,ie,Ct,yt,Re,Dn,Ue.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,xt,Rt,ie,Ue.width,Ue.height,Re,Ue.data):P.texSubImage2D(P.TEXTURE_2D,xt,Rt,ie,Ct,yt,Re,Dn,Ue);bt.pixelStorei(P.UNPACK_ROW_LENGTH,Hn),bt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,de),bt.pixelStorei(P.UNPACK_SKIP_PIXELS,er),bt.pixelStorei(P.UNPACK_SKIP_ROWS,Ln),bt.pixelStorei(P.UNPACK_SKIP_IMAGES,pu),xt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&P.generateMipmap(Nt),bt.unbindTexture()},this.initRenderTarget=function(T){Ot.get(T).__webglFramebuffer===void 0&&Ft.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ft.setTextureCube(T,0):T.isData3DTexture?Ft.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ft.setTexture2DArray(T,0):Ft.setTexture2D(T,0),bt.unbindTexture()},this.resetState=function(){Y=0,X=0,lt=null,bt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),n.unpackColorSpace=ae._getUnpackColorSpace()}};var Rv=13214247,LD=14926170,UD=1776415,Kd=class extends Error{constructor(){super("WebGL is not available in this browser."),this.name="CinemaUnavailable"}};function rT(e,t=.32,n=.92){return new rl({color:e,roughness:t,metalness:n})}var Qd=class{constructor(t){this.canvas=t,this.mode="hero",this.targets=null,this.current=null,this.raf=0,this.running=!1,this.pointer={x:0,y:0},this.pointerTarget={x:0,y:0},this.clock=new Kc,this.doorSpin=.05,this.baseTiltX=.14,this.baseTiltY=-.18,this.reducedMotion=!1;try{this.renderer=new Yd({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{throw new Kd}if(!this.renderer.getContext())throw new Kd;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=qn,this.renderer.toneMapping=$c,this.renderer.toneMappingExposure=.95,this.scene=new Oc,this.scene.background=new Zt(0),this.scene.fog=new Uc(0,.045),this.camera=new Rn(55,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,.4,7.4),this.scene.add(new Jc(2761750,1.4));let n=new Zc(16767354,700,40,Math.PI/5,.5,1.6);n.position.set(5,7,6),this.scene.add(n);let i=new ll(Rv,60,30,1.8);i.position.set(-5,-2,-2),this.scene.add(i);let s=new ll(16773824,25,25,2);s.position.set(0,-4,4),this.scene.add(s),this.door=this.buildDoor(),this.scene.add(this.door),this.particles=this.buildParticles(),this.scene.add(this.particles),this.setMode("hero"),this.current={...this.targets},this.applyMode(this.current),this.onResize=()=>this.resize(),this.onPointer=a=>{this.pointerTarget.x=(a.clientX/window.innerWidth-.5)*2,this.pointerTarget.y=(a.clientY/window.innerHeight-.5)*2},this.onVisibility=()=>{document.hidden?this.stop():this.reducedMotion||this.start()},window.addEventListener("resize",this.onResize),window.addEventListener("pointermove",this.onPointer),document.addEventListener("visibilitychange",this.onVisibility),this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches}buildDoor(){let t=new qs,n=rT(Rv),i=rT(LD,.25,.95),s=new rl({color:UD,roughness:.45,metalness:.85});t.add(new xn(new Ur(2.3,.14,24,96),n)),t.add(new xn(new Ur(1.82,.05,16,96),i));let a=new xn(new al(1.78,1.78,.14,64),s);a.rotation.x=Math.PI/2,a.position.z=-.06,t.add(a);for(let l=0;l<8;l++){let c=new xn(new Xa(.1,1.62,.1),i),f=l/8*Math.PI*2;c.position.set(Math.sin(f)*.95,Math.cos(f)*.95,.05),c.rotation.z=-f,t.add(c)}let r=new xn(new al(.52,.52,.3,48),n);r.rotation.x=Math.PI/2,r.position.z=.12,t.add(r);let o=new xn(new Ur(.52,.06,16,48),i);o.position.z=.28,t.add(o);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,f=new xn(new Xc(.09,16,16),i);f.position.set(Math.sin(c)*2.3,Math.cos(c)*2.3,0),t.add(f)}return t.rotation.set(.14,-.18,0),t}buildParticles(){let n=new Float32Array(1500),i=new Float32Array(500*3),s=new Zt;for(let u=0;u<500;u++){n[u*3]=(Math.random()-.5)*22,n[u*3+1]=(Math.random()-.5)*13,n[u*3+2]=(Math.random()-.5)*10-2;let d=.35+Math.random()*.5;s.setHex(Math.random()<.8?Rv:16773824).multiplyScalar(d),i[u*3]=s.r,i[u*3+1]=s.g,i[u*3+2]=s.b}let a=new ri;a.setAttribute("position",new Si(n,3)),a.setAttribute("color",new Si(i,3));let r=document.createElement("canvas");r.width=64,r.height=64;let o=r.getContext("2d"),l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.35,"rgba(255,255,255,0.7)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,64,64);let c=new Hc(r),f=new sl({size:.14,map:c,vertexColors:!0,transparent:!0,opacity:.75,blending:jc,depthWrite:!1,sizeAttenuation:!0}),p=new zc(a,f);return p.userData.speeds=new Float32Array(500).map(()=>.05+Math.random()*.12),p.userData.sprite=c,p}setMode(t){this.mode=t,this.targets=t==="ambient"?{doorScale:.42,doorX:5.8,doorY:-2.7,doorZ:-2.6,camZ:8.2,spin:.02,particleOpacity:.3,tiltX:.1,tiltY:-.12}:{doorScale:.5,doorX:3.4,doorY:2.4,doorZ:-1.5,camZ:8,spin:.05,particleOpacity:.65,tiltX:.14,tiltY:-.18},this.current||(this.current={...this.targets})}applyMode(t){this.door.scale.setScalar(t.doorScale),this.door.position.set(t.doorX,t.doorY,t.doorZ),this.camera.position.z=t.camZ,this.particles.material.opacity=t.particleOpacity,this.doorSpin=t.spin,this.baseTiltX=t.tiltX,this.baseTiltY=t.tiltY}resize(){let t=window.innerWidth,n=window.innerHeight;this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}frame(){if(!this.running)return;this.clock.update();let t=Math.min(this.clock.getDelta(),.05),n=this.clock.getElapsed(),i=1-Math.exp(-t*2.2);for(let r of Object.keys(this.targets))this.current[r]+=(this.targets[r]-this.current[r])*i;this.applyMode(this.current),this.door.rotation.z+=this.doorSpin*t,this.door.rotation.x=this.baseTiltX+Math.sin(n*.18)*.03,this.door.rotation.y=this.baseTiltY+Math.cos(n*.14)*.04,this.pointer.x+=(this.pointerTarget.x-this.pointer.x)*.04,this.pointer.y+=(this.pointerTarget.y-this.pointer.y)*.04,this.camera.position.x=this.pointer.x*.45,this.camera.position.y=.4-this.pointer.y*.3,this.camera.lookAt(0,.2,0);let s=this.particles.geometry.attributes.position,a=this.particles.userData.speeds;for(let r=0;r<a.length;r++){let o=s.getY(r)+a[r]*t;o>6.5&&(o=-6.5),s.setY(r,o)}s.needsUpdate=!0,this.particles.rotation.y=Math.sin(n*.02)*.08,this.renderer.render(this.scene,this.camera),this.raf=requestAnimationFrame(()=>this.frame())}start(){if(!this.running){if(this.reducedMotion){this.applyMode(this.targets),this.renderer.render(this.scene,this.camera);return}this.running=!0,this.clock.reset(),this.raf=requestAnimationFrame(()=>this.frame())}}stop(){this.running=!1,cancelAnimationFrame(this.raf)}dispose(){this.stop(),window.removeEventListener("resize",this.onResize),window.removeEventListener("pointermove",this.onPointer),document.removeEventListener("visibilitychange",this.onVisibility),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>{n.map&&n.map.dispose(),n.dispose()})}),this.particles.userData.sprite&&this.particles.userData.sprite.dispose(),this.renderer.dispose()}};var hT=Ze(Kn());function uT({mode:e}){let t=(0,Ka.useRef)(null),n=(0,Ka.useRef)(null),[i,s]=(0,Ka.useState)(!1);return(0,Ka.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||navigator.connection&&navigator.connection.saveData){s(!0);return}let a=null;try{a=new Qd(t.current),n.current=a,a.setMode(e),a.start()}catch(r){console.error("Cinematic scene failed to start:",r),s(!0)}return()=>{a&&a.dispose(),n.current=null}},[]),(0,Ka.useEffect)(()=>{n.current&&n.current.setMode(e)},[e]),i?null:(0,hT.jsx)("canvas",{id:"cinemaCanvas",ref:t,className:"cinema-canvas","aria-hidden":"true"})}var Jt=Ze(ji());var Ee=Ze(ji());async function fT(e,t){let n=new TextEncoder,i=crypto.getRandomValues(new Uint8Array(16)),s=crypto.getRandomValues(new Uint8Array(12)),a=await crypto.subtle.importKey("raw",n.encode(t),"PBKDF2",!1,["deriveKey"]),r=await crypto.subtle.deriveKey({name:"PBKDF2",salt:i,iterations:2e5,hash:"SHA-256"},a,{name:"AES-GCM",length:256},!1,["encrypt"]),o=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:s},r,e)),l=new Uint8Array(28+o.length);return l.set(i,0),l.set(s,16),l.set(o,28),l}async function dT(e,t){let n=new TextEncoder,i=e.slice(0,16),s=e.slice(16,28),a=e.slice(28),r=await crypto.subtle.importKey("raw",n.encode(t),"PBKDF2",!1,["deriveKey"]),o=await crypto.subtle.deriveKey({name:"PBKDF2",salt:i,iterations:2e5,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["decrypt"]);return await crypto.subtle.decrypt({name:"AES-GCM",iv:s},o,a)}var gl=Ze(ji()),We=Ze(Kn()),Fr={theme:"dark",accent:"#c9a227",app_name:"VAULT",welcome_message:"Armored vault \u2014 your files, locked down.",density:"comfortable"},mT=["#c9a227","#5b8cff","#22c55e","#f59e0b","#ef4444","#a855f7"];function PD(e){return{length:e.length>=8,letter:/[A-Za-z]/.test(e),number:/[0-9]/.test(e),special:/[!@#$%^&*_\-+=]/.test(e)}}function fu(e){return e?e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":e<1024*1024*1024?(e/1024/1024).toFixed(1)+" MB":(e/1024/1024/1024).toFixed(2)+" GB":"0 B"}function Qa(e){if(!e)return"";let t=new Date(e);return Number.isNaN(t.getTime())?String(e).slice(0,10):t.toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"})}function ja({small:e}){return(0,We.jsxs)("svg",{className:e?"shield-mark small":"shield-mark",viewBox:"0 0 24 26",fill:"none","aria-hidden":"true",children:[(0,We.jsx)("path",{d:"M12 1 L22 5 V13 C22 19 17 23.5 12 25 C7 23.5 2 19 2 13 V5 Z",stroke:"#c9a227",strokeWidth:"1.6",fill:"rgba(201,162,39,.12)"}),(0,We.jsx)("path",{d:"M8 12.5 L11 15.5 L16.5 9.5",stroke:"#c9a227",strokeWidth:"1.8",fill:"none"})]})}function $d({password:e,id:t}){let n=PD(e);return(0,We.jsx)("ul",{id:t,className:"checklist",children:[["length","At least 8 characters"],["letter","At least one letter"],["number","At least one number"],["special","At least one special character (! @ # $ % ^ & * _ - + =)"]].map(([s,a])=>(0,We.jsx)("li",{"data-rule":s,className:n[s]?"done":"",children:a},s))})}var pT={home:"M3 11.5 12 4l9 7.5M5.5 10v9h13v-9",files:"M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z",upload:"M12 19V6m0 0-5 5m5-5 5 5M4 21h16",share:"M13 5.5 20 12l-7 6.5v-4C7 14.5 4.5 16 3 19c0-6 3.5-10 10-10.5z",activity:"M4 19V5m0 14h16M8 15v-4m4 4V8m4 7v-6",settings:"M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14.2 3h-4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2l.4 2.7h4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z",info:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5m0-8.5v.01",search:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.5 20.5 16.6 16.6",download:"M12 5v13m0 0 5-5m-5 5-5-5M4 21h16",pin:"M9 4h6l-1 7 3.5 3.5H6.5L10 11zM12 14.5V21",copy:"M9 9h10v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",trash:"M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v6m4-6v6",tag:"M3.5 12.5v-9h9L21 12l-8.5 8.5zM7.5 7.5h.01",x:"M6 6l12 12M18 6 6 18",check:"m4.5 12.5 5 5 10-11",lock:"M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5zM12 15v3",key:"M14.5 14.5A5 5 0 1 1 19.5 9.5a5 5 0 0 1-5 5zM14.5 14.5 4 21l-1-4 3-1-1-3 4.5-1.5",clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2",shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2.2 2.2L15.5 10",eye:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",logout:"M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11",zap:"M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z",layers:"m12 3 9 5-9 5-9-5zM3 13l9 5 9-5",grid:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",list:"M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"};function jt({name:e,size:t=20}){return(0,We.jsx)("svg",{className:"icon",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,We.jsx)("path",{d:pT[e]||pT.info})})}function tp(e){let t=String(e||"").split(".").pop().toLowerCase();return["png","jpg","jpeg","gif","webp","svg","heic"].includes(t)?"IMG":["mp4","mov","mkv","webm"].includes(t)?"VID":["mp3","wav","ogg","flac","m4a"].includes(t)?"AUD":t==="pdf"?"PDF":["zip","rar","7z","tar","gz"].includes(t)?"ZIP":["doc","docx","txt","md","rtf","odt"].includes(t)?"DOC":["xls","xlsx","csv","ods"].includes(t)?"XLS":["ppt","pptx","odp"].includes(t)?"PPT":["js","jsx","ts","py","rs","go","java","c","cpp","html","css","json"].includes(t)?"CODE":(t||"?").slice(0,4).toUpperCase()}function gT({toasts:e,dismiss:t}){return(0,We.jsx)("div",{className:"toasts",role:"status","aria-live":"polite",children:e.map(n=>(0,We.jsxs)("div",{className:"toast "+(n.kind||""),children:[(0,We.jsx)(jt,{name:n.kind==="error"?"x":"check",size:16}),(0,We.jsx)("span",{children:n.text}),(0,We.jsx)("button",{type:"button",className:"toastx","aria-label":"Dismiss",onClick:()=>t(n.id),children:(0,We.jsx)(jt,{name:"x",size:14})})]},n.id))})}function vT({dialog:e,close:t}){let[n,i]=(0,gl.useState)(""),s=(0,gl.useRef)(null);if((0,gl.useEffect)(()=>{if(!e)return;i(e.input&&e.input.initial||"");let r=setTimeout(()=>{s.current&&s.current.focus()},40);function o(l){l.key==="Escape"&&t(null)}return document.addEventListener("keydown",o),()=>{clearTimeout(r),document.removeEventListener("keydown",o)}},[e,t]),!e)return null;let a=e.input&&!e.input.allowEmpty&&!n.trim();return(0,We.jsx)("div",{className:"scrim",onClick:()=>t(null),children:(0,We.jsxs)("div",{className:"dialog",role:"dialog","aria-modal":"true","aria-label":e.title,onClick:r=>r.stopPropagation(),children:[(0,We.jsx)("h3",{children:e.title}),e.body&&(0,We.jsx)("p",{className:"muted",children:e.body}),e.input&&(0,We.jsxs)("label",{children:[e.input.label,(0,We.jsx)("input",{ref:s,type:e.input.type||"text",placeholder:e.input.placeholder||"",autoComplete:"off",value:n,onChange:r=>i(r.target.value),onKeyDown:r=>{r.key==="Enter"&&!a&&t(n)}})]}),(0,We.jsxs)("div",{className:"dialogrow",children:[(0,We.jsx)("button",{type:"button",className:"ghost",onClick:()=>t(null),children:"Cancel"}),(0,We.jsx)("button",{type:"button",className:e.danger?"dangerbtn":"",disabled:!!a,onClick:()=>t(e.input?n:!0),children:e.confirmLabel||"Confirm"})]})]})})}var ep=[["lock","AES-256-GCM encryption","Every file is encrypted before it is stored \u2014 never plain text. Tampering is detected on download."],["shield","Browser encryption by default","Files are encrypted in your browser with WebCrypto before upload, so the server never sees the plain file."],["key","Your password, your files","Each file opens only with its file password (PBKDF2 key derivation, random salt per file)."],["eye","Fingerprint / Face ID unlock","Register a WebAuthn passkey and unlock without typing. Password login always works as fallback."],["check","Optional two-factor auth","TOTP authenticator codes with one-time backup codes. Off by default \u2014 your choice."],["share","Password share links","Share a file with a link + password, expiry and download count. Revoke any time. No account needed to receive."],["clock","File versioning","Uploading the same name keeps the old version. Download or restore any version."],["pin","Pin, organise, find fast","Pin favourites on top, label + category + notes, search across all of them, sort and filter."],["layers","Bulk everything","Select many files: pin, set category, make copies, download one ZIP, export a CSV list, delete."],["upload","Any file, up to 1 GB","Drag and drop many files at once, any type, unlimited count, per-file progress."],["zap","Live sync","Uploads, edits and deletes appear instantly in every open tab over WebSocket."],["activity","Audit log + storage usage","Every upload, download, share and delete is recorded \u2014 export the log as CSV. Vault insights show your largest file, unorganised files and old-version storage."],["settings","Make it yours","Theme, accent colour, app name, welcome message, density and profile photo \u2014 saved to your account."],["shield","Hardened by default","Security headers, rate limiting, an in-app IP firewall and locked-down CORS on every response."]];var it=Ze(Kn());function ea(e){return fu(e)}function BD(e,t){let n=document.createElement("a"),i=URL.createObjectURL(e);n.href=i,n.download=t,n.click(),URL.revokeObjectURL(i)}async function zD(e,t,n){let i=t?`/api/files/${e.file_id}/versions/${t}/download`:`/api/files/${e.file_id}/download`,s=await Hs(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:n})});if(!s.ok){let r=await s.json().catch(()=>({}));throw new Error(r.detail||"Download failed: "+s.status)}let a=await s.blob();if(s.headers.get("X-Client-Encrypted")==="true")try{let r=await dT(new Uint8Array(await a.arrayBuffer()),n);a=new Blob([r])}catch{throw new Error("Wrong file password \u2014 browser decryption failed.")}BD(a,e.filename)}function np({f:e,selectable:t,checked:n,onToggleSelect:i,onOpen:s,view:a}){return(0,it.jsxs)("li",{className:"filecard"+(n?" selected":"")+(a==="list"?" listrow":""),children:[t&&(0,it.jsx)("input",{type:"checkbox",className:"rowcheck","aria-label":"Select "+e.filename,checked:!!n,onChange:()=>i&&i(e.file_id),onClick:r=>r.stopPropagation()}),(0,it.jsxs)("button",{type:"button",className:"filemain",onClick:()=>s&&s(e),"aria-label":"Open "+e.filename,children:[(0,it.jsx)("span",{className:"filethumb","aria-hidden":"true",children:tp(e.filename)}),(0,it.jsxs)("span",{className:"filetext",children:[(0,it.jsxs)("span",{className:"name",children:[e.pinned&&(0,it.jsx)("span",{className:"pinmark",title:"Pinned",children:(0,it.jsx)(jt,{name:"pin",size:13})}),e.filename]}),(0,it.jsxs)("span",{className:"meta",children:[fu(e.size),e.category?" \xB7 "+e.category:"",e.label?" \xB7 "+e.label:""," \xB7 v"+e.current_version+" \xB7 "+Qa(e.created_at),e.client_encrypted?" \xB7 browser-encrypted":""]})]}),(0,it.jsx)("span",{className:"filechev","aria-hidden":"true",children:"\u203A"})]})]})}function yT({f:e,onClose:t,onChanged:n,notify:i,confirmAction:s,promptAction:a}){let[r,o]=(0,Ee.useState)("details"),[l,c]=(0,Ee.useState)(""),[f,p]=(0,Ee.useState)(""),[u,d]=(0,Ee.useState)(null),[v,S]=(0,Ee.useState)(null),[g,h]=(0,Ee.useState)(""),[m,x]=(0,Ee.useState)(""),[_,E]=(0,Ee.useState)("72"),[A,y]=(0,Ee.useState)(""),[M,I]=(0,Ee.useState)(e.filename||""),[w,U]=(0,Ee.useState)(e.label||""),[B,W]=(0,Ee.useState)(e.category||""),[R,G]=(0,Ee.useState)(e.notes||"");(0,Ee.useEffect)(()=>{I(e.filename||""),U(e.label||""),W(e.category||""),G(e.notes||"")},[e.file_id,e.filename,e.label,e.category,e.notes]),(0,Ee.useEffect)(()=>{function Q(ht){ht.key==="Escape"&&t()}return document.addEventListener("keydown",Q),()=>document.removeEventListener("keydown",Q)},[t]);async function Y(){try{d(await Yt(`/api/files/${e.file_id}/versions`))}catch(Q){i(Q.message,"error")}}async function X(){try{S(await Yt(`/api/files/${e.file_id}/shares`))}catch(Q){i(Q.message,"error")}}(0,Ee.useEffect)(()=>{r==="versions"&&u===null&&Y(),r==="share"&&v===null&&X()},[r]);async function lt(Q){let ht=l;if(!(!ht&&(ht=await a({title:"Download "+e.filename,body:"Enter the file password to decrypt and download.",input:{label:"File password",type:"password"},confirmLabel:"Download"}),!ht))){p("download");try{await zD(e,Q,ht),i("Downloading "+e.filename)}catch(Lt){i(Lt.message,"error")}p("")}}async function Z(){p("save");try{await Yt(`/api/files/${e.file_id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:M,label:w,category:B,notes:R})}),i("Details saved"),n()}catch(Q){i(Q.message,"error")}p("")}async function st(Q){if(await s({title:"Restore version "+Q+"?",body:"Version "+Q+" becomes the current version. Nothing is deleted.",confirmLabel:"Restore"}))try{await Yt(`/api/files/${e.file_id}/versions/${Q}/restore`,{method:"POST"}),i("Restored version "+Q),d(null),n()}catch(Lt){i(Lt.message,"error")}}async function ot(){p("copy");try{await Yt(`/api/files/${e.file_id}/duplicate`,{method:"POST"}),i("Copy made"),n()}catch(Q){i(Q.message,"error")}p("")}async function wt(){try{await Yt(`/api/files/${e.file_id}/pin`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pinned:!e.pinned})}),i(e.pinned?"Unpinned":"Pinned to top"),n()}catch(Q){i(Q.message,"error")}}async function Pt(){if(await s({title:"Delete "+e.filename+"?",body:"All versions and share links are securely deleted. This cannot be undone.",confirmLabel:"Delete",danger:!0}))try{await Yt("/api/files/"+e.file_id,{method:"DELETE"}),i("Deleted "+e.filename),t(),n()}catch(ht){i(ht.message,"error")}}async function j(){p("share");try{let Q=await Yt(`/api/files/${e.file_id}/share`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:m,file_password:g,expires_in_hours:Number(_)||72})});y(window.location.origin+Q.url),S(null),i("Share link created")}catch(Q){i(Q.message,"error")}p("")}async function mt(Q){if(await s({title:"Revoke this share link?",body:"Anyone with the link loses access immediately.",confirmLabel:"Revoke",danger:!0}))try{await Yt(`/api/files/${e.file_id}/shares/${encodeURIComponent(Q)}`,{method:"DELETE"}),i("Share link revoked"),S(null),X()}catch(Lt){i(Lt.message,"error")}}async function Et(Q){try{await navigator.clipboard.writeText(Q),i("Link copied")}catch{i("Copy failed \u2014 select the link and copy it manually.","error")}}return(0,it.jsx)("div",{className:"scrim drawer-scrim",onClick:t,children:(0,it.jsxs)("aside",{className:"drawer",role:"dialog","aria-modal":"true","aria-label":e.filename,onClick:Q=>Q.stopPropagation(),children:[(0,it.jsxs)("div",{className:"drawerhead",children:[(0,it.jsx)("span",{className:"filethumb big","aria-hidden":"true",children:tp(e.filename)}),(0,it.jsxs)("div",{className:"drawertitle",children:[(0,it.jsx)("h3",{children:e.filename}),(0,it.jsxs)("p",{className:"meta",children:[fu(e.size)," \xB7 version ",e.current_version," \xB7 ",Qa(e.created_at),e.client_encrypted?" \xB7 browser-encrypted":" \xB7 server-encrypted",e.pinned?" \xB7 pinned":""]})]}),(0,it.jsx)("button",{type:"button",className:"iconbtn","aria-label":"Close",onClick:t,children:(0,it.jsx)(jt,{name:"x"})})]}),(0,it.jsxs)("div",{className:"draweractions",children:[(0,it.jsxs)("button",{type:"button",onClick:()=>lt(),disabled:f==="download",children:[(0,it.jsx)(jt,{name:"download",size:17})," Download"]}),(0,it.jsxs)("button",{type:"button",className:"ghost",onClick:wt,children:[(0,it.jsx)(jt,{name:"pin",size:17})," ",e.pinned?"Unpin":"Pin"]}),(0,it.jsxs)("button",{type:"button",className:"ghost",onClick:ot,disabled:f==="copy",children:[(0,it.jsx)(jt,{name:"copy",size:17})," Make a copy"]})]}),(0,it.jsxs)("label",{className:"dlpw",children:["File password (for download)",(0,it.jsx)("input",{type:"password",placeholder:"File password",autoComplete:"off",value:l,onChange:Q=>c(Q.target.value),onKeyDown:Q=>{Q.key==="Enter"&&lt()}})]}),(0,it.jsx)("div",{className:"tabs",role:"tablist","aria-label":"File sections",children:[["details","Edit details"],["versions","Versions"],["share","Share"]].map(([Q,ht])=>(0,it.jsx)("button",{type:"button",role:"tab","aria-selected":r===Q,className:"tab"+(r===Q?" active":""),onClick:()=>o(Q),children:ht},Q))}),r==="details"&&(0,it.jsxs)("div",{className:"tabbody",children:[(0,it.jsxs)("label",{children:["Filename",(0,it.jsx)("input",{type:"text",placeholder:"e.g. passport.pdf",value:M,onChange:Q=>I(Q.target.value)})]}),(0,it.jsxs)("label",{children:["Label",(0,it.jsx)("input",{type:"text",placeholder:"e.g. Passport scan",value:w,onChange:Q=>U(Q.target.value)})]}),(0,it.jsxs)("label",{children:["Category",(0,it.jsx)("input",{type:"text",placeholder:"e.g. Personal",value:B,onChange:Q=>W(Q.target.value)})]}),(0,it.jsxs)("label",{children:["Notes",(0,it.jsx)("input",{type:"text",placeholder:"Optional",value:R,onChange:Q=>G(Q.target.value)})]}),(0,it.jsx)("button",{type:"button",onClick:Z,disabled:f==="save",children:"Save details"}),(0,it.jsxs)("div",{className:"dangerzone",children:[(0,it.jsx)("p",{className:"muted",children:"Securely delete this file and every version."}),(0,it.jsxs)("button",{type:"button",className:"dangerbtn",onClick:Pt,children:[(0,it.jsx)(jt,{name:"trash",size:16})," Delete file"]})]})]}),r==="versions"&&(0,it.jsxs)("div",{className:"tabbody",children:[u===null&&(0,it.jsx)("p",{className:"muted",children:"Loading versions\u2026"}),u&&u.length===0&&(0,it.jsx)("p",{className:"muted",children:"No versions."}),u&&u.map(Q=>(0,it.jsxs)("div",{className:"versionrow",children:[(0,it.jsxs)("span",{children:[(0,it.jsxs)("strong",{children:["v",Q.version]})," \xB7 ",fu(Q.size)," \xB7 ",Qa(Q.created_at),Q.version===e.current_version&&(0,it.jsx)("span",{className:"pill",children:"current"})]}),(0,it.jsx)("button",{type:"button",className:"ghost small",onClick:()=>lt(Q.version),children:"Download"}),Q.version!==e.current_version&&(0,it.jsx)("button",{type:"button",className:"ghost small",onClick:()=>st(Q.version),children:"Restore"})]},Q.version))]}),r==="share"&&(0,it.jsxs)("div",{className:"tabbody",children:[(0,it.jsx)("p",{className:"muted",children:"Create a password-protected link. The receiver needs no account \u2014 just the link and the share password."}),(0,it.jsxs)("label",{children:["File password (to create the share)",(0,it.jsx)("input",{type:"password",placeholder:"File password",autoComplete:"off",value:g,onChange:Q=>h(Q.target.value)})]}),(0,it.jsxs)("label",{children:["Share password (at least 8 characters)",(0,it.jsx)("input",{type:"password",placeholder:"Share password",autoComplete:"off",value:m,onChange:Q=>x(Q.target.value)})]}),(0,it.jsxs)("label",{children:["Expires after",(0,it.jsxs)("select",{value:_,onChange:Q=>E(Q.target.value),children:[(0,it.jsx)("option",{value:"24",children:"24 hours"}),(0,it.jsx)("option",{value:"72",children:"3 days"}),(0,it.jsx)("option",{value:"168",children:"7 days"}),(0,it.jsx)("option",{value:"720",children:"30 days"})]})]}),(0,it.jsx)("button",{type:"button",onClick:j,disabled:f==="share",children:"Create share link"}),A&&(0,it.jsxs)("div",{className:"sharelinkbox",children:[(0,it.jsx)("code",{children:A}),(0,it.jsx)("button",{type:"button",className:"ghost small",onClick:()=>Et(A),children:"Copy link"})]}),(0,it.jsx)("h4",{children:"Existing links for this file"}),v===null&&(0,it.jsx)("p",{className:"muted",children:"Loading\u2026"}),v&&v.length===0&&(0,it.jsx)("p",{className:"muted",children:"No share links yet."}),v&&v.map(Q=>(0,it.jsxs)("div",{className:"versionrow",children:[(0,it.jsxs)("span",{children:[Q.is_active?"Active":"Revoked"," \xB7 ",Q.download_count," download",Q.download_count===1?"":"s",Q.expires_at?" \xB7 expires "+Qa(Q.expires_at):""]}),Q.is_active&&(0,it.jsxs)(it.Fragment,{children:[(0,it.jsx)("button",{type:"button",className:"ghost small",onClick:()=>Et(window.location.origin+Q.url),children:"Copy"}),(0,it.jsx)("button",{type:"button",className:"danger small",onClick:()=>mt(Q.token),children:"Revoke"})]})]},Q.token))]})]})})}function _T({appearance:e,onUploaded:t,notify:n,goFiles:i}){let[s,a]=(0,Ee.useState)([]),[r,o]=(0,Ee.useState)(""),[l,c]=(0,Ee.useState)(!0),[f,p]=(0,Ee.useState)(""),[u,d]=(0,Ee.useState)(""),[v,S]=(0,Ee.useState)(""),[g,h]=(0,Ee.useState)(""),[m,x]=(0,Ee.useState)(!1),[_,E]=(0,Ee.useState)(!1),A=(0,Ee.useRef)(null);function y(w){let U=Array.from(w).map(B=>({file:B,status:"queued"}));U.length&&a(B=>[...B,...U])}async function M(){if(h(""),!s.length){h("Choose files first.");return}if(r.length<8){h("File password must be at least 8 characters.");return}E(!0),a(w=>w.map(U=>({...U,status:"uploading\u2026"})));try{let w=new FormData;for(let G of s){let Y=G.file;if(l){let X=new Uint8Array(await G.file.arrayBuffer());Y=new Blob([await fT(X,r)],{type:G.file.type})}w.append("files",Y,G.file.name)}w.append("password",r),w.append("label",f),w.append("category",u),w.append("notes",v),w.append("client_encrypted",l?"true":"false");let U=await Yt("/api/files/upload-many",{method:"POST",body:w}),B=new Map(U.results.map(G=>[G.filename,G])),R=s.map(G=>{let Y=B.get(G.file.name);return{...G,status:Y&&Y.status==="ok"?"done":"failed: "+(Y?Y.detail:"unknown")}}).filter(G=>G.status.startsWith("failed"));a(R),o(""),A.current&&(A.current.value=""),U.failed?(h(U.failed+" file(s) failed \u2014 they are still queued, fix and retry."),n(U.failed+" upload(s) failed","error")):n(U.uploaded+" file"+(U.uploaded===1?"":"s")+" encrypted and stored"),t()}catch(w){a(U=>U.map(B=>({...B,status:"failed: "+w.message}))),h(w.message)}E(!1)}let I=s.reduce((w,U)=>w+U.file.size,0);return(0,it.jsxs)("div",{id:"panel-upload",className:"panel",children:[(0,it.jsx)("div",{className:"panelhead",children:(0,it.jsxs)("div",{children:[(0,it.jsx)("p",{className:"num",children:"Upload"}),(0,it.jsx)("h2",{children:"Your files, armored."}),(0,it.jsx)("p",{id:"welcomeMsg",className:"muted",children:e.welcome_message})]})}),(0,it.jsxs)("div",{id:"dropzone",className:m?"dropzone over":"dropzone",role:"button",tabIndex:0,"aria-label":"Add files to upload",onClick:()=>A.current&&A.current.click(),onKeyDown:w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),A.current&&A.current.click())},onDragOver:w=>{w.preventDefault(),x(!0)},onDragLeave:()=>x(!1),onDrop:w=>{w.preventDefault(),x(!1),w.dataTransfer.files.length&&y(w.dataTransfer.files)},children:[(0,it.jsx)("strong",{children:"Drag files here, or tap to add"}),(0,it.jsx)("span",{children:"Any type \xB7 up to 1 GB each \xB7 unlimited count"}),(0,it.jsx)("input",{id:"fileInput",ref:A,type:"file",multiple:!0,onChange:w=>{y(w.target.files),w.target.value=""}})]}),s.length>0&&(0,it.jsxs)(it.Fragment,{children:[(0,it.jsxs)("p",{className:"muted",children:[s.length," file",s.length===1?"":"s"," queued \xB7 ",ea(I)]}),(0,it.jsx)("ul",{id:"queueList",className:"filelist grid",children:s.map((w,U)=>(0,it.jsxs)("li",{className:"filecard listrow",children:[(0,it.jsx)("span",{className:"filethumb","aria-hidden":"true",children:tp(w.file.name)}),(0,it.jsxs)("span",{className:"filetext",children:[(0,it.jsx)("span",{className:"name",children:w.file.name}),(0,it.jsxs)("span",{className:"meta",children:[ea(w.file.size)," \xB7 ",w.file.type||"unknown type"," \xB7 ",w.status]})]}),(0,it.jsx)("button",{type:"button",className:"ghost small",onClick:()=>a(B=>B.filter((W,R)=>R!==U)),children:"Remove"})]},w.file.name+U))})]}),(0,it.jsxs)("div",{className:"formgrid",children:[(0,it.jsxs)("label",{children:["File password",(0,it.jsx)("input",{id:"filePassword",type:"password",placeholder:"At least 8 characters",autoComplete:"off",value:r,onChange:w=>o(w.target.value)}),(0,it.jsx)("span",{className:"hint",children:"One password for this batch. You need it to download \u2014 it is never stored."})]}),(0,it.jsxs)("label",{children:["Label",(0,it.jsx)("input",{id:"label",placeholder:"e.g. Passport scan",value:f,onChange:w=>p(w.target.value)})]}),(0,it.jsxs)("label",{children:["Category",(0,it.jsx)("input",{id:"category",placeholder:"e.g. Personal",value:u,onChange:w=>d(w.target.value)})]}),(0,it.jsxs)("label",{children:["Notes",(0,it.jsx)("input",{id:"notes",placeholder:"Optional",value:v,onChange:w=>S(w.target.value)})]})]}),(0,it.jsxs)("label",{className:"checkline",children:[(0,it.jsx)("input",{id:"clientEncrypt",type:"checkbox",className:"check",checked:l,onChange:w=>c(w.target.checked)}),(0,it.jsxs)("span",{children:["Encrypt in my browser first",(0,it.jsx)("span",{className:"hint",children:"Recommended \u2014 the server only ever stores ciphertext."})]})]}),g&&(0,it.jsx)("p",{id:"uploadError",className:"error",role:"alert",children:g}),(0,it.jsxs)("div",{className:"actionrow",children:[(0,it.jsx)("button",{id:"uploadBtn",type:"button",onClick:M,disabled:_,children:_?"Encrypting & uploading\u2026":"Upload all"}),i&&(0,it.jsx)("button",{type:"button",className:"ghost",onClick:i,children:"View my files"})]})]})}var Qe=Ze(ji());function Nv(){return typeof window<"u"&&!!window.PublicKeyCredential&&!!navigator.credentials&&typeof navigator.credentials.create=="function"&&typeof navigator.credentials.get=="function"}async function sp(){if(!Nv())return!1;try{if(typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable=="function")return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch{}return!1}function ip(e){let t=e.replace(/-/g,"+").replace(/_/g,"/"),n=t+"=".repeat((4-t.length%4)%4),i=atob(n),s=new Uint8Array(i.length);for(let a=0;a<i.length;a++)s[a]=i.charCodeAt(a);return s}function $a(e){let t="",n=e instanceof Uint8Array?e:new Uint8Array(e);for(let i=0;i<n.length;i++)t+=String.fromCharCode(n[i]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function xT(e){let t=await e("/api/auth/webauthn/register/options",{method:"POST"}),n={challenge:ip(t.challenge),rp:t.rp,user:{id:ip(t.user.id),name:t.user.name,displayName:t.user.displayName},pubKeyCredParams:t.pubKeyCredParams,authenticatorSelection:t.authenticatorSelection,timeout:t.timeout,attestation:t.attestation},i=await navigator.credentials.create({publicKey:n}),s=i.response,a=typeof s.getTransports=="function"?s.getTransports():[];return(await e("/api/auth/webauthn/register/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:i.id,rawId:$a(i.rawId),type:i.type,transports:a,response:{attestationObject:$a(s.attestationObject),clientDataJSON:$a(s.clientDataJSON)}})})).credential_id}async function ST(e,t){let n=await e("/api/auth/webauthn/login/options",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:t})}),i={challenge:ip(n.challenge),rpId:n.rpId,allowCredentials:(n.allowCredentials||[]).map(r=>({type:r.type,id:ip(r.id)})),userVerification:n.userVerification,timeout:n.timeout},s=await navigator.credentials.get({publicKey:i}),a=s.response;return e("/api/auth/webauthn/login/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:s.id,rawId:$a(s.rawId),type:s.type,response:{authenticatorData:$a(a.authenticatorData),clientDataJSON:$a(a.clientDataJSON),signature:$a(a.signature),userHandle:a.userHandle?$a(a.userHandle):null}})})}var ft=Ze(Kn());function bT({username:e,appearance:t,applyAppearance:n,avatarUrl:i,onAvatarChanged:s,onClose:a,notify:r,confirmAction:o,promptAction:l}){let[c,f]=(0,Qe.useState)(e),[p,u]=(0,Qe.useState)("PNG, JPEG, GIF or WebP, max 2 MB."),[d,v]=(0,Qe.useState)(""),[S,g]=(0,Qe.useState)(""),[h,m]=(0,Qe.useState)(""),[x,_]=(0,Qe.useState)(""),[E,A]=(0,Qe.useState)(""),[y,M]=(0,Qe.useState)(""),[I,w]=(0,Qe.useState)(""),[U,B]=(0,Qe.useState)("Loading\u2026"),[W,R]=(0,Qe.useState)(null),[G,Y]=(0,Qe.useState)(""),[X,lt]=(0,Qe.useState)(""),[Z,st]=(0,Qe.useState)(""),[ot,wt]=(0,Qe.useState)([]),[Pt,j]=(0,Qe.useState)(!1),[mt,Et]=(0,Qe.useState)(""),Q=(0,Qe.useRef)(null);async function ht(){try{let _t=await Yt("/api/auth/2fa/status");B(_t.totp_enabled?"2FA is on \u2014 login asks for a code after your password.":"2FA is off. Turn it on for extra protection \u2014 or leave it off.")}catch{B("Could not load 2FA status.")}}async function Lt(){try{wt(await Yt("/api/auth/webauthn/credentials"))}catch{wt([])}}(0,Qe.useEffect)(()=>{ht(),Lt();let _t=!1;return sp().then(Vt=>{_t||j(Vt)}),()=>{_t=!0}},[]);async function Ge(){let _t=Q.current&&Q.current.files[0];if(!_t){u("Choose an image first.");return}if(_t.size>2*1024*1024){u("That image is over 2 MB \u2014 pick a smaller one.");return}u("Uploading\u2026");try{let Vt=new FormData;Vt.append("avatar",_t);let le=await Hs("/api/settings/avatar",{method:"POST",body:Vt}),Nn=await le.json().catch(()=>({}));if(!le.ok)throw new Error(Nn.detail||"Upload failed.");u("Photo saved."),Q.current.value="",s()}catch(Vt){u(Vt.message)}}async function St(){if(m(""),!d.trim()||!S){m("Enter a new username and your password.");return}if(await o({title:"Change username?",body:"Your old username will become free \u2014 anyone can take it after this. Change your username to "+d.trim()+"?",confirmLabel:"Change username"}))try{let Vt=await Yt("/api/auth/change-username",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({new_username:d.trim(),password:S})});ef(Vt.username,Vt.access_token),f(Vt.username),v(""),g(""),m("Username changed to "+Vt.username+". Your old username is now free for anyone to take.")}catch(Vt){m(Vt.message)}}async function ue(){M("");try{await Yt("/api/auth/change-password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:x,new_password:E})}),M("Password changed."),_(""),A("")}catch(_t){M(_t.message)}}async function oe(_t){try{let Vt=await Yt("/api/settings/appearance",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(_t||t)});n(Vt),w("Saved.")}catch(Vt){w(Vt.message)}}async function Kt(){try{let _t=await Yt("/api/auth/2fa/setup",{method:"POST"});R(_t)}catch(_t){lt(_t.message)}}async function ze(){try{let _t=await Yt("/api/auth/2fa/enable",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:G.trim()})});st("Backup codes (save them now, each works once): "+_t.backup_codes.join(", ")),ht()}catch(_t){lt(_t.message)}}async function we(){let _t=await l({title:"Turn off 2FA",body:"Enter your account password, or leave it empty to use an authenticator code instead.",input:{label:"Account password",type:"password",allowEmpty:!0},confirmLabel:"Continue"});if(_t!==null)try{let Vt=_t?"":await l({title:"Turn off 2FA",input:{label:"Authenticator code",placeholder:"123456"},confirmLabel:"Turn off 2FA"});if(!_t&&!Vt)return;await Yt("/api/auth/2fa/disable",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(_t?{password:_t}:{code:Vt})}),ht()}catch(Vt){r(Vt.message,"error")}}async function ve(){Et("");try{let _t=await xT(Yt);return Et("Fingerprint / Face ID registered \u2014 you can now unlock with it from the login page."),Lt(),_t}catch(_t){return _t&&_t.name==="NotAllowedError"?Et("Registration was cancelled \u2014 try again when ready."):Et(_t.message||"Could not register \u2014 this device or browser may not support it."),null}}async function xe(_t){if(await o({title:"Remove this passkey?",body:"Password login still works.",confirmLabel:"Remove",danger:!0}))try{await Yt("/api/auth/webauthn/credentials/"+encodeURIComponent(_t),{method:"DELETE"}),Lt()}catch(le){Et(le.message)}}return(0,ft.jsxs)("div",{id:"panel-settings",className:"panel",children:[(0,ft.jsxs)("div",{className:"panelhead",children:[(0,ft.jsxs)("div",{children:[(0,ft.jsx)("p",{className:"num",children:"Settings"}),(0,ft.jsx)("h2",{children:"Yours."}),(0,ft.jsx)("p",{className:"muted lede",children:"Profile, security and appearance \u2014 grouped, saved to your account."})]}),(0,ft.jsx)("button",{id:"closeSettingsBtn",type:"button",className:"ghost",onClick:a,children:"Back"})]}),(0,ft.jsxs)("p",{className:"muted",id:"whoami",children:["Signed in as ",c]}),(0,ft.jsxs)("section",{className:"settingscard","aria-label":"Profile",children:[(0,ft.jsx)("h3",{children:"Profile"}),(0,ft.jsxs)("div",{className:"account",children:[i&&(0,ft.jsx)("img",{id:"avatarBig",className:"avatar big",alt:"Profile photo",src:i}),(0,ft.jsxs)("div",{children:[(0,ft.jsxs)("label",{children:["Profile photo",(0,ft.jsx)("input",{id:"avatarInput",ref:Q,type:"file",accept:"image/png,image/jpeg,image/gif,image/webp"})]}),(0,ft.jsx)("p",{id:"avatarMsg",className:"muted",children:p}),(0,ft.jsx)("button",{id:"avatarBtn",type:"button",className:"ghost",onClick:Ge,children:"Upload photo"})]})]}),(0,ft.jsx)("h4",{children:"Change username"}),(0,ft.jsx)("p",{className:"muted",children:"Your username can be changed. Your old username becomes free \u2014 anyone can take it, including you if you change back."}),(0,ft.jsxs)("label",{children:["New username",(0,ft.jsx)("input",{id:"newUsername",autoComplete:"off",placeholder:"New username",value:d,onChange:_t=>v(_t.target.value)})]}),(0,ft.jsxs)("label",{children:["Your password",(0,ft.jsx)("input",{id:"usernamePassword",type:"password",autoComplete:"current-password",placeholder:"To confirm the change",value:S,onChange:_t=>g(_t.target.value)})]}),(0,ft.jsx)("p",{id:"usernameMsg",className:"muted",children:h}),(0,ft.jsx)("button",{id:"changeUsernameBtn",type:"button",className:"ghost",onClick:St,children:"Change username"}),(0,ft.jsx)("h4",{children:"Change password"})]}),(0,ft.jsxs)("section",{className:"settingscard","aria-label":"Appearance",children:[(0,ft.jsxs)("label",{children:["Current password",(0,ft.jsx)("input",{id:"currentPassword",type:"password",autoComplete:"current-password",value:x,onChange:_t=>_(_t.target.value)})]}),(0,ft.jsxs)("label",{children:["New password",(0,ft.jsx)("input",{id:"newPassword",type:"password",autoComplete:"new-password",value:E,onChange:_t=>A(_t.target.value)})]}),(0,ft.jsx)($d,{password:E,id:"newPwChecklist"}),(0,ft.jsx)("p",{id:"pwChangeMsg",className:"muted",children:y}),(0,ft.jsx)("button",{id:"changePwBtn",type:"button",className:"ghost",onClick:ue,children:"Change password"}),(0,ft.jsx)("h3",{children:"Appearance"}),(0,ft.jsxs)("label",{children:["Theme",(0,ft.jsxs)("select",{id:"themeSelect",value:t.theme,onChange:_t=>n({...t,theme:_t.target.value}),children:[(0,ft.jsx)("option",{value:"dark",children:"Dark"}),(0,ft.jsx)("option",{value:"light",children:"Light"}),(0,ft.jsx)("option",{value:"system",children:"System"})]})]}),(0,ft.jsx)("label",{children:"Accent colour"}),(0,ft.jsx)("div",{id:"swatches",className:"swatches",children:mT.map(_t=>(0,ft.jsx)("button",{type:"button",className:t.accent.toLowerCase()===_t.toLowerCase()?"swatch selected":"swatch",style:{background:_t},title:_t,onClick:()=>n({...t,accent:_t})},_t))}),(0,ft.jsxs)("label",{children:["Custom accent",(0,ft.jsx)("input",{id:"accentInput",type:"color",value:t.accent,onChange:_t=>n({...t,accent:_t.target.value})})]}),(0,ft.jsxs)("label",{children:["App name",(0,ft.jsx)("input",{id:"appNameInput",maxLength:"40",placeholder:"VAULT",value:t.app_name,onChange:_t=>n({...t,app_name:_t.target.value||"VAULT"})})]}),(0,ft.jsxs)("label",{children:["Welcome message",(0,ft.jsx)("input",{id:"welcomeInput",maxLength:"200",placeholder:"Armored vault \u2014 your files, locked down.",value:t.welcome_message,onChange:_t=>n({...t,welcome_message:_t.target.value})})]}),(0,ft.jsxs)("label",{children:["Layout density",(0,ft.jsxs)("select",{id:"densitySelect",value:t.density,onChange:_t=>n({...t,density:_t.target.value}),children:[(0,ft.jsx)("option",{value:"comfortable",children:"Comfortable"}),(0,ft.jsx)("option",{value:"compact",children:"Compact"})]})]}),(0,ft.jsx)("p",{id:"customMsg",className:"muted",children:I}),(0,ft.jsxs)("div",{className:"row",children:[(0,ft.jsx)("button",{id:"saveCustomBtn",type:"button",onClick:oe,children:"Save my look"}),(0,ft.jsx)("button",{id:"resetCustomBtn",type:"button",className:"ghost",onClick:async()=>{n({...Fr}),await oe({...Fr}),w("Reset to the default VAULT look.")},children:"Reset to defaults"})]})]}),(0,ft.jsxs)("section",{className:"settingscard","aria-label":"Security",children:[(0,ft.jsx)("h3",{children:"Security"}),(0,ft.jsx)("h4",{children:"Two-factor authentication"}),(0,ft.jsx)("p",{className:"muted",id:"twoFaStatus",children:U}),(0,ft.jsxs)("div",{className:"row",children:[(0,ft.jsx)("button",{id:"twoFaSetupBtn",type:"button",className:"ghost",onClick:Kt,children:"Turn on 2FA"}),(0,ft.jsx)("button",{id:"twoFaDisableBtn",type:"button",className:"ghost",onClick:we,children:"Turn off 2FA"})]}),W&&(0,ft.jsxs)("div",{id:"twoFaSetupBox",children:[(0,ft.jsx)("p",{className:"muted",children:"Scan the QR code in your authenticator app, or type the secret in by hand. Then enter the 6-digit code to turn 2FA on."}),W.qr_png_base64&&(0,ft.jsx)("img",{id:"twoFaQr",alt:"2FA QR code",className:"qr",src:"data:image/png;base64,"+W.qr_png_base64}),(0,ft.jsxs)("p",{children:["Secret: ",(0,ft.jsx)("code",{id:"twoFaSecret",children:W.secret})]}),(0,ft.jsxs)("label",{children:["Authenticator code",(0,ft.jsx)("input",{id:"twoFaEnableCode",inputMode:"numeric",placeholder:"123456",value:G,onChange:_t=>Y(_t.target.value)})]}),(0,ft.jsx)("p",{id:"twoFaSetupError",className:"error",children:X}),(0,ft.jsx)("button",{id:"twoFaEnableBtn",type:"button",onClick:ze,children:"Turn on 2FA"}),(0,ft.jsx)("p",{id:"twoFaBackup",className:"muted",children:Z})]}),(0,ft.jsx)("h4",{children:"Fingerprint / Face ID"}),(0,ft.jsx)("p",{className:"muted",children:"Unlock with your fingerprint or Face ID instead of typing your password. Your password still works, and so does 2FA if it is on."}),Nv()?Pt?(0,ft.jsxs)("div",{children:[(0,ft.jsx)("button",{id:"passkeyRegisterBtn",type:"button",className:"ghost",onClick:ve,children:"Register fingerprint / Face ID"}),(0,ft.jsx)("p",{id:"passkeyMsg",className:"muted",children:mt}),(0,ft.jsxs)("ul",{id:"passkeyList",className:"filelist",children:[ot.map(_t=>(0,ft.jsxs)("li",{children:[(0,ft.jsx)("span",{className:"name",children:_t.name||"Fingerprint / Face ID"}),(0,ft.jsxs)("span",{className:"meta",children:["Added ",String(_t.created_at||"").slice(0,10)]}),(0,ft.jsx)("button",{type:"button",className:"danger",onClick:()=>xe(_t.credential_id),children:"Remove"})]},_t.credential_id)),!ot.length&&(0,ft.jsx)("li",{className:"muted",children:"No passkey registered yet."})]})]}):(0,ft.jsx)("p",{className:"muted",id:"passkeyUnavailable",children:"No fingerprint reader or Face ID was found on this device \u2014 password login still works."}):(0,ft.jsx)("p",{className:"muted",id:"passkeyUnavailable",children:"This browser does not support fingerprint / Face ID unlock \u2014 password login still works."})]})]})}var L=Ze(Kn()),Dv=[["home","Home","home"],["all","Files","files"],["upload","Upload","upload"],["shared","Shared","share"],["activity","Activity","activity"],["settings","Settings","settings"],["about","About","info"]];function MT({username:e,appearance:t,applyAppearance:n,onLogout:i}){let[s,a]=(0,Jt.useState)("home"),[r,o]=(0,Jt.useState)(!1),[l,c]=(0,Jt.useState)(!1),[f,p]=(0,Jt.useState)(""),[u,d]=(0,Jt.useState)([]),[v,S]=(0,Jt.useState)(null),[g,h]=(0,Jt.useState)(null),[m,x]=(0,Jt.useState)(!0),[_,E]=(0,Jt.useState)(""),[A,y]=(0,Jt.useState)(""),[M,I]=(0,Jt.useState)("newest"),[w,U]=(0,Jt.useState)(""),[B,W]=(0,Jt.useState)(()=>localStorage.getItem("fv_view")||"grid"),[R,G]=(0,Jt.useState)([]),[Y,X]=(0,Jt.useState)(null),[lt,Z]=(0,Jt.useState)(null),[st,ot]=(0,Jt.useState)(null),[wt,Pt]=(0,Jt.useState)(""),[j,mt]=(0,Jt.useState)([]),[Et,Q]=(0,Jt.useState)(null),ht=(0,Jt.useRef)(null),Lt=(0,Jt.useRef)(""),Ge=(0,Jt.useRef)(0),St=(0,Jt.useCallback)((N,z)=>{let at=++Ge.current;mt(vt=>[...vt.slice(-3),{id:at,text:N,kind:z}]),setTimeout(()=>mt(vt=>vt.filter(It=>It.id!==at)),4200)},[]),ue=(0,Jt.useCallback)(N=>mt(z=>z.filter(at=>at.id!==N)),[]),oe=(0,Jt.useCallback)(N=>new Promise(z=>{Q({...N,resolve:z})}),[]),Kt=(0,Jt.useCallback)(N=>{Q(z=>(z&&z.resolve(N),null))},[]),ze=(0,Jt.useCallback)(N=>oe(N),[oe]),we=(0,Jt.useCallback)(N=>oe(N),[oe]),ve=(0,Jt.useCallback)(async()=>{E("");try{d(await Yt("/api/files"))}catch(N){E(N.message)}try{S(await Yt("/api/files/usage"))}catch{}try{h(await Yt("/api/files/insights"))}catch{}x(!1)},[]),xe=(0,Jt.useCallback)(async()=>{try{let N=await Hs("/api/settings/avatar");if(!N.ok)throw new Error("no avatar");let z=await N.blob();Lt.current&&URL.revokeObjectURL(Lt.current);let at=URL.createObjectURL(z);Lt.current=at,p(at)}catch{p("")}},[]),_t=(0,Jt.useCallback)(async()=>{try{Z(await Yt("/api/files/shares"))}catch(N){St(N.message,"error"),Z([])}},[St]),Vt=(0,Jt.useCallback)(async()=>{try{ot(await Yt("/api/files/audit"))}catch(N){St(N.message,"error"),ot([])}},[St]);(0,Jt.useEffect)(()=>{let N=xc();if(!("WebSocket"in window)||!N)return;let z=new WebSocket((window.location.protocol==="https:"?"wss://":"ws://")+window.location.host+"/ws?token="+encodeURIComponent(N));return ht.current=z,z.onopen=()=>c(!0),z.onclose=()=>c(!1),z.onmessage=at=>{try{JSON.parse(at.data).type==="file_changed"&&ve()}catch{}},()=>{z.close(),ht.current=null}},[ve]),(0,Jt.useEffect)(()=>{ve(),xe()},[ve,xe]),(0,Jt.useEffect)(()=>{s==="shared"&&_t(),s==="activity"&&Vt(),(s==="all"||s==="home")&&ve()},[s,_t,Vt,ve]),(0,Jt.useEffect)(()=>{function N(z){r&&!z.target.closest(".menu")&&o(!1)}return document.addEventListener("click",N),()=>document.removeEventListener("click",N)},[r]);function le(N){a(N),o(!1),window.scrollTo({top:0})}function Nn(N){G(z=>z.includes(N)?z.filter(at=>at!==N):[...z,N])}function Qn(N){let z=N.map(vt=>vt.file_id),at=z.length>0&&z.every(vt=>R.includes(vt));G(vt=>at?vt.filter(It=>!z.includes(It)):[...new Set([...vt,...z])])}async function P(){if(!R.length)return;let N=await we({title:"Download selected (.zip)",body:"One file password is applied to all "+R.length+" selected files. Files that will not decrypt with it are skipped and named.",input:{label:"File password",type:"password"},confirmLabel:"Download ZIP"});if(N)try{let z=await Hs("/api/files/download-zip",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:R,password:N})});if(!z.ok){let Ut=await z.json().catch(()=>({}));throw new Error(Ut.detail||"Download failed: "+z.status)}let at=await z.blob(),vt=URL.createObjectURL(at),It=document.createElement("a");It.href=vt,It.download="vault-files.zip",It.click(),URL.revokeObjectURL(vt);let ut=z.headers.get("X-Zip-Skipped");ut?St("Skipped (wrong password or browser-encrypted): "+ut,"error"):St("ZIP downloaded")}catch(z){St(z.message,"error")}}async function jn(){try{let N=await Hs("/api/files/export.csv");if(!N.ok){let It=await N.json().catch(()=>({}));throw new Error(It.detail||"Export failed: "+N.status)}let z=await N.blob(),at=URL.createObjectURL(z),vt=document.createElement("a");vt.href=at,vt.download="vault-files.csv",vt.click(),URL.revokeObjectURL(at),St("File list exported (.csv)")}catch(N){St(N.message,"error")}}async function Le(){try{let N=await Hs("/api/files/audit.csv");if(!N.ok){let It=await N.json().catch(()=>({}));throw new Error(It.detail||"Export failed: "+N.status)}let z=await N.blob(),at=URL.createObjectURL(z),vt=document.createElement("a");vt.href=at,vt.download="vault-activity.csv",vt.click(),URL.revokeObjectURL(at),St("Activity log exported (.csv)")}catch(N){St(N.message,"error")}}async function Ce(N){if(R.length)try{await Yt("/api/files/pin-many",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:R,pinned:N})}),St(N?"Pin selected done":"Unpin selected done"),ve()}catch(z){St(z.message,"error")}}async function bt(){if(!R.length)return;let N=await we({title:"Set category",body:"Put all "+R.length+" selected files in one category. Leave empty to clear it.",input:{label:"Category",placeholder:"e.g. Study",allowEmpty:!0},confirmLabel:"Set category"});if(N!==null)try{await Yt("/api/files/category-many",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:R,category:N})}),St(N?"Category set to \u201C"+N+"\u201D":"Category cleared"),ve()}catch(z){St(z.message,"error")}}async function je(){if(!R.length)return;let N=await we({title:"Set label",body:"Put the same label on all "+R.length+" selected files. Leave empty to clear it.",input:{label:"Label",placeholder:"e.g. Semester 5",allowEmpty:!0},confirmLabel:"Set label"});if(N!==null)try{await Yt("/api/files/label-many",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:R,label:N})}),St(N?"Label set to \u201C"+N+"\u201D":"Label cleared"),ve()}catch(z){St(z.message,"error")}}async function Ot(){if(!(!R.length||!await ze({title:"Make copies",body:"Make a copy of "+R.length+" selected file"+(R.length===1?"":"s")+"? Copies keep every version and the same file passwords.",confirmLabel:"Make copies"})))try{await Yt("/api/files/duplicate-many",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({file_ids:R})}),St("Copies made"),ve()}catch(z){St(z.message,"error")}}async function Ft(){if(!R.length||!await ze({title:"Delete selected",body:"Securely delete "+R.length+" file"+(R.length===1?"":"s")+" (all versions)? This cannot be undone.",confirmLabel:"Delete selected",danger:!0}))return;let z=0;for(let at of R)try{await Yt("/api/files/"+at,{method:"DELETE"})}catch{z+=1}G([]),z?St(z+" file(s) could not be deleted \u2014 they are still listed.","error"):St("Selected files deleted"),ve()}async function C(N){if(await ze({title:"Revoke this share link?",body:"Anyone with the link to "+(N.filename||"this file")+" loses access immediately.",confirmLabel:"Revoke",danger:!0}))try{await Yt(`/api/files/${N.file_id}/shares/${encodeURIComponent(N.token)}`,{method:"DELETE"}),St("Share link revoked"),_t()}catch(at){St(at.message,"error")}}let b=[...u].sort((N,z)=>String(z.created_at||"").localeCompare(String(N.created_at||""))).slice(0,6),F=u.filter(N=>N.pinned),ct=A.trim().toLowerCase(),et=ct?u.filter(N=>[N.filename,N.label,N.category,N.notes].some(z=>String(z||"").toLowerCase().includes(ct))):u,pt=[...new Set(u.map(N=>String(N.category||"").trim()).filter(Boolean))].sort(),J=[...w?et.filter(N=>String(N.category||"").trim()===w):et].sort((N,z)=>!!N.pinned!=!!z.pinned?N.pinned?-1:1:M==="oldest"?String(N.created_at||"").localeCompare(String(z.created_at||"")):M==="name"?String(N.filename||"").localeCompare(String(z.filename||"")):M==="name-desc"?String(z.filename||"").localeCompare(String(N.filename||"")):M==="largest"?(z.size||0)-(N.size||0):M==="smallest"?(N.size||0)-(z.size||0):String(z.created_at||"").localeCompare(String(N.created_at||""))),$=u.find(N=>N.file_id===Y)||null,dt=v&&v.by_category?Object.entries(v.by_category).sort((N,z)=>z[1].bytes-N[1].bytes):[],D=dt.length&&dt[0][1].bytes||1,tt=(st||[]).filter(N=>!wt.trim()||(N.action+" "+(N.detail||"")).toLowerCase().includes(wt.trim().toLowerCase())),K=N=>Dv.map(([z,at,vt])=>(0,L.jsxs)("button",{type:"button",className:N+(s===z?" active":""),"aria-current":s===z?"page":void 0,onClick:()=>le(z),children:[(0,L.jsx)(jt,{name:vt,size:20}),(0,L.jsx)("span",{children:at}),z==="all"&&u.length>0&&(0,L.jsx)("span",{className:"navcount",children:u.length})]},z));return(0,L.jsxs)("section",{id:"view-dashboard",className:"view appshell",children:[(0,L.jsxs)("aside",{className:"sidebar",children:[(0,L.jsxs)("div",{className:"brand",children:[(0,L.jsx)(ja,{small:!0}),(0,L.jsx)("span",{id:"dashTitle",children:t.app_name})]}),(0,L.jsx)("nav",{className:"sidenav","aria-label":"Main",children:K("navitem")}),(0,L.jsxs)("div",{className:"sidefoot",children:[(0,L.jsxs)("span",{id:"liveDot",className:l?"livedot":"livedot off",title:"Live sync",children:[(0,L.jsx)("span",{className:"livedot-dot"}),l?"live sync on":"offline"]}),(0,L.jsx)("p",{className:"muted small",children:"VAULT v5.0.3 \xB7 AES-256-GCM"})]})]}),(0,L.jsxs)("div",{className:"appmain",children:[(0,L.jsxs)("header",{className:"topbar",children:[(0,L.jsxs)("span",{className:"brand mobilebrand",children:[(0,L.jsx)(ja,{small:!0}),(0,L.jsx)("span",{children:t.app_name})]}),(0,L.jsx)("span",{className:"topgreet",children:Dv.find(([N])=>N===s)?.[1]||""}),(0,L.jsxs)("div",{className:"topright",children:[(0,L.jsxs)("button",{type:"button",className:"ghost small uploadcta",onClick:()=>le("upload"),children:[(0,L.jsx)(jt,{name:"upload",size:16})," Upload"]}),f?(0,L.jsx)("img",{id:"avatarImg",className:"avatar",alt:"Profile photo",src:f}):(0,L.jsx)("span",{className:"avatar initial","aria-hidden":"true",children:String(e||"?").charAt(0).toUpperCase()}),(0,L.jsxs)("div",{className:"menu",children:[(0,L.jsx)("button",{id:"menuBtn",type:"button",className:"ghost small","aria-haspopup":"menu","aria-expanded":r,onClick:N=>{N.stopPropagation(),o(z=>!z)},children:e}),r&&(0,L.jsxs)("div",{id:"menuDrop",className:"menudrop",role:"menu",children:[(0,L.jsx)("button",{id:"menuSettings",type:"button",onClick:()=>le("settings"),children:"Settings"}),(0,L.jsx)("button",{id:"menuCustomize",type:"button",onClick:()=>le("settings"),children:"Customize"}),(0,L.jsx)("button",{id:"menuAbout",type:"button",onClick:()=>le("about"),children:"About VAULT"}),(0,L.jsxs)("button",{id:"menuLogout",type:"button",onClick:i,children:[(0,L.jsx)(jt,{name:"logout",size:15})," Log out"]})]})]})]})]}),(0,L.jsxs)("div",{className:"dash",children:[s==="home"&&(0,L.jsxs)("div",{id:"panel-home",className:"panel",children:[(0,L.jsx)("p",{className:"num",children:"Home"}),(0,L.jsxs)("h2",{children:["Welcome back, ",e,"."]}),(0,L.jsx)("p",{className:"muted lede",children:t.welcome_message}),_&&(0,L.jsx)("p",{className:"error",role:"alert",children:_}),(0,L.jsxs)("div",{className:"statgrid",children:[(0,L.jsxs)("div",{className:"statcard",children:[(0,L.jsx)("span",{className:"statnum",children:v?v.file_count:u.length}),(0,L.jsx)("span",{className:"statlabel",children:"Files in your vault"})]}),(0,L.jsxs)("div",{className:"statcard",children:[(0,L.jsx)("span",{className:"statnum",children:v?ea(v.total_version_bytes):"\u2014"}),(0,L.jsx)("span",{className:"statlabel",children:"Encrypted storage (all versions)"})]}),(0,L.jsxs)("div",{className:"statcard",children:[(0,L.jsx)("span",{className:"statnum",children:v?v.total_versions:"\u2014"}),(0,L.jsx)("span",{className:"statlabel",children:"Versions kept"})]}),(0,L.jsxs)("div",{className:"statcard",children:[(0,L.jsx)("span",{className:"statnum",children:F.length}),(0,L.jsx)("span",{className:"statlabel",children:"Pinned files"})]})]}),(0,L.jsxs)("div",{className:"quickrow",children:[(0,L.jsxs)("button",{type:"button",onClick:()=>le("upload"),children:[(0,L.jsx)(jt,{name:"upload",size:17})," Upload files"]}),(0,L.jsxs)("button",{type:"button",className:"ghost",onClick:()=>le("all"),children:[(0,L.jsx)(jt,{name:"files",size:17})," Browse all files"]}),(0,L.jsxs)("button",{type:"button",className:"ghost",onClick:()=>le("shared"),children:[(0,L.jsx)(jt,{name:"share",size:17})," Share links"]}),(0,L.jsxs)("button",{type:"button",className:"ghost",onClick:()=>le("settings"),children:[(0,L.jsx)(jt,{name:"shield",size:17})," Security settings"]})]}),dt.length>0&&(0,L.jsxs)("section",{className:"homesection","aria-label":"Storage by category",children:[(0,L.jsx)("h3",{children:"Storage by category"}),dt.map(([N,z])=>(0,L.jsxs)("div",{className:"catbar",children:[(0,L.jsx)("span",{className:"catname",children:N}),(0,L.jsx)("span",{className:"cattrack",children:(0,L.jsx)("span",{className:"catfill",style:{width:Math.max(3,z.bytes/D*100)+"%"}})}),(0,L.jsxs)("span",{className:"catmeta",children:[z.files," \xB7 ",ea(z.bytes)]})]},N))]}),g&&g.file_count>0&&(0,L.jsxs)("section",{id:"vaultInsights",className:"homesection","aria-label":"Vault insights",children:[(0,L.jsx)("h3",{children:"Vault insights"}),(0,L.jsxs)("ul",{className:"insightlist",children:[g.largest_file&&(0,L.jsxs)("li",{children:["Largest file: ",(0,L.jsx)("strong",{children:g.largest_file.filename})," ","(",ea(g.largest_file.size),")"]}),(0,L.jsxs)("li",{children:[g.uncategorised_count," file(s) have no category"," ","and ",g.unlabelled_count," have no label"]}),(0,L.jsxs)("li",{children:[g.browser_encrypted_count," of ",g.file_count," ","file(s) were encrypted in your browser"]}),(0,L.jsxs)("li",{children:[g.files_with_old_versions," file(s) keep old"," ","versions using ",ea(g.old_version_bytes)]}),(0,L.jsxs)("li",{children:[g.active_share_count," active share link(s)"]})]})]}),F.length>0&&(0,L.jsxs)("section",{className:"homesection","aria-label":"Pinned files",children:[(0,L.jsx)("h3",{children:"Pinned"}),(0,L.jsx)("ul",{className:"filelist grid",children:F.map(N=>(0,L.jsx)(np,{f:N,onOpen:z=>X(z.file_id)},N.file_id))})]}),(0,L.jsxs)("section",{id:"panel-recent",className:"homesection","aria-label":"Recently added",children:[(0,L.jsxs)("div",{className:"sectionhead",children:[(0,L.jsx)("h3",{children:"Recently added"}),(0,L.jsx)("button",{type:"button",className:"ghost small",onClick:()=>le("all"),children:"See all"})]}),m&&(0,L.jsx)("p",{className:"muted",children:"Loading your vault\u2026"}),!m&&!b.length&&(0,L.jsxs)("div",{className:"empty",children:[(0,L.jsx)(jt,{name:"lock",size:28}),(0,L.jsx)("p",{children:(0,L.jsx)("strong",{children:"Your vault is empty."})}),(0,L.jsx)("p",{className:"muted",children:"Upload your first file \u2014 it is encrypted before it is stored."}),(0,L.jsx)("button",{type:"button",onClick:()=>le("upload"),children:"Upload a file"})]}),(0,L.jsx)("ul",{id:"recentList",className:"filelist grid",children:b.map(N=>(0,L.jsx)(np,{f:N,onOpen:z=>X(z.file_id)},N.file_id))})]})]}),s==="upload"&&(0,L.jsx)(_T,{appearance:t,notify:St,onUploaded:ve,goFiles:()=>le("all")}),s==="all"&&(0,L.jsxs)("div",{id:"panel-all",className:"panel",children:[(0,L.jsxs)("div",{className:"panelhead",children:[(0,L.jsxs)("div",{children:[(0,L.jsx)("p",{className:"num",children:"Files"}),(0,L.jsx)("h2",{children:"Everything."})]}),(0,L.jsx)("button",{id:"exportCsvBtn",type:"button",className:"ghost small",onClick:jn,children:"Export list (.csv)"})]}),(0,L.jsxs)("div",{className:"filetoolbar",children:[(0,L.jsxs)("label",{className:"searchwrap",children:[(0,L.jsx)(jt,{name:"search",size:17}),(0,L.jsx)("input",{id:"search",type:"search",placeholder:"Search by name, label, category or notes","aria-label":"Search by name, label, category or notes",value:A,onChange:N=>y(N.target.value)})]}),(0,L.jsxs)("label",{className:"sortrow",htmlFor:"categorySelect",children:["Category",(0,L.jsxs)("select",{id:"categorySelect",value:w,onChange:N=>U(N.target.value),children:[(0,L.jsx)("option",{value:"",children:"All categories"}),pt.map(N=>(0,L.jsx)("option",{value:N,children:N},N))]})]}),(0,L.jsxs)("label",{className:"sortrow",htmlFor:"sortSelect",children:["Sort",(0,L.jsxs)("select",{id:"sortSelect",value:M,onChange:N=>I(N.target.value),children:[(0,L.jsx)("option",{value:"newest",children:"Newest first"}),(0,L.jsx)("option",{value:"oldest",children:"Oldest first"}),(0,L.jsx)("option",{value:"name",children:"Name A\u2013Z"}),(0,L.jsx)("option",{value:"name-desc",children:"Name Z\u2013A"}),(0,L.jsx)("option",{value:"largest",children:"Largest first"}),(0,L.jsx)("option",{value:"smallest",children:"Smallest first"})]})]}),(0,L.jsxs)("div",{className:"viewtoggle",role:"group","aria-label":"View mode",children:[(0,L.jsx)("button",{type:"button","aria-label":"Grid view","aria-pressed":B==="grid",className:B==="grid"?"active":"",onClick:()=>{W("grid"),localStorage.setItem("fv_view","grid")},children:(0,L.jsx)(jt,{name:"grid",size:17})}),(0,L.jsx)("button",{type:"button","aria-label":"List view","aria-pressed":B==="list",className:B==="list"?"active":"",onClick:()=>{W("list"),localStorage.setItem("fv_view","list")},children:(0,L.jsx)(jt,{name:"list",size:17})})]})]}),(ct||w)&&(0,L.jsxs)("p",{id:"matchCount",className:"muted",children:[J.length," of ",u.length," file",u.length===1?"":"s"," match",ct?` \u201C${A.trim()}\u201D`:"",ct&&w?" in ":"",w?`category \u201C${w}\u201D`:""]}),(0,L.jsx)("p",{id:"usageLine",className:"muted",children:v&&`Storage: ${v.file_count} file${v.file_count===1?"":"s"} \xB7 ${ea(v.total_bytes)}`+(v.total_versions>v.file_count?` \xB7 ${v.total_versions} versions using ${ea(v.total_version_bytes)} in total`:"")}),J.length>0&&(0,L.jsxs)("label",{className:"checkline selectallrow",children:[(0,L.jsx)("input",{id:"selectAll",type:"checkbox",className:"rowcheck",checked:J.every(N=>R.includes(N.file_id)),onChange:()=>Qn(J)}),"Select all ",J.length," shown",R.length>0&&(0,L.jsxs)("span",{className:"pill",children:[R.length," selected"]})]}),_&&(0,L.jsx)("p",{id:"listError",className:"error",role:"alert",children:_}),m&&(0,L.jsx)("p",{className:"muted",children:"Loading your files\u2026"}),(0,L.jsx)("ul",{id:"fileList",className:"filelist "+B,children:J.map(N=>(0,L.jsx)(np,{f:N,view:B,selectable:!0,checked:R.includes(N.file_id),onToggleSelect:Nn,onOpen:z=>X(z.file_id)},N.file_id))}),!m&&!u.length&&(0,L.jsxs)("div",{className:"empty",children:[(0,L.jsx)(jt,{name:"files",size:28}),(0,L.jsx)("p",{children:(0,L.jsx)("strong",{children:"No files yet."})}),(0,L.jsx)("p",{className:"muted",children:"Upload your first one \u2014 any type, up to 1 GB."}),(0,L.jsx)("button",{type:"button",onClick:()=>le("upload"),children:"Upload"})]}),u.length>0&&!J.length&&(0,L.jsxs)("div",{className:"empty",children:[(0,L.jsx)(jt,{name:"search",size:28}),(0,L.jsxs)("p",{children:["No files match",ct?` \u201C${A.trim()}\u201D`:"",w?` in category \u201C${w}\u201D`:""," \u2014 try a different word."]}),(0,L.jsx)("button",{type:"button",className:"ghost",onClick:()=>{y(""),U("")},children:"Clear search & filter"})]})]}),s==="shared"&&(0,L.jsxs)("div",{id:"panel-shared",className:"panel",children:[(0,L.jsx)("p",{className:"num",children:"Shared"}),(0,L.jsx)("h2",{children:"Share links."}),(0,L.jsx)("p",{className:"muted lede",children:"Every password-protected link you have created. Receivers need no account \u2014 just the link and its password. Revoke any link to cut access instantly. Create new links from a file\u2019s Share tab."}),lt===null&&(0,L.jsx)("p",{className:"muted",children:"Loading share links\u2026"}),lt&&lt.length===0&&(0,L.jsxs)("div",{className:"empty",children:[(0,L.jsx)(jt,{name:"share",size:28}),(0,L.jsx)("p",{children:(0,L.jsx)("strong",{children:"No share links yet."})}),(0,L.jsx)("p",{className:"muted",children:"Open any file and use its Share tab."}),(0,L.jsx)("button",{type:"button",onClick:()=>le("all"),children:"Browse files"})]}),(0,L.jsx)("ul",{className:"filelist list",children:(lt||[]).map(N=>(0,L.jsxs)("li",{className:"filecard listrow",children:[(0,L.jsxs)("span",{className:"filetext",children:[(0,L.jsx)("span",{className:"name",children:N.filename||N.file_id}),(0,L.jsxs)("span",{className:"meta",children:[N.is_active?"Active":"Revoked"," \xB7 ",N.download_count," download",N.download_count===1?"":"s",N.created_at?" \xB7 created "+Qa(N.created_at):"",N.expires_at?" \xB7 expires "+Qa(N.expires_at):""]})]}),N.is_active&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("button",{type:"button",className:"ghost small",onClick:async()=>{try{await navigator.clipboard.writeText(window.location.origin+N.url),St("Link copied")}catch{St("Copy failed.","error")}},children:"Copy link"}),(0,L.jsx)("button",{type:"button",className:"danger small",onClick:()=>C(N),children:"Revoke"})]})]},N.token))})]}),s==="activity"&&(0,L.jsxs)("div",{id:"panel-activity",className:"panel",children:[(0,L.jsx)("p",{className:"num",children:"Activity"}),(0,L.jsx)("h2",{children:"Audit log."}),(0,L.jsx)("p",{className:"muted lede",children:"Every upload, download, share, edit and delete on your account \u2014 recorded server-side, newest first."}),(0,L.jsx)("button",{id:"exportAuditCsvBtn",type:"button",className:"ghost small",onClick:Le,children:"Export activity (.csv)"}),(0,L.jsxs)("label",{className:"searchwrap",children:[(0,L.jsx)(jt,{name:"search",size:17}),(0,L.jsx)("input",{type:"search",placeholder:"Filter activity, e.g. share","aria-label":"Filter activity",value:wt,onChange:N=>Pt(N.target.value)})]}),st===null&&(0,L.jsx)("p",{className:"muted",children:"Loading activity\u2026"}),st&&tt.length===0&&(0,L.jsx)("p",{className:"muted",children:"No activity matches."}),(0,L.jsx)("ul",{id:"auditList",className:"auditlist",children:tt.map((N,z)=>(0,L.jsxs)("li",{children:[(0,L.jsx)("span",{className:"auditaction",children:N.action}),(0,L.jsx)("span",{className:"auditdetail",children:N.detail||""}),(0,L.jsx)("span",{className:"audittime",children:String(N.timestamp||"").slice(0,19).replace("T"," ")})]},z))})]}),s==="settings"&&(0,L.jsx)(bT,{username:e,appearance:t,applyAppearance:n,avatarUrl:f,onAvatarChanged:xe,notify:St,confirmAction:ze,promptAction:we,onClose:()=>le("home")}),s==="about"&&(0,L.jsxs)("div",{id:"panel-about",className:"panel",children:[(0,L.jsx)("p",{className:"num",children:"About"}),(0,L.jsx)("h2",{children:"Everything in your vault."}),(0,L.jsx)("p",{className:"muted lede",children:"FileVault v5.0.3 \u2014 a secure file vault. Every file is encrypted with AES-256-GCM before it is stored, and only someone with the file password can open it again."}),(0,L.jsx)("div",{className:"featuregrid",children:ep.map(([N,z,at])=>(0,L.jsxs)("article",{className:"featurecard",children:[(0,L.jsx)("span",{className:"featureicon",children:(0,L.jsx)(jt,{name:N,size:20})}),(0,L.jsx)("h3",{children:z}),(0,L.jsx)("p",{className:"muted",children:at})]},z))}),(0,L.jsxs)("section",{className:"homesection",children:[(0,L.jsx)("h3",{children:"How your files stay safe"}),(0,L.jsxs)("ol",{className:"steps",children:[(0,L.jsxs)("li",{children:[(0,L.jsx)("strong",{children:"Encrypt in your browser"})," (default) \u2014 WebCrypto seals the file before upload."]}),(0,L.jsxs)("li",{children:[(0,L.jsx)("strong",{children:"Stored as ciphertext"})," \u2014 AES-256-GCM blobs, PBKDF2 keys, random salt per file."]}),(0,L.jsxs)("li",{children:[(0,L.jsx)("strong",{children:"Opened only with the file password"})," \u2014 tampering makes decryption fail."]}),(0,L.jsxs)("li",{children:[(0,L.jsx)("strong",{children:"Deleted securely"})," \u2014 blobs are overwritten before removal."]})]}),(0,L.jsx)("p",{className:"muted",children:"Honest limit: if you forget a file password, nobody can recover that file \u2014 that is the point of the design."})]})]})]})]}),(0,L.jsx)("nav",{className:"bottomnav","aria-label":"Main",children:Dv.filter(([N])=>N!=="about").map(([N,z,at])=>(0,L.jsxs)("button",{type:"button",className:"bottomitem"+(s===N?" active":""),"aria-current":s===N?"page":void 0,onClick:()=>le(N),children:[(0,L.jsx)(jt,{name:at,size:21}),(0,L.jsx)("span",{children:z})]},N))}),R.length>0&&s==="all"&&(0,L.jsxs)("div",{className:"selectionbar",role:"toolbar","aria-label":"Bulk actions",children:[(0,L.jsxs)("strong",{children:[R.length," selected"]}),(0,L.jsxs)("button",{id:"pinSelectedBtn",type:"button",className:"ghost small",onClick:()=>Ce(!0),children:[(0,L.jsx)(jt,{name:"pin",size:15})," Pin selected"]}),(0,L.jsx)("button",{id:"unpinSelectedBtn",type:"button",className:"ghost small",onClick:()=>Ce(!1),children:"Unpin selected"}),(0,L.jsxs)("button",{id:"setCategorySelectedBtn",type:"button",className:"ghost small",onClick:bt,children:[(0,L.jsx)(jt,{name:"tag",size:15})," Set category"]}),(0,L.jsxs)("button",{id:"setLabelSelectedBtn",type:"button",className:"ghost small",onClick:je,children:[(0,L.jsx)(jt,{name:"tag",size:15})," Set label"]}),(0,L.jsxs)("button",{id:"duplicateSelectedBtn",type:"button",className:"ghost small",onClick:Ot,children:[(0,L.jsx)(jt,{name:"copy",size:15})," Make copies"]}),(0,L.jsxs)("button",{id:"downloadSelectedBtn",type:"button",className:"small",onClick:P,children:[(0,L.jsx)(jt,{name:"download",size:15})," Download selected (.zip)"]}),(0,L.jsxs)("button",{id:"deleteSelectedBtn",type:"button",className:"danger small",onClick:Ft,children:[(0,L.jsx)(jt,{name:"trash",size:15})," Delete selected"]}),(0,L.jsx)("button",{type:"button",className:"ghost small",onClick:()=>G([]),children:"Clear selection"})]}),$&&(0,L.jsx)(yT,{f:$,onClose:()=>X(null),onChanged:ve,notify:St,confirmAction:ze,promptAction:we}),(0,L.jsx)(gT,{toasts:j,dismiss:ue}),(0,L.jsx)(vT,{dialog:Et,close:Kt})]})}var rt=Ze(Kn());function FD(){try{return{...Fr,...JSON.parse(localStorage.getItem("fv_appearance")||"{}")}}catch{return{...Fr}}}function Lv(e){let t=document.documentElement,n=e.theme;n==="system"&&(n=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"),t.setAttribute("data-theme",n),t.setAttribute("data-density",e.density),t.style.setProperty("--accent",e.accent),document.title=e.app_name+" \u2014 Secure File Vault",localStorage.setItem("fv_appearance",JSON.stringify(e))}function Uv(){let[e,t]=(0,ge.useState)(xc()&&h0()?"dashboard":"login"),[n,i]=(0,ge.useState)(h0()),[s,a]=(0,ge.useState)(FD),[r,o]=(0,ge.useState)({user:"",challenge:""}),[l,c]=(0,ge.useState)(!1),[f,p]=(0,ge.useState)(""),u=(0,ge.useCallback)(g=>{let h={...Fr,...g};a(h),Lv(h)},[]);(0,ge.useEffect)(()=>{Lv(s)},[s]),(0,ge.useEffect)(()=>{let g=!1;return sp().then(h=>{g||c(h)}),()=>{g=!0}},[]),(0,ge.useEffect)(()=>{let g=()=>{s.theme==="system"&&Lv(s)},h=window.matchMedia("(prefers-color-scheme: light)");return h.addEventListener("change",g),()=>h.removeEventListener("change",g)},[s]);let d=(0,ge.useCallback)((g,h)=>{ef(g,h),i(g),t("dashboard"),window.scrollTo({top:0})},[]),v=(0,ge.useCallback)(()=>{pM(),i(""),t("login")},[]);async function S(){if(xc())try{u(await Yt("/api/settings/appearance"))}catch{}}return(0,ge.useEffect)(()=>{e==="dashboard"&&S()},[e]),(0,rt.jsxs)("main",{className:e==="dashboard"?"appmain-wrap":"landing-wrap",children:[(0,rt.jsx)(uT,{mode:e==="dashboard"?"ambient":"hero"}),e==="login"&&(0,rt.jsx)(HD,{appearance:s,biometricAvailable:l,registeredName:f,onLogin:d,onNeed2fa:(g,h)=>{o({user:g,challenge:h}),t("twofa")},onGoRegister:()=>t("register")}),e==="register"&&(0,rt.jsx)(GD,{appearance:s,onDone:g=>{p(g),t("login")},onBack:()=>t("login")}),e==="twofa"&&(0,rt.jsx)(VD,{pending:r,onLogin:d,onBack:()=>t("login")}),e==="dashboard"&&(0,rt.jsx)(MT,{username:n,appearance:s,applyAppearance:u,onLogout:v})]})}function HD({appearance:e,biometricAvailable:t,registeredName:n,onLogin:i,onNeed2fa:s,onGoRegister:a}){let[r,o]=(0,ge.useState)(n||""),[l,c]=(0,ge.useState)(""),[f,p]=(0,ge.useState)(!1),[u,d]=(0,ge.useState)(""),[v,S]=(0,ge.useState)(!1);async function g(){if(!r.trim()||!l){d("Enter your username and password.");return}d(""),S(!0);try{let m=await Yt("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:r.trim(),password:l})});if(m.requires_2fa){s(r.trim(),m.challenge_token||"");return}i(r.trim(),m.access_token)}catch(m){d(m.message)}finally{S(!1)}}async function h(){let m=r.trim();if(!m){d("Enter your username first, then unlock with fingerprint / Face ID.");return}d(""),S(!0);try{let x=await ST(Yt,m);if(x.requires_2fa){s(m,x.challenge_token||"");return}i(m,x.access_token)}catch(x){x&&x.name==="NotAllowedError"?d("Biometric unlock was cancelled \u2014 log in with your password instead."):d(x.message||"Biometric unlock failed \u2014 log in with your password instead.")}finally{S(!1)}}return(0,rt.jsxs)("section",{id:"view-login",className:"view landing",children:[(0,rt.jsxs)("header",{className:"landingtop",children:[(0,rt.jsxs)("span",{className:"brand",children:[(0,rt.jsx)(ja,{small:!0}),(0,rt.jsx)("span",{children:e.app_name})]}),(0,rt.jsxs)("nav",{"aria-label":"Page",children:[(0,rt.jsx)("a",{href:"#features",children:"Features"}),(0,rt.jsx)("a",{href:"#security",children:"Security"}),(0,rt.jsx)("a",{href:"#how",children:"How it works"})]}),(0,rt.jsx)("button",{type:"button",className:"ghost small",onClick:a,children:"Create account"})]}),(0,rt.jsxs)("div",{className:"hero",children:[(0,rt.jsxs)("div",{className:"herocopy",children:[(0,rt.jsx)("p",{className:"num",children:"FileVault v5.0.3 \xB7 Secure file vault"}),(0,rt.jsx)("h1",{id:"appTitle",className:"herotitle",children:e.app_name}),(0,rt.jsx)("p",{className:"tagline",children:"ARMORED \xB7 SECURE \xB7 YOURS"}),(0,rt.jsx)("p",{className:"herolede",children:"Your files, encrypted before they are stored \u2014 and opened only with your file password. Browser encryption by default, fingerprint unlock, password share links, version history and live sync. A website, nothing to install."}),(0,rt.jsxs)("ul",{className:"heropoints",children:[(0,rt.jsxs)("li",{children:[(0,rt.jsx)(jt,{name:"lock",size:17})," AES-256-GCM, encrypted in your browser first"]}),(0,rt.jsxs)("li",{children:[(0,rt.jsx)(jt,{name:"eye",size:17})," Fingerprint / Face ID + optional 2FA"]}),(0,rt.jsxs)("li",{children:[(0,rt.jsx)(jt,{name:"share",size:17})," Password share links, versions, audit log"]}),(0,rt.jsxs)("li",{children:[(0,rt.jsx)(jt,{name:"upload",size:17})," Any file type, up to 1 GB, unlimited count"]})]})]}),(0,rt.jsxs)("div",{className:"auth",children:[(0,rt.jsx)(ja,{}),(0,rt.jsx)("h2",{className:"authtitle",children:"Welcome back"}),(0,rt.jsx)("p",{className:"muted",children:"Sign in to your vault."}),n&&(0,rt.jsxs)("p",{className:"ok",role:"status",children:["Account created for ",n," \u2014 log in to open your vault."]}),(0,rt.jsxs)("form",{onSubmit:m=>{m.preventDefault(),g()},children:[(0,rt.jsxs)("label",{children:["Username",(0,rt.jsx)("input",{id:"username",autoComplete:"username",placeholder:"Username",value:r,onChange:m=>o(m.target.value)})]}),(0,rt.jsxs)("label",{children:["Password",(0,rt.jsxs)("span",{className:"pwrow",children:[(0,rt.jsx)("input",{id:"password",type:f?"text":"password",autoComplete:"current-password",placeholder:"Password",value:l,onChange:m=>c(m.target.value)}),(0,rt.jsx)("button",{type:"button",className:"ghost small pwshow","aria-label":f?"Hide password":"Show password",onClick:()=>p(m=>!m),children:(0,rt.jsx)(jt,{name:"eye",size:16})})]})]}),u&&(0,rt.jsx)("p",{id:"authError",className:"error",role:"alert",children:u}),(0,rt.jsx)("button",{id:"loginBtn",type:"submit",disabled:v,children:v?"Opening your vault\u2026":"Log in"})]}),t&&(0,rt.jsx)("button",{id:"biometricLoginBtn",type:"button",className:"ghost",onClick:h,disabled:v,children:"Unlock with fingerprint / Face ID"}),(0,rt.jsxs)("p",{className:"authswitch",children:["New here?"," ",(0,rt.jsx)("button",{id:"registerGoBtn",type:"button",className:"linkbtn",onClick:a,children:"Create an account"})]}),(0,rt.jsx)("p",{className:"muted small",children:"No captcha. No tracking. Your password never leaves this page unencrypted."})]})]}),(0,rt.jsxs)("section",{id:"features",className:"landingsection",children:[(0,rt.jsx)("p",{className:"num",children:"Everything inside"}),(0,rt.jsx)("h2",{children:"One vault. Every tool combined."}),(0,rt.jsx)("div",{className:"featuregrid",children:ep.map(([m,x,_])=>(0,rt.jsxs)("article",{className:"featurecard",children:[(0,rt.jsx)("span",{className:"featureicon",children:(0,rt.jsx)(jt,{name:m,size:20})}),(0,rt.jsx)("h3",{children:x}),(0,rt.jsx)("p",{className:"muted",children:_})]},x))})]}),(0,rt.jsxs)("section",{id:"security",className:"landingsection",children:[(0,rt.jsx)("p",{className:"num",children:"Security"}),(0,rt.jsx)("h2",{children:"Built like a vault, honest about limits."}),(0,rt.jsxs)("div",{className:"featuregrid three",children:[(0,rt.jsxs)("article",{className:"featurecard",children:[(0,rt.jsx)("h3",{children:"Encryption"}),(0,rt.jsx)("p",{className:"muted",children:"AES-256-GCM authenticated encryption with PBKDF2 key derivation and a random salt per file. Browser-side WebCrypto encryption is the default, so the server stores only ciphertext."})]}),(0,rt.jsxs)("article",{className:"featurecard",children:[(0,rt.jsx)("h3",{children:"Access"}),(0,rt.jsx)("p",{className:"muted",children:"JWT sessions, optional TOTP two-factor auth with backup codes, WebAuthn passkeys (only the public key is stored), rate limiting and an in-app IP firewall."})]}),(0,rt.jsxs)("article",{className:"featurecard",children:[(0,rt.jsx)("h3",{children:"Honest limit"}),(0,rt.jsx)("p",{className:"muted",children:"Forget a file password and that file cannot be recovered by anyone \u2014 including us. That is the design working as intended. Keep file passwords somewhere safe."})]})]})]}),(0,rt.jsxs)("section",{id:"how",className:"landingsection",children:[(0,rt.jsx)("p",{className:"num",children:"How it works"}),(0,rt.jsx)("h2",{children:"Three steps, then it just works."}),(0,rt.jsxs)("ol",{className:"steps big",children:[(0,rt.jsxs)("li",{children:[(0,rt.jsx)("strong",{children:"Create your account"})," \u2014 username + strong password, no captcha."]}),(0,rt.jsxs)("li",{children:[(0,rt.jsx)("strong",{children:"Upload with a file password"})," \u2014 drag, drop, encrypted in your browser first."]}),(0,rt.jsxs)("li",{children:[(0,rt.jsx)("strong",{children:"Open, share, organise"})," \u2014 download with the file password, share by link, pin and categorise, restore old versions."]})]}),(0,rt.jsx)("button",{type:"button",className:"heroccta",onClick:a,children:"Create your vault"})]})]})}function GD({appearance:e,onDone:t,onBack:n}){let[i,s]=(0,ge.useState)(""),[a,r]=(0,ge.useState)(""),[o,l]=(0,ge.useState)(""),[c,f]=(0,ge.useState)(""),[p,u]=(0,ge.useState)(!1),d=(0,ge.useRef)(null);function v(g){if(g.trim().length<3){l("");return}Yt("/api/auth/username-available?username="+encodeURIComponent(g.trim())).then(h=>{l(h.available?h.username+" is available":h.reason||"Username is not available.")}).catch(()=>{})}async function S(){f(""),u(!0);try{await Yt("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:i.trim(),password:a})}),t(i.trim())}catch(g){f(g.message)}finally{u(!1)}}return(0,rt.jsx)("section",{id:"view-register",className:"view authpage",children:(0,rt.jsxs)("div",{className:"auth",children:[(0,rt.jsx)("p",{className:"num",children:"Create account"}),(0,rt.jsx)(ja,{}),(0,rt.jsx)("h2",{className:"authtitle",children:"Open your vault"}),(0,rt.jsxs)("p",{className:"muted",children:["Join ",e.app_name," \u2014 encrypted storage, share links, versions and fingerprint unlock, free in your browser."]}),(0,rt.jsxs)("form",{onSubmit:g=>{g.preventDefault(),S()},children:[(0,rt.jsxs)("label",{children:["Username",(0,rt.jsx)("input",{id:"regUsername",autoComplete:"username",placeholder:"3\u201330 characters",value:i,onChange:g=>{s(g.target.value),clearTimeout(d.current),d.current=setTimeout(()=>v(g.target.value),400)}})]}),(0,rt.jsx)("p",{id:"regUserAvail",className:"muted","aria-live":"polite",children:o}),(0,rt.jsxs)("label",{children:["Password",(0,rt.jsx)("input",{id:"regPassword",type:"password",autoComplete:"new-password",placeholder:"Strong password",value:a,onChange:g=>r(g.target.value)})]}),(0,rt.jsx)($d,{password:a,id:"pwChecklist"}),c&&(0,rt.jsx)("p",{id:"regError",className:"error",role:"alert",children:c}),(0,rt.jsx)("button",{id:"registerBtn",type:"submit",disabled:p,children:p?"Creating\u2026":"Register"})]}),(0,rt.jsxs)("p",{className:"authswitch",children:["Already have a vault?"," ",(0,rt.jsx)("button",{id:"backToLoginBtn",type:"button",className:"linkbtn",onClick:n,children:"Back to log in"})]})]})})}function VD({pending:e,onLogin:t,onBack:n}){let[i,s]=(0,ge.useState)(""),[a,r]=(0,ge.useState)(""),[o,l]=(0,ge.useState)(!1);async function c(){r(""),l(!0);try{let f={challenge_token:e.challenge||void 0,username:e.user};/^\d{6}$/.test(i.trim())?f.code=i.trim():f.backup_code=i.trim();let p=await Yt("/api/auth/login/2fa",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)});t(e.user,p.access_token)}catch(f){r(f.message)}finally{l(!1)}}return(0,rt.jsx)("section",{id:"view-twofa",className:"view authpage",children:(0,rt.jsxs)("div",{className:"auth",children:[(0,rt.jsx)("p",{className:"num",children:"Two-factor code"}),(0,rt.jsx)(ja,{}),(0,rt.jsx)("h2",{className:"authtitle",children:"Enter your code"}),(0,rt.jsx)("p",{className:"muted",children:"Authenticator app code, or a backup code."}),(0,rt.jsxs)("form",{onSubmit:f=>{f.preventDefault(),c()},children:[(0,rt.jsxs)("label",{children:["Code",(0,rt.jsx)("input",{id:"twoFaCode",inputMode:"numeric",autoComplete:"one-time-code",placeholder:"123456",value:i,onChange:f=>s(f.target.value)})]}),a&&(0,rt.jsx)("p",{id:"twoFaError",className:"error",role:"alert",children:a}),(0,rt.jsx)("button",{id:"twoFaBtn",type:"submit",disabled:o,children:o?"Verifying\u2026":"Verify & log in"})]}),(0,rt.jsx)("button",{id:"twoFaBackBtn",type:"button",className:"ghost",onClick:n,children:"Back to log in"})]})})}var Ov=Ze(Kn());(0,ET.createRoot)(document.getElementById("root")).render((0,Ov.jsx)(TT.default.StrictMode,{children:(0,Ov.jsx)(Uv,{})}));})();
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
