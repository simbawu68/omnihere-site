(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const y of document.querySelectorAll('link[rel="modulepreload"]'))d(y);new MutationObserver(y=>{for(const x of y)if(x.type==="childList")for(const j of x.addedNodes)j.tagName==="LINK"&&j.rel==="modulepreload"&&d(j)}).observe(document,{childList:!0,subtree:!0});function g(y){const x={};return y.integrity&&(x.integrity=y.integrity),y.referrerPolicy&&(x.referrerPolicy=y.referrerPolicy),y.crossOrigin==="use-credentials"?x.credentials="include":y.crossOrigin==="anonymous"?x.credentials="omit":x.credentials="same-origin",x}function d(y){if(y.ep)return;y.ep=!0;const x=g(y);fetch(y.href,x)}})();function Wy(c){return c&&c.__esModule&&Object.prototype.hasOwnProperty.call(c,"default")?c.default:c}var xf={exports:{}},al={};var lg;function Yy(){if(lg)return al;lg=1;var c=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function g(d,y,x){var j=null;if(x!==void 0&&(j=""+x),y.key!==void 0&&(j=""+y.key),"key"in y){x={};for(var b in y)b!=="key"&&(x[b]=y[b])}else x=y;return y=x.ref,{$$typeof:c,type:d,key:j,ref:y!==void 0?y:null,props:x}}return al.Fragment=f,al.jsx=g,al.jsxs=g,al}var og;function Iy(){return og||(og=1,xf.exports=Yy()),xf.exports}var P=Iy(),Tf={exports:{}},Ve={};var ug;function Zy(){if(ug)return Ve;ug=1;var c=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),x=Symbol.for("react.consumer"),j=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),T=Symbol.for("react.suspense"),O=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.iterator;function v(K){return K===null||typeof K!="object"?null:(K=S&&K[S]||K["@@iterator"],typeof K=="function"?K:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,k={};function R(K,le,me){this.props=K,this.context=le,this.refs=k,this.updater=me||M}R.prototype.isReactComponent={},R.prototype.setState=function(K,le){if(typeof K!="object"&&typeof K!="function"&&K!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,K,le,"setState")},R.prototype.forceUpdate=function(K){this.updater.enqueueForceUpdate(this,K,"forceUpdate")};function H(){}H.prototype=R.prototype;function U(K,le,me){this.props=K,this.context=le,this.refs=k,this.updater=me||M}var L=U.prototype=new H;L.constructor=U,_(L,R.prototype),L.isPureReactComponent=!0;var C=Array.isArray;function A(){}var G={H:null,A:null,T:null,S:null},X=Object.prototype.hasOwnProperty;function I(K,le,me){var W=me.ref;return{$$typeof:c,type:K,key:le,ref:W!==void 0?W:null,props:me}}function $(K,le){return I(K.type,le,K.props)}function ue(K){return typeof K=="object"&&K!==null&&K.$$typeof===c}function pe(K){var le={"=":"=0",":":"=2"};return"$"+K.replace(/[=:]/g,function(me){return le[me]})}var ze=/\/+/g;function Ke(K,le){return typeof K=="object"&&K!==null&&K.key!=null?pe(""+K.key):le.toString(36)}function Oe(K){switch(K.status){case"fulfilled":return K.value;case"rejected":throw K.reason;default:switch(typeof K.status=="string"?K.then(A,A):(K.status="pending",K.then(function(le){K.status==="pending"&&(K.status="fulfilled",K.value=le)},function(le){K.status==="pending"&&(K.status="rejected",K.reason=le)})),K.status){case"fulfilled":return K.value;case"rejected":throw K.reason}}throw K}function re(K,le,me,W,Le){var Ie=typeof K;(Ie==="undefined"||Ie==="boolean")&&(K=null);var tt=!1;if(K===null)tt=!0;else switch(Ie){case"bigint":case"string":case"number":tt=!0;break;case"object":switch(K.$$typeof){case c:case f:tt=!0;break;case N:return tt=K._init,re(tt(K._payload),le,me,W,Le)}}if(tt)return Le=Le(K),tt=W===""?"."+Ke(K,0):W,C(Le)?(me="",tt!=null&&(me=tt.replace(ze,"$&/")+"/"),re(Le,le,me,"",function(Be){return Be})):Le!=null&&(ue(Le)&&(Le=$(Le,me+(Le.key==null||K&&K.key===Le.key?"":(""+Le.key).replace(ze,"$&/")+"/")+tt)),le.push(Le)),1;tt=0;var At=W===""?".":W+":";if(C(K))for(var de=0;de<K.length;de++)W=K[de],Ie=At+Ke(W,de),tt+=re(W,le,me,Ie,Le);else if(de=v(K),typeof de=="function")for(K=de.call(K),de=0;!(W=K.next()).done;)W=W.value,Ie=At+Ke(W,de++),tt+=re(W,le,me,Ie,Le);else if(Ie==="object"){if(typeof K.then=="function")return re(Oe(K),le,me,W,Le);throw le=String(K),Error("Objects are not valid as a React child (found: "+(le==="[object Object]"?"object with keys {"+Object.keys(K).join(", ")+"}":le)+"). If you meant to render a collection of children, use an array instead.")}return tt}function he(K,le,me){if(K==null)return K;var W=[],Le=0;return re(K,W,"","",function(Ie){return le.call(me,Ie,Le++)}),W}function Ee(K){if(K._status===-1){var le=K._result;le=le(),le.then(function(me){(K._status===0||K._status===-1)&&(K._status=1,K._result=me)},function(me){(K._status===0||K._status===-1)&&(K._status=2,K._result=me)}),K._status===-1&&(K._status=0,K._result=le)}if(K._status===1)return K._result.default;throw K._result}var He=typeof reportError=="function"?reportError:function(K){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var le=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof K=="object"&&K!==null&&typeof K.message=="string"?String(K.message):String(K),error:K});if(!window.dispatchEvent(le))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",K);return}console.error(K)},Ye={map:he,forEach:function(K,le,me){he(K,function(){le.apply(this,arguments)},me)},count:function(K){var le=0;return he(K,function(){le++}),le},toArray:function(K){return he(K,function(le){return le})||[]},only:function(K){if(!ue(K))throw Error("React.Children.only expected to receive a single React element child.");return K}};return Ve.Activity=m,Ve.Children=Ye,Ve.Component=R,Ve.Fragment=g,Ve.Profiler=y,Ve.PureComponent=U,Ve.StrictMode=d,Ve.Suspense=T,Ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,Ve.__COMPILER_RUNTIME={__proto__:null,c:function(K){return G.H.useMemoCache(K)}},Ve.cache=function(K){return function(){return K.apply(null,arguments)}},Ve.cacheSignal=function(){return null},Ve.cloneElement=function(K,le,me){if(K==null)throw Error("The argument must be a React element, but you passed "+K+".");var W=_({},K.props),Le=K.key;if(le!=null)for(Ie in le.key!==void 0&&(Le=""+le.key),le)!X.call(le,Ie)||Ie==="key"||Ie==="__self"||Ie==="__source"||Ie==="ref"&&le.ref===void 0||(W[Ie]=le[Ie]);var Ie=arguments.length-2;if(Ie===1)W.children=me;else if(1<Ie){for(var tt=Array(Ie),At=0;At<Ie;At++)tt[At]=arguments[At+2];W.children=tt}return I(K.type,Le,W)},Ve.createContext=function(K){return K={$$typeof:j,_currentValue:K,_currentValue2:K,_threadCount:0,Provider:null,Consumer:null},K.Provider=K,K.Consumer={$$typeof:x,_context:K},K},Ve.createElement=function(K,le,me){var W,Le={},Ie=null;if(le!=null)for(W in le.key!==void 0&&(Ie=""+le.key),le)X.call(le,W)&&W!=="key"&&W!=="__self"&&W!=="__source"&&(Le[W]=le[W]);var tt=arguments.length-2;if(tt===1)Le.children=me;else if(1<tt){for(var At=Array(tt),de=0;de<tt;de++)At[de]=arguments[de+2];Le.children=At}if(K&&K.defaultProps)for(W in tt=K.defaultProps,tt)Le[W]===void 0&&(Le[W]=tt[W]);return I(K,Ie,Le)},Ve.createRef=function(){return{current:null}},Ve.forwardRef=function(K){return{$$typeof:b,render:K}},Ve.isValidElement=ue,Ve.lazy=function(K){return{$$typeof:N,_payload:{_status:-1,_result:K},_init:Ee}},Ve.memo=function(K,le){return{$$typeof:O,type:K,compare:le===void 0?null:le}},Ve.startTransition=function(K){var le=G.T,me={};G.T=me;try{var W=K(),Le=G.S;Le!==null&&Le(me,W),typeof W=="object"&&W!==null&&typeof W.then=="function"&&W.then(A,He)}catch(Ie){He(Ie)}finally{le!==null&&me.types!==null&&(le.types=me.types),G.T=le}},Ve.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},Ve.use=function(K){return G.H.use(K)},Ve.useActionState=function(K,le,me){return G.H.useActionState(K,le,me)},Ve.useCallback=function(K,le){return G.H.useCallback(K,le)},Ve.useContext=function(K){return G.H.useContext(K)},Ve.useDebugValue=function(){},Ve.useDeferredValue=function(K,le){return G.H.useDeferredValue(K,le)},Ve.useEffect=function(K,le){return G.H.useEffect(K,le)},Ve.useEffectEvent=function(K){return G.H.useEffectEvent(K)},Ve.useId=function(){return G.H.useId()},Ve.useImperativeHandle=function(K,le,me){return G.H.useImperativeHandle(K,le,me)},Ve.useInsertionEffect=function(K,le){return G.H.useInsertionEffect(K,le)},Ve.useLayoutEffect=function(K,le){return G.H.useLayoutEffect(K,le)},Ve.useMemo=function(K,le){return G.H.useMemo(K,le)},Ve.useOptimistic=function(K,le){return G.H.useOptimistic(K,le)},Ve.useReducer=function(K,le,me){return G.H.useReducer(K,le,me)},Ve.useRef=function(K){return G.H.useRef(K)},Ve.useState=function(K){return G.H.useState(K)},Ve.useSyncExternalStore=function(K,le,me){return G.H.useSyncExternalStore(K,le,me)},Ve.useTransition=function(){return G.H.useTransition()},Ve.version="19.2.3",Ve}var cg;function Vf(){return cg||(cg=1,Tf.exports=Zy()),Tf.exports}var J=Vf(),Af={exports:{}},il={},Cf={exports:{}},_f={};var fg;function Ky(){return fg||(fg=1,(function(c){function f(re,he){var Ee=re.length;re.push(he);e:for(;0<Ee;){var He=Ee-1>>>1,Ye=re[He];if(0<y(Ye,he))re[He]=he,re[Ee]=Ye,Ee=He;else break e}}function g(re){return re.length===0?null:re[0]}function d(re){if(re.length===0)return null;var he=re[0],Ee=re.pop();if(Ee!==he){re[0]=Ee;e:for(var He=0,Ye=re.length,K=Ye>>>1;He<K;){var le=2*(He+1)-1,me=re[le],W=le+1,Le=re[W];if(0>y(me,Ee))W<Ye&&0>y(Le,me)?(re[He]=Le,re[W]=Ee,He=W):(re[He]=me,re[le]=Ee,He=le);else if(W<Ye&&0>y(Le,Ee))re[He]=Le,re[W]=Ee,He=W;else break e}}return he}function y(re,he){var Ee=re.sortIndex-he.sortIndex;return Ee!==0?Ee:re.id-he.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var x=performance;c.unstable_now=function(){return x.now()}}else{var j=Date,b=j.now();c.unstable_now=function(){return j.now()-b}}var T=[],O=[],N=1,m=null,S=3,v=!1,M=!1,_=!1,k=!1,R=typeof setTimeout=="function"?setTimeout:null,H=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function L(re){for(var he=g(O);he!==null;){if(he.callback===null)d(O);else if(he.startTime<=re)d(O),he.sortIndex=he.expirationTime,f(T,he);else break;he=g(O)}}function C(re){if(_=!1,L(re),!M)if(g(T)!==null)M=!0,A||(A=!0,pe());else{var he=g(O);he!==null&&Oe(C,he.startTime-re)}}var A=!1,G=-1,X=5,I=-1;function $(){return k?!0:!(c.unstable_now()-I<X)}function ue(){if(k=!1,A){var re=c.unstable_now();I=re;var he=!0;try{e:{M=!1,_&&(_=!1,H(G),G=-1),v=!0;var Ee=S;try{t:{for(L(re),m=g(T);m!==null&&!(m.expirationTime>re&&$());){var He=m.callback;if(typeof He=="function"){m.callback=null,S=m.priorityLevel;var Ye=He(m.expirationTime<=re);if(re=c.unstable_now(),typeof Ye=="function"){m.callback=Ye,L(re),he=!0;break t}m===g(T)&&d(T),L(re)}else d(T);m=g(T)}if(m!==null)he=!0;else{var K=g(O);K!==null&&Oe(C,K.startTime-re),he=!1}}break e}finally{m=null,S=Ee,v=!1}he=void 0}}finally{he?pe():A=!1}}}var pe;if(typeof U=="function")pe=function(){U(ue)};else if(typeof MessageChannel<"u"){var ze=new MessageChannel,Ke=ze.port2;ze.port1.onmessage=ue,pe=function(){Ke.postMessage(null)}}else pe=function(){R(ue,0)};function Oe(re,he){G=R(function(){re(c.unstable_now())},he)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(re){re.callback=null},c.unstable_forceFrameRate=function(re){0>re||125<re?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<re?Math.floor(1e3/re):5},c.unstable_getCurrentPriorityLevel=function(){return S},c.unstable_next=function(re){switch(S){case 1:case 2:case 3:var he=3;break;default:he=S}var Ee=S;S=he;try{return re()}finally{S=Ee}},c.unstable_requestPaint=function(){k=!0},c.unstable_runWithPriority=function(re,he){switch(re){case 1:case 2:case 3:case 4:case 5:break;default:re=3}var Ee=S;S=re;try{return he()}finally{S=Ee}},c.unstable_scheduleCallback=function(re,he,Ee){var He=c.unstable_now();switch(typeof Ee=="object"&&Ee!==null?(Ee=Ee.delay,Ee=typeof Ee=="number"&&0<Ee?He+Ee:He):Ee=He,re){case 1:var Ye=-1;break;case 2:Ye=250;break;case 5:Ye=1073741823;break;case 4:Ye=1e4;break;default:Ye=5e3}return Ye=Ee+Ye,re={id:N++,callback:he,priorityLevel:re,startTime:Ee,expirationTime:Ye,sortIndex:-1},Ee>He?(re.sortIndex=Ee,f(O,re),g(T)===null&&re===g(O)&&(_?(H(G),G=-1):_=!0,Oe(C,Ee-He))):(re.sortIndex=Ye,f(T,re),M||v||(M=!0,A||(A=!0,pe()))),re},c.unstable_shouldYield=$,c.unstable_wrapCallback=function(re){var he=S;return function(){var Ee=S;S=he;try{return re.apply(this,arguments)}finally{S=Ee}}}})(_f)),_f}var hg;function Xy(){return hg||(hg=1,Cf.exports=Ky()),Cf.exports}var Mf={exports:{}},fn={};var pg;function Py(){if(pg)return fn;pg=1;var c=Vf();function f(T){var O="https://react.dev/errors/"+T;if(1<arguments.length){O+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)O+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+T+"; visit "+O+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function g(){}var d={d:{f:g,r:function(){throw Error(f(522))},D:g,C:g,L:g,m:g,X:g,S:g,M:g},p:0,findDOMNode:null},y=Symbol.for("react.portal");function x(T,O,N){var m=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:y,key:m==null?null:""+m,children:T,containerInfo:O,implementation:N}}var j=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function b(T,O){if(T==="font")return"";if(typeof O=="string")return O==="use-credentials"?O:""}return fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,fn.createPortal=function(T,O){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!O||O.nodeType!==1&&O.nodeType!==9&&O.nodeType!==11)throw Error(f(299));return x(T,O,null,N)},fn.flushSync=function(T){var O=j.T,N=d.p;try{if(j.T=null,d.p=2,T)return T()}finally{j.T=O,d.p=N,d.d.f()}},fn.preconnect=function(T,O){typeof T=="string"&&(O?(O=O.crossOrigin,O=typeof O=="string"?O==="use-credentials"?O:"":void 0):O=null,d.d.C(T,O))},fn.prefetchDNS=function(T){typeof T=="string"&&d.d.D(T)},fn.preinit=function(T,O){if(typeof T=="string"&&O&&typeof O.as=="string"){var N=O.as,m=b(N,O.crossOrigin),S=typeof O.integrity=="string"?O.integrity:void 0,v=typeof O.fetchPriority=="string"?O.fetchPriority:void 0;N==="style"?d.d.S(T,typeof O.precedence=="string"?O.precedence:void 0,{crossOrigin:m,integrity:S,fetchPriority:v}):N==="script"&&d.d.X(T,{crossOrigin:m,integrity:S,fetchPriority:v,nonce:typeof O.nonce=="string"?O.nonce:void 0})}},fn.preinitModule=function(T,O){if(typeof T=="string")if(typeof O=="object"&&O!==null){if(O.as==null||O.as==="script"){var N=b(O.as,O.crossOrigin);d.d.M(T,{crossOrigin:N,integrity:typeof O.integrity=="string"?O.integrity:void 0,nonce:typeof O.nonce=="string"?O.nonce:void 0})}}else O==null&&d.d.M(T)},fn.preload=function(T,O){if(typeof T=="string"&&typeof O=="object"&&O!==null&&typeof O.as=="string"){var N=O.as,m=b(N,O.crossOrigin);d.d.L(T,N,{crossOrigin:m,integrity:typeof O.integrity=="string"?O.integrity:void 0,nonce:typeof O.nonce=="string"?O.nonce:void 0,type:typeof O.type=="string"?O.type:void 0,fetchPriority:typeof O.fetchPriority=="string"?O.fetchPriority:void 0,referrerPolicy:typeof O.referrerPolicy=="string"?O.referrerPolicy:void 0,imageSrcSet:typeof O.imageSrcSet=="string"?O.imageSrcSet:void 0,imageSizes:typeof O.imageSizes=="string"?O.imageSizes:void 0,media:typeof O.media=="string"?O.media:void 0})}},fn.preloadModule=function(T,O){if(typeof T=="string")if(O){var N=b(O.as,O.crossOrigin);d.d.m(T,{as:typeof O.as=="string"&&O.as!=="script"?O.as:void 0,crossOrigin:N,integrity:typeof O.integrity=="string"?O.integrity:void 0})}else d.d.m(T)},fn.requestFormReset=function(T){d.d.r(T)},fn.unstable_batchedUpdates=function(T,O){return T(O)},fn.useFormState=function(T,O,N){return j.H.useFormState(T,O,N)},fn.useFormStatus=function(){return j.H.useHostTransitionStatus()},fn.version="19.2.3",fn}var dg;function Qy(){if(dg)return Mf.exports;dg=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(f){console.error(f)}}return c(),Mf.exports=Py(),Mf.exports}var gg;function Fy(){if(gg)return il;gg=1;var c=Xy(),f=Vf(),g=Qy();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function y(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function x(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function j(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function b(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function T(e){if(x(e)!==e)throw Error(d(188))}function O(e){var t=e.alternate;if(!t){if(t=x(e),t===null)throw Error(d(188));return t!==e?null:e}for(var n=e,s=t;;){var u=n.return;if(u===null)break;var h=u.alternate;if(h===null){if(s=u.return,s!==null){n=s;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===n)return T(u),e;if(h===s)return T(u),t;h=h.sibling}throw Error(d(188))}if(n.return!==s.return)n=u,s=h;else{for(var E=!1,B=u.child;B;){if(B===n){E=!0,n=u,s=h;break}if(B===s){E=!0,s=u,n=h;break}B=B.sibling}if(!E){for(B=h.child;B;){if(B===n){E=!0,n=h,s=u;break}if(B===s){E=!0,s=h,n=u;break}B=B.sibling}if(!E)throw Error(d(189))}}if(n.alternate!==s)throw Error(d(190))}if(n.tag!==3)throw Error(d(188));return n.stateNode.current===n?e:t}function N(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=N(e),t!==null)return t;e=e.sibling}return null}var m=Object.assign,S=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),M=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),U=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),C=Symbol.for("react.suspense"),A=Symbol.for("react.suspense_list"),G=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),I=Symbol.for("react.activity"),$=Symbol.for("react.memo_cache_sentinel"),ue=Symbol.iterator;function pe(e){return e===null||typeof e!="object"?null:(e=ue&&e[ue]||e["@@iterator"],typeof e=="function"?e:null)}var ze=Symbol.for("react.client.reference");function Ke(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ze?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case _:return"Fragment";case R:return"Profiler";case k:return"StrictMode";case C:return"Suspense";case A:return"SuspenseList";case I:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case M:return"Portal";case U:return e.displayName||"Context";case H:return(e._context.displayName||"Context")+".Consumer";case L:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case G:return t=e.displayName||null,t!==null?t:Ke(e.type)||"Memo";case X:t=e._payload,e=e._init;try{return Ke(e(t))}catch{}}return null}var Oe=Array.isArray,re=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,he=g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},He=[],Ye=-1;function K(e){return{current:e}}function le(e){0>Ye||(e.current=He[Ye],He[Ye]=null,Ye--)}function me(e,t){Ye++,He[Ye]=e.current,e.current=t}var W=K(null),Le=K(null),Ie=K(null),tt=K(null);function At(e,t){switch(me(Ie,t),me(Le,e),me(W,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ld(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ld(t),e=jd(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}le(W),me(W,e)}function de(){le(W),le(Le),le(Ie)}function Be(e){e.memoizedState!==null&&me(tt,e);var t=W.current,n=jd(t,e.type);t!==n&&(me(Le,e),me(W,n))}function ge(e){Le.current===e&&(le(W),le(Le)),tt.current===e&&(le(tt),el._currentValue=Ee)}var ve,wt;function xe(e){if(ve===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ve=t&&t[1]||"",wt=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ve+e+wt}var Mt=!1;function St(e,t){if(!e||Mt)return"";Mt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(t){var oe=function(){throw Error()};if(Object.defineProperty(oe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(oe,[])}catch(ae){var ne=ae}Reflect.construct(e,[],oe)}else{try{oe.call()}catch(ae){ne=ae}e.call(oe.prototype)}}else{try{throw Error()}catch(ae){ne=ae}(oe=e())&&typeof oe.catch=="function"&&oe.catch(function(){})}}catch(ae){if(ae&&ne&&typeof ae.stack=="string")return[ae.stack,ne.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=s.DetermineComponentFrameRoot(),E=h[0],B=h[1];if(E&&B){var Y=E.split(`
`),te=B.split(`
`);for(u=s=0;s<Y.length&&!Y[s].includes("DetermineComponentFrameRoot");)s++;for(;u<te.length&&!te[u].includes("DetermineComponentFrameRoot");)u++;if(s===Y.length||u===te.length)for(s=Y.length-1,u=te.length-1;1<=s&&0<=u&&Y[s]!==te[u];)u--;for(;1<=s&&0<=u;s--,u--)if(Y[s]!==te[u]){if(s!==1||u!==1)do if(s--,u--,0>u||Y[s]!==te[u]){var ie=`
`+Y[s].replace(" at new "," at ");return e.displayName&&ie.includes("<anonymous>")&&(ie=ie.replace("<anonymous>",e.displayName)),ie}while(1<=s&&0<=u);break}}}finally{Mt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?xe(n):""}function Yt(e,t){switch(e.tag){case 26:case 27:case 5:return xe(e.type);case 16:return xe("Lazy");case 13:return e.child!==t&&t!==null?xe("Suspense Fallback"):xe("Suspense");case 19:return xe("SuspenseList");case 0:case 15:return St(e.type,!1);case 11:return St(e.type.render,!1);case 1:return St(e.type,!0);case 31:return xe("Activity");default:return""}}function Ne(e){try{var t="",n=null;do t+=Yt(e,n),n=e,e=e.return;while(e);return t}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var yt=Object.prototype.hasOwnProperty,nn=c.unstable_scheduleCallback,ar=c.unstable_cancelCallback,ht=c.unstable_shouldYield,cu=c.unstable_requestPaint,hn=c.unstable_now,gl=c.unstable_getCurrentPriorityLevel,is=c.unstable_ImmediatePriority,ml=c.unstable_UserBlockingPriority,fi=c.unstable_NormalPriority,ss=c.unstable_LowPriority,Aa=c.unstable_IdlePriority,bt=c.log,fu=c.unstable_setDisableYieldValue,Ca=null,Bt=null;function ir(e){if(typeof bt=="function"&&fu(e),Bt&&typeof Bt.setStrictMode=="function")try{Bt.setStrictMode(Ca,e)}catch{}}var un=Math.clz32?Math.clz32:yl,hu=Math.log,ls=Math.LN2;function yl(e){return e>>>=0,e===0?32:31-(hu(e)/ls|0)|0}var hi=256,vn=262144,dr=4194304;function sr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _a(e,t,n){var s=e.pendingLanes;if(s===0)return 0;var u=0,h=e.suspendedLanes,E=e.pingedLanes;e=e.warmLanes;var B=s&134217727;return B!==0?(s=B&~h,s!==0?u=sr(s):(E&=B,E!==0?u=sr(E):n||(n=B&~e,n!==0&&(u=sr(n))))):(B=s&~h,B!==0?u=sr(B):E!==0?u=sr(E):n||(n=s&~e,n!==0&&(u=sr(n)))),u===0?0:t!==0&&t!==u&&(t&h)===0&&(h=u&-u,n=t&-t,h>=n||h===32&&(n&4194048)!==0)?t:u}function Ma(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function La(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pi(){var e=dr;return dr<<=1,(dr&62914560)===0&&(dr=4194304),e}function di(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Yr(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pu(e,t,n,s,u,h){var E=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var B=e.entanglements,Y=e.expirationTimes,te=e.hiddenUpdates;for(n=E&~n;0<n;){var ie=31-un(n),oe=1<<ie;B[ie]=0,Y[ie]=-1;var ne=te[ie];if(ne!==null)for(te[ie]=null,ie=0;ie<ne.length;ie++){var ae=ne[ie];ae!==null&&(ae.lane&=-536870913)}n&=~oe}s!==0&&bl(e,s,0),h!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=h&~(E&~t))}function bl(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var s=31-un(t);e.entangledLanes|=t,e.entanglements[s]=e.entanglements[s]|1073741824|n&261930}function vl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var s=31-un(n),u=1<<s;u&t|e[s]&t&&(e[s]|=t),n&=~u}}function ja(e,t){var n=t&-t;return n=(n&42)!==0?1:Oa(n),(n&(e.suspendedLanes|t))!==0?0:n}function Oa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function gr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function wl(){var e=he.p;return e!==0?e:(e=window.event,e===void 0?32:eg(e.type))}function Sl(e,t){var n=he.p;try{return he.p=e,t()}finally{he.p=n}}var Lt=Math.random().toString(36).slice(2),Et="__reactFiber$"+Lt,cn="__reactProps$"+Lt,It="__reactContainer$"+Lt,gi="__reactEvents$"+Lt,Ir="__reactListeners$"+Lt,Zr="__reactHandles$"+Lt,pn="__reactResources$"+Lt,Zn="__reactMarker$"+Lt;function Ra(e){delete e[Et],delete e[cn],delete e[gi],delete e[Ir],delete e[Zr]}function Kr(e){var t=e[Et];if(t)return t;for(var n=e.parentNode;n;){if(t=n[It]||n[Et]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Bd(e);e!==null;){if(n=e[Et])return n;e=Bd(e)}return t}e=n,n=e.parentNode}return null}function rn(e){if(e=e[Et]||e[It]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Zt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function An(e){var t=e[pn];return t||(t=e[pn]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Dt(e){e[Zn]=!0}var El=new Set,kl={};function st(e,t){Xr(e,t),Xr(e+"Capture",t)}function Xr(e,t){for(kl[e]=t,e=0;e<t.length;e++)El.add(t[e])}var mr=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),xl={},mi={};function os(e){return yt.call(mi,e)?!0:yt.call(xl,e)?!1:mr.test(e)?mi[e]=!0:(xl[e]=!0,!1)}function Da(e,t,n){if(os(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var s=t.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Na(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Cn(e,t,n,s){if(s===null)e.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+s)}}function dn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function us(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Kt(e,t,n){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,h=s.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return u.call(this)},set:function(E){n=""+E,h.call(this,E)}}),Object.defineProperty(e,t,{enumerable:s.enumerable}),{getValue:function(){return n},setValue:function(E){n=""+E},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ha(e){if(!e._valueTracker){var t=us(e)?"checked":"value";e._valueTracker=Kt(e,t,""+e[t])}}function cs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),s="";return e&&(s=us(e)?e.checked?"true":"false":e.value),e=s,e!==n?(t.setValue(e),!0):!1}function yi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Tl=/[\n"\\]/g;function gn(e){return e.replace(Tl,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function bi(e,t,n,s,u,h,E,B){e.name="",E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.type=E:e.removeAttribute("type"),t!=null?E==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+dn(t)):e.value!==""+dn(t)&&(e.value=""+dn(t)):E!=="submit"&&E!=="reset"||e.removeAttribute("value"),t!=null?vi(e,E,dn(t)):n!=null?vi(e,E,dn(n)):s!=null&&e.removeAttribute("value"),u==null&&h!=null&&(e.defaultChecked=!!h),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),B!=null&&typeof B!="function"&&typeof B!="symbol"&&typeof B!="boolean"?e.name=""+dn(B):e.removeAttribute("name")}function fs(e,t,n,s,u,h,E,B){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),t!=null||n!=null){if(!(h!=="submit"&&h!=="reset"||t!=null)){Ha(e);return}n=n!=null?""+dn(n):"",t=t!=null?""+dn(t):n,B||t===e.value||(e.value=t),e.defaultValue=t}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=B?e.checked:!!s,e.defaultChecked=!!s,E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"&&(e.name=E),Ha(e)}function vi(e,t,n){t==="number"&&yi(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Un(e,t,n,s){if(e=e.options,t){t={};for(var u=0;u<n.length;u++)t["$"+n[u]]=!0;for(n=0;n<e.length;n++)u=t.hasOwnProperty("$"+e[n].value),e[n].selected!==u&&(e[n].selected=u),u&&s&&(e[n].defaultSelected=!0)}else{for(n=""+dn(n),t=null,u=0;u<e.length;u++){if(e[u].value===n){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}t!==null||e[u].disabled||(t=e[u])}t!==null&&(t.selected=!0)}}function Al(e,t,n){if(t!=null&&(t=""+dn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+dn(n):""}function Cl(e,t,n,s){if(t==null){if(s!=null){if(n!=null)throw Error(d(92));if(Oe(s)){if(1<s.length)throw Error(d(93));s=s[0]}n=s}n==null&&(n=""),t=n}n=dn(t),e.defaultValue=n,s=e.textContent,s===n&&s!==""&&s!==null&&(e.value=s),Ha(e)}function yr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var za=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function br(e,t,n){var s=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?s?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":s?e.setProperty(t,n):typeof n!="number"||n===0||za.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Ba(e,t,n){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,n!=null){for(var s in n)!n.hasOwnProperty(s)||t!=null&&t.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var u in t)s=t[u],t.hasOwnProperty(u)&&n[u]!==s&&br(e,u,s)}else for(var h in t)t.hasOwnProperty(h)&&br(e,h,t[h])}function wi(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hs=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Si=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pr(e){return Si.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function _n(){}var qe=null;function ps(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vr=null,wr=null;function ds(e){var t=rn(e);if(t&&(e=t.stateNode)){var n=e[cn]||null;e:switch(e=t.stateNode,t.type){case"input":if(bi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+gn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var s=n[t];if(s!==e&&s.form===e.form){var u=s[cn]||null;if(!u)throw Error(d(90));bi(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(t=0;t<n.length;t++)s=n[t],s.form===e.form&&cs(s)}break e;case"textarea":Al(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Un(e,!!n.multiple,t,!1)}}}var Ei=!1;function gs(e,t,n){if(Ei)return e(t,n);Ei=!0;try{var s=e(t);return s}finally{if(Ei=!1,(vr!==null||wr!==null)&&(Co(),vr&&(t=vr,e=wr,wr=vr=null,ds(t),e)))for(t=0;t<e.length;t++)ds(e[t])}}function Qr(e,t){var n=e.stateNode;if(n===null)return null;var s=n[cn]||null;if(s===null)return null;n=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(d(231,t,typeof n));return n}var wn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ki=!1;if(wn)try{var Fr={};Object.defineProperty(Fr,"passive",{get:function(){ki=!0}}),window.addEventListener("test",Fr,Fr),window.removeEventListener("test",Fr,Fr)}catch{ki=!1}var Kn=null,xi=null,Ua=null;function ms(){if(Ua)return Ua;var e,t=xi,n=t.length,s,u="value"in Kn?Kn.value:Kn.textContent,h=u.length;for(e=0;e<n&&t[e]===u[e];e++);var E=n-e;for(s=1;s<=E&&t[n-s]===u[h-s];s++);return Ua=u.slice(e,1<s?1-s:void 0)}function qa(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ga(){return!0}function ys(){return!1}function Xt(e){function t(n,s,u,h,E){this._reactName=n,this._targetInst=u,this.type=s,this.nativeEvent=h,this.target=E,this.currentTarget=null;for(var B in e)e.hasOwnProperty(B)&&(n=e[B],this[B]=n?n(h):h[B]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Ga:ys,this.isPropagationStopped=ys,this}return m(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ga)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ga)},persist:function(){},isPersistent:Ga}),t}var Sr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jr=Xt(Sr),$r=m({},Sr,{view:0,detail:0}),_l=Xt($r),Mn,Er,lr,Ti=m({},$r,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Va,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==lr&&(lr&&e.type==="mousemove"?(Mn=e.screenX-lr.screenX,Er=e.screenY-lr.screenY):Er=Mn=0,lr=e),Mn)},movementY:function(e){return"movementY"in e?e.movementY:Er}}),Ml=Xt(Ti),du=m({},Ti,{dataTransfer:0}),gu=Xt(du),Ll=m({},$r,{relatedTarget:0}),Ai=Xt(Ll),mu=m({},Sr,{animationName:0,elapsedTime:0,pseudoElement:0}),jl=Xt(mu),yu=m({},Sr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ol=Xt(yu),bu=m({},Sr,{data:0}),Rl=Xt(bu),vu={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wu={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Su={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Dl(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Su[e])?!!t[e]:!1}function Va(){return Dl}var Eu=m({},$r,{key:function(e){if(e.key){var t=vu[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=qa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wu[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Va,charCode:function(e){return e.type==="keypress"?qa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ku=Xt(Eu),xu=m({},Ti,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bs=Xt(xu),Tu=m({},$r,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Va}),Au=Xt(Tu),Cu=m({},Sr,{propertyName:0,elapsedTime:0,pseudoElement:0}),_u=Xt(Cu),Mu=m({},Ti,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Lu=Xt(Mu),ju=m({},Sr,{newState:0,oldState:0}),Ou=Xt(ju),Ru=[9,13,27,32],vs=wn&&"CompositionEvent"in window,Wa=null;wn&&"documentMode"in document&&(Wa=document.documentMode);var Du=wn&&"TextEvent"in window&&!Wa,ws=wn&&(!vs||Wa&&8<Wa&&11>=Wa),Nl=" ",Hl=!1;function zl(e,t){switch(e){case"keyup":return Ru.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ea=!1;function Nu(e,t){switch(e){case"compositionend":return Bl(t);case"keypress":return t.which!==32?null:(Hl=!0,Nl);case"textInput":return e=t.data,e===Nl&&Hl?null:e;default:return null}}function Hu(e,t){if(ea)return e==="compositionend"||!vs&&zl(e,t)?(e=ms(),Ua=xi=Kn=null,ea=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ws&&t.locale!=="ko"?null:t.data;default:return null}}var zu={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ul(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!zu[e.type]:t==="textarea"}function ql(e,t,n,s){vr?wr?wr.push(s):wr=[s]:vr=s,t=Do(t,"onChange"),0<t.length&&(n=new Jr("onChange","change",null,n,s),e.push({event:n,listeners:t}))}var Ya=null,Ia=null;function Bu(e){xd(e,0)}function Ci(e){var t=Zt(e);if(cs(t))return e}function Gl(e,t){if(e==="change")return t}var Vl=!1;if(wn){var Ss;if(wn){var Es="oninput"in document;if(!Es){var Wl=document.createElement("div");Wl.setAttribute("oninput","return;"),Es=typeof Wl.oninput=="function"}Ss=Es}else Ss=!1;Vl=Ss&&(!document.documentMode||9<document.documentMode)}function Yl(){Ya&&(Ya.detachEvent("onpropertychange",Il),Ia=Ya=null)}function Il(e){if(e.propertyName==="value"&&Ci(Ia)){var t=[];ql(t,Ia,e,ps(e)),gs(Bu,t)}}function Uu(e,t,n){e==="focusin"?(Yl(),Ya=t,Ia=n,Ya.attachEvent("onpropertychange",Il)):e==="focusout"&&Yl()}function qu(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ci(Ia)}function Gu(e,t){if(e==="click")return Ci(t)}function Vu(e,t){if(e==="input"||e==="change")return Ci(t)}function Wu(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mn=typeof Object.is=="function"?Object.is:Wu;function Za(e,t){if(mn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),s=Object.keys(t);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var u=n[s];if(!yt.call(t,u)||!mn(e[u],t[u]))return!1}return!0}function Zl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Kl(e,t){var n=Zl(e);e=0;for(var s;n;){if(n.nodeType===3){if(s=e+n.textContent.length,e<=t&&s>=t)return{node:n,offset:t-e};e=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Zl(n)}}function Xl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Pl(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=yi(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=yi(e.document)}return t}function ks(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Yu=wn&&"documentMode"in document&&11>=document.documentMode,ta=null,xs=null,Ka=null,Ts=!1;function Ql(e,t,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ts||ta==null||ta!==yi(s)||(s=ta,"selectionStart"in s&&ks(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ka&&Za(Ka,s)||(Ka=s,s=Do(xs,"onSelect"),0<s.length&&(t=new Jr("onSelect","select",null,t,n),e.push({event:t,listeners:s}),t.target=ta)))}function kr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var na={animationend:kr("Animation","AnimationEnd"),animationiteration:kr("Animation","AnimationIteration"),animationstart:kr("Animation","AnimationStart"),transitionrun:kr("Transition","TransitionRun"),transitionstart:kr("Transition","TransitionStart"),transitioncancel:kr("Transition","TransitionCancel"),transitionend:kr("Transition","TransitionEnd")},As={},Fl={};wn&&(Fl=document.createElement("div").style,"AnimationEvent"in window||(delete na.animationend.animation,delete na.animationiteration.animation,delete na.animationstart.animation),"TransitionEvent"in window||delete na.transitionend.transition);function r(e){if(As[e])return As[e];if(!na[e])return e;var t=na[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Fl)return As[e]=t[n];return e}var a=r("animationend"),i=r("animationiteration"),o=r("animationstart"),l=r("transitionrun"),p=r("transitionstart"),w=r("transitioncancel"),z=r("transitionend"),q=new Map,D="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");D.push("scrollEnd");function V(e,t){q.set(e,t),st(t,[e])}var Q=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ce=[],ye=0,fe=0;function be(){for(var e=ye,t=fe=ye=0;t<e;){var n=ce[t];ce[t++]=null;var s=ce[t];ce[t++]=null;var u=ce[t];ce[t++]=null;var h=ce[t];if(ce[t++]=null,s!==null&&u!==null){var E=s.pending;E===null?u.next=u:(u.next=E.next,E.next=u),s.pending=u}h!==0&&je(n,u,h)}}function we(e,t,n,s){ce[ye++]=e,ce[ye++]=t,ce[ye++]=n,ce[ye++]=s,fe|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function Te(e,t,n,s){return we(e,t,n,s),ke(e)}function Ce(e,t){return we(e,null,null,t),ke(e)}function je(e,t,n){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n);for(var u=!1,h=e.return;h!==null;)h.childLanes|=n,s=h.alternate,s!==null&&(s.childLanes|=n),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(u=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,u&&t!==null&&(u=31-un(n),e=h.hiddenUpdates,s=e[u],s===null?e[u]=[t]:s.push(t),t.lane=n|536870912),h):null}function ke(e){if(50<Ks)throw Ks=0,Kc=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Re={};function Pe(e,t,n,s){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nt(e,t,n,s){return new Pe(e,t,n,s)}function Jt(e){return e=e.prototype,!(!e||!e.isReactComponent)}function kt(e,t){var n=e.alternate;return n===null?(n=nt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function pt(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ge(e,t,n,s,u,h){var E=0;if(s=e,typeof e=="function")Jt(e)&&(E=1);else if(typeof e=="string")E=jy(e,n,W.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case I:return e=nt(31,n,t,u),e.elementType=I,e.lanes=h,e;case _:return rt(n.children,u,h,t);case k:E=8,u|=24;break;case R:return e=nt(12,n,t,u|2),e.elementType=R,e.lanes=h,e;case C:return e=nt(13,n,t,u),e.elementType=C,e.lanes=h,e;case A:return e=nt(19,n,t,u),e.elementType=A,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case U:E=10;break e;case H:E=9;break e;case L:E=11;break e;case G:E=14;break e;case X:E=16,s=null;break e}E=29,n=Error(d(130,e===null?"null":typeof e,"")),s=null}return t=nt(E,n,t,u),t.elementType=e,t.type=s,t.lanes=h,t}function rt(e,t,n,s){return e=nt(7,e,s,t),e.lanes=n,e}function Xn(e,t,n){return e=nt(6,e,null,t),e.lanes=n,e}function $t(e){var t=nt(18,null,null,0);return t.stateNode=e,t}function xr(e,t,n){return t=nt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var qn=new WeakMap;function jt(e,t){if(typeof e=="object"&&e!==null){var n=qn.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ne(t)},qn.set(e,t),t)}return{value:e,source:t,stack:Ne(t)}}var xt=[],Tr=0,Ar=null,an=0,en=[],Nt=0,yn=null,Ln=1,Se="";function Ue(e,t){xt[Tr++]=an,xt[Tr++]=Ar,Ar=e,an=t}function Pn(e,t,n){en[Nt++]=Ln,en[Nt++]=Se,en[Nt++]=yn,yn=e;var s=Ln;e=Se;var u=32-un(s)-1;s&=~(1<<u),n+=1;var h=32-un(t)+u;if(30<h){var E=u-u%5;h=(s&(1<<E)-1).toString(32),s>>=E,u-=E,Ln=1<<32-un(t)+u|n<<u|s,Se=h+e}else Ln=1<<h|n<<u|s,Se=e}function Gn(e){e.return!==null&&(Ue(e,1),Pn(e,1,0))}function Cr(e){for(;e===Ar;)Ar=xt[--Tr],xt[Tr]=null,an=xt[--Tr],xt[Tr]=null;for(;e===yn;)yn=en[--Nt],en[Nt]=null,Se=en[--Nt],en[Nt]=null,Ln=en[--Nt],en[Nt]=null}function jn(e,t){en[Nt++]=Ln,en[Nt++]=Se,en[Nt++]=yn,Ln=t.id,Se=t.overflow,yn=e}var Ut=null,ut=null,Qe=!1,Vn=null,Pt=!1,_i=Error(d(519));function ra(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Cs(jt(t,e)),_i}function fh(e){var t=e.stateNode,n=e.type,s=e.memoizedProps;switch(t[Et]=e,t[cn]=s,n){case"dialog":Je("cancel",t),Je("close",t);break;case"iframe":case"object":case"embed":Je("load",t);break;case"video":case"audio":for(n=0;n<Ps.length;n++)Je(Ps[n],t);break;case"source":Je("error",t);break;case"img":case"image":case"link":Je("error",t),Je("load",t);break;case"details":Je("toggle",t);break;case"input":Je("invalid",t),fs(t,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Je("invalid",t);break;case"textarea":Je("invalid",t),Cl(t,s.value,s.defaultValue,s.children)}n=s.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||s.suppressHydrationWarning===!0||_d(t.textContent,n)?(s.popover!=null&&(Je("beforetoggle",t),Je("toggle",t)),s.onScroll!=null&&Je("scroll",t),s.onScrollEnd!=null&&Je("scrollend",t),s.onClick!=null&&(t.onclick=_n),t=!0):t=!1,t||ra(e,!0)}function hh(e){for(Ut=e.return;Ut;)switch(Ut.tag){case 5:case 31:case 13:Pt=!1;return;case 27:case 3:Pt=!0;return;default:Ut=Ut.return}}function Mi(e){if(e!==Ut)return!1;if(!Qe)return hh(e),Qe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||uf(e.type,e.memoizedProps)),n=!n),n&&ut&&ra(e),hh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));ut=zd(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));ut=zd(e)}else t===27?(t=ut,ya(e.type)?(e=df,df=null,ut=e):ut=t):ut=Ut?Yn(e.stateNode.nextSibling):null;return!0}function Xa(){ut=Ut=null,Qe=!1}function Iu(){var e=Vn;return e!==null&&(xn===null?xn=e:xn.push.apply(xn,e),Vn=null),e}function Cs(e){Vn===null?Vn=[e]:Vn.push(e)}var Zu=K(null),Pa=null,_r=null;function aa(e,t,n){me(Zu,t._currentValue),t._currentValue=n}function Mr(e){e._currentValue=Zu.current,le(Zu)}function Ku(e,t,n){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===n)break;e=e.return}}function Xu(e,t,n,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var h=u.dependencies;if(h!==null){var E=u.child;h=h.firstContext;e:for(;h!==null;){var B=h;h=u;for(var Y=0;Y<t.length;Y++)if(B.context===t[Y]){h.lanes|=n,B=h.alternate,B!==null&&(B.lanes|=n),Ku(h.return,n,e),s||(E=null);break e}h=B.next}}else if(u.tag===18){if(E=u.return,E===null)throw Error(d(341));E.lanes|=n,h=E.alternate,h!==null&&(h.lanes|=n),Ku(E,n,e),E=null}else E=u.child;if(E!==null)E.return=u;else for(E=u;E!==null;){if(E===e){E=null;break}if(u=E.sibling,u!==null){u.return=E.return,E=u;break}E=E.return}u=E}}function Li(e,t,n,s){e=null;for(var u=t,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var E=u.alternate;if(E===null)throw Error(d(387));if(E=E.memoizedProps,E!==null){var B=u.type;mn(u.pendingProps.value,E.value)||(e!==null?e.push(B):e=[B])}}else if(u===tt.current){if(E=u.alternate,E===null)throw Error(d(387));E.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(el):e=[el])}u=u.return}e!==null&&Xu(t,e,n,s),t.flags|=262144}function Jl(e){for(e=e.firstContext;e!==null;){if(!mn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Qa(e){Pa=e,_r=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function sn(e){return ph(Pa,e)}function $l(e,t){return Pa===null&&Qa(e),ph(e,t)}function ph(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},_r===null){if(e===null)throw Error(d(308));_r=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else _r=_r.next=t;return n}var Cm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,s){e.push(s)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},_m=c.unstable_scheduleCallback,Mm=c.unstable_NormalPriority,qt={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Pu(){return{controller:new Cm,data:new Map,refCount:0}}function _s(e){e.refCount--,e.refCount===0&&_m(Mm,function(){e.controller.abort()})}var Ms=null,Qu=0,ji=0,Oi=null;function Lm(e,t){if(Ms===null){var n=Ms=[];Qu=0,ji=$c(),Oi={status:"pending",value:void 0,then:function(s){n.push(s)}}}return Qu++,t.then(dh,dh),t}function dh(){if(--Qu===0&&Ms!==null){Oi!==null&&(Oi.status="fulfilled");var e=Ms;Ms=null,ji=0,Oi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function jm(e,t){var n=[],s={status:"pending",value:null,reason:null,then:function(u){n.push(u)}};return e.then(function(){s.status="fulfilled",s.value=t;for(var u=0;u<n.length;u++)(0,n[u])(t)},function(u){for(s.status="rejected",s.reason=u,u=0;u<n.length;u++)(0,n[u])(void 0)}),s}var gh=re.S;re.S=function(e,t){Jp=hn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Lm(e,t),gh!==null&&gh(e,t)};var Fa=K(null);function Fu(){var e=Fa.current;return e!==null?e:vt.pooledCache}function eo(e,t){t===null?me(Fa,Fa.current):me(Fa,t.pool)}function mh(){var e=Fu();return e===null?null:{parent:qt._currentValue,pool:e}}var Ri=Error(d(460)),Ju=Error(d(474)),to=Error(d(542)),no={then:function(){}};function yh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function bh(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(_n,_n),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,wh(e),e;default:if(typeof t.status=="string")t.then(_n,_n);else{if(e=vt,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(s){if(t.status==="pending"){var u=t;u.status="fulfilled",u.value=s}},function(s){if(t.status==="pending"){var u=t;u.status="rejected",u.reason=s}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,wh(e),e}throw $a=t,Ri}}function Ja(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?($a=n,Ri):n}}var $a=null;function vh(){if($a===null)throw Error(d(459));var e=$a;return $a=null,e}function wh(e){if(e===Ri||e===to)throw Error(d(483))}var Di=null,Ls=0;function ro(e){var t=Ls;return Ls+=1,Di===null&&(Di=[]),bh(Di,e,t)}function js(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ao(e,t){throw t.$$typeof===S?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Sh(e){function t(F,Z){if(e){var ee=F.deletions;ee===null?(F.deletions=[Z],F.flags|=16):ee.push(Z)}}function n(F,Z){if(!e)return null;for(;Z!==null;)t(F,Z),Z=Z.sibling;return null}function s(F){for(var Z=new Map;F!==null;)F.key!==null?Z.set(F.key,F):Z.set(F.index,F),F=F.sibling;return Z}function u(F,Z){return F=kt(F,Z),F.index=0,F.sibling=null,F}function h(F,Z,ee){return F.index=ee,e?(ee=F.alternate,ee!==null?(ee=ee.index,ee<Z?(F.flags|=67108866,Z):ee):(F.flags|=67108866,Z)):(F.flags|=1048576,Z)}function E(F){return e&&F.alternate===null&&(F.flags|=67108866),F}function B(F,Z,ee,se){return Z===null||Z.tag!==6?(Z=Xn(ee,F.mode,se),Z.return=F,Z):(Z=u(Z,ee),Z.return=F,Z)}function Y(F,Z,ee,se){var Me=ee.type;return Me===_?ie(F,Z,ee.props.children,se,ee.key):Z!==null&&(Z.elementType===Me||typeof Me=="object"&&Me!==null&&Me.$$typeof===X&&Ja(Me)===Z.type)?(Z=u(Z,ee.props),js(Z,ee),Z.return=F,Z):(Z=Ge(ee.type,ee.key,ee.props,null,F.mode,se),js(Z,ee),Z.return=F,Z)}function te(F,Z,ee,se){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==ee.containerInfo||Z.stateNode.implementation!==ee.implementation?(Z=xr(ee,F.mode,se),Z.return=F,Z):(Z=u(Z,ee.children||[]),Z.return=F,Z)}function ie(F,Z,ee,se,Me){return Z===null||Z.tag!==7?(Z=rt(ee,F.mode,se,Me),Z.return=F,Z):(Z=u(Z,ee),Z.return=F,Z)}function oe(F,Z,ee){if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return Z=Xn(""+Z,F.mode,ee),Z.return=F,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case v:return ee=Ge(Z.type,Z.key,Z.props,null,F.mode,ee),js(ee,Z),ee.return=F,ee;case M:return Z=xr(Z,F.mode,ee),Z.return=F,Z;case X:return Z=Ja(Z),oe(F,Z,ee)}if(Oe(Z)||pe(Z))return Z=rt(Z,F.mode,ee,null),Z.return=F,Z;if(typeof Z.then=="function")return oe(F,ro(Z),ee);if(Z.$$typeof===U)return oe(F,$l(F,Z),ee);ao(F,Z)}return null}function ne(F,Z,ee,se){var Me=Z!==null?Z.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint")return Me!==null?null:B(F,Z,""+ee,se);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case v:return ee.key===Me?Y(F,Z,ee,se):null;case M:return ee.key===Me?te(F,Z,ee,se):null;case X:return ee=Ja(ee),ne(F,Z,ee,se)}if(Oe(ee)||pe(ee))return Me!==null?null:ie(F,Z,ee,se,null);if(typeof ee.then=="function")return ne(F,Z,ro(ee),se);if(ee.$$typeof===U)return ne(F,Z,$l(F,ee),se);ao(F,ee)}return null}function ae(F,Z,ee,se,Me){if(typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint")return F=F.get(ee)||null,B(Z,F,""+se,Me);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case v:return F=F.get(se.key===null?ee:se.key)||null,Y(Z,F,se,Me);case M:return F=F.get(se.key===null?ee:se.key)||null,te(Z,F,se,Me);case X:return se=Ja(se),ae(F,Z,ee,se,Me)}if(Oe(se)||pe(se))return F=F.get(ee)||null,ie(Z,F,se,Me,null);if(typeof se.then=="function")return ae(F,Z,ee,ro(se),Me);if(se.$$typeof===U)return ae(F,Z,ee,$l(Z,se),Me);ao(Z,se)}return null}function Ae(F,Z,ee,se){for(var Me=null,at=null,_e=Z,Xe=Z=0,et=null;_e!==null&&Xe<ee.length;Xe++){_e.index>Xe?(et=_e,_e=null):et=_e.sibling;var it=ne(F,_e,ee[Xe],se);if(it===null){_e===null&&(_e=et);break}e&&_e&&it.alternate===null&&t(F,_e),Z=h(it,Z,Xe),at===null?Me=it:at.sibling=it,at=it,_e=et}if(Xe===ee.length)return n(F,_e),Qe&&Ue(F,Xe),Me;if(_e===null){for(;Xe<ee.length;Xe++)_e=oe(F,ee[Xe],se),_e!==null&&(Z=h(_e,Z,Xe),at===null?Me=_e:at.sibling=_e,at=_e);return Qe&&Ue(F,Xe),Me}for(_e=s(_e);Xe<ee.length;Xe++)et=ae(_e,F,Xe,ee[Xe],se),et!==null&&(e&&et.alternate!==null&&_e.delete(et.key===null?Xe:et.key),Z=h(et,Z,Xe),at===null?Me=et:at.sibling=et,at=et);return e&&_e.forEach(function(Ea){return t(F,Ea)}),Qe&&Ue(F,Xe),Me}function De(F,Z,ee,se){if(ee==null)throw Error(d(151));for(var Me=null,at=null,_e=Z,Xe=Z=0,et=null,it=ee.next();_e!==null&&!it.done;Xe++,it=ee.next()){_e.index>Xe?(et=_e,_e=null):et=_e.sibling;var Ea=ne(F,_e,it.value,se);if(Ea===null){_e===null&&(_e=et);break}e&&_e&&Ea.alternate===null&&t(F,_e),Z=h(Ea,Z,Xe),at===null?Me=Ea:at.sibling=Ea,at=Ea,_e=et}if(it.done)return n(F,_e),Qe&&Ue(F,Xe),Me;if(_e===null){for(;!it.done;Xe++,it=ee.next())it=oe(F,it.value,se),it!==null&&(Z=h(it,Z,Xe),at===null?Me=it:at.sibling=it,at=it);return Qe&&Ue(F,Xe),Me}for(_e=s(_e);!it.done;Xe++,it=ee.next())it=ae(_e,F,Xe,it.value,se),it!==null&&(e&&it.alternate!==null&&_e.delete(it.key===null?Xe:it.key),Z=h(it,Z,Xe),at===null?Me=it:at.sibling=it,at=it);return e&&_e.forEach(function(Vy){return t(F,Vy)}),Qe&&Ue(F,Xe),Me}function mt(F,Z,ee,se){if(typeof ee=="object"&&ee!==null&&ee.type===_&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case v:e:{for(var Me=ee.key;Z!==null;){if(Z.key===Me){if(Me=ee.type,Me===_){if(Z.tag===7){n(F,Z.sibling),se=u(Z,ee.props.children),se.return=F,F=se;break e}}else if(Z.elementType===Me||typeof Me=="object"&&Me!==null&&Me.$$typeof===X&&Ja(Me)===Z.type){n(F,Z.sibling),se=u(Z,ee.props),js(se,ee),se.return=F,F=se;break e}n(F,Z);break}else t(F,Z);Z=Z.sibling}ee.type===_?(se=rt(ee.props.children,F.mode,se,ee.key),se.return=F,F=se):(se=Ge(ee.type,ee.key,ee.props,null,F.mode,se),js(se,ee),se.return=F,F=se)}return E(F);case M:e:{for(Me=ee.key;Z!==null;){if(Z.key===Me)if(Z.tag===4&&Z.stateNode.containerInfo===ee.containerInfo&&Z.stateNode.implementation===ee.implementation){n(F,Z.sibling),se=u(Z,ee.children||[]),se.return=F,F=se;break e}else{n(F,Z);break}else t(F,Z);Z=Z.sibling}se=xr(ee,F.mode,se),se.return=F,F=se}return E(F);case X:return ee=Ja(ee),mt(F,Z,ee,se)}if(Oe(ee))return Ae(F,Z,ee,se);if(pe(ee)){if(Me=pe(ee),typeof Me!="function")throw Error(d(150));return ee=Me.call(ee),De(F,Z,ee,se)}if(typeof ee.then=="function")return mt(F,Z,ro(ee),se);if(ee.$$typeof===U)return mt(F,Z,$l(F,ee),se);ao(F,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint"?(ee=""+ee,Z!==null&&Z.tag===6?(n(F,Z.sibling),se=u(Z,ee),se.return=F,F=se):(n(F,Z),se=Xn(ee,F.mode,se),se.return=F,F=se),E(F)):n(F,Z)}return function(F,Z,ee,se){try{Ls=0;var Me=mt(F,Z,ee,se);return Di=null,Me}catch(_e){if(_e===Ri||_e===to)throw _e;var at=nt(29,_e,null,F.mode);return at.lanes=se,at.return=F,at}}}var ei=Sh(!0),Eh=Sh(!1),ia=!1;function $u(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ec(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function sa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function la(e,t,n){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(lt&2)!==0){var u=s.pending;return u===null?t.next=t:(t.next=u.next,u.next=t),s.pending=t,t=ke(e),je(e,null,n),t}return we(e,s,t,n),ke(e)}function Os(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,vl(e,n)}}function tc(e,t){var n=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var u=null,h=null;if(n=n.firstBaseUpdate,n!==null){do{var E={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};h===null?u=h=E:h=h.next=E,n=n.next}while(n!==null);h===null?u=h=t:h=h.next=t}else u=h=t;n={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:s.shared,callbacks:s.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var nc=!1;function Rs(){if(nc){var e=Oi;if(e!==null)throw e}}function Ds(e,t,n,s){nc=!1;var u=e.updateQueue;ia=!1;var h=u.firstBaseUpdate,E=u.lastBaseUpdate,B=u.shared.pending;if(B!==null){u.shared.pending=null;var Y=B,te=Y.next;Y.next=null,E===null?h=te:E.next=te,E=Y;var ie=e.alternate;ie!==null&&(ie=ie.updateQueue,B=ie.lastBaseUpdate,B!==E&&(B===null?ie.firstBaseUpdate=te:B.next=te,ie.lastBaseUpdate=Y))}if(h!==null){var oe=u.baseState;E=0,ie=te=Y=null,B=h;do{var ne=B.lane&-536870913,ae=ne!==B.lane;if(ae?($e&ne)===ne:(s&ne)===ne){ne!==0&&ne===ji&&(nc=!0),ie!==null&&(ie=ie.next={lane:0,tag:B.tag,payload:B.payload,callback:null,next:null});e:{var Ae=e,De=B;ne=t;var mt=n;switch(De.tag){case 1:if(Ae=De.payload,typeof Ae=="function"){oe=Ae.call(mt,oe,ne);break e}oe=Ae;break e;case 3:Ae.flags=Ae.flags&-65537|128;case 0:if(Ae=De.payload,ne=typeof Ae=="function"?Ae.call(mt,oe,ne):Ae,ne==null)break e;oe=m({},oe,ne);break e;case 2:ia=!0}}ne=B.callback,ne!==null&&(e.flags|=64,ae&&(e.flags|=8192),ae=u.callbacks,ae===null?u.callbacks=[ne]:ae.push(ne))}else ae={lane:ne,tag:B.tag,payload:B.payload,callback:B.callback,next:null},ie===null?(te=ie=ae,Y=oe):ie=ie.next=ae,E|=ne;if(B=B.next,B===null){if(B=u.shared.pending,B===null)break;ae=B,B=ae.next,ae.next=null,u.lastBaseUpdate=ae,u.shared.pending=null}}while(!0);ie===null&&(Y=oe),u.baseState=Y,u.firstBaseUpdate=te,u.lastBaseUpdate=ie,h===null&&(u.shared.lanes=0),ha|=E,e.lanes=E,e.memoizedState=oe}}function kh(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function xh(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)kh(n[e],t)}var Ni=K(null),io=K(0);function Th(e,t){e=Br,me(io,e),me(Ni,t),Br=e|t.baseLanes}function rc(){me(io,Br),me(Ni,Ni.current)}function ac(){Br=io.current,le(Ni),le(io)}var On=K(null),Wn=null;function oa(e){var t=e.alternate;me(Ht,Ht.current&1),me(On,e),Wn===null&&(t===null||Ni.current!==null||t.memoizedState!==null)&&(Wn=e)}function ic(e){me(Ht,Ht.current),me(On,e),Wn===null&&(Wn=e)}function Ah(e){e.tag===22?(me(Ht,Ht.current),me(On,e),Wn===null&&(Wn=e)):ua()}function ua(){me(Ht,Ht.current),me(On,On.current)}function Rn(e){le(On),Wn===e&&(Wn=null),le(Ht)}var Ht=K(0);function so(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||hf(n)||pf(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Lr=0,Ze=null,dt=null,Gt=null,lo=!1,Hi=!1,ti=!1,oo=0,Ns=0,zi=null,Om=0;function Ot(){throw Error(d(321))}function sc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!mn(e[n],t[n]))return!1;return!0}function lc(e,t,n,s,u,h){return Lr=h,Ze=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,re.H=e===null||e.memoizedState===null?up:Ec,ti=!1,h=n(s,u),ti=!1,Hi&&(h=_h(t,n,s,u)),Ch(e),h}function Ch(e){re.H=Bs;var t=dt!==null&&dt.next!==null;if(Lr=0,Gt=dt=Ze=null,lo=!1,Ns=0,zi=null,t)throw Error(d(300));e===null||Vt||(e=e.dependencies,e!==null&&Jl(e)&&(Vt=!0))}function _h(e,t,n,s){Ze=e;var u=0;do{if(Hi&&(zi=null),Ns=0,Hi=!1,25<=u)throw Error(d(301));if(u+=1,Gt=dt=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}re.H=cp,h=t(n,s)}while(Hi);return h}function Rm(){var e=re.H,t=e.useState()[0];return t=typeof t.then=="function"?Hs(t):t,e=e.useState()[0],(dt!==null?dt.memoizedState:null)!==e&&(Ze.flags|=1024),t}function oc(){var e=oo!==0;return oo=0,e}function uc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function cc(e){if(lo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}lo=!1}Lr=0,Gt=dt=Ze=null,Hi=!1,Ns=oo=0,zi=null}function bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Ze.memoizedState=Gt=e:Gt=Gt.next=e,Gt}function zt(){if(dt===null){var e=Ze.alternate;e=e!==null?e.memoizedState:null}else e=dt.next;var t=Gt===null?Ze.memoizedState:Gt.next;if(t!==null)Gt=t,dt=e;else{if(e===null)throw Ze.alternate===null?Error(d(467)):Error(d(310));dt=e,e={memoizedState:dt.memoizedState,baseState:dt.baseState,baseQueue:dt.baseQueue,queue:dt.queue,next:null},Gt===null?Ze.memoizedState=Gt=e:Gt=Gt.next=e}return Gt}function uo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Hs(e){var t=Ns;return Ns+=1,zi===null&&(zi=[]),e=bh(zi,e,t),t=Ze,(Gt===null?t.memoizedState:Gt.next)===null&&(t=t.alternate,re.H=t===null||t.memoizedState===null?up:Ec),e}function co(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Hs(e);if(e.$$typeof===U)return sn(e)}throw Error(d(438,String(e)))}function fc(e){var t=null,n=Ze.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var s=Ze.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(t={data:s.data.map(function(u){return u.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=uo(),Ze.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),s=0;s<e;s++)n[s]=$;return t.index++,n}function jr(e,t){return typeof t=="function"?t(e):t}function fo(e){var t=zt();return hc(t,dt,e)}function hc(e,t,n){var s=e.queue;if(s===null)throw Error(d(311));s.lastRenderedReducer=n;var u=e.baseQueue,h=s.pending;if(h!==null){if(u!==null){var E=u.next;u.next=h.next,h.next=E}t.baseQueue=u=h,s.pending=null}if(h=e.baseState,u===null)e.memoizedState=h;else{t=u.next;var B=E=null,Y=null,te=t,ie=!1;do{var oe=te.lane&-536870913;if(oe!==te.lane?($e&oe)===oe:(Lr&oe)===oe){var ne=te.revertLane;if(ne===0)Y!==null&&(Y=Y.next={lane:0,revertLane:0,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),oe===ji&&(ie=!0);else if((Lr&ne)===ne){te=te.next,ne===ji&&(ie=!0);continue}else oe={lane:0,revertLane:te.revertLane,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},Y===null?(B=Y=oe,E=h):Y=Y.next=oe,Ze.lanes|=ne,ha|=ne;oe=te.action,ti&&n(h,oe),h=te.hasEagerState?te.eagerState:n(h,oe)}else ne={lane:oe,revertLane:te.revertLane,gesture:te.gesture,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},Y===null?(B=Y=ne,E=h):Y=Y.next=ne,Ze.lanes|=oe,ha|=oe;te=te.next}while(te!==null&&te!==t);if(Y===null?E=h:Y.next=B,!mn(h,e.memoizedState)&&(Vt=!0,ie&&(n=Oi,n!==null)))throw n;e.memoizedState=h,e.baseState=E,e.baseQueue=Y,s.lastRenderedState=h}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function pc(e){var t=zt(),n=t.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=e;var s=n.dispatch,u=n.pending,h=t.memoizedState;if(u!==null){n.pending=null;var E=u=u.next;do h=e(h,E.action),E=E.next;while(E!==u);mn(h,t.memoizedState)||(Vt=!0),t.memoizedState=h,t.baseQueue===null&&(t.baseState=h),n.lastRenderedState=h}return[h,s]}function Mh(e,t,n){var s=Ze,u=zt(),h=Qe;if(h){if(n===void 0)throw Error(d(407));n=n()}else n=t();var E=!mn((dt||u).memoizedState,n);if(E&&(u.memoizedState=n,Vt=!0),u=u.queue,mc(Oh.bind(null,s,u,e),[e]),u.getSnapshot!==t||E||Gt!==null&&Gt.memoizedState.tag&1){if(s.flags|=2048,Bi(9,{destroy:void 0},jh.bind(null,s,u,n,t),null),vt===null)throw Error(d(349));h||(Lr&127)!==0||Lh(s,t,n)}return n}function Lh(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ze.updateQueue,t===null?(t=uo(),Ze.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function jh(e,t,n,s){t.value=n,t.getSnapshot=s,Rh(t)&&Dh(e)}function Oh(e,t,n){return n(function(){Rh(t)&&Dh(e)})}function Rh(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!mn(e,n)}catch{return!0}}function Dh(e){var t=Ce(e,2);t!==null&&Tn(t,e,2)}function dc(e){var t=bn();if(typeof e=="function"){var n=e;if(e=n(),ti){ir(!0);try{n()}finally{ir(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jr,lastRenderedState:e},t}function Nh(e,t,n,s){return e.baseState=n,hc(e,dt,typeof s=="function"?s:jr)}function Dm(e,t,n,s,u){if(go(e))throw Error(d(485));if(e=t.action,e!==null){var h={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(E){h.listeners.push(E)}};re.T!==null?n(!0):h.isTransition=!1,s(h),n=t.pending,n===null?(h.next=t.pending=h,Hh(t,h)):(h.next=n.next,t.pending=n.next=h)}}function Hh(e,t){var n=t.action,s=t.payload,u=e.state;if(t.isTransition){var h=re.T,E={};re.T=E;try{var B=n(u,s),Y=re.S;Y!==null&&Y(E,B),zh(e,t,B)}catch(te){gc(e,t,te)}finally{h!==null&&E.types!==null&&(h.types=E.types),re.T=h}}else try{h=n(u,s),zh(e,t,h)}catch(te){gc(e,t,te)}}function zh(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(s){Bh(e,t,s)},function(s){return gc(e,t,s)}):Bh(e,t,n)}function Bh(e,t,n){t.status="fulfilled",t.value=n,Uh(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Hh(e,n)))}function gc(e,t,n){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do t.status="rejected",t.reason=n,Uh(t),t=t.next;while(t!==s)}e.action=null}function Uh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function qh(e,t){return t}function Gh(e,t){if(Qe){var n=vt.formState;if(n!==null){e:{var s=Ze;if(Qe){if(ut){t:{for(var u=ut,h=Pt;u.nodeType!==8;){if(!h){u=null;break t}if(u=Yn(u.nextSibling),u===null){u=null;break t}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){ut=Yn(u.nextSibling),s=u.data==="F!";break e}}ra(s)}s=!1}s&&(t=n[0])}}return n=bn(),n.memoizedState=n.baseState=t,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qh,lastRenderedState:t},n.queue=s,n=sp.bind(null,Ze,s),s.dispatch=n,s=dc(!1),h=Sc.bind(null,Ze,!1,s.queue),s=bn(),u={state:t,dispatch:null,action:e,pending:null},s.queue=u,n=Dm.bind(null,Ze,u,h,n),u.dispatch=n,s.memoizedState=e,[t,n,!1]}function Vh(e){var t=zt();return Wh(t,dt,e)}function Wh(e,t,n){if(t=hc(e,t,qh)[0],e=fo(jr)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var s=Hs(t)}catch(E){throw E===Ri?to:E}else s=t;t=zt();var u=t.queue,h=u.dispatch;return n!==t.memoizedState&&(Ze.flags|=2048,Bi(9,{destroy:void 0},Nm.bind(null,u,n),null)),[s,h,e]}function Nm(e,t){e.action=t}function Yh(e){var t=zt(),n=dt;if(n!==null)return Wh(t,n,e);zt(),t=t.memoizedState,n=zt();var s=n.queue.dispatch;return n.memoizedState=e,[t,s,!1]}function Bi(e,t,n,s){return e={tag:e,create:n,deps:s,inst:t,next:null},t=Ze.updateQueue,t===null&&(t=uo(),Ze.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(s=n.next,n.next=e,e.next=s,t.lastEffect=e),e}function Ih(){return zt().memoizedState}function ho(e,t,n,s){var u=bn();Ze.flags|=e,u.memoizedState=Bi(1|t,{destroy:void 0},n,s===void 0?null:s)}function po(e,t,n,s){var u=zt();s=s===void 0?null:s;var h=u.memoizedState.inst;dt!==null&&s!==null&&sc(s,dt.memoizedState.deps)?u.memoizedState=Bi(t,h,n,s):(Ze.flags|=e,u.memoizedState=Bi(1|t,h,n,s))}function Zh(e,t){ho(8390656,8,e,t)}function mc(e,t){po(2048,8,e,t)}function Hm(e){Ze.flags|=4;var t=Ze.updateQueue;if(t===null)t=uo(),Ze.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Kh(e){var t=zt().memoizedState;return Hm({ref:t,nextImpl:e}),function(){if((lt&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function Xh(e,t){return po(4,2,e,t)}function Ph(e,t){return po(4,4,e,t)}function Qh(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Fh(e,t,n){n=n!=null?n.concat([e]):null,po(4,4,Qh.bind(null,t,e),n)}function yc(){}function Jh(e,t){var n=zt();t=t===void 0?null:t;var s=n.memoizedState;return t!==null&&sc(t,s[1])?s[0]:(n.memoizedState=[e,t],e)}function $h(e,t){var n=zt();t=t===void 0?null:t;var s=n.memoizedState;if(t!==null&&sc(t,s[1]))return s[0];if(s=e(),ti){ir(!0);try{e()}finally{ir(!1)}}return n.memoizedState=[s,t],s}function bc(e,t,n){return n===void 0||(Lr&1073741824)!==0&&($e&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=ed(),Ze.lanes|=e,ha|=e,n)}function ep(e,t,n,s){return mn(n,t)?n:Ni.current!==null?(e=bc(e,n,s),mn(e,t)||(Vt=!0),e):(Lr&42)===0||(Lr&1073741824)!==0&&($e&261930)===0?(Vt=!0,e.memoizedState=n):(e=ed(),Ze.lanes|=e,ha|=e,t)}function tp(e,t,n,s,u){var h=he.p;he.p=h!==0&&8>h?h:8;var E=re.T,B={};re.T=B,Sc(e,!1,t,n);try{var Y=u(),te=re.S;if(te!==null&&te(B,Y),Y!==null&&typeof Y=="object"&&typeof Y.then=="function"){var ie=jm(Y,s);zs(e,t,ie,Hn(e))}else zs(e,t,s,Hn(e))}catch(oe){zs(e,t,{then:function(){},status:"rejected",reason:oe},Hn())}finally{he.p=h,E!==null&&B.types!==null&&(E.types=B.types),re.T=E}}function zm(){}function vc(e,t,n,s){if(e.tag!==5)throw Error(d(476));var u=np(e).queue;tp(e,u,t,Ee,n===null?zm:function(){return rp(e),n(s)})}function np(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jr,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jr,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function rp(e){var t=np(e);t.next===null&&(t=e.alternate.memoizedState),zs(e,t.next.queue,{},Hn())}function wc(){return sn(el)}function ap(){return zt().memoizedState}function ip(){return zt().memoizedState}function Bm(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Hn();e=sa(n);var s=la(t,e,n);s!==null&&(Tn(s,t,n),Os(s,t,n)),t={cache:Pu()},e.payload=t;return}t=t.return}}function Um(e,t,n){var s=Hn();n={lane:s,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},go(e)?lp(t,n):(n=Te(e,t,n,s),n!==null&&(Tn(n,e,s),op(n,t,s)))}function sp(e,t,n){var s=Hn();zs(e,t,n,s)}function zs(e,t,n,s){var u={lane:s,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(go(e))lp(t,u);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=t.lastRenderedReducer,h!==null))try{var E=t.lastRenderedState,B=h(E,n);if(u.hasEagerState=!0,u.eagerState=B,mn(B,E))return we(e,t,u,0),vt===null&&be(),!1}catch{}if(n=Te(e,t,u,s),n!==null)return Tn(n,e,s),op(n,t,s),!0}return!1}function Sc(e,t,n,s){if(s={lane:2,revertLane:$c(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},go(e)){if(t)throw Error(d(479))}else t=Te(e,n,s,2),t!==null&&Tn(t,e,2)}function go(e){var t=e.alternate;return e===Ze||t!==null&&t===Ze}function lp(e,t){Hi=lo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function op(e,t,n){if((n&4194048)!==0){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,vl(e,n)}}var Bs={readContext:sn,use:co,useCallback:Ot,useContext:Ot,useEffect:Ot,useImperativeHandle:Ot,useLayoutEffect:Ot,useInsertionEffect:Ot,useMemo:Ot,useReducer:Ot,useRef:Ot,useState:Ot,useDebugValue:Ot,useDeferredValue:Ot,useTransition:Ot,useSyncExternalStore:Ot,useId:Ot,useHostTransitionStatus:Ot,useFormState:Ot,useActionState:Ot,useOptimistic:Ot,useMemoCache:Ot,useCacheRefresh:Ot};Bs.useEffectEvent=Ot;var up={readContext:sn,use:co,useCallback:function(e,t){return bn().memoizedState=[e,t===void 0?null:t],e},useContext:sn,useEffect:Zh,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ho(4194308,4,Qh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ho(4194308,4,e,t)},useInsertionEffect:function(e,t){ho(4,2,e,t)},useMemo:function(e,t){var n=bn();t=t===void 0?null:t;var s=e();if(ti){ir(!0);try{e()}finally{ir(!1)}}return n.memoizedState=[s,t],s},useReducer:function(e,t,n){var s=bn();if(n!==void 0){var u=n(t);if(ti){ir(!0);try{n(t)}finally{ir(!1)}}}else u=t;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=Um.bind(null,Ze,e),[s.memoizedState,e]},useRef:function(e){var t=bn();return e={current:e},t.memoizedState=e},useState:function(e){e=dc(e);var t=e.queue,n=sp.bind(null,Ze,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:yc,useDeferredValue:function(e,t){var n=bn();return bc(n,e,t)},useTransition:function(){var e=dc(!1);return e=tp.bind(null,Ze,e.queue,!0,!1),bn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var s=Ze,u=bn();if(Qe){if(n===void 0)throw Error(d(407));n=n()}else{if(n=t(),vt===null)throw Error(d(349));($e&127)!==0||Lh(s,t,n)}u.memoizedState=n;var h={value:n,getSnapshot:t};return u.queue=h,Zh(Oh.bind(null,s,h,e),[e]),s.flags|=2048,Bi(9,{destroy:void 0},jh.bind(null,s,h,n,t),null),n},useId:function(){var e=bn(),t=vt.identifierPrefix;if(Qe){var n=Se,s=Ln;n=(s&~(1<<32-un(s)-1)).toString(32)+n,t="_"+t+"R_"+n,n=oo++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Om++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:wc,useFormState:Gh,useActionState:Gh,useOptimistic:function(e){var t=bn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Sc.bind(null,Ze,!0,n),n.dispatch=t,[e,t]},useMemoCache:fc,useCacheRefresh:function(){return bn().memoizedState=Bm.bind(null,Ze)},useEffectEvent:function(e){var t=bn(),n={impl:e};return t.memoizedState=n,function(){if((lt&2)!==0)throw Error(d(440));return n.impl.apply(void 0,arguments)}}},Ec={readContext:sn,use:co,useCallback:Jh,useContext:sn,useEffect:mc,useImperativeHandle:Fh,useInsertionEffect:Xh,useLayoutEffect:Ph,useMemo:$h,useReducer:fo,useRef:Ih,useState:function(){return fo(jr)},useDebugValue:yc,useDeferredValue:function(e,t){var n=zt();return ep(n,dt.memoizedState,e,t)},useTransition:function(){var e=fo(jr)[0],t=zt().memoizedState;return[typeof e=="boolean"?e:Hs(e),t]},useSyncExternalStore:Mh,useId:ap,useHostTransitionStatus:wc,useFormState:Vh,useActionState:Vh,useOptimistic:function(e,t){var n=zt();return Nh(n,dt,e,t)},useMemoCache:fc,useCacheRefresh:ip};Ec.useEffectEvent=Kh;var cp={readContext:sn,use:co,useCallback:Jh,useContext:sn,useEffect:mc,useImperativeHandle:Fh,useInsertionEffect:Xh,useLayoutEffect:Ph,useMemo:$h,useReducer:pc,useRef:Ih,useState:function(){return pc(jr)},useDebugValue:yc,useDeferredValue:function(e,t){var n=zt();return dt===null?bc(n,e,t):ep(n,dt.memoizedState,e,t)},useTransition:function(){var e=pc(jr)[0],t=zt().memoizedState;return[typeof e=="boolean"?e:Hs(e),t]},useSyncExternalStore:Mh,useId:ap,useHostTransitionStatus:wc,useFormState:Yh,useActionState:Yh,useOptimistic:function(e,t){var n=zt();return dt!==null?Nh(n,dt,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:fc,useCacheRefresh:ip};cp.useEffectEvent=Kh;function kc(e,t,n,s){t=e.memoizedState,n=n(s,t),n=n==null?t:m({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var s=Hn(),u=sa(s);u.payload=t,n!=null&&(u.callback=n),t=la(e,u,s),t!==null&&(Tn(t,e,s),Os(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var s=Hn(),u=sa(s);u.tag=1,u.payload=t,n!=null&&(u.callback=n),t=la(e,u,s),t!==null&&(Tn(t,e,s),Os(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Hn(),s=sa(n);s.tag=2,t!=null&&(s.callback=t),t=la(e,s,n),t!==null&&(Tn(t,e,n),Os(t,e,n))}};function fp(e,t,n,s,u,h,E){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,h,E):t.prototype&&t.prototype.isPureReactComponent?!Za(n,s)||!Za(u,h):!0}function hp(e,t,n,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,s),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function ni(e,t){var n=t;if("ref"in t){n={};for(var s in t)s!=="ref"&&(n[s]=t[s])}if(e=e.defaultProps){n===t&&(n=m({},n));for(var u in e)n[u]===void 0&&(n[u]=e[u])}return n}function pp(e){Q(e)}function dp(e){console.error(e)}function gp(e){Q(e)}function mo(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(s){setTimeout(function(){throw s})}}function mp(e,t,n){try{var s=e.onCaughtError;s(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Tc(e,t,n){return n=sa(n),n.tag=3,n.payload={element:null},n.callback=function(){mo(e,t)},n}function yp(e){return e=sa(e),e.tag=3,e}function bp(e,t,n,s){var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var h=s.value;e.payload=function(){return u(h)},e.callback=function(){mp(t,n,s)}}var E=n.stateNode;E!==null&&typeof E.componentDidCatch=="function"&&(e.callback=function(){mp(t,n,s),typeof u!="function"&&(pa===null?pa=new Set([this]):pa.add(this));var B=s.stack;this.componentDidCatch(s.value,{componentStack:B!==null?B:""})})}function qm(e,t,n,s,u){if(n.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(t=n.alternate,t!==null&&Li(t,n,u,!0),n=On.current,n!==null){switch(n.tag){case 31:case 13:return Wn===null?_o():n.alternate===null&&Rt===0&&(Rt=3),n.flags&=-257,n.flags|=65536,n.lanes=u,s===no?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([s]):t.add(s),Qc(e,s,u)),!1;case 22:return n.flags|=65536,s===no?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([s])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([s]):n.add(s)),Qc(e,s,u)),!1}throw Error(d(435,n.tag))}return Qc(e,s,u),_o(),!1}if(Qe)return t=On.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=u,s!==_i&&(e=Error(d(422),{cause:s}),Cs(jt(e,n)))):(s!==_i&&(t=Error(d(423),{cause:s}),Cs(jt(t,n))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=jt(s,n),u=Tc(e.stateNode,s,u),tc(e,u),Rt!==4&&(Rt=2)),!1;var h=Error(d(520),{cause:s});if(h=jt(h,n),Zs===null?Zs=[h]:Zs.push(h),Rt!==4&&(Rt=2),t===null)return!0;s=jt(s,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=u&-u,n.lanes|=e,e=Tc(n.stateNode,s,e),tc(n,e),!1;case 1:if(t=n.type,h=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(pa===null||!pa.has(h))))return n.flags|=65536,u&=-u,n.lanes|=u,u=yp(u),bp(u,e,n,s),tc(n,u),!1}n=n.return}while(n!==null);return!1}var Ac=Error(d(461)),Vt=!1;function ln(e,t,n,s){t.child=e===null?Eh(t,null,n,s):ei(t,e.child,n,s)}function vp(e,t,n,s,u){n=n.render;var h=t.ref;if("ref"in s){var E={};for(var B in s)B!=="ref"&&(E[B]=s[B])}else E=s;return Qa(t),s=lc(e,t,n,E,h,u),B=oc(),e!==null&&!Vt?(uc(e,t,u),Or(e,t,u)):(Qe&&B&&Gn(t),t.flags|=1,ln(e,t,s,u),t.child)}function wp(e,t,n,s,u){if(e===null){var h=n.type;return typeof h=="function"&&!Jt(h)&&h.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=h,Sp(e,t,h,s,u)):(e=Ge(n.type,null,s,t,t.mode,u),e.ref=t.ref,e.return=t,t.child=e)}if(h=e.child,!Dc(e,u)){var E=h.memoizedProps;if(n=n.compare,n=n!==null?n:Za,n(E,s)&&e.ref===t.ref)return Or(e,t,u)}return t.flags|=1,e=kt(h,s),e.ref=t.ref,e.return=t,t.child=e}function Sp(e,t,n,s,u){if(e!==null){var h=e.memoizedProps;if(Za(h,s)&&e.ref===t.ref)if(Vt=!1,t.pendingProps=s=h,Dc(e,u))(e.flags&131072)!==0&&(Vt=!0);else return t.lanes=e.lanes,Or(e,t,u)}return Cc(e,t,n,s,u)}function Ep(e,t,n,s){var u=s.children,h=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((t.flags&128)!==0){if(h=h!==null?h.baseLanes|n:n,e!==null){for(s=t.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~h}else s=0,t.child=null;return kp(e,t,h,n,s)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&eo(t,h!==null?h.cachePool:null),h!==null?Th(t,h):rc(),Ah(t);else return s=t.lanes=536870912,kp(e,t,h!==null?h.baseLanes|n:n,n,s)}else h!==null?(eo(t,h.cachePool),Th(t,h),ua(),t.memoizedState=null):(e!==null&&eo(t,null),rc(),ua());return ln(e,t,u,n),t.child}function Us(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function kp(e,t,n,s,u){var h=Fu();return h=h===null?null:{parent:qt._currentValue,pool:h},t.memoizedState={baseLanes:n,cachePool:h},e!==null&&eo(t,null),rc(),Ah(t),e!==null&&Li(e,t,s,!0),t.childLanes=u,null}function yo(e,t){return t=vo({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function xp(e,t,n){return ei(t,e.child,null,n),e=yo(t,t.pendingProps),e.flags|=2,Rn(t),t.memoizedState=null,e}function Gm(e,t,n){var s=t.pendingProps,u=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Qe){if(s.mode==="hidden")return e=yo(t,s),t.lanes=536870912,Us(null,e);if(ic(t),(e=ut)?(e=Hd(e,Pt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:yn!==null?{id:Ln,overflow:Se}:null,retryLane:536870912,hydrationErrors:null},n=$t(e),n.return=t,t.child=n,Ut=t,ut=null)):e=null,e===null)throw ra(t);return t.lanes=536870912,null}return yo(t,s)}var h=e.memoizedState;if(h!==null){var E=h.dehydrated;if(ic(t),u)if(t.flags&256)t.flags&=-257,t=xp(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(Vt||Li(e,t,n,!1),u=(n&e.childLanes)!==0,Vt||u){if(s=vt,s!==null&&(E=ja(s,n),E!==0&&E!==h.retryLane))throw h.retryLane=E,Ce(e,E),Tn(s,e,E),Ac;_o(),t=xp(e,t,n)}else e=h.treeContext,ut=Yn(E.nextSibling),Ut=t,Qe=!0,Vn=null,Pt=!1,e!==null&&jn(t,e),t=yo(t,s),t.flags|=4096;return t}return e=kt(e.child,{mode:s.mode,children:s.children}),e.ref=t.ref,t.child=e,e.return=t,e}function bo(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(d(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Cc(e,t,n,s,u){return Qa(t),n=lc(e,t,n,s,void 0,u),s=oc(),e!==null&&!Vt?(uc(e,t,u),Or(e,t,u)):(Qe&&s&&Gn(t),t.flags|=1,ln(e,t,n,u),t.child)}function Tp(e,t,n,s,u,h){return Qa(t),t.updateQueue=null,n=_h(t,s,n,u),Ch(e),s=oc(),e!==null&&!Vt?(uc(e,t,h),Or(e,t,h)):(Qe&&s&&Gn(t),t.flags|=1,ln(e,t,n,h),t.child)}function Ap(e,t,n,s,u){if(Qa(t),t.stateNode===null){var h=Re,E=n.contextType;typeof E=="object"&&E!==null&&(h=sn(E)),h=new n(s,h),t.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=xc,t.stateNode=h,h._reactInternals=t,h=t.stateNode,h.props=s,h.state=t.memoizedState,h.refs={},$u(t),E=n.contextType,h.context=typeof E=="object"&&E!==null?sn(E):Re,h.state=t.memoizedState,E=n.getDerivedStateFromProps,typeof E=="function"&&(kc(t,n,E,s),h.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(E=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),E!==h.state&&xc.enqueueReplaceState(h,h.state,null),Ds(t,s,h,u),Rs(),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308),s=!0}else if(e===null){h=t.stateNode;var B=t.memoizedProps,Y=ni(n,B);h.props=Y;var te=h.context,ie=n.contextType;E=Re,typeof ie=="object"&&ie!==null&&(E=sn(ie));var oe=n.getDerivedStateFromProps;ie=typeof oe=="function"||typeof h.getSnapshotBeforeUpdate=="function",B=t.pendingProps!==B,ie||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(B||te!==E)&&hp(t,h,s,E),ia=!1;var ne=t.memoizedState;h.state=ne,Ds(t,s,h,u),Rs(),te=t.memoizedState,B||ne!==te||ia?(typeof oe=="function"&&(kc(t,n,oe,s),te=t.memoizedState),(Y=ia||fp(t,n,Y,s,ne,te,E))?(ie||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(t.flags|=4194308)):(typeof h.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=te),h.props=s,h.state=te,h.context=E,s=Y):(typeof h.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{h=t.stateNode,ec(e,t),E=t.memoizedProps,ie=ni(n,E),h.props=ie,oe=t.pendingProps,ne=h.context,te=n.contextType,Y=Re,typeof te=="object"&&te!==null&&(Y=sn(te)),B=n.getDerivedStateFromProps,(te=typeof B=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(E!==oe||ne!==Y)&&hp(t,h,s,Y),ia=!1,ne=t.memoizedState,h.state=ne,Ds(t,s,h,u),Rs();var ae=t.memoizedState;E!==oe||ne!==ae||ia||e!==null&&e.dependencies!==null&&Jl(e.dependencies)?(typeof B=="function"&&(kc(t,n,B,s),ae=t.memoizedState),(ie=ia||fp(t,n,ie,s,ne,ae,Y)||e!==null&&e.dependencies!==null&&Jl(e.dependencies))?(te||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(s,ae,Y),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(s,ae,Y)),typeof h.componentDidUpdate=="function"&&(t.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof h.componentDidUpdate!="function"||E===e.memoizedProps&&ne===e.memoizedState||(t.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||E===e.memoizedProps&&ne===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=ae),h.props=s,h.state=ae,h.context=Y,s=ie):(typeof h.componentDidUpdate!="function"||E===e.memoizedProps&&ne===e.memoizedState||(t.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||E===e.memoizedProps&&ne===e.memoizedState||(t.flags|=1024),s=!1)}return h=s,bo(e,t),s=(t.flags&128)!==0,h||s?(h=t.stateNode,n=s&&typeof n.getDerivedStateFromError!="function"?null:h.render(),t.flags|=1,e!==null&&s?(t.child=ei(t,e.child,null,u),t.child=ei(t,null,n,u)):ln(e,t,n,u),t.memoizedState=h.state,e=t.child):e=Or(e,t,u),e}function Cp(e,t,n,s){return Xa(),t.flags|=256,ln(e,t,n,s),t.child}var _c={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mc(e){return{baseLanes:e,cachePool:mh()}}function Lc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Nn),e}function _p(e,t,n){var s=t.pendingProps,u=!1,h=(t.flags&128)!==0,E;if((E=h)||(E=e!==null&&e.memoizedState===null?!1:(Ht.current&2)!==0),E&&(u=!0,t.flags&=-129),E=(t.flags&32)!==0,t.flags&=-33,e===null){if(Qe){if(u?oa(t):ua(),(e=ut)?(e=Hd(e,Pt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:yn!==null?{id:Ln,overflow:Se}:null,retryLane:536870912,hydrationErrors:null},n=$t(e),n.return=t,t.child=n,Ut=t,ut=null)):e=null,e===null)throw ra(t);return pf(e)?t.lanes=32:t.lanes=536870912,null}var B=s.children;return s=s.fallback,u?(ua(),u=t.mode,B=vo({mode:"hidden",children:B},u),s=rt(s,u,n,null),B.return=t,s.return=t,B.sibling=s,t.child=B,s=t.child,s.memoizedState=Mc(n),s.childLanes=Lc(e,E,n),t.memoizedState=_c,Us(null,s)):(oa(t),jc(t,B))}var Y=e.memoizedState;if(Y!==null&&(B=Y.dehydrated,B!==null)){if(h)t.flags&256?(oa(t),t.flags&=-257,t=Oc(e,t,n)):t.memoizedState!==null?(ua(),t.child=e.child,t.flags|=128,t=null):(ua(),B=s.fallback,u=t.mode,s=vo({mode:"visible",children:s.children},u),B=rt(B,u,n,null),B.flags|=2,s.return=t,B.return=t,s.sibling=B,t.child=s,ei(t,e.child,null,n),s=t.child,s.memoizedState=Mc(n),s.childLanes=Lc(e,E,n),t.memoizedState=_c,t=Us(null,s));else if(oa(t),pf(B)){if(E=B.nextSibling&&B.nextSibling.dataset,E)var te=E.dgst;E=te,s=Error(d(419)),s.stack="",s.digest=E,Cs({value:s,source:null,stack:null}),t=Oc(e,t,n)}else if(Vt||Li(e,t,n,!1),E=(n&e.childLanes)!==0,Vt||E){if(E=vt,E!==null&&(s=ja(E,n),s!==0&&s!==Y.retryLane))throw Y.retryLane=s,Ce(e,s),Tn(E,e,s),Ac;hf(B)||_o(),t=Oc(e,t,n)}else hf(B)?(t.flags|=192,t.child=e.child,t=null):(e=Y.treeContext,ut=Yn(B.nextSibling),Ut=t,Qe=!0,Vn=null,Pt=!1,e!==null&&jn(t,e),t=jc(t,s.children),t.flags|=4096);return t}return u?(ua(),B=s.fallback,u=t.mode,Y=e.child,te=Y.sibling,s=kt(Y,{mode:"hidden",children:s.children}),s.subtreeFlags=Y.subtreeFlags&65011712,te!==null?B=kt(te,B):(B=rt(B,u,n,null),B.flags|=2),B.return=t,s.return=t,s.sibling=B,t.child=s,Us(null,s),s=t.child,B=e.child.memoizedState,B===null?B=Mc(n):(u=B.cachePool,u!==null?(Y=qt._currentValue,u=u.parent!==Y?{parent:Y,pool:Y}:u):u=mh(),B={baseLanes:B.baseLanes|n,cachePool:u}),s.memoizedState=B,s.childLanes=Lc(e,E,n),t.memoizedState=_c,Us(e.child,s)):(oa(t),n=e.child,e=n.sibling,n=kt(n,{mode:"visible",children:s.children}),n.return=t,n.sibling=null,e!==null&&(E=t.deletions,E===null?(t.deletions=[e],t.flags|=16):E.push(e)),t.child=n,t.memoizedState=null,n)}function jc(e,t){return t=vo({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function vo(e,t){return e=nt(22,e,null,t),e.lanes=0,e}function Oc(e,t,n){return ei(t,e.child,null,n),e=jc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Mp(e,t,n){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),Ku(e.return,t,n)}function Rc(e,t,n,s,u,h){var E=e.memoizedState;E===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:u,treeForkCount:h}:(E.isBackwards=t,E.rendering=null,E.renderingStartTime=0,E.last=s,E.tail=n,E.tailMode=u,E.treeForkCount=h)}function Lp(e,t,n){var s=t.pendingProps,u=s.revealOrder,h=s.tail;s=s.children;var E=Ht.current,B=(E&2)!==0;if(B?(E=E&1|2,t.flags|=128):E&=1,me(Ht,E),ln(e,t,s,n),s=Qe?an:0,!B&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mp(e,n,t);else if(e.tag===19)Mp(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(n=t.child,u=null;n!==null;)e=n.alternate,e!==null&&so(e)===null&&(u=n),n=n.sibling;n=u,n===null?(u=t.child,t.child=null):(u=n.sibling,n.sibling=null),Rc(t,!1,u,n,h,s);break;case"backwards":case"unstable_legacy-backwards":for(n=null,u=t.child,t.child=null;u!==null;){if(e=u.alternate,e!==null&&so(e)===null){t.child=u;break}e=u.sibling,u.sibling=n,n=u,u=e}Rc(t,!0,n,null,h,s);break;case"together":Rc(t,!1,null,null,void 0,s);break;default:t.memoizedState=null}return t.child}function Or(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ha|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Li(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,n=kt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=kt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Dc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Jl(e)))}function Vm(e,t,n){switch(t.tag){case 3:At(t,t.stateNode.containerInfo),aa(t,qt,e.memoizedState.cache),Xa();break;case 27:case 5:Be(t);break;case 4:At(t,t.stateNode.containerInfo);break;case 10:aa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ic(t),null;break;case 13:var s=t.memoizedState;if(s!==null)return s.dehydrated!==null?(oa(t),t.flags|=128,null):(n&t.child.childLanes)!==0?_p(e,t,n):(oa(t),e=Or(e,t,n),e!==null?e.sibling:null);oa(t);break;case 19:var u=(e.flags&128)!==0;if(s=(n&t.childLanes)!==0,s||(Li(e,t,n,!1),s=(n&t.childLanes)!==0),u){if(s)return Lp(e,t,n);t.flags|=128}if(u=t.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),me(Ht,Ht.current),s)break;return null;case 22:return t.lanes=0,Ep(e,t,n,t.pendingProps);case 24:aa(t,qt,e.memoizedState.cache)}return Or(e,t,n)}function jp(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Vt=!0;else{if(!Dc(e,n)&&(t.flags&128)===0)return Vt=!1,Vm(e,t,n);Vt=(e.flags&131072)!==0}else Vt=!1,Qe&&(t.flags&1048576)!==0&&Pn(t,an,t.index);switch(t.lanes=0,t.tag){case 16:e:{var s=t.pendingProps;if(e=Ja(t.elementType),t.type=e,typeof e=="function")Jt(e)?(s=ni(e,s),t.tag=1,t=Ap(null,t,e,s,n)):(t.tag=0,t=Cc(null,t,e,s,n));else{if(e!=null){var u=e.$$typeof;if(u===L){t.tag=11,t=vp(null,t,e,s,n);break e}else if(u===G){t.tag=14,t=wp(null,t,e,s,n);break e}}throw t=Ke(e)||e,Error(d(306,t,""))}}return t;case 0:return Cc(e,t,t.type,t.pendingProps,n);case 1:return s=t.type,u=ni(s,t.pendingProps),Ap(e,t,s,u,n);case 3:e:{if(At(t,t.stateNode.containerInfo),e===null)throw Error(d(387));s=t.pendingProps;var h=t.memoizedState;u=h.element,ec(e,t),Ds(t,s,null,n);var E=t.memoizedState;if(s=E.cache,aa(t,qt,s),s!==h.cache&&Xu(t,[qt],n,!0),Rs(),s=E.element,h.isDehydrated)if(h={element:s,isDehydrated:!1,cache:E.cache},t.updateQueue.baseState=h,t.memoizedState=h,t.flags&256){t=Cp(e,t,s,n);break e}else if(s!==u){u=jt(Error(d(424)),t),Cs(u),t=Cp(e,t,s,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,ut=Yn(e.firstChild),Ut=t,Qe=!0,Vn=null,Pt=!0,n=Eh(t,null,s,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Xa(),s===u){t=Or(e,t,n);break e}ln(e,t,s,n)}t=t.child}return t;case 26:return bo(e,t),e===null?(n=Vd(t.type,null,t.pendingProps,null))?t.memoizedState=n:Qe||(n=t.type,e=t.pendingProps,s=No(Ie.current).createElement(n),s[Et]=t,s[cn]=e,on(s,n,e),Dt(s),t.stateNode=s):t.memoizedState=Vd(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Be(t),e===null&&Qe&&(s=t.stateNode=Ud(t.type,t.pendingProps,Ie.current),Ut=t,Pt=!0,u=ut,ya(t.type)?(df=u,ut=Yn(s.firstChild)):ut=u),ln(e,t,t.pendingProps.children,n),bo(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Qe&&((u=s=ut)&&(s=by(s,t.type,t.pendingProps,Pt),s!==null?(t.stateNode=s,Ut=t,ut=Yn(s.firstChild),Pt=!1,u=!0):u=!1),u||ra(t)),Be(t),u=t.type,h=t.pendingProps,E=e!==null?e.memoizedProps:null,s=h.children,uf(u,h)?s=null:E!==null&&uf(u,E)&&(t.flags|=32),t.memoizedState!==null&&(u=lc(e,t,Rm,null,null,n),el._currentValue=u),bo(e,t),ln(e,t,s,n),t.child;case 6:return e===null&&Qe&&((e=n=ut)&&(n=vy(n,t.pendingProps,Pt),n!==null?(t.stateNode=n,Ut=t,ut=null,e=!0):e=!1),e||ra(t)),null;case 13:return _p(e,t,n);case 4:return At(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=ei(t,null,s,n):ln(e,t,s,n),t.child;case 11:return vp(e,t,t.type,t.pendingProps,n);case 7:return ln(e,t,t.pendingProps,n),t.child;case 8:return ln(e,t,t.pendingProps.children,n),t.child;case 12:return ln(e,t,t.pendingProps.children,n),t.child;case 10:return s=t.pendingProps,aa(t,t.type,s.value),ln(e,t,s.children,n),t.child;case 9:return u=t.type._context,s=t.pendingProps.children,Qa(t),u=sn(u),s=s(u),t.flags|=1,ln(e,t,s,n),t.child;case 14:return wp(e,t,t.type,t.pendingProps,n);case 15:return Sp(e,t,t.type,t.pendingProps,n);case 19:return Lp(e,t,n);case 31:return Gm(e,t,n);case 22:return Ep(e,t,n,t.pendingProps);case 24:return Qa(t),s=sn(qt),e===null?(u=Fu(),u===null&&(u=vt,h=Pu(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=n),u=h),t.memoizedState={parent:s,cache:u},$u(t),aa(t,qt,u)):((e.lanes&n)!==0&&(ec(e,t),Ds(t,null,null,n),Rs()),u=e.memoizedState,h=t.memoizedState,u.parent!==s?(u={parent:s,cache:s},t.memoizedState=u,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=u),aa(t,qt,s)):(s=h.cache,aa(t,qt,s),s!==u.cache&&Xu(t,[qt],n,!0))),ln(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function Rr(e){e.flags|=4}function Nc(e,t,n,s,u){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(ad())e.flags|=8192;else throw $a=no,Ju}else e.flags&=-16777217}function Op(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Kd(t))if(ad())e.flags|=8192;else throw $a=no,Ju}function wo(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?pi():536870912,e.lanes|=t,Vi|=t)}function qs(e,t){if(!Qe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Tt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,s=0;if(t)for(var u=e.child;u!==null;)n|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)n|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=n,t}function Wm(e,t,n){var s=t.pendingProps;switch(Cr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tt(t),null;case 1:return Tt(t),null;case 3:return n=t.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),t.memoizedState.cache!==s&&(t.flags|=2048),Mr(qt),de(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Mi(t)?Rr(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Iu())),Tt(t),null;case 26:var u=t.type,h=t.memoizedState;return e===null?(Rr(t),h!==null?(Tt(t),Op(t,h)):(Tt(t),Nc(t,u,null,s,n))):h?h!==e.memoizedState?(Rr(t),Tt(t),Op(t,h)):(Tt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==s&&Rr(t),Tt(t),Nc(t,u,e,s,n)),null;case 27:if(ge(t),n=Ie.current,u=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==s&&Rr(t);else{if(!s){if(t.stateNode===null)throw Error(d(166));return Tt(t),null}e=W.current,Mi(t)?fh(t):(e=Ud(u,s,n),t.stateNode=e,Rr(t))}return Tt(t),null;case 5:if(ge(t),u=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==s&&Rr(t);else{if(!s){if(t.stateNode===null)throw Error(d(166));return Tt(t),null}if(h=W.current,Mi(t))fh(t);else{var E=No(Ie.current);switch(h){case 1:h=E.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=E.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=E.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=E.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=E.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof s.is=="string"?E.createElement("select",{is:s.is}):E.createElement("select"),s.multiple?h.multiple=!0:s.size&&(h.size=s.size);break;default:h=typeof s.is=="string"?E.createElement(u,{is:s.is}):E.createElement(u)}}h[Et]=t,h[cn]=s;e:for(E=t.child;E!==null;){if(E.tag===5||E.tag===6)h.appendChild(E.stateNode);else if(E.tag!==4&&E.tag!==27&&E.child!==null){E.child.return=E,E=E.child;continue}if(E===t)break e;for(;E.sibling===null;){if(E.return===null||E.return===t)break e;E=E.return}E.sibling.return=E.return,E=E.sibling}t.stateNode=h;e:switch(on(h,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Rr(t)}}return Tt(t),Nc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==s&&Rr(t);else{if(typeof s!="string"&&t.stateNode===null)throw Error(d(166));if(e=Ie.current,Mi(t)){if(e=t.stateNode,n=t.memoizedProps,s=null,u=Ut,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[Et]=t,e=!!(e.nodeValue===n||s!==null&&s.suppressHydrationWarning===!0||_d(e.nodeValue,n)),e||ra(t,!0)}else e=No(e).createTextNode(s),e[Et]=t,t.stateNode=e}return Tt(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(s=Mi(t),n!==null){if(e===null){if(!s)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[Et]=t}else Xa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Tt(t),e=!1}else n=Iu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Rn(t),t):(Rn(t),null);if((t.flags&128)!==0)throw Error(d(558))}return Tt(t),null;case 13:if(s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Mi(t),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(d(318));if(u=t.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(d(317));u[Et]=t}else Xa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Tt(t),u=!1}else u=Iu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return t.flags&256?(Rn(t),t):(Rn(t),null)}return Rn(t),(t.flags&128)!==0?(t.lanes=n,t):(n=s!==null,e=e!==null&&e.memoizedState!==null,n&&(s=t.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),h=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(h=s.memoizedState.cachePool.pool),h!==u&&(s.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),wo(t,t.updateQueue),Tt(t),null);case 4:return de(),e===null&&rf(t.stateNode.containerInfo),Tt(t),null;case 10:return Mr(t.type),Tt(t),null;case 19:if(le(Ht),s=t.memoizedState,s===null)return Tt(t),null;if(u=(t.flags&128)!==0,h=s.rendering,h===null)if(u)qs(s,!1);else{if(Rt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(h=so(e),h!==null){for(t.flags|=128,qs(s,!1),e=h.updateQueue,t.updateQueue=e,wo(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)pt(n,e),n=n.sibling;return me(Ht,Ht.current&1|2),Qe&&Ue(t,s.treeForkCount),t.child}e=e.sibling}s.tail!==null&&hn()>To&&(t.flags|=128,u=!0,qs(s,!1),t.lanes=4194304)}else{if(!u)if(e=so(h),e!==null){if(t.flags|=128,u=!0,e=e.updateQueue,t.updateQueue=e,wo(t,e),qs(s,!0),s.tail===null&&s.tailMode==="hidden"&&!h.alternate&&!Qe)return Tt(t),null}else 2*hn()-s.renderingStartTime>To&&n!==536870912&&(t.flags|=128,u=!0,qs(s,!1),t.lanes=4194304);s.isBackwards?(h.sibling=t.child,t.child=h):(e=s.last,e!==null?e.sibling=h:t.child=h,s.last=h)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=hn(),e.sibling=null,n=Ht.current,me(Ht,u?n&1|2:n&1),Qe&&Ue(t,s.treeForkCount),e):(Tt(t),null);case 22:case 23:return Rn(t),ac(),s=t.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(t.flags|=8192):s&&(t.flags|=8192),s?(n&536870912)!==0&&(t.flags&128)===0&&(Tt(t),t.subtreeFlags&6&&(t.flags|=8192)):Tt(t),n=t.updateQueue,n!==null&&wo(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),s=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),s!==n&&(t.flags|=2048),e!==null&&le(Fa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Mr(qt),Tt(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function Ym(e,t){switch(Cr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Mr(qt),de(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ge(t),null;case 31:if(t.memoizedState!==null){if(Rn(t),t.alternate===null)throw Error(d(340));Xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Rn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));Xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return le(Ht),null;case 4:return de(),null;case 10:return Mr(t.type),null;case 22:case 23:return Rn(t),ac(),e!==null&&le(Fa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Mr(qt),null;case 25:return null;default:return null}}function Rp(e,t){switch(Cr(t),t.tag){case 3:Mr(qt),de();break;case 26:case 27:case 5:ge(t);break;case 4:de();break;case 31:t.memoizedState!==null&&Rn(t);break;case 13:Rn(t);break;case 19:le(Ht);break;case 10:Mr(t.type);break;case 22:case 23:Rn(t),ac(),e!==null&&le(Fa);break;case 24:Mr(qt)}}function Gs(e,t){try{var n=t.updateQueue,s=n!==null?n.lastEffect:null;if(s!==null){var u=s.next;n=u;do{if((n.tag&e)===e){s=void 0;var h=n.create,E=n.inst;s=h(),E.destroy=s}n=n.next}while(n!==u)}}catch(B){ft(t,t.return,B)}}function ca(e,t,n){try{var s=t.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var h=u.next;s=h;do{if((s.tag&e)===e){var E=s.inst,B=E.destroy;if(B!==void 0){E.destroy=void 0,u=t;var Y=n,te=B;try{te()}catch(ie){ft(u,Y,ie)}}}s=s.next}while(s!==h)}}catch(ie){ft(t,t.return,ie)}}function Dp(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{xh(t,n)}catch(s){ft(e,e.return,s)}}}function Np(e,t,n){n.props=ni(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(s){ft(e,t,s)}}function Vs(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof n=="function"?e.refCleanup=n(s):n.current=s}}catch(u){ft(e,t,u)}}function or(e,t){var n=e.ref,s=e.refCleanup;if(n!==null)if(typeof s=="function")try{s()}catch(u){ft(e,t,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(u){ft(e,t,u)}else n.current=null}function Hp(e){var t=e.type,n=e.memoizedProps,s=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&s.focus();break e;case"img":n.src?s.src=n.src:n.srcSet&&(s.srcset=n.srcSet)}}catch(u){ft(e,e.return,u)}}function Hc(e,t,n){try{var s=e.stateNode;hy(s,e.type,n,t),s[cn]=t}catch(u){ft(e,e.return,u)}}function zp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ya(e.type)||e.tag===4}function zc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ya(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bc(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=_n));else if(s!==4&&(s===27&&ya(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Bc(e,t,n),e=e.sibling;e!==null;)Bc(e,t,n),e=e.sibling}function So(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(s!==4&&(s===27&&ya(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(So(e,t,n),e=e.sibling;e!==null;)So(e,t,n),e=e.sibling}function Bp(e){var t=e.stateNode,n=e.memoizedProps;try{for(var s=e.type,u=t.attributes;u.length;)t.removeAttributeNode(u[0]);on(t,s,n),t[Et]=e,t[cn]=n}catch(h){ft(e,e.return,h)}}var Dr=!1,Wt=!1,Uc=!1,Up=typeof WeakSet=="function"?WeakSet:Set,tn=null;function Im(e,t){if(e=e.containerInfo,lf=Vo,e=Pl(e),ks(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var u=s.anchorOffset,h=s.focusNode;s=s.focusOffset;try{n.nodeType,h.nodeType}catch{n=null;break e}var E=0,B=-1,Y=-1,te=0,ie=0,oe=e,ne=null;t:for(;;){for(var ae;oe!==n||u!==0&&oe.nodeType!==3||(B=E+u),oe!==h||s!==0&&oe.nodeType!==3||(Y=E+s),oe.nodeType===3&&(E+=oe.nodeValue.length),(ae=oe.firstChild)!==null;)ne=oe,oe=ae;for(;;){if(oe===e)break t;if(ne===n&&++te===u&&(B=E),ne===h&&++ie===s&&(Y=E),(ae=oe.nextSibling)!==null)break;oe=ne,ne=oe.parentNode}oe=ae}n=B===-1||Y===-1?null:{start:B,end:Y}}else n=null}n=n||{start:0,end:0}}else n=null;for(of={focusedElem:e,selectionRange:n},Vo=!1,tn=t;tn!==null;)if(t=tn,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,tn=e;else for(;tn!==null;){switch(t=tn,h=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)u=e[n],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,n=t,u=h.memoizedProps,h=h.memoizedState,s=n.stateNode;try{var Ae=ni(n.type,u);e=s.getSnapshotBeforeUpdate(Ae,h),s.__reactInternalSnapshotBeforeUpdate=e}catch(De){ft(n,n.return,De)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ff(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ff(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,tn=e;break}tn=t.return}}function qp(e,t,n){var s=n.flags;switch(n.tag){case 0:case 11:case 15:Hr(e,n),s&4&&Gs(5,n);break;case 1:if(Hr(e,n),s&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(E){ft(n,n.return,E)}else{var u=ni(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(u,t,e.__reactInternalSnapshotBeforeUpdate)}catch(E){ft(n,n.return,E)}}s&64&&Dp(n),s&512&&Vs(n,n.return);break;case 3:if(Hr(e,n),s&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{xh(e,t)}catch(E){ft(n,n.return,E)}}break;case 27:t===null&&s&4&&Bp(n);case 26:case 5:Hr(e,n),t===null&&s&4&&Hp(n),s&512&&Vs(n,n.return);break;case 12:Hr(e,n);break;case 31:Hr(e,n),s&4&&Wp(e,n);break;case 13:Hr(e,n),s&4&&Yp(e,n),s&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=ey.bind(null,n),wy(e,n))));break;case 22:if(s=n.memoizedState!==null||Dr,!s){t=t!==null&&t.memoizedState!==null||Wt,u=Dr;var h=Wt;Dr=s,(Wt=t)&&!h?zr(e,n,(n.subtreeFlags&8772)!==0):Hr(e,n),Dr=u,Wt=h}break;case 30:break;default:Hr(e,n)}}function Gp(e){var t=e.alternate;t!==null&&(e.alternate=null,Gp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ra(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ct=null,Sn=!1;function Nr(e,t,n){for(n=n.child;n!==null;)Vp(e,t,n),n=n.sibling}function Vp(e,t,n){if(Bt&&typeof Bt.onCommitFiberUnmount=="function")try{Bt.onCommitFiberUnmount(Ca,n)}catch{}switch(n.tag){case 26:Wt||or(n,t),Nr(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Wt||or(n,t);var s=Ct,u=Sn;ya(n.type)&&(Ct=n.stateNode,Sn=!1),Nr(e,t,n),Fs(n.stateNode),Ct=s,Sn=u;break;case 5:Wt||or(n,t);case 6:if(s=Ct,u=Sn,Ct=null,Nr(e,t,n),Ct=s,Sn=u,Ct!==null)if(Sn)try{(Ct.nodeType===9?Ct.body:Ct.nodeName==="HTML"?Ct.ownerDocument.body:Ct).removeChild(n.stateNode)}catch(h){ft(n,t,h)}else try{Ct.removeChild(n.stateNode)}catch(h){ft(n,t,h)}break;case 18:Ct!==null&&(Sn?(e=Ct,Dd(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Qi(e)):Dd(Ct,n.stateNode));break;case 4:s=Ct,u=Sn,Ct=n.stateNode.containerInfo,Sn=!0,Nr(e,t,n),Ct=s,Sn=u;break;case 0:case 11:case 14:case 15:ca(2,n,t),Wt||ca(4,n,t),Nr(e,t,n);break;case 1:Wt||(or(n,t),s=n.stateNode,typeof s.componentWillUnmount=="function"&&Np(n,t,s)),Nr(e,t,n);break;case 21:Nr(e,t,n);break;case 22:Wt=(s=Wt)||n.memoizedState!==null,Nr(e,t,n),Wt=s;break;default:Nr(e,t,n)}}function Wp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Qi(e)}catch(n){ft(t,t.return,n)}}}function Yp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Qi(e)}catch(n){ft(t,t.return,n)}}function Zm(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Up),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Up),t;default:throw Error(d(435,e.tag))}}function Eo(e,t){var n=Zm(e);t.forEach(function(s){if(!n.has(s)){n.add(s);var u=ty.bind(null,e,s);s.then(u,u)}})}function En(e,t){var n=t.deletions;if(n!==null)for(var s=0;s<n.length;s++){var u=n[s],h=e,E=t,B=E;e:for(;B!==null;){switch(B.tag){case 27:if(ya(B.type)){Ct=B.stateNode,Sn=!1;break e}break;case 5:Ct=B.stateNode,Sn=!1;break e;case 3:case 4:Ct=B.stateNode.containerInfo,Sn=!0;break e}B=B.return}if(Ct===null)throw Error(d(160));Vp(h,E,u),Ct=null,Sn=!1,h=u.alternate,h!==null&&(h.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ip(t,e),t=t.sibling}var Qn=null;function Ip(e,t){var n=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:En(t,e),kn(e),s&4&&(ca(3,e,e.return),Gs(3,e),ca(5,e,e.return));break;case 1:En(t,e),kn(e),s&512&&(Wt||n===null||or(n,n.return)),s&64&&Dr&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?s:n.concat(s))));break;case 26:var u=Qn;if(En(t,e),kn(e),s&512&&(Wt||n===null||or(n,n.return)),s&4){var h=n!==null?n.memoizedState:null;if(s=e.memoizedState,n===null)if(s===null)if(e.stateNode===null){e:{s=e.type,n=e.memoizedProps,u=u.ownerDocument||u;t:switch(s){case"title":h=u.getElementsByTagName("title")[0],(!h||h[Zn]||h[Et]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=u.createElement(s),u.head.insertBefore(h,u.querySelector("head > title"))),on(h,s,n),h[Et]=e,Dt(h),s=h;break e;case"link":var E=Id("link","href",u).get(s+(n.href||""));if(E){for(var B=0;B<E.length;B++)if(h=E[B],h.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&h.getAttribute("rel")===(n.rel==null?null:n.rel)&&h.getAttribute("title")===(n.title==null?null:n.title)&&h.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){E.splice(B,1);break t}}h=u.createElement(s),on(h,s,n),u.head.appendChild(h);break;case"meta":if(E=Id("meta","content",u).get(s+(n.content||""))){for(B=0;B<E.length;B++)if(h=E[B],h.getAttribute("content")===(n.content==null?null:""+n.content)&&h.getAttribute("name")===(n.name==null?null:n.name)&&h.getAttribute("property")===(n.property==null?null:n.property)&&h.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&h.getAttribute("charset")===(n.charSet==null?null:n.charSet)){E.splice(B,1);break t}}h=u.createElement(s),on(h,s,n),u.head.appendChild(h);break;default:throw Error(d(468,s))}h[Et]=e,Dt(h),s=h}e.stateNode=s}else Zd(u,e.type,e.stateNode);else e.stateNode=Yd(u,s,e.memoizedProps);else h!==s?(h===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):h.count--,s===null?Zd(u,e.type,e.stateNode):Yd(u,s,e.memoizedProps)):s===null&&e.stateNode!==null&&Hc(e,e.memoizedProps,n.memoizedProps)}break;case 27:En(t,e),kn(e),s&512&&(Wt||n===null||or(n,n.return)),n!==null&&s&4&&Hc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(En(t,e),kn(e),s&512&&(Wt||n===null||or(n,n.return)),e.flags&32){u=e.stateNode;try{yr(u,"")}catch(Ae){ft(e,e.return,Ae)}}s&4&&e.stateNode!=null&&(u=e.memoizedProps,Hc(e,u,n!==null?n.memoizedProps:u)),s&1024&&(Uc=!0);break;case 6:if(En(t,e),kn(e),s&4){if(e.stateNode===null)throw Error(d(162));s=e.memoizedProps,n=e.stateNode;try{n.nodeValue=s}catch(Ae){ft(e,e.return,Ae)}}break;case 3:if(Bo=null,u=Qn,Qn=Ho(t.containerInfo),En(t,e),Qn=u,kn(e),s&4&&n!==null&&n.memoizedState.isDehydrated)try{Qi(t.containerInfo)}catch(Ae){ft(e,e.return,Ae)}Uc&&(Uc=!1,Zp(e));break;case 4:s=Qn,Qn=Ho(e.stateNode.containerInfo),En(t,e),kn(e),Qn=s;break;case 12:En(t,e),kn(e);break;case 31:En(t,e),kn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Eo(e,s)));break;case 13:En(t,e),kn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(xo=hn()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Eo(e,s)));break;case 22:u=e.memoizedState!==null;var Y=n!==null&&n.memoizedState!==null,te=Dr,ie=Wt;if(Dr=te||u,Wt=ie||Y,En(t,e),Wt=ie,Dr=te,kn(e),s&8192)e:for(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,u&&(n===null||Y||Dr||Wt||ri(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){Y=n=t;try{if(h=Y.stateNode,u)E=h.style,typeof E.setProperty=="function"?E.setProperty("display","none","important"):E.display="none";else{B=Y.stateNode;var oe=Y.memoizedProps.style,ne=oe!=null&&oe.hasOwnProperty("display")?oe.display:null;B.style.display=ne==null||typeof ne=="boolean"?"":(""+ne).trim()}}catch(Ae){ft(Y,Y.return,Ae)}}}else if(t.tag===6){if(n===null){Y=t;try{Y.stateNode.nodeValue=u?"":Y.memoizedProps}catch(Ae){ft(Y,Y.return,Ae)}}}else if(t.tag===18){if(n===null){Y=t;try{var ae=Y.stateNode;u?Nd(ae,!0):Nd(Y.stateNode,!1)}catch(Ae){ft(Y,Y.return,Ae)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}s&4&&(s=e.updateQueue,s!==null&&(n=s.retryQueue,n!==null&&(s.retryQueue=null,Eo(e,n))));break;case 19:En(t,e),kn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Eo(e,s)));break;case 30:break;case 21:break;default:En(t,e),kn(e)}}function kn(e){var t=e.flags;if(t&2){try{for(var n,s=e.return;s!==null;){if(zp(s)){n=s;break}s=s.return}if(n==null)throw Error(d(160));switch(n.tag){case 27:var u=n.stateNode,h=zc(e);So(e,h,u);break;case 5:var E=n.stateNode;n.flags&32&&(yr(E,""),n.flags&=-33);var B=zc(e);So(e,B,E);break;case 3:case 4:var Y=n.stateNode.containerInfo,te=zc(e);Bc(e,te,Y);break;default:throw Error(d(161))}}catch(ie){ft(e,e.return,ie)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Zp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Zp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Hr(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)qp(e,t.alternate,t),t=t.sibling}function ri(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ca(4,t,t.return),ri(t);break;case 1:or(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Np(t,t.return,n),ri(t);break;case 27:Fs(t.stateNode);case 26:case 5:or(t,t.return),ri(t);break;case 22:t.memoizedState===null&&ri(t);break;case 30:ri(t);break;default:ri(t)}e=e.sibling}}function zr(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var s=t.alternate,u=e,h=t,E=h.flags;switch(h.tag){case 0:case 11:case 15:zr(u,h,n),Gs(4,h);break;case 1:if(zr(u,h,n),s=h,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(te){ft(s,s.return,te)}if(s=h,u=s.updateQueue,u!==null){var B=s.stateNode;try{var Y=u.shared.hiddenCallbacks;if(Y!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Y.length;u++)kh(Y[u],B)}catch(te){ft(s,s.return,te)}}n&&E&64&&Dp(h),Vs(h,h.return);break;case 27:Bp(h);case 26:case 5:zr(u,h,n),n&&s===null&&E&4&&Hp(h),Vs(h,h.return);break;case 12:zr(u,h,n);break;case 31:zr(u,h,n),n&&E&4&&Wp(u,h);break;case 13:zr(u,h,n),n&&E&4&&Yp(u,h);break;case 22:h.memoizedState===null&&zr(u,h,n),Vs(h,h.return);break;case 30:break;default:zr(u,h,n)}t=t.sibling}}function qc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&_s(n))}function Gc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&_s(e))}function Fn(e,t,n,s){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Kp(e,t,n,s),t=t.sibling}function Kp(e,t,n,s){var u=t.flags;switch(t.tag){case 0:case 11:case 15:Fn(e,t,n,s),u&2048&&Gs(9,t);break;case 1:Fn(e,t,n,s);break;case 3:Fn(e,t,n,s),u&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&_s(e)));break;case 12:if(u&2048){Fn(e,t,n,s),e=t.stateNode;try{var h=t.memoizedProps,E=h.id,B=h.onPostCommit;typeof B=="function"&&B(E,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(Y){ft(t,t.return,Y)}}else Fn(e,t,n,s);break;case 31:Fn(e,t,n,s);break;case 13:Fn(e,t,n,s);break;case 23:break;case 22:h=t.stateNode,E=t.alternate,t.memoizedState!==null?h._visibility&2?Fn(e,t,n,s):Ws(e,t):h._visibility&2?Fn(e,t,n,s):(h._visibility|=2,Ui(e,t,n,s,(t.subtreeFlags&10256)!==0||!1)),u&2048&&qc(E,t);break;case 24:Fn(e,t,n,s),u&2048&&Gc(t.alternate,t);break;default:Fn(e,t,n,s)}}function Ui(e,t,n,s,u){for(u=u&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var h=e,E=t,B=n,Y=s,te=E.flags;switch(E.tag){case 0:case 11:case 15:Ui(h,E,B,Y,u),Gs(8,E);break;case 23:break;case 22:var ie=E.stateNode;E.memoizedState!==null?ie._visibility&2?Ui(h,E,B,Y,u):Ws(h,E):(ie._visibility|=2,Ui(h,E,B,Y,u)),u&&te&2048&&qc(E.alternate,E);break;case 24:Ui(h,E,B,Y,u),u&&te&2048&&Gc(E.alternate,E);break;default:Ui(h,E,B,Y,u)}t=t.sibling}}function Ws(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,s=t,u=s.flags;switch(s.tag){case 22:Ws(n,s),u&2048&&qc(s.alternate,s);break;case 24:Ws(n,s),u&2048&&Gc(s.alternate,s);break;default:Ws(n,s)}t=t.sibling}}var Ys=8192;function qi(e,t,n){if(e.subtreeFlags&Ys)for(e=e.child;e!==null;)Xp(e,t,n),e=e.sibling}function Xp(e,t,n){switch(e.tag){case 26:qi(e,t,n),e.flags&Ys&&e.memoizedState!==null&&Oy(n,Qn,e.memoizedState,e.memoizedProps);break;case 5:qi(e,t,n);break;case 3:case 4:var s=Qn;Qn=Ho(e.stateNode.containerInfo),qi(e,t,n),Qn=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=Ys,Ys=16777216,qi(e,t,n),Ys=s):qi(e,t,n));break;default:qi(e,t,n)}}function Pp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Is(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var s=t[n];tn=s,Fp(s,e)}Pp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Qp(e),e=e.sibling}function Qp(e){switch(e.tag){case 0:case 11:case 15:Is(e),e.flags&2048&&ca(9,e,e.return);break;case 3:Is(e);break;case 12:Is(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ko(e)):Is(e);break;default:Is(e)}}function ko(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var s=t[n];tn=s,Fp(s,e)}Pp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ca(8,t,t.return),ko(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,ko(t));break;default:ko(t)}e=e.sibling}}function Fp(e,t){for(;tn!==null;){var n=tn;switch(n.tag){case 0:case 11:case 15:ca(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var s=n.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:_s(n.memoizedState.cache)}if(s=n.child,s!==null)s.return=n,tn=s;else e:for(n=e;tn!==null;){s=tn;var u=s.sibling,h=s.return;if(Gp(s),s===n){tn=null;break e}if(u!==null){u.return=h,tn=u;break e}tn=h}}}var Km={getCacheForType:function(e){var t=sn(qt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return sn(qt).controller.signal}},Xm=typeof WeakMap=="function"?WeakMap:Map,lt=0,vt=null,Fe=null,$e=0,ct=0,Dn=null,fa=!1,Gi=!1,Vc=!1,Br=0,Rt=0,ha=0,ai=0,Wc=0,Nn=0,Vi=0,Zs=null,xn=null,Yc=!1,xo=0,Jp=0,To=1/0,Ao=null,pa=null,Qt=0,da=null,Wi=null,Ur=0,Ic=0,Zc=null,$p=null,Ks=0,Kc=null;function Hn(){return(lt&2)!==0&&$e!==0?$e&-$e:re.T!==null?$c():wl()}function ed(){if(Nn===0)if(($e&536870912)===0||Qe){var e=vn;vn<<=1,(vn&3932160)===0&&(vn=262144),Nn=e}else Nn=536870912;return e=On.current,e!==null&&(e.flags|=32),Nn}function Tn(e,t,n){(e===vt&&(ct===2||ct===9)||e.cancelPendingCommit!==null)&&(Yi(e,0),ga(e,$e,Nn,!1)),Yr(e,n),((lt&2)===0||e!==vt)&&(e===vt&&((lt&2)===0&&(ai|=n),Rt===4&&ga(e,$e,Nn,!1)),ur(e))}function td(e,t,n){if((lt&6)!==0)throw Error(d(327));var s=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ma(e,t),u=s?Fm(e,t):Pc(e,t,!0),h=s;do{if(u===0){Gi&&!s&&ga(e,t,0,!1);break}else{if(n=e.current.alternate,h&&!Pm(n)){u=Pc(e,t,!1),h=!1;continue}if(u===2){if(h=t,e.errorRecoveryDisabledLanes&h)var E=0;else E=e.pendingLanes&-536870913,E=E!==0?E:E&536870912?536870912:0;if(E!==0){t=E;e:{var B=e;u=Zs;var Y=B.current.memoizedState.isDehydrated;if(Y&&(Yi(B,E).flags|=256),E=Pc(B,E,!1),E!==2){if(Vc&&!Y){B.errorRecoveryDisabledLanes|=h,ai|=h,u=4;break e}h=xn,xn=u,h!==null&&(xn===null?xn=h:xn.push.apply(xn,h))}u=E}if(h=!1,u!==2)continue}}if(u===1){Yi(e,0),ga(e,t,0,!0);break}e:{switch(s=e,h=u,h){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:ga(s,t,Nn,!fa);break e;case 2:xn=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(u=xo+300-hn(),10<u)){if(ga(s,t,Nn,!fa),_a(s,0,!0)!==0)break e;Ur=t,s.timeoutHandle=Od(nd.bind(null,s,n,xn,Ao,Yc,t,Nn,ai,Vi,fa,h,"Throttled",-0,0),u);break e}nd(s,n,xn,Ao,Yc,t,Nn,ai,Vi,fa,h,null,-0,0)}}break}while(!0);ur(e)}function nd(e,t,n,s,u,h,E,B,Y,te,ie,oe,ne,ae){if(e.timeoutHandle=-1,oe=t.subtreeFlags,oe&8192||(oe&16785408)===16785408){oe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:_n},Xp(t,h,oe);var Ae=(h&62914560)===h?xo-hn():(h&4194048)===h?Jp-hn():0;if(Ae=Ry(oe,Ae),Ae!==null){Ur=h,e.cancelPendingCommit=Ae(cd.bind(null,e,t,h,n,s,u,E,B,Y,ie,oe,null,ne,ae)),ga(e,h,E,!te);return}}cd(e,t,h,n,s,u,E,B,Y)}function Pm(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var s=0;s<n.length;s++){var u=n[s],h=u.getSnapshot;u=u.value;try{if(!mn(h(),u))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ga(e,t,n,s){t&=~Wc,t&=~ai,e.suspendedLanes|=t,e.pingedLanes&=~t,s&&(e.warmLanes|=t),s=e.expirationTimes;for(var u=t;0<u;){var h=31-un(u),E=1<<h;s[h]=-1,u&=~E}n!==0&&bl(e,n,t)}function Co(){return(lt&6)===0?(Xs(0),!1):!0}function Xc(){if(Fe!==null){if(ct===0)var e=Fe.return;else e=Fe,_r=Pa=null,cc(e),Di=null,Ls=0,e=Fe;for(;e!==null;)Rp(e.alternate,e),e=e.return;Fe=null}}function Yi(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,gy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ur=0,Xc(),vt=e,Fe=n=kt(e.current,null),$e=t,ct=0,Dn=null,fa=!1,Gi=Ma(e,t),Vc=!1,Vi=Nn=Wc=ai=ha=Rt=0,xn=Zs=null,Yc=!1,(t&8)!==0&&(t|=t&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=t;0<s;){var u=31-un(s),h=1<<u;t|=e[u],s&=~h}return Br=t,be(),n}function rd(e,t){Ze=null,re.H=Bs,t===Ri||t===to?(t=vh(),ct=3):t===Ju?(t=vh(),ct=4):ct=t===Ac?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Dn=t,Fe===null&&(Rt=1,mo(e,jt(t,e.current)))}function ad(){var e=On.current;return e===null?!0:($e&4194048)===$e?Wn===null:($e&62914560)===$e||($e&536870912)!==0?e===Wn:!1}function id(){var e=re.H;return re.H=Bs,e===null?Bs:e}function sd(){var e=re.A;return re.A=Km,e}function _o(){Rt=4,fa||($e&4194048)!==$e&&On.current!==null||(Gi=!0),(ha&134217727)===0&&(ai&134217727)===0||vt===null||ga(vt,$e,Nn,!1)}function Pc(e,t,n){var s=lt;lt|=2;var u=id(),h=sd();(vt!==e||$e!==t)&&(Ao=null,Yi(e,t)),t=!1;var E=Rt;e:do try{if(ct!==0&&Fe!==null){var B=Fe,Y=Dn;switch(ct){case 8:Xc(),E=6;break e;case 3:case 2:case 9:case 6:On.current===null&&(t=!0);var te=ct;if(ct=0,Dn=null,Ii(e,B,Y,te),n&&Gi){E=0;break e}break;default:te=ct,ct=0,Dn=null,Ii(e,B,Y,te)}}Qm(),E=Rt;break}catch(ie){rd(e,ie)}while(!0);return t&&e.shellSuspendCounter++,_r=Pa=null,lt=s,re.H=u,re.A=h,Fe===null&&(vt=null,$e=0,be()),E}function Qm(){for(;Fe!==null;)ld(Fe)}function Fm(e,t){var n=lt;lt|=2;var s=id(),u=sd();vt!==e||$e!==t?(Ao=null,To=hn()+500,Yi(e,t)):Gi=Ma(e,t);e:do try{if(ct!==0&&Fe!==null){t=Fe;var h=Dn;t:switch(ct){case 1:ct=0,Dn=null,Ii(e,t,h,1);break;case 2:case 9:if(yh(h)){ct=0,Dn=null,od(t);break}t=function(){ct!==2&&ct!==9||vt!==e||(ct=7),ur(e)},h.then(t,t);break e;case 3:ct=7;break e;case 4:ct=5;break e;case 7:yh(h)?(ct=0,Dn=null,od(t)):(ct=0,Dn=null,Ii(e,t,h,7));break;case 5:var E=null;switch(Fe.tag){case 26:E=Fe.memoizedState;case 5:case 27:var B=Fe;if(E?Kd(E):B.stateNode.complete){ct=0,Dn=null;var Y=B.sibling;if(Y!==null)Fe=Y;else{var te=B.return;te!==null?(Fe=te,Mo(te)):Fe=null}break t}}ct=0,Dn=null,Ii(e,t,h,5);break;case 6:ct=0,Dn=null,Ii(e,t,h,6);break;case 8:Xc(),Rt=6;break e;default:throw Error(d(462))}}Jm();break}catch(ie){rd(e,ie)}while(!0);return _r=Pa=null,re.H=s,re.A=u,lt=n,Fe!==null?0:(vt=null,$e=0,be(),Rt)}function Jm(){for(;Fe!==null&&!ht();)ld(Fe)}function ld(e){var t=jp(e.alternate,e,Br);e.memoizedProps=e.pendingProps,t===null?Mo(e):Fe=t}function od(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Tp(n,t,t.pendingProps,t.type,void 0,$e);break;case 11:t=Tp(n,t,t.pendingProps,t.type.render,t.ref,$e);break;case 5:cc(t);default:Rp(n,t),t=Fe=pt(t,Br),t=jp(n,t,Br)}e.memoizedProps=e.pendingProps,t===null?Mo(e):Fe=t}function Ii(e,t,n,s){_r=Pa=null,cc(t),Di=null,Ls=0;var u=t.return;try{if(qm(e,u,t,n,$e)){Rt=1,mo(e,jt(n,e.current)),Fe=null;return}}catch(h){if(u!==null)throw Fe=u,h;Rt=1,mo(e,jt(n,e.current)),Fe=null;return}t.flags&32768?(Qe||s===1?e=!0:Gi||($e&536870912)!==0?e=!1:(fa=e=!0,(s===2||s===9||s===3||s===6)&&(s=On.current,s!==null&&s.tag===13&&(s.flags|=16384))),ud(t,e)):Mo(t)}function Mo(e){var t=e;do{if((t.flags&32768)!==0){ud(t,fa);return}e=t.return;var n=Wm(t.alternate,t,Br);if(n!==null){Fe=n;return}if(t=t.sibling,t!==null){Fe=t;return}Fe=t=e}while(t!==null);Rt===0&&(Rt=5)}function ud(e,t){do{var n=Ym(e.alternate,e);if(n!==null){n.flags&=32767,Fe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Fe=e;return}Fe=e=n}while(e!==null);Rt=6,Fe=null}function cd(e,t,n,s,u,h,E,B,Y){e.cancelPendingCommit=null;do Lo();while(Qt!==0);if((lt&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(h=t.lanes|t.childLanes,h|=fe,pu(e,n,h,E,B,Y),e===vt&&(Fe=vt=null,$e=0),Wi=t,da=e,Ur=n,Ic=h,Zc=u,$p=s,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ny(fi,function(){return gd(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||s){s=re.T,re.T=null,u=he.p,he.p=2,E=lt,lt|=4;try{Im(e,t,n)}finally{lt=E,he.p=u,re.T=s}}Qt=1,fd(),hd(),pd()}}function fd(){if(Qt===1){Qt=0;var e=da,t=Wi,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=re.T,re.T=null;var s=he.p;he.p=2;var u=lt;lt|=4;try{Ip(t,e);var h=of,E=Pl(e.containerInfo),B=h.focusedElem,Y=h.selectionRange;if(E!==B&&B&&B.ownerDocument&&Xl(B.ownerDocument.documentElement,B)){if(Y!==null&&ks(B)){var te=Y.start,ie=Y.end;if(ie===void 0&&(ie=te),"selectionStart"in B)B.selectionStart=te,B.selectionEnd=Math.min(ie,B.value.length);else{var oe=B.ownerDocument||document,ne=oe&&oe.defaultView||window;if(ne.getSelection){var ae=ne.getSelection(),Ae=B.textContent.length,De=Math.min(Y.start,Ae),mt=Y.end===void 0?De:Math.min(Y.end,Ae);!ae.extend&&De>mt&&(E=mt,mt=De,De=E);var F=Kl(B,De),Z=Kl(B,mt);if(F&&Z&&(ae.rangeCount!==1||ae.anchorNode!==F.node||ae.anchorOffset!==F.offset||ae.focusNode!==Z.node||ae.focusOffset!==Z.offset)){var ee=oe.createRange();ee.setStart(F.node,F.offset),ae.removeAllRanges(),De>mt?(ae.addRange(ee),ae.extend(Z.node,Z.offset)):(ee.setEnd(Z.node,Z.offset),ae.addRange(ee))}}}}for(oe=[],ae=B;ae=ae.parentNode;)ae.nodeType===1&&oe.push({element:ae,left:ae.scrollLeft,top:ae.scrollTop});for(typeof B.focus=="function"&&B.focus(),B=0;B<oe.length;B++){var se=oe[B];se.element.scrollLeft=se.left,se.element.scrollTop=se.top}}Vo=!!lf,of=lf=null}finally{lt=u,he.p=s,re.T=n}}e.current=t,Qt=2}}function hd(){if(Qt===2){Qt=0;var e=da,t=Wi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=re.T,re.T=null;var s=he.p;he.p=2;var u=lt;lt|=4;try{qp(e,t.alternate,t)}finally{lt=u,he.p=s,re.T=n}}Qt=3}}function pd(){if(Qt===4||Qt===3){Qt=0,cu();var e=da,t=Wi,n=Ur,s=$p;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Qt=5:(Qt=0,Wi=da=null,dd(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(pa=null),gr(n),t=t.stateNode,Bt&&typeof Bt.onCommitFiberRoot=="function")try{Bt.onCommitFiberRoot(Ca,t,void 0,(t.current.flags&128)===128)}catch{}if(s!==null){t=re.T,u=he.p,he.p=2,re.T=null;try{for(var h=e.onRecoverableError,E=0;E<s.length;E++){var B=s[E];h(B.value,{componentStack:B.stack})}}finally{re.T=t,he.p=u}}(Ur&3)!==0&&Lo(),ur(e),u=e.pendingLanes,(n&261930)!==0&&(u&42)!==0?e===Kc?Ks++:(Ks=0,Kc=e):Ks=0,Xs(0)}}function dd(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,_s(t)))}function Lo(){return fd(),hd(),pd(),gd()}function gd(){if(Qt!==5)return!1;var e=da,t=Ic;Ic=0;var n=gr(Ur),s=re.T,u=he.p;try{he.p=32>n?32:n,re.T=null,n=Zc,Zc=null;var h=da,E=Ur;if(Qt=0,Wi=da=null,Ur=0,(lt&6)!==0)throw Error(d(331));var B=lt;if(lt|=4,Qp(h.current),Kp(h,h.current,E,n),lt=B,Xs(0,!1),Bt&&typeof Bt.onPostCommitFiberRoot=="function")try{Bt.onPostCommitFiberRoot(Ca,h)}catch{}return!0}finally{he.p=u,re.T=s,dd(e,t)}}function md(e,t,n){t=jt(n,t),t=Tc(e.stateNode,t,2),e=la(e,t,2),e!==null&&(Yr(e,2),ur(e))}function ft(e,t,n){if(e.tag===3)md(e,e,n);else for(;t!==null;){if(t.tag===3){md(t,e,n);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(pa===null||!pa.has(s))){e=jt(n,e),n=yp(2),s=la(t,n,2),s!==null&&(bp(n,s,t,e),Yr(s,2),ur(s));break}}t=t.return}}function Qc(e,t,n){var s=e.pingCache;if(s===null){s=e.pingCache=new Xm;var u=new Set;s.set(t,u)}else u=s.get(t),u===void 0&&(u=new Set,s.set(t,u));u.has(n)||(Vc=!0,u.add(n),e=$m.bind(null,e,t,n),t.then(e,e))}function $m(e,t,n){var s=e.pingCache;s!==null&&s.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,vt===e&&($e&n)===n&&(Rt===4||Rt===3&&($e&62914560)===$e&&300>hn()-xo?(lt&2)===0&&Yi(e,0):Wc|=n,Vi===$e&&(Vi=0)),ur(e)}function yd(e,t){t===0&&(t=pi()),e=Ce(e,t),e!==null&&(Yr(e,t),ur(e))}function ey(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),yd(e,n)}function ty(e,t){var n=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(n=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(d(314))}s!==null&&s.delete(t),yd(e,n)}function ny(e,t){return nn(e,t)}var jo=null,Zi=null,Fc=!1,Oo=!1,Jc=!1,ma=0;function ur(e){e!==Zi&&e.next===null&&(Zi===null?jo=Zi=e:Zi=Zi.next=e),Oo=!0,Fc||(Fc=!0,ay())}function Xs(e,t){if(!Jc&&Oo){Jc=!0;do for(var n=!1,s=jo;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var h=0;else{var E=s.suspendedLanes,B=s.pingedLanes;h=(1<<31-un(42|e)+1)-1,h&=u&~(E&~B),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(n=!0,Sd(s,h))}else h=$e,h=_a(s,s===vt?h:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(h&3)===0||Ma(s,h)||(n=!0,Sd(s,h));s=s.next}while(n);Jc=!1}}function ry(){bd()}function bd(){Oo=Fc=!1;var e=0;ma!==0&&dy()&&(e=ma);for(var t=hn(),n=null,s=jo;s!==null;){var u=s.next,h=vd(s,t);h===0?(s.next=null,n===null?jo=u:n.next=u,u===null&&(Zi=n)):(n=s,(e!==0||(h&3)!==0)&&(Oo=!0)),s=u}Qt!==0&&Qt!==5||Xs(e),ma!==0&&(ma=0)}function vd(e,t){for(var n=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var E=31-un(h),B=1<<E,Y=u[E];Y===-1?((B&n)===0||(B&s)!==0)&&(u[E]=La(B,t)):Y<=t&&(e.expiredLanes|=B),h&=~B}if(t=vt,n=$e,n=_a(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,n===0||e===t&&(ct===2||ct===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&ar(s),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Ma(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(s!==null&&ar(s),gr(n)){case 2:case 8:n=ml;break;case 32:n=fi;break;case 268435456:n=Aa;break;default:n=fi}return s=wd.bind(null,e),n=nn(n,s),e.callbackPriority=t,e.callbackNode=n,t}return s!==null&&s!==null&&ar(s),e.callbackPriority=2,e.callbackNode=null,2}function wd(e,t){if(Qt!==0&&Qt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Lo()&&e.callbackNode!==n)return null;var s=$e;return s=_a(e,e===vt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(td(e,s,t),vd(e,hn()),e.callbackNode!=null&&e.callbackNode===n?wd.bind(null,e):null)}function Sd(e,t){if(Lo())return null;td(e,t,!0)}function ay(){my(function(){(lt&6)!==0?nn(is,ry):bd()})}function $c(){if(ma===0){var e=ji;e===0&&(e=hi,hi<<=1,(hi&261888)===0&&(hi=256)),ma=e}return ma}function Ed(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Pr(""+e)}function kd(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function iy(e,t,n,s,u){if(t==="submit"&&n&&n.stateNode===u){var h=Ed((u[cn]||null).action),E=s.submitter;E&&(t=(t=E[cn]||null)?Ed(t.formAction):E.getAttribute("formAction"),t!==null&&(h=t,E=null));var B=new Jr("action","action",null,s,u);e.push({event:B,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ma!==0){var Y=E?kd(u,E):new FormData(u);vc(n,{pending:!0,data:Y,method:u.method,action:h},null,Y)}}else typeof h=="function"&&(B.preventDefault(),Y=E?kd(u,E):new FormData(u),vc(n,{pending:!0,data:Y,method:u.method,action:h},h,Y))},currentTarget:u}]})}}for(var ef=0;ef<D.length;ef++){var tf=D[ef],sy=tf.toLowerCase(),ly=tf[0].toUpperCase()+tf.slice(1);V(sy,"on"+ly)}V(a,"onAnimationEnd"),V(i,"onAnimationIteration"),V(o,"onAnimationStart"),V("dblclick","onDoubleClick"),V("focusin","onFocus"),V("focusout","onBlur"),V(l,"onTransitionRun"),V(p,"onTransitionStart"),V(w,"onTransitionCancel"),V(z,"onTransitionEnd"),Xr("onMouseEnter",["mouseout","mouseover"]),Xr("onMouseLeave",["mouseout","mouseover"]),Xr("onPointerEnter",["pointerout","pointerover"]),Xr("onPointerLeave",["pointerout","pointerover"]),st("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),st("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),st("onBeforeInput",["compositionend","keypress","textInput","paste"]),st("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),st("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),st("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ps="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ps));function xd(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var s=e[n],u=s.event;s=s.listeners;e:{var h=void 0;if(t)for(var E=s.length-1;0<=E;E--){var B=s[E],Y=B.instance,te=B.currentTarget;if(B=B.listener,Y!==h&&u.isPropagationStopped())break e;h=B,u.currentTarget=te;try{h(u)}catch(ie){Q(ie)}u.currentTarget=null,h=Y}else for(E=0;E<s.length;E++){if(B=s[E],Y=B.instance,te=B.currentTarget,B=B.listener,Y!==h&&u.isPropagationStopped())break e;h=B,u.currentTarget=te;try{h(u)}catch(ie){Q(ie)}u.currentTarget=null,h=Y}}}}function Je(e,t){var n=t[gi];n===void 0&&(n=t[gi]=new Set);var s=e+"__bubble";n.has(s)||(Td(t,e,2,!1),n.add(s))}function nf(e,t,n){var s=0;t&&(s|=4),Td(n,e,s,t)}var Ro="_reactListening"+Math.random().toString(36).slice(2);function rf(e){if(!e[Ro]){e[Ro]=!0,El.forEach(function(n){n!=="selectionchange"&&(oy.has(n)||nf(n,!1,e),nf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ro]||(t[Ro]=!0,nf("selectionchange",!1,t))}}function Td(e,t,n,s){switch(eg(t)){case 2:var u=Hy;break;case 8:u=zy;break;default:u=vf}n=u.bind(null,t,n,e),u=void 0,!ki||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(t,n,{capture:!0,passive:u}):e.addEventListener(t,n,!0):u!==void 0?e.addEventListener(t,n,{passive:u}):e.addEventListener(t,n,!1)}function af(e,t,n,s,u){var h=s;if((t&1)===0&&(t&2)===0&&s!==null)e:for(;;){if(s===null)return;var E=s.tag;if(E===3||E===4){var B=s.stateNode.containerInfo;if(B===u)break;if(E===4)for(E=s.return;E!==null;){var Y=E.tag;if((Y===3||Y===4)&&E.stateNode.containerInfo===u)return;E=E.return}for(;B!==null;){if(E=Kr(B),E===null)return;if(Y=E.tag,Y===5||Y===6||Y===26||Y===27){s=h=E;continue e}B=B.parentNode}}s=s.return}gs(function(){var te=h,ie=ps(n),oe=[];e:{var ne=q.get(e);if(ne!==void 0){var ae=Jr,Ae=e;switch(e){case"keypress":if(qa(n)===0)break e;case"keydown":case"keyup":ae=ku;break;case"focusin":Ae="focus",ae=Ai;break;case"focusout":Ae="blur",ae=Ai;break;case"beforeblur":case"afterblur":ae=Ai;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ae=Ml;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ae=gu;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ae=Au;break;case a:case i:case o:ae=jl;break;case z:ae=_u;break;case"scroll":case"scrollend":ae=_l;break;case"wheel":ae=Lu;break;case"copy":case"cut":case"paste":ae=Ol;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ae=bs;break;case"toggle":case"beforetoggle":ae=Ou}var De=(t&4)!==0,mt=!De&&(e==="scroll"||e==="scrollend"),F=De?ne!==null?ne+"Capture":null:ne;De=[];for(var Z=te,ee;Z!==null;){var se=Z;if(ee=se.stateNode,se=se.tag,se!==5&&se!==26&&se!==27||ee===null||F===null||(se=Qr(Z,F),se!=null&&De.push(Qs(Z,se,ee))),mt)break;Z=Z.return}0<De.length&&(ne=new ae(ne,Ae,null,n,ie),oe.push({event:ne,listeners:De}))}}if((t&7)===0){e:{if(ne=e==="mouseover"||e==="pointerover",ae=e==="mouseout"||e==="pointerout",ne&&n!==qe&&(Ae=n.relatedTarget||n.fromElement)&&(Kr(Ae)||Ae[It]))break e;if((ae||ne)&&(ne=ie.window===ie?ie:(ne=ie.ownerDocument)?ne.defaultView||ne.parentWindow:window,ae?(Ae=n.relatedTarget||n.toElement,ae=te,Ae=Ae?Kr(Ae):null,Ae!==null&&(mt=x(Ae),De=Ae.tag,Ae!==mt||De!==5&&De!==27&&De!==6)&&(Ae=null)):(ae=null,Ae=te),ae!==Ae)){if(De=Ml,se="onMouseLeave",F="onMouseEnter",Z="mouse",(e==="pointerout"||e==="pointerover")&&(De=bs,se="onPointerLeave",F="onPointerEnter",Z="pointer"),mt=ae==null?ne:Zt(ae),ee=Ae==null?ne:Zt(Ae),ne=new De(se,Z+"leave",ae,n,ie),ne.target=mt,ne.relatedTarget=ee,se=null,Kr(ie)===te&&(De=new De(F,Z+"enter",Ae,n,ie),De.target=ee,De.relatedTarget=mt,se=De),mt=se,ae&&Ae)t:{for(De=uy,F=ae,Z=Ae,ee=0,se=F;se;se=De(se))ee++;se=0;for(var Me=Z;Me;Me=De(Me))se++;for(;0<ee-se;)F=De(F),ee--;for(;0<se-ee;)Z=De(Z),se--;for(;ee--;){if(F===Z||Z!==null&&F===Z.alternate){De=F;break t}F=De(F),Z=De(Z)}De=null}else De=null;ae!==null&&Ad(oe,ne,ae,De,!1),Ae!==null&&mt!==null&&Ad(oe,mt,Ae,De,!0)}}e:{if(ne=te?Zt(te):window,ae=ne.nodeName&&ne.nodeName.toLowerCase(),ae==="select"||ae==="input"&&ne.type==="file")var at=Gl;else if(Ul(ne))if(Vl)at=Vu;else{at=qu;var _e=Uu}else ae=ne.nodeName,!ae||ae.toLowerCase()!=="input"||ne.type!=="checkbox"&&ne.type!=="radio"?te&&wi(te.elementType)&&(at=Gl):at=Gu;if(at&&(at=at(e,te))){ql(oe,at,n,ie);break e}_e&&_e(e,ne,te),e==="focusout"&&te&&ne.type==="number"&&te.memoizedProps.value!=null&&vi(ne,"number",ne.value)}switch(_e=te?Zt(te):window,e){case"focusin":(Ul(_e)||_e.contentEditable==="true")&&(ta=_e,xs=te,Ka=null);break;case"focusout":Ka=xs=ta=null;break;case"mousedown":Ts=!0;break;case"contextmenu":case"mouseup":case"dragend":Ts=!1,Ql(oe,n,ie);break;case"selectionchange":if(Yu)break;case"keydown":case"keyup":Ql(oe,n,ie)}var Xe;if(vs)e:{switch(e){case"compositionstart":var et="onCompositionStart";break e;case"compositionend":et="onCompositionEnd";break e;case"compositionupdate":et="onCompositionUpdate";break e}et=void 0}else ea?zl(e,n)&&(et="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(et="onCompositionStart");et&&(ws&&n.locale!=="ko"&&(ea||et!=="onCompositionStart"?et==="onCompositionEnd"&&ea&&(Xe=ms()):(Kn=ie,xi="value"in Kn?Kn.value:Kn.textContent,ea=!0)),_e=Do(te,et),0<_e.length&&(et=new Rl(et,e,null,n,ie),oe.push({event:et,listeners:_e}),Xe?et.data=Xe:(Xe=Bl(n),Xe!==null&&(et.data=Xe)))),(Xe=Du?Nu(e,n):Hu(e,n))&&(et=Do(te,"onBeforeInput"),0<et.length&&(_e=new Rl("onBeforeInput","beforeinput",null,n,ie),oe.push({event:_e,listeners:et}),_e.data=Xe)),iy(oe,e,te,n,ie)}xd(oe,t)})}function Qs(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Do(e,t){for(var n=t+"Capture",s=[];e!==null;){var u=e,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=Qr(e,n),u!=null&&s.unshift(Qs(e,u,h)),u=Qr(e,t),u!=null&&s.push(Qs(e,u,h))),e.tag===3)return s;e=e.return}return[]}function uy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ad(e,t,n,s,u){for(var h=t._reactName,E=[];n!==null&&n!==s;){var B=n,Y=B.alternate,te=B.stateNode;if(B=B.tag,Y!==null&&Y===s)break;B!==5&&B!==26&&B!==27||te===null||(Y=te,u?(te=Qr(n,h),te!=null&&E.unshift(Qs(n,te,Y))):u||(te=Qr(n,h),te!=null&&E.push(Qs(n,te,Y)))),n=n.return}E.length!==0&&e.push({event:t,listeners:E})}var cy=/\r\n?/g,fy=/\u0000|\uFFFD/g;function Cd(e){return(typeof e=="string"?e:""+e).replace(cy,`
`).replace(fy,"")}function _d(e,t){return t=Cd(t),Cd(e)===t}function gt(e,t,n,s,u,h){switch(n){case"children":typeof s=="string"?t==="body"||t==="textarea"&&s===""||yr(e,s):(typeof s=="number"||typeof s=="bigint")&&t!=="body"&&yr(e,""+s);break;case"className":Na(e,"class",s);break;case"tabIndex":Na(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Na(e,n,s);break;case"style":Ba(e,s,h);break;case"data":if(t!=="object"){Na(e,"data",s);break}case"src":case"href":if(s===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(n);break}s=Pr(""+s),e.setAttribute(n,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(n==="formAction"?(t!=="input"&&gt(e,t,"name",u.name,u,null),gt(e,t,"formEncType",u.formEncType,u,null),gt(e,t,"formMethod",u.formMethod,u,null),gt(e,t,"formTarget",u.formTarget,u,null)):(gt(e,t,"encType",u.encType,u,null),gt(e,t,"method",u.method,u,null),gt(e,t,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(n);break}s=Pr(""+s),e.setAttribute(n,s);break;case"onClick":s!=null&&(e.onclick=_n);break;case"onScroll":s!=null&&Je("scroll",e);break;case"onScrollEnd":s!=null&&Je("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(d(61));if(n=s.__html,n!=null){if(u.children!=null)throw Error(d(60));e.innerHTML=n}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}n=Pr(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,""+s):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":s===!0?e.setAttribute(n,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,s):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(n,s):e.removeAttribute(n);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(n):e.setAttribute(n,s);break;case"popover":Je("beforetoggle",e),Je("toggle",e),Da(e,"popover",s);break;case"xlinkActuate":Cn(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Cn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Cn(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Cn(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Cn(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Cn(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Cn(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Cn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Cn(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Da(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=hs.get(n)||n,Da(e,n,s))}}function sf(e,t,n,s,u,h){switch(n){case"style":Ba(e,s,h);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(d(61));if(n=s.__html,n!=null){if(u.children!=null)throw Error(d(60));e.innerHTML=n}}break;case"children":typeof s=="string"?yr(e,s):(typeof s=="number"||typeof s=="bigint")&&yr(e,""+s);break;case"onScroll":s!=null&&Je("scroll",e);break;case"onScrollEnd":s!=null&&Je("scrollend",e);break;case"onClick":s!=null&&(e.onclick=_n);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!kl.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(u=n.endsWith("Capture"),t=n.slice(2,u?n.length-7:void 0),h=e[cn]||null,h=h!=null?h[n]:null,typeof h=="function"&&e.removeEventListener(t,h,u),typeof s=="function")){typeof h!="function"&&h!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,s,u);break e}n in e?e[n]=s:s===!0?e.setAttribute(n,""):Da(e,n,s)}}}function on(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Je("error",e),Je("load",e);var s=!1,u=!1,h;for(h in n)if(n.hasOwnProperty(h)){var E=n[h];if(E!=null)switch(h){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:gt(e,t,h,E,n,null)}}u&&gt(e,t,"srcSet",n.srcSet,n,null),s&&gt(e,t,"src",n.src,n,null);return;case"input":Je("invalid",e);var B=h=E=u=null,Y=null,te=null;for(s in n)if(n.hasOwnProperty(s)){var ie=n[s];if(ie!=null)switch(s){case"name":u=ie;break;case"type":E=ie;break;case"checked":Y=ie;break;case"defaultChecked":te=ie;break;case"value":h=ie;break;case"defaultValue":B=ie;break;case"children":case"dangerouslySetInnerHTML":if(ie!=null)throw Error(d(137,t));break;default:gt(e,t,s,ie,n,null)}}fs(e,h,B,Y,te,E,u,!1);return;case"select":Je("invalid",e),s=E=h=null;for(u in n)if(n.hasOwnProperty(u)&&(B=n[u],B!=null))switch(u){case"value":h=B;break;case"defaultValue":E=B;break;case"multiple":s=B;default:gt(e,t,u,B,n,null)}t=h,n=E,e.multiple=!!s,t!=null?Un(e,!!s,t,!1):n!=null&&Un(e,!!s,n,!0);return;case"textarea":Je("invalid",e),h=u=s=null;for(E in n)if(n.hasOwnProperty(E)&&(B=n[E],B!=null))switch(E){case"value":s=B;break;case"defaultValue":u=B;break;case"children":h=B;break;case"dangerouslySetInnerHTML":if(B!=null)throw Error(d(91));break;default:gt(e,t,E,B,n,null)}Cl(e,s,u,h);return;case"option":for(Y in n)n.hasOwnProperty(Y)&&(s=n[Y],s!=null)&&(Y==="selected"?e.selected=s&&typeof s!="function"&&typeof s!="symbol":gt(e,t,Y,s,n,null));return;case"dialog":Je("beforetoggle",e),Je("toggle",e),Je("cancel",e),Je("close",e);break;case"iframe":case"object":Je("load",e);break;case"video":case"audio":for(s=0;s<Ps.length;s++)Je(Ps[s],e);break;case"image":Je("error",e),Je("load",e);break;case"details":Je("toggle",e);break;case"embed":case"source":case"link":Je("error",e),Je("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(te in n)if(n.hasOwnProperty(te)&&(s=n[te],s!=null))switch(te){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:gt(e,t,te,s,n,null)}return;default:if(wi(t)){for(ie in n)n.hasOwnProperty(ie)&&(s=n[ie],s!==void 0&&sf(e,t,ie,s,n,void 0));return}}for(B in n)n.hasOwnProperty(B)&&(s=n[B],s!=null&&gt(e,t,B,s,n,null))}function hy(e,t,n,s){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,E=null,B=null,Y=null,te=null,ie=null;for(ae in n){var oe=n[ae];if(n.hasOwnProperty(ae)&&oe!=null)switch(ae){case"checked":break;case"value":break;case"defaultValue":Y=oe;default:s.hasOwnProperty(ae)||gt(e,t,ae,null,s,oe)}}for(var ne in s){var ae=s[ne];if(oe=n[ne],s.hasOwnProperty(ne)&&(ae!=null||oe!=null))switch(ne){case"type":h=ae;break;case"name":u=ae;break;case"checked":te=ae;break;case"defaultChecked":ie=ae;break;case"value":E=ae;break;case"defaultValue":B=ae;break;case"children":case"dangerouslySetInnerHTML":if(ae!=null)throw Error(d(137,t));break;default:ae!==oe&&gt(e,t,ne,ae,s,oe)}}bi(e,E,B,Y,te,ie,h,u);return;case"select":ae=E=B=ne=null;for(h in n)if(Y=n[h],n.hasOwnProperty(h)&&Y!=null)switch(h){case"value":break;case"multiple":ae=Y;default:s.hasOwnProperty(h)||gt(e,t,h,null,s,Y)}for(u in s)if(h=s[u],Y=n[u],s.hasOwnProperty(u)&&(h!=null||Y!=null))switch(u){case"value":ne=h;break;case"defaultValue":B=h;break;case"multiple":E=h;default:h!==Y&&gt(e,t,u,h,s,Y)}t=B,n=E,s=ae,ne!=null?Un(e,!!n,ne,!1):!!s!=!!n&&(t!=null?Un(e,!!n,t,!0):Un(e,!!n,n?[]:"",!1));return;case"textarea":ae=ne=null;for(B in n)if(u=n[B],n.hasOwnProperty(B)&&u!=null&&!s.hasOwnProperty(B))switch(B){case"value":break;case"children":break;default:gt(e,t,B,null,s,u)}for(E in s)if(u=s[E],h=n[E],s.hasOwnProperty(E)&&(u!=null||h!=null))switch(E){case"value":ne=u;break;case"defaultValue":ae=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(d(91));break;default:u!==h&&gt(e,t,E,u,s,h)}Al(e,ne,ae);return;case"option":for(var Ae in n)ne=n[Ae],n.hasOwnProperty(Ae)&&ne!=null&&!s.hasOwnProperty(Ae)&&(Ae==="selected"?e.selected=!1:gt(e,t,Ae,null,s,ne));for(Y in s)ne=s[Y],ae=n[Y],s.hasOwnProperty(Y)&&ne!==ae&&(ne!=null||ae!=null)&&(Y==="selected"?e.selected=ne&&typeof ne!="function"&&typeof ne!="symbol":gt(e,t,Y,ne,s,ae));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var De in n)ne=n[De],n.hasOwnProperty(De)&&ne!=null&&!s.hasOwnProperty(De)&&gt(e,t,De,null,s,ne);for(te in s)if(ne=s[te],ae=n[te],s.hasOwnProperty(te)&&ne!==ae&&(ne!=null||ae!=null))switch(te){case"children":case"dangerouslySetInnerHTML":if(ne!=null)throw Error(d(137,t));break;default:gt(e,t,te,ne,s,ae)}return;default:if(wi(t)){for(var mt in n)ne=n[mt],n.hasOwnProperty(mt)&&ne!==void 0&&!s.hasOwnProperty(mt)&&sf(e,t,mt,void 0,s,ne);for(ie in s)ne=s[ie],ae=n[ie],!s.hasOwnProperty(ie)||ne===ae||ne===void 0&&ae===void 0||sf(e,t,ie,ne,s,ae);return}}for(var F in n)ne=n[F],n.hasOwnProperty(F)&&ne!=null&&!s.hasOwnProperty(F)&&gt(e,t,F,null,s,ne);for(oe in s)ne=s[oe],ae=n[oe],!s.hasOwnProperty(oe)||ne===ae||ne==null&&ae==null||gt(e,t,oe,ne,s,ae)}function Md(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function py(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),s=0;s<n.length;s++){var u=n[s],h=u.transferSize,E=u.initiatorType,B=u.duration;if(h&&B&&Md(E)){for(E=0,B=u.responseEnd,s+=1;s<n.length;s++){var Y=n[s],te=Y.startTime;if(te>B)break;var ie=Y.transferSize,oe=Y.initiatorType;ie&&Md(oe)&&(Y=Y.responseEnd,E+=ie*(Y<B?1:(B-te)/(Y-te)))}if(--s,t+=8*(h+E)/(u.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var lf=null,of=null;function No(e){return e.nodeType===9?e:e.ownerDocument}function Ld(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jd(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function uf(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cf=null;function dy(){var e=window.event;return e&&e.type==="popstate"?e===cf?!1:(cf=e,!0):(cf=null,!1)}var Od=typeof setTimeout=="function"?setTimeout:void 0,gy=typeof clearTimeout=="function"?clearTimeout:void 0,Rd=typeof Promise=="function"?Promise:void 0,my=typeof queueMicrotask=="function"?queueMicrotask:typeof Rd<"u"?function(e){return Rd.resolve(null).then(e).catch(yy)}:Od;function yy(e){setTimeout(function(){throw e})}function ya(e){return e==="head"}function Dd(e,t){var n=t,s=0;do{var u=n.nextSibling;if(e.removeChild(n),u&&u.nodeType===8)if(n=u.data,n==="/$"||n==="/&"){if(s===0){e.removeChild(u),Qi(t);return}s--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")s++;else if(n==="html")Fs(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Fs(n);for(var h=n.firstChild;h;){var E=h.nextSibling,B=h.nodeName;h[Zn]||B==="SCRIPT"||B==="STYLE"||B==="LINK"&&h.rel.toLowerCase()==="stylesheet"||n.removeChild(h),h=E}}else n==="body"&&Fs(e.ownerDocument.body);n=u}while(n);Qi(t)}function Nd(e,t){var n=e;e=0;do{var s=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=s}while(n)}function ff(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ff(n),Ra(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function by(e,t,n,s){for(;e.nodeType===1;){var u=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[Zn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=Yn(e.nextSibling),e===null)break}return null}function vy(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Yn(e.nextSibling),e===null))return null;return e}function Hd(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Yn(e.nextSibling),e===null))return null;return e}function hf(e){return e.data==="$?"||e.data==="$~"}function pf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function wy(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var s=function(){t(),n.removeEventListener("DOMContentLoaded",s)};n.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function Yn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var df=null;function zd(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Yn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Bd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Ud(e,t,n){switch(t=No(n),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function Fs(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ra(e)}var In=new Map,qd=new Set;function Ho(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var qr=he.d;he.d={f:Sy,r:Ey,D:ky,C:xy,L:Ty,m:Ay,X:_y,S:Cy,M:My};function Sy(){var e=qr.f(),t=Co();return e||t}function Ey(e){var t=rn(e);t!==null&&t.tag===5&&t.type==="form"?rp(t):qr.r(e)}var Ki=typeof document>"u"?null:document;function Gd(e,t,n){var s=Ki;if(s&&typeof t=="string"&&t){var u=gn(t);u='link[rel="'+e+'"][href="'+u+'"]',typeof n=="string"&&(u+='[crossorigin="'+n+'"]'),qd.has(u)||(qd.add(u),e={rel:e,crossOrigin:n,href:t},s.querySelector(u)===null&&(t=s.createElement("link"),on(t,"link",e),Dt(t),s.head.appendChild(t)))}}function ky(e){qr.D(e),Gd("dns-prefetch",e,null)}function xy(e,t){qr.C(e,t),Gd("preconnect",e,t)}function Ty(e,t,n){qr.L(e,t,n);var s=Ki;if(s&&e&&t){var u='link[rel="preload"][as="'+gn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(u+='[imagesrcset="'+gn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(u+='[imagesizes="'+gn(n.imageSizes)+'"]')):u+='[href="'+gn(e)+'"]';var h=u;switch(t){case"style":h=Xi(e);break;case"script":h=Pi(e)}In.has(h)||(e=m({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),In.set(h,e),s.querySelector(u)!==null||t==="style"&&s.querySelector(Js(h))||t==="script"&&s.querySelector($s(h))||(t=s.createElement("link"),on(t,"link",e),Dt(t),s.head.appendChild(t)))}}function Ay(e,t){qr.m(e,t);var n=Ki;if(n&&e){var s=t&&typeof t.as=="string"?t.as:"script",u='link[rel="modulepreload"][as="'+gn(s)+'"][href="'+gn(e)+'"]',h=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Pi(e)}if(!In.has(h)&&(e=m({rel:"modulepreload",href:e},t),In.set(h,e),n.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector($s(h)))return}s=n.createElement("link"),on(s,"link",e),Dt(s),n.head.appendChild(s)}}}function Cy(e,t,n){qr.S(e,t,n);var s=Ki;if(s&&e){var u=An(s).hoistableStyles,h=Xi(e);t=t||"default";var E=u.get(h);if(!E){var B={loading:0,preload:null};if(E=s.querySelector(Js(h)))B.loading=5;else{e=m({rel:"stylesheet",href:e,"data-precedence":t},n),(n=In.get(h))&&gf(e,n);var Y=E=s.createElement("link");Dt(Y),on(Y,"link",e),Y._p=new Promise(function(te,ie){Y.onload=te,Y.onerror=ie}),Y.addEventListener("load",function(){B.loading|=1}),Y.addEventListener("error",function(){B.loading|=2}),B.loading|=4,zo(E,t,s)}E={type:"stylesheet",instance:E,count:1,state:B},u.set(h,E)}}}function _y(e,t){qr.X(e,t);var n=Ki;if(n&&e){var s=An(n).hoistableScripts,u=Pi(e),h=s.get(u);h||(h=n.querySelector($s(u)),h||(e=m({src:e,async:!0},t),(t=In.get(u))&&mf(e,t),h=n.createElement("script"),Dt(h),on(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},s.set(u,h))}}function My(e,t){qr.M(e,t);var n=Ki;if(n&&e){var s=An(n).hoistableScripts,u=Pi(e),h=s.get(u);h||(h=n.querySelector($s(u)),h||(e=m({src:e,async:!0,type:"module"},t),(t=In.get(u))&&mf(e,t),h=n.createElement("script"),Dt(h),on(h,"link",e),n.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},s.set(u,h))}}function Vd(e,t,n,s){var u=(u=Ie.current)?Ho(u):null;if(!u)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Xi(n.href),n=An(u).hoistableStyles,s=n.get(t),s||(s={type:"style",instance:null,count:0,state:null},n.set(t,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Xi(n.href);var h=An(u).hoistableStyles,E=h.get(e);if(E||(u=u.ownerDocument||u,E={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,E),(h=u.querySelector(Js(e)))&&!h._p&&(E.instance=h,E.state.loading=5),In.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},In.set(e,n),h||Ly(u,e,n,E.state))),t&&s===null)throw Error(d(528,""));return E}if(t&&s!==null)throw Error(d(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Pi(n),n=An(u).hoistableScripts,s=n.get(t),s||(s={type:"script",instance:null,count:0,state:null},n.set(t,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function Xi(e){return'href="'+gn(e)+'"'}function Js(e){return'link[rel="stylesheet"]['+e+"]"}function Wd(e){return m({},e,{"data-precedence":e.precedence,precedence:null})}function Ly(e,t,n,s){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?s.loading=1:(t=e.createElement("link"),s.preload=t,t.addEventListener("load",function(){return s.loading|=1}),t.addEventListener("error",function(){return s.loading|=2}),on(t,"link",n),Dt(t),e.head.appendChild(t))}function Pi(e){return'[src="'+gn(e)+'"]'}function $s(e){return"script[async]"+e}function Yd(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var s=e.querySelector('style[data-href~="'+gn(n.href)+'"]');if(s)return t.instance=s,Dt(s),s;var u=m({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Dt(s),on(s,"style",u),zo(s,n.precedence,e),t.instance=s;case"stylesheet":u=Xi(n.href);var h=e.querySelector(Js(u));if(h)return t.state.loading|=4,t.instance=h,Dt(h),h;s=Wd(n),(u=In.get(u))&&gf(s,u),h=(e.ownerDocument||e).createElement("link"),Dt(h);var E=h;return E._p=new Promise(function(B,Y){E.onload=B,E.onerror=Y}),on(h,"link",s),t.state.loading|=4,zo(h,n.precedence,e),t.instance=h;case"script":return h=Pi(n.src),(u=e.querySelector($s(h)))?(t.instance=u,Dt(u),u):(s=n,(u=In.get(h))&&(s=m({},n),mf(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),on(u,"link",s),e.head.appendChild(u),t.instance=u);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(s=t.instance,t.state.loading|=4,zo(s,n.precedence,e));return t.instance}function zo(e,t,n){for(var s=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,h=u,E=0;E<s.length;E++){var B=s[E];if(B.dataset.precedence===t)h=B;else if(h!==u)break}h?h.parentNode.insertBefore(e,h.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function gf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function mf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Bo=null;function Id(e,t,n){if(Bo===null){var s=new Map,u=Bo=new Map;u.set(n,s)}else u=Bo,s=u.get(n),s||(s=new Map,u.set(n,s));if(s.has(e))return s;for(s.set(e,null),n=n.getElementsByTagName(e),u=0;u<n.length;u++){var h=n[u];if(!(h[Zn]||h[Et]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var E=h.getAttribute(t)||"";E=e+E;var B=s.get(E);B?B.push(h):s.set(E,[h])}}return s}function Zd(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function jy(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Kd(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Oy(e,t,n,s){if(n.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var u=Xi(s.href),h=t.querySelector(Js(u));if(h){t=h._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Uo.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=h,Dt(h);return}h=t.ownerDocument||t,s=Wd(s),(u=In.get(u))&&gf(s,u),h=h.createElement("link"),Dt(h);var E=h;E._p=new Promise(function(B,Y){E.onload=B,E.onerror=Y}),on(h,"link",s),n.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Uo.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var yf=0;function Ry(e,t){return e.stylesheets&&e.count===0&&Go(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var s=setTimeout(function(){if(e.stylesheets&&Go(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+t);0<e.imgBytes&&yf===0&&(yf=62500*py());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Go(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>yf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Uo(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Go(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var qo=null;function Go(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,qo=new Map,t.forEach(Dy,e),qo=null,Uo.call(e))}function Dy(e,t){if(!(t.state.loading&4)){var n=qo.get(e);if(n)var s=n.get(null);else{n=new Map,qo.set(e,n);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var E=u[h];(E.nodeName==="LINK"||E.getAttribute("media")!=="not all")&&(n.set(E.dataset.precedence,E),s=E)}s&&n.set(null,s)}u=t.instance,E=u.getAttribute("data-precedence"),h=n.get(E)||s,h===s&&n.set(null,u),n.set(E,u),this.count++,s=Uo.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),h?h.parentNode.insertBefore(u,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),t.state.loading|=4}}var el={$$typeof:U,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function Ny(e,t,n,s,u,h,E,B,Y){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=di(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=di(0),this.hiddenUpdates=di(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=E,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=Y,this.incompleteTransitions=new Map}function Xd(e,t,n,s,u,h,E,B,Y,te,ie,oe){return e=new Ny(e,t,n,E,Y,te,ie,oe,B),t=1,h===!0&&(t|=24),h=nt(3,null,null,t),e.current=h,h.stateNode=e,t=Pu(),t.refCount++,e.pooledCache=t,t.refCount++,h.memoizedState={element:s,isDehydrated:n,cache:t},$u(h),e}function Pd(e){return e?(e=Re,e):Re}function Qd(e,t,n,s,u,h){u=Pd(u),s.context===null?s.context=u:s.pendingContext=u,s=sa(t),s.payload={element:n},h=h===void 0?null:h,h!==null&&(s.callback=h),n=la(e,s,t),n!==null&&(Tn(n,e,t),Os(n,e,t))}function Fd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function bf(e,t){Fd(e,t),(e=e.alternate)&&Fd(e,t)}function Jd(e){if(e.tag===13||e.tag===31){var t=Ce(e,67108864);t!==null&&Tn(t,e,67108864),bf(e,67108864)}}function $d(e){if(e.tag===13||e.tag===31){var t=Hn();t=Oa(t);var n=Ce(e,t);n!==null&&Tn(n,e,t),bf(e,t)}}var Vo=!0;function Hy(e,t,n,s){var u=re.T;re.T=null;var h=he.p;try{he.p=2,vf(e,t,n,s)}finally{he.p=h,re.T=u}}function zy(e,t,n,s){var u=re.T;re.T=null;var h=he.p;try{he.p=8,vf(e,t,n,s)}finally{he.p=h,re.T=u}}function vf(e,t,n,s){if(Vo){var u=wf(s);if(u===null)af(e,t,s,Wo,n),tg(e,s);else if(Uy(u,e,t,n,s))s.stopPropagation();else if(tg(e,s),t&4&&-1<By.indexOf(e)){for(;u!==null;){var h=rn(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var E=sr(h.pendingLanes);if(E!==0){var B=h;for(B.pendingLanes|=2,B.entangledLanes|=2;E;){var Y=1<<31-un(E);B.entanglements[1]|=Y,E&=~Y}ur(h),(lt&6)===0&&(To=hn()+500,Xs(0))}}break;case 31:case 13:B=Ce(h,2),B!==null&&Tn(B,h,2),Co(),bf(h,2)}if(h=wf(s),h===null&&af(e,t,s,Wo,n),h===u)break;u=h}u!==null&&s.stopPropagation()}else af(e,t,s,null,n)}}function wf(e){return e=ps(e),Sf(e)}var Wo=null;function Sf(e){if(Wo=null,e=Kr(e),e!==null){var t=x(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=j(t),e!==null)return e;e=null}else if(n===31){if(e=b(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Wo=e,null}function eg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gl()){case is:return 2;case ml:return 8;case fi:case ss:return 32;case Aa:return 268435456;default:return 32}default:return 32}}var Ef=!1,ba=null,va=null,wa=null,tl=new Map,nl=new Map,Sa=[],By="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function tg(e,t){switch(e){case"focusin":case"focusout":ba=null;break;case"dragenter":case"dragleave":va=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":tl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":nl.delete(t.pointerId)}}function rl(e,t,n,s,u,h){return e===null||e.nativeEvent!==h?(e={blockedOn:t,domEventName:n,eventSystemFlags:s,nativeEvent:h,targetContainers:[u]},t!==null&&(t=rn(t),t!==null&&Jd(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,u!==null&&t.indexOf(u)===-1&&t.push(u),e)}function Uy(e,t,n,s,u){switch(t){case"focusin":return ba=rl(ba,e,t,n,s,u),!0;case"dragenter":return va=rl(va,e,t,n,s,u),!0;case"mouseover":return wa=rl(wa,e,t,n,s,u),!0;case"pointerover":var h=u.pointerId;return tl.set(h,rl(tl.get(h)||null,e,t,n,s,u)),!0;case"gotpointercapture":return h=u.pointerId,nl.set(h,rl(nl.get(h)||null,e,t,n,s,u)),!0}return!1}function ng(e){var t=Kr(e.target);if(t!==null){var n=x(t);if(n!==null){if(t=n.tag,t===13){if(t=j(n),t!==null){e.blockedOn=t,Sl(e.priority,function(){$d(n)});return}}else if(t===31){if(t=b(n),t!==null){e.blockedOn=t,Sl(e.priority,function(){$d(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=wf(e.nativeEvent);if(n===null){n=e.nativeEvent;var s=new n.constructor(n.type,n);qe=s,n.target.dispatchEvent(s),qe=null}else return t=rn(n),t!==null&&Jd(t),e.blockedOn=n,!1;t.shift()}return!0}function rg(e,t,n){Yo(e)&&n.delete(t)}function qy(){Ef=!1,ba!==null&&Yo(ba)&&(ba=null),va!==null&&Yo(va)&&(va=null),wa!==null&&Yo(wa)&&(wa=null),tl.forEach(rg),nl.forEach(rg)}function Io(e,t){e.blockedOn===t&&(e.blockedOn=null,Ef||(Ef=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,qy)))}var Zo=null;function ag(e){Zo!==e&&(Zo=e,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){Zo===e&&(Zo=null);for(var t=0;t<e.length;t+=3){var n=e[t],s=e[t+1],u=e[t+2];if(typeof s!="function"){if(Sf(s||n)===null)continue;break}var h=rn(n);h!==null&&(e.splice(t,3),t-=3,vc(h,{pending:!0,data:u,method:n.method,action:s},s,u))}}))}function Qi(e){function t(Y){return Io(Y,e)}ba!==null&&Io(ba,e),va!==null&&Io(va,e),wa!==null&&Io(wa,e),tl.forEach(t),nl.forEach(t);for(var n=0;n<Sa.length;n++){var s=Sa[n];s.blockedOn===e&&(s.blockedOn=null)}for(;0<Sa.length&&(n=Sa[0],n.blockedOn===null);)ng(n),n.blockedOn===null&&Sa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(s=0;s<n.length;s+=3){var u=n[s],h=n[s+1],E=u[cn]||null;if(typeof h=="function")E||ag(n);else if(E){var B=null;if(h&&h.hasAttribute("formAction")){if(u=h,E=h[cn]||null)B=E.formAction;else if(Sf(u)!==null)continue}else B=E.action;typeof B=="function"?n[s+1]=B:(n.splice(s,3),s-=3),ag(n)}}}function ig(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(E){return u=E})},focusReset:"manual",scroll:"manual"})}function t(){u!==null&&(u(),u=null),s||setTimeout(n,20)}function n(){if(!s&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),u!==null&&(u(),u=null)}}}function kf(e){this._internalRoot=e}Ko.prototype.render=kf.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var n=t.current,s=Hn();Qd(n,s,e,t,null,null)},Ko.prototype.unmount=kf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Qd(e.current,2,null,e,null,null),Co(),t[It]=null}};function Ko(e){this._internalRoot=e}Ko.prototype.unstable_scheduleHydration=function(e){if(e){var t=wl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Sa.length&&t!==0&&t<Sa[n].priority;n++);Sa.splice(n,0,e),n===0&&ng(e)}};var sg=f.version;if(sg!=="19.2.3")throw Error(d(527,sg,"19.2.3"));he.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=O(t),e=e!==null?N(e):null,e=e===null?null:e.stateNode,e};var Gy={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:re,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xo.isDisabled&&Xo.supportsFiber)try{Ca=Xo.inject(Gy),Bt=Xo}catch{}}return il.createRoot=function(e,t){if(!y(e))throw Error(d(299));var n=!1,s="",u=pp,h=dp,E=gp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(h=t.onCaughtError),t.onRecoverableError!==void 0&&(E=t.onRecoverableError)),t=Xd(e,1,!1,null,null,n,s,null,u,h,E,ig),e[It]=t.current,rf(e),new kf(t)},il.hydrateRoot=function(e,t,n){if(!y(e))throw Error(d(299));var s=!1,u="",h=pp,E=dp,B=gp,Y=null;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(u=n.identifierPrefix),n.onUncaughtError!==void 0&&(h=n.onUncaughtError),n.onCaughtError!==void 0&&(E=n.onCaughtError),n.onRecoverableError!==void 0&&(B=n.onRecoverableError),n.formState!==void 0&&(Y=n.formState)),t=Xd(e,1,!0,t,n??null,s,u,Y,h,E,B,ig),t.context=Pd(null),n=t.current,s=Hn(),s=Oa(s),u=sa(s),u.callback=null,la(n,u,s),n=s,t.current.lanes=n,Yr(t,n),ur(t),e[It]=t.current,rf(e),new Ko(t)},il.version="19.2.3",il}var mg;function Jy(){if(mg)return Af.exports;mg=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(f){console.error(f)}}return c(),Af.exports=Fy(),Af.exports}var $y=Jy();var Wf=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,Gg=/^[\\/]{2}/;function eb(c,f){return f+c.replace(/\\/g,"/")}var yg="popstate";function bg(c){return typeof c=="object"&&c!=null&&"pathname"in c&&"search"in c&&"hash"in c&&"state"in c&&"key"in c}function tb(c={}){function f(d,y){let x=y.state?.masked,{pathname:j,search:b,hash:T}=x||d.location;return Nf("",{pathname:j,search:b,hash:T},y.state&&y.state.usr||null,y.state&&y.state.key||"default",x?{pathname:d.location.pathname,search:d.location.search,hash:d.location.hash}:void 0)}function g(d,y){return typeof y=="string"?y:oi(y)}return rb(f,g,null,c)}function _t(c,f){if(c===!1||c===null||typeof c>"u")throw new Error(f)}function tr(c,f){if(!c){typeof console<"u"&&console.warn(f);try{throw new Error(f)}catch{}}}function nb(){return Math.random().toString(36).substring(2,10)}function vg(c,f){return{usr:c.state,key:c.key,idx:f,masked:c.mask?{pathname:c.pathname,search:c.search,hash:c.hash}:void 0}}function Nf(c,f,g=null,d,y){return{pathname:typeof c=="string"?c:c.pathname,search:"",hash:"",...typeof f=="string"?ts(f):f,state:g,key:f&&f.key||d||nb(),mask:y}}function oi({pathname:c="/",search:f="",hash:g=""}){return f&&f!=="?"&&(c+=f.charAt(0)==="?"?f:"?"+f),g&&g!=="#"&&(c+=g.charAt(0)==="#"?g:"#"+g),c}function ts(c){let f={};if(c){let g=c.indexOf("#");g>=0&&(f.hash=c.substring(g),c=c.substring(0,g));let d=c.indexOf("?");d>=0&&(f.search=c.substring(d),c=c.substring(0,d)),c&&(f.pathname=c)}return f}function rb(c,f,g,d={}){let{window:y=document.defaultView,v5Compat:x=!1}=d,j=y.history,b="POP",T=null,O=N();O==null&&(O=0,j.replaceState({...j.state,idx:O},""));function N(){return(j.state||{idx:null}).idx}function m(){b="POP";let k=N(),R=k==null?null:k-O;O=k,T&&T({action:b,location:_.location,delta:R})}function S(k,R){b="PUSH";let H=bg(k)?k:Nf(_.location,k,R);O=N()+1;let U=vg(H,O),L=_.createHref(H.mask||H);try{j.pushState(U,"",L)}catch(C){if(C instanceof DOMException&&C.name==="DataCloneError")throw C;y.location.assign(L)}x&&T&&T({action:b,location:_.location,delta:1})}function v(k,R){b="REPLACE";let H=bg(k)?k:Nf(_.location,k,R);O=N();let U=vg(H,O),L=_.createHref(H.mask||H);j.replaceState(U,"",L),x&&T&&T({action:b,location:_.location,delta:0})}function M(k){return ab(y,k)}let _={get action(){return b},get location(){return c(y,j)},listen(k){if(T)throw new Error("A history only accepts one active listener");return y.addEventListener(yg,m),T=k,()=>{y.removeEventListener(yg,m),T=null}},createHref(k){return f(y,k)},createURL:M,encodeLocation(k){let R=M(k);return{pathname:R.pathname,search:R.search,hash:R.hash}},push:S,replace:v,go(k){return j.go(k)}};return _}function ab(c,f,g=!1){let d="http://localhost";c&&(d=c.location.origin!=="null"?c.location.origin:c.location.href),_t(d,"No window.location.(origin|href) available to create URL");let y=typeof f=="string"?f:oi(f);return y=y.replace(/ $/,"%20"),!g&&Gg.test(y)&&(y=d+y),new URL(y,d)}function Vg(c,f,g="/"){return ib(c,f,g,!1)}function ib(c,f,g,d,y){let x=typeof f=="string"?ts(f):f,j=Wr(x.pathname||"/",g);if(j==null)return null;let b=sb(c),T=null,O=yb(j);for(let N=0;T==null&&N<b.length;++N)T=mb(b[N],O,d);return T}function sb(c){let f=Wg(c);return lb(f),f}function Wg(c,f=[],g=[],d="",y=!1){let x=(j,b,T=y,O)=>{let N={relativePath:O===void 0?j.path||"":O,caseSensitive:j.caseSensitive===!0,childrenIndex:b,route:j};if(N.relativePath.startsWith("/")){if(!N.relativePath.startsWith(d)&&T)return;_t(N.relativePath.startsWith(d),`Absolute route path "${N.relativePath}" nested under path "${d}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),N.relativePath=N.relativePath.slice(d.length)}let m=er([d,N.relativePath]),S=g.concat(N);j.children&&j.children.length>0&&(_t(j.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${m}".`),Wg(j.children,f,S,m,T)),!(j.path==null&&!j.index)&&f.push({path:m,score:db(m,j.index),routesMeta:S.map((v,M)=>{let[_,k]=Zg(v.relativePath,v.caseSensitive,M===S.length-1);return{...v,matcher:_,compiledParams:k}})})};return c.forEach((j,b)=>{if(j.path===""||!j.path?.includes("?"))x(j,b);else for(let T of Yg(j.path))x(j,b,!0,T)}),f}function Yg(c){let f=c.split("/");if(f.length===0)return[];let[g,...d]=f,y=g.endsWith("?"),x=g.replace(/\?$/,"");if(d.length===0)return y?[x,""]:[x];let j=Yg(d.join("/")),b=[];return b.push(...j.map(T=>T===""?x:[x,T].join("/"))),y&&b.push(...j),b.map(T=>c.startsWith("/")&&T===""?"/":T)}function lb(c){c.sort((f,g)=>f.score!==g.score?g.score-f.score:gb(f.routesMeta.map(d=>d.childrenIndex),g.routesMeta.map(d=>d.childrenIndex)))}var ob=/^:[\w-]+$/,ub=3,cb=2,fb=1,hb=10,pb=-2,wg=c=>c==="*";function db(c,f){let g=c.split("/"),d=g.length;return g.some(wg)&&(d+=pb),f&&(d+=cb),g.filter(y=>!wg(y)).reduce((y,x)=>y+(ob.test(x)?ub:x===""?fb:hb),d)}function gb(c,f){return c.length===f.length&&c.slice(0,-1).every((d,y)=>d===f[y])?c[c.length-1]-f[f.length-1]:0}function mb(c,f,g=!1){let{routesMeta:d}=c,y={},x="/",j=[];for(let b=0;b<d.length;++b){let T=d[b],O=b===d.length-1,N=x==="/"?f:f.slice(x.length)||"/",m={path:T.relativePath,caseSensitive:T.caseSensitive,end:O},S=T.matcher&&T.compiledParams?Ig(m,N,T.matcher,T.compiledParams):nu(m,N),v=T.route;if(!S&&O&&g&&!d[d.length-1].route.index&&(S=nu({path:T.relativePath,caseSensitive:T.caseSensitive,end:!1},N)),!S)return null;Object.assign(y,S.params),j.push({params:y,pathname:er([x,S.pathname]),pathnameBase:wb(er([x,S.pathnameBase])),route:v}),S.pathnameBase!=="/"&&(x=er([x,S.pathnameBase]))}return j}function nu(c,f){typeof c=="string"&&(c={path:c,caseSensitive:!1,end:!0});let[g,d]=Zg(c.path,c.caseSensitive,c.end);return Ig(c,f,g,d)}function Ig(c,f,g,d){let y=f.match(g);if(!y)return null;let x=y[0],j=Ji(x,1),b=y.slice(1);return{params:d.reduce((O,{paramName:N,isOptional:m},S)=>{if(N==="*"){let M=b[S]||"";j=Ji(x.slice(0,x.length-M.length),1)}const v=b[S];return m&&!v?O[N]=void 0:O[N]=(v||"").replace(/%2F/g,"/"),O},{}),pathname:x,pathnameBase:j,pattern:c}}function Zg(c,f=!1,g=!0){tr(c==="*"||!c.endsWith("*")||c.endsWith("/*"),`Route path "${c}" will be treated as if it were "${c.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${c.replace(/\*$/,"/*")}".`);let d=[],y="^"+c.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(j,b,T,O,N)=>{if(d.push({paramName:b,isOptional:T!=null}),T){let m=N.charAt(O+j.length);return m&&m!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return c.endsWith("*")?(d.push({paramName:"*"}),y+=c==="*"||c==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):g?y+="\\/*$":c!==""&&c!=="/"&&(y+="(?:(?=\\/|$))"),[new RegExp(y,f?void 0:"i"),d]}function yb(c){try{return c.split("/").map(f=>decodeURIComponent(f).replace(/\//g,"%2F")).join("/")}catch(f){return tr(!1,`The URL path "${c}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${f}).`),c}}function Wr(c,f){if(f==="/")return c;if(!c.toLowerCase().startsWith(f.toLowerCase()))return null;let g=f.endsWith("/")?f.length-1:f.length,d=c.charAt(g);return d&&d!=="/"?null:c.slice(g)||"/"}function bb(c,f="/"){let{pathname:g,search:d="",hash:y=""}=typeof c=="string"?ts(c):c,x;return g?(g=Kg(g),g.startsWith("/")||g.startsWith("\\")?x=Sg(g.substring(1),"/"):x=Sg(g,f)):x=f,{pathname:x,search:Sb(d),hash:Eb(y)}}function Sg(c,f){let g=Ji(f).split("/");return c.split("/").forEach(y=>{y===".."?g.length>1&&g.pop():y!=="."&&g.push(y)}),g.length>1?g.join("/"):"/"}function Lf(c,f,g,d){return`Cannot include a '${c}' character in a manually specified \`to.${f}\` field [${JSON.stringify(d)}].  Please separate it out to the \`to.${g}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function vb(c){return c.filter((f,g)=>g===0||f.route.path&&f.route.path.length>0)}function Yf(c){let f=vb(c);return f.map((g,d)=>d===f.length-1?g.pathname:g.pathnameBase)}function su(c,f,g,d=!1){let y;typeof c=="string"?y=ts(c):(y={...c},_t(!y.pathname||!y.pathname.includes("?"),Lf("?","pathname","search",y)),_t(!y.pathname||!y.pathname.includes("#"),Lf("#","pathname","hash",y)),_t(!y.search||!y.search.includes("#"),Lf("#","search","hash",y)));let x=c===""||y.pathname==="",j=x?"/":y.pathname,b;if(j==null)b=g;else{let m=f.length-1;if(!d&&j.startsWith("..")){let S=j.split("/");for(;S[0]==="..";)S.shift(),m-=1;y.pathname=S.join("/")}b=m>=0?f[m]:"/"}let T=bb(y,b),O=j&&j!=="/"&&j.endsWith("/"),N=(x||j===".")&&g.endsWith("/");return!T.pathname.endsWith("/")&&(O||N)&&(T.pathname+="/"),T}var Kg=c=>c.replace(/[\\/]{2,}/g,"/"),er=c=>Kg(c.join("/"));function Ji(c,f=0){let g=c.length;for(;g>f&&c.charCodeAt(g-1)===47;)g--;return g===c.length?c:c.slice(0,g)}var wb=c=>Ji(c).replace(/^\/*/,"/"),Sb=c=>!c||c==="?"?"":c.startsWith("?")?c:"?"+c,Eb=c=>!c||c==="#"?"":c.startsWith("#")?c:"#"+c,kb=class{constructor(c,f,g,d=!1){this.status=c,this.statusText=f||"",this.internal=d,g instanceof Error?(this.data=g.toString(),this.error=g):this.data=g}};function xb(c){return c!=null&&typeof c.status=="number"&&typeof c.statusText=="string"&&typeof c.internal=="boolean"&&"data"in c}function Tb(c){let f=c.map(g=>g.route.path).filter(Boolean);return er(f)||"/"}var Xg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Pg(c,f){let g=c;if(typeof g!="string"||!Wf.test(g))return{absoluteURL:void 0,isExternal:!1,to:g};let d=g,y=!1;if(Xg)try{let x=new URL(window.location.href),j=Gg.test(g)?new URL(eb(g,x.protocol)):new URL(g),b=Wr(j.pathname,f);j.origin===x.origin&&b!=null?g=b+j.search+j.hash:y=!0}catch{tr(!1,`<Link to="${g}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:d,isExternal:y,to:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Eg=new URL("http://localhost");function If(c){if(c.createURL)return c.createURL("/");try{return new URL(c.createHref("/"),Eg)}catch{return Eg}}function jf(c,f){return c.origin===f.origin&&(c.origin!=="null"||c.protocol===f.protocol&&c.host===f.host)}function Ab(c,f){if(c.startsWith("//"))return!0;let g=f.protocol.toLowerCase();return c.toLowerCase().startsWith(g)?f.host===""||c.slice(g.length).startsWith("//"):!1}function Zf(c,f,g,d){let y=null;try{y=c==null?null:new URL(c,g)}catch{}let x=new URL(f,g),j=y!=null&&!jf(y,g),b=!jf(x,g);if(d==="reject"){if(j||b)throw new Error("External navigation is not allowed")}else if(b&&(y==null||!Ab(c,y)||!jf(y,x)))throw new Error("External navigation is not allowed")}var Qg=["POST","PUT","PATCH","DELETE"];new Set(Qg);var Cb=["GET",...Qg];new Set(Cb);var _b=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function Mb(c){try{return _b.includes(new URL(c).protocol)}catch{return!1}}var ns=J.createContext(null);ns.displayName="DataRouter";var lu=J.createContext(null);lu.displayName="DataRouterState";var Fg=J.createContext(!1);function Lb(){return J.useContext(Fg)}var Jg=J.createContext({isTransitioning:!1});Jg.displayName="ViewTransition";var jb=J.createContext(new Map);jb.displayName="Fetchers";var Ob=J.createContext(null);Ob.displayName="Await";var Bn=J.createContext(null);Bn.displayName="Navigation";var ul=J.createContext(null);ul.displayName="Location";var nr=J.createContext({outlet:null,matches:[],isDataRoute:!1});nr.displayName="Route";var Kf=J.createContext(null);Kf.displayName="RouteError";var $g="REACT_ROUTER_ERROR",Rb="REDIRECT",Db="ROUTE_ERROR_RESPONSE";function Nb(c){if(c.startsWith(`${$g}:${Rb}:{`))try{let f=JSON.parse(c.slice(28));if(typeof f=="object"&&f&&typeof f.status=="number"&&typeof f.statusText=="string"&&typeof f.location=="string"&&typeof f.reloadDocument=="boolean"&&typeof f.replace=="boolean")return f}catch{}}function Hb(c){if(c.startsWith(`${$g}:${Db}:{`))try{let f=JSON.parse(c.slice(40));if(typeof f=="object"&&f&&typeof f.status=="number"&&typeof f.statusText=="string")return new kb(f.status,f.statusText,f.data)}catch{}}function zb(c,{relative:f}={}){_t(rs(),"useHref() may be used only in the context of a <Router> component.");let{basename:g,navigator:d}=J.useContext(Bn),{hash:y,pathname:x,search:j}=cl(c,{relative:f}),b=x;return g!=="/"&&(b=x==="/"?g:er([g,x])),d.createHref({pathname:b,search:j,hash:y})}function rs(){return J.useContext(ul)!=null}function rr(){return _t(rs(),"useLocation() may be used only in the context of a <Router> component."),J.useContext(ul).location}var em="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function tm(c){J.useContext(Bn).static||J.useLayoutEffect(c)}function nm(){let{isDataRoute:c}=J.useContext(nr);return c?Fb():Bb()}function Bb(){_t(rs(),"useNavigate() may be used only in the context of a <Router> component.");let c=J.useContext(ns),{basename:f,navigator:g}=J.useContext(Bn),{matches:d}=J.useContext(nr),{pathname:y}=rr(),x=JSON.stringify(Yf(d)),j=J.useRef(!1);return tm(()=>{j.current=!0}),J.useCallback((T,O={})=>{if(tr(j.current,em),!j.current)return;if(typeof T=="number"){g.go(T);return}let N=su(T,JSON.parse(x),y,O.relative==="path");c==null&&f!=="/"&&(N.pathname=N.pathname==="/"?f:er([f,N.pathname])),Zf(typeof T=="string"?T:oi(T),g.createHref(N),If(g),"reject"),(O.replace?g.replace:g.push)(N,O.state,O)},[f,g,x,y,c])}J.createContext(null);function Ub(){let{matches:c}=J.useContext(nr);return c[c.length-1]?.params??{}}function cl(c,{relative:f}={}){let{matches:g}=J.useContext(nr),{pathname:d}=rr(),y=JSON.stringify(Yf(g));return J.useMemo(()=>su(c,JSON.parse(y),d,f==="path"),[c,y,d,f])}function qb(c,f){return rm(c,f)}function rm(c,f,g){_t(rs(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:d}=J.useContext(Bn),{matches:y}=J.useContext(nr),x=y[y.length-1],j=x?x.params:{},b=x?x.pathname:"/",T=x?x.pathnameBase:"/",O=x&&x.route;{let k=O&&O.path||"";im(b,!O||k.endsWith("*")||k.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${b}" (under <Route path="${k}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${k}"> to <Route path="${k==="/"?"*":`${k}/*`}">.`)}let N=rr(),m;if(f){let k=typeof f=="string"?ts(f):f;_t(T==="/"||k.pathname?.startsWith(T),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${T}" but pathname "${k.pathname}" was given in the \`location\` prop.`),m=k}else m=N;let S=m.pathname||"/",v=S;if(T!=="/"){let k=T.replace(/^\//,"").split("/");v="/"+S.replace(/^\//,"").split("/").slice(k.length).join("/")}let M=g&&g.state.matches.length?g.state.matches.map(k=>Object.assign(k,{route:g.manifest[k.route.id]||k.route})):Vg(c,{pathname:v});tr(O||M!=null,`No routes matched location "${m.pathname}${m.search}${m.hash}" `),tr(M==null||M[M.length-1].route.element!==void 0||M[M.length-1].route.Component!==void 0||M[M.length-1].route.lazy!==void 0,`Matched leaf route at location "${m.pathname}${m.search}${m.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=Ib(M&&M.map(k=>Object.assign({},k,{params:Object.assign({},j,k.params),pathname:er([T,d.encodeLocation?d.encodeLocation(k.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:k.pathname]),pathnameBase:k.pathnameBase==="/"?T:er([T,d.encodeLocation?d.encodeLocation(k.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:k.pathnameBase])})),y,g);return f&&_?J.createElement(ul.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...m},navigationType:"POP"}},_):_}function Gb(){let c=Qb(),f=xb(c)?`${c.status} ${c.statusText}`:c instanceof Error?c.message:JSON.stringify(c),g=c instanceof Error?c.stack:null,d="rgba(200,200,200, 0.5)",y={padding:"0.5rem",backgroundColor:d},x={padding:"2px 4px",backgroundColor:d},j=null;return console.error("Error handled by React Router default ErrorBoundary:",c),j=J.createElement(J.Fragment,null,J.createElement("p",null,"💿 Hey developer 👋"),J.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",J.createElement("code",{style:x},"ErrorBoundary")," or"," ",J.createElement("code",{style:x},"errorElement")," prop on your route.")),J.createElement(J.Fragment,null,J.createElement("h2",null,"Unexpected Application Error!"),J.createElement("h3",{style:{fontStyle:"italic"}},f),g?J.createElement("pre",{style:y},g):null,j)}var Vb=J.createElement(Gb,null),am=class extends J.Component{constructor(c){super(c),this.state={location:c.location,revalidation:c.revalidation,error:c.error}}static getDerivedStateFromError(c){return{error:c}}static getDerivedStateFromProps(c,f){return f.location!==c.location||f.revalidation!=="idle"&&c.revalidation==="idle"?{error:c.error,location:c.location,revalidation:c.revalidation}:{error:c.error!==void 0?c.error:f.error,location:f.location,revalidation:c.revalidation||f.revalidation}}componentDidCatch(c,f){this.props.onError?this.props.onError(c,f):console.error("React Router caught the following error during render",c)}render(){let c=this.state.error;if(this.context&&typeof c=="object"&&c&&"digest"in c&&typeof c.digest=="string"){const g=Hb(c.digest);g&&(c=g)}let f=c!==void 0?J.createElement(nr.Provider,{value:this.props.routeContext},J.createElement(Kf.Provider,{value:c,children:this.props.component})):this.props.children;return this.context?J.createElement(Wb,{error:c},f):f}};am.contextType=Fg;var Of=new WeakMap;function Wb({children:c,error:f}){let{basename:g,navigator:d}=J.useContext(Bn);if(typeof f=="object"&&f&&"digest"in f&&typeof f.digest=="string"){let y=Nb(f.digest);if(y){let x=Of.get(f);if(x)throw x;let j=Pg(y.location,g),b=j.absoluteURL||j.to;if(Zf(y.location,b,If(d),"allow-explicit"),Mb(b))throw new Error("Invalid redirect location");if(Xg&&!Of.get(f))if(j.isExternal||y.reloadDocument)window.location.href=b;else{const T=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(j.to,{replace:y.replace}));throw Of.set(f,T),T}return J.createElement("meta",{httpEquiv:"refresh",content:`0;url=${b}`})}}return c}function Yb({routeContext:c,match:f,children:g}){let d=J.useContext(ns);return d&&d.static&&d.staticContext&&(f.route.errorElement||f.route.ErrorBoundary)&&(d.staticContext._deepestRenderedBoundaryId=f.route.id),J.createElement(nr.Provider,{value:c},g)}function Ib(c,f=[],g){let d=g?.state;if(c==null){if(!d)return null;if(d.errors)c=d.matches;else if(f.length===0&&!d.initialized&&d.matches.length>0)c=d.matches;else return null}let y=c,x=d?.errors;if(x!=null){let N=y.findIndex(m=>m.route.id&&x?.[m.route.id]!==void 0);_t(N>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(x).join(",")}`),y=y.slice(0,Math.min(y.length,N+1))}let j=!1,b=-1;if(g&&d){j=d.renderFallback;for(let N=0;N<y.length;N++){let m=y[N];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(b=N),m.route.id){let{loaderData:S,errors:v}=d,M=m.route.loader&&!S.hasOwnProperty(m.route.id)&&(!v||v[m.route.id]===void 0);if(m.route.lazy||M){g.isStatic&&(j=!0),b>=0?y=y.slice(0,b+1):y=[y[0]];break}}}}let T=g?.onError,O=d&&T?(N,m)=>{T(N,{location:d.location,params:d.matches?.[0]?.params??{},pattern:Tb(d.matches),errorInfo:m})}:void 0;return y.reduceRight((N,m,S)=>{let v,M=!1,_=null,k=null;d&&(v=x&&m.route.id?x[m.route.id]:void 0,_=m.route.errorElement||Vb,j&&(b<0&&S===0?(im("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),M=!0,k=null):b===S&&(M=!0,k=m.route.hydrateFallbackElement||null)));let R=f.concat(y.slice(0,S+1)),H=()=>{let U;return v?U=_:M?U=k:m.route.Component?U=J.createElement(m.route.Component,null):m.route.element?U=m.route.element:U=N,J.createElement(Yb,{match:m,routeContext:{outlet:N,matches:R,isDataRoute:d!=null},children:U})};return d&&(m.route.ErrorBoundary||m.route.errorElement||S===0)?J.createElement(am,{location:d.location,revalidation:d.revalidation,component:_,error:v,children:H(),routeContext:{outlet:null,matches:R,isDataRoute:!0},onError:O}):H()},null)}function Xf(c){return`${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Zb(c){let f=J.useContext(ns);return _t(f,Xf(c)),f}function Kb(c){let f=J.useContext(lu);return _t(f,Xf(c)),f}function Xb(c){let f=J.useContext(nr);return _t(f,Xf(c)),f}function Pf(c){let f=Xb(c),g=f.matches[f.matches.length-1];return _t(g.route.id,`${c} can only be used on routes that contain a unique "id"`),g.route.id}function Pb(){return Pf("useRouteId")}function Qb(){let c=J.useContext(Kf),f=Kb("useRouteError"),g=Pf("useRouteError");return c!==void 0?c:f.errors?.[g]}function Fb(){let{router:c}=Zb("useNavigate"),f=Pf("useNavigate"),g=J.useRef(!1);return tm(()=>{g.current=!0}),J.useCallback(async(y,x={})=>{tr(g.current,em),g.current&&(typeof y=="number"?await c.navigate(y):await c.navigate(y,{fromRouteId:f,...x}))},[c,f])}var kg={};function im(c,f,g){!f&&!kg[c]&&(kg[c]=!0,tr(!1,g))}J.memo(Jb);function Jb({routes:c,manifest:f,future:g,state:d,isStatic:y,onError:x}){return rm(c,void 0,{manifest:f,state:d,isStatic:y,onError:x})}function $b({to:c,replace:f,state:g,relative:d}){_t(rs(),"<Navigate> may be used only in the context of a <Router> component.");let{static:y,navigator:x}=J.useContext(Bn);tr(!y,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:j}=J.useContext(nr),{pathname:b}=rr(),T=nm(),O=su(c,Yf(j),b,d==="path");Zf(typeof c=="string"?c:oi(c),x.createHref(O),If(x),"reject");let N=JSON.stringify(O);return J.useEffect(()=>{T(JSON.parse(N),{replace:f,state:g,relative:d})},[T,N,d,f,g]),null}function si(c){_t(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function ev({basename:c="/",children:f=null,location:g,navigationType:d="POP",navigator:y,static:x=!1,useTransitions:j}){_t(!rs(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let b=c.replace(/^\/*/,"/"),T=J.useMemo(()=>({basename:b,navigator:y,static:x,useTransitions:j,future:{}}),[b,y,x,j]);typeof g=="string"&&(g=ts(g));let{pathname:O="/",search:N="",hash:m="",state:S=null,key:v="default",mask:M}=g,_=J.useMemo(()=>{let k=Wr(O,b);return k==null?null:{location:{pathname:k,search:N,hash:m,state:S,key:v,mask:M},navigationType:d}},[b,O,N,m,S,v,d,M]);return tr(_!=null,`<Router basename="${b}"> is not able to match the URL "${O}${N}${m}" because it does not start with the basename, so the <Router> won't render anything.`),_==null?null:J.createElement(Bn.Provider,{value:T},J.createElement(ul.Provider,{children:f,value:_}))}function tv({children:c,location:f}){return qb(Hf(c),f)}function Hf(c,f=[]){let g=[];return J.Children.forEach(c,(d,y)=>{if(!J.isValidElement(d))return;let x=[...f,y];if(d.type===J.Fragment){g.push.apply(g,Hf(d.props.children,x));return}_t(d.type===si,`[${typeof d.type=="string"?d.type:d.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),_t(!d.props.index||!d.props.children,"An index route cannot have child routes.");let j={id:d.props.id||x.join("-"),caseSensitive:d.props.caseSensitive,element:d.props.element,Component:d.props.Component,index:d.props.index,path:d.props.path,middleware:d.props.middleware,loader:d.props.loader,action:d.props.action,hydrateFallbackElement:d.props.hydrateFallbackElement,HydrateFallback:d.props.HydrateFallback,errorElement:d.props.errorElement,ErrorBoundary:d.props.ErrorBoundary,hasErrorBoundary:d.props.hasErrorBoundary===!0||d.props.ErrorBoundary!=null||d.props.errorElement!=null,shouldRevalidate:d.props.shouldRevalidate,handle:d.props.handle,lazy:d.props.lazy};d.props.children&&(j.children=Hf(d.props.children,x)),g.push(j)}),g}var $o="get",eu="application/x-www-form-urlencoded";function ou(c){return typeof HTMLElement<"u"&&c instanceof HTMLElement}function nv(c){return ou(c)&&c.tagName.toLowerCase()==="button"}function rv(c){return ou(c)&&c.tagName.toLowerCase()==="form"}function av(c){return ou(c)&&c.tagName.toLowerCase()==="input"}function iv(c){return!!(c.metaKey||c.altKey||c.ctrlKey||c.shiftKey)}function sv(c,f){return c.button===0&&(!f||f==="_self")&&!iv(c)}var Po=null;function lv(){if(Po===null)try{new FormData(document.createElement("form"),0),Po=!1}catch{Po=!0}return Po}var ov=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Rf(c){return c!=null&&!ov.has(c)?(tr(!1,`"${c}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${eu}"`),null):c}function uv(c,f){let g,d,y,x,j;if(rv(c)){let b=c.getAttribute("action");d=b?Wr(b,f):null,g=c.getAttribute("method")||$o,y=Rf(c.getAttribute("enctype"))||eu,x=new FormData(c)}else if(nv(c)||av(c)&&(c.type==="submit"||c.type==="image")){let b=c.form;if(b==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let T=c.getAttribute("formaction")||b.getAttribute("action");if(d=T?Wr(T,f):null,g=c.getAttribute("formmethod")||b.getAttribute("method")||$o,y=Rf(c.getAttribute("formenctype"))||Rf(b.getAttribute("enctype"))||eu,x=new FormData(b,c),!lv()){let{name:O,type:N,value:m}=c;if(N==="image"){let S=O?`${O}.`:"";x.append(`${S}x`,"0"),x.append(`${S}y`,"0")}else O&&x.append(O,m)}}else{if(ou(c))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');g=$o,d=null,y=eu,j=c}return x&&y==="text/plain"&&(j=x,x=void 0),{action:d,method:g.toLowerCase(),encType:y,formData:x,body:j}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Qf(c,f){if(c===!1||c===null||typeof c>"u")throw new Error(f)}function sm(c,f,g,d){let y=typeof c=="string"?new URL(c,typeof window>"u"?"server://singlefetch/":window.location.origin):c;return g?y.pathname.endsWith("/")?y.pathname=`${y.pathname}_.${d}`:y.pathname=`${y.pathname}.${d}`:y.pathname==="/"?y.pathname=`_root.${d}`:f&&Wr(y.pathname,f)==="/"?y.pathname=`${Ji(f)}/_root.${d}`:y.pathname=`${Ji(y.pathname)}.${d}`,y}async function cv(c,f){if(c.id in f)return f[c.id];try{let g=await import(c.module);return f[c.id]=g,g}catch(g){return console.error(`Error loading route module \`${c.module}\`, reloading page...`),console.error(g),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function fv(c){return c==null?!1:c.href==null?c.rel==="preload"&&typeof c.imageSrcSet=="string"&&typeof c.imageSizes=="string":typeof c.rel=="string"&&typeof c.href=="string"}async function hv(c,f,g){let d=await Promise.all(c.map(async y=>{let x=f.routes[y.route.id];if(x){let j=await cv(x,g);return j.links?j.links():[]}return[]}));return mv(d.flat(1).filter(fv).filter(y=>y.rel==="stylesheet"||y.rel==="preload").map(y=>y.rel==="stylesheet"?{...y,rel:"prefetch",as:"style"}:{...y,rel:"prefetch"}))}function xg(c,f,g,d,y,x){let j=(T,O)=>g[O]?T.route.id!==g[O].route.id:!0,b=(T,O)=>g[O].pathname!==T.pathname||g[O].route.path?.endsWith("*")&&g[O].params["*"]!==T.params["*"];return x==="assets"?f.filter((T,O)=>j(T,O)||b(T,O)):x==="data"?f.filter((T,O)=>{let N=d.routes[T.route.id];if(!N||!N.hasLoader)return!1;if(j(T,O)||b(T,O))return!0;if(T.route.shouldRevalidate){let m=T.route.shouldRevalidate({currentUrl:new URL(y.pathname+y.search+y.hash,window.origin),currentParams:g[0]?.params||{},nextUrl:new URL(c,window.origin),nextParams:T.params,defaultShouldRevalidate:!0});if(typeof m=="boolean")return m}return!0}):[]}function pv(c,f,{includeHydrateFallback:g}={}){return dv(c.map(d=>{let y=f.routes[d.route.id];if(!y)return[];let x=[y.module];return y.clientActionModule&&(x=x.concat(y.clientActionModule)),y.clientLoaderModule&&(x=x.concat(y.clientLoaderModule)),g&&y.hydrateFallbackModule&&(x=x.concat(y.hydrateFallbackModule)),y.imports&&(x=x.concat(y.imports)),x}).flat(1))}function dv(c){return[...new Set(c)]}function gv(c){let f={},g=Object.keys(c).sort();for(let d of g)f[d]=c[d];return f}function mv(c,f){let g=new Set;return new Set(f),c.reduce((d,y)=>{let x=JSON.stringify(gv(y));return g.has(x)||(g.add(x),d.push({key:x,link:y})),d},[])}function Ff(){let c=J.useContext(ns);return Qf(c,"You must render this element inside a <DataRouterContext.Provider> element"),c}function yv(){let c=J.useContext(lu);return Qf(c,"You must render this element inside a <DataRouterStateContext.Provider> element"),c}var Jf=J.createContext(void 0);Jf.displayName="FrameworkContext";function uu(){let c=J.useContext(Jf);return Qf(c,"You must render this element inside a <HydratedRouter> element"),c}function bv(c,f){let g=J.useContext(Jf),[d,y]=J.useState(!1),[x,j]=J.useState(!1),{onFocus:b,onBlur:T,onMouseEnter:O,onMouseLeave:N,onTouchStart:m}=f,S=J.useRef(null);J.useEffect(()=>{if(c==="render"&&j(!0),c==="viewport"){let _=R=>{R.forEach(H=>{j(H.isIntersecting)})},k=new IntersectionObserver(_,{threshold:.5});return S.current&&k.observe(S.current),()=>{k.disconnect()}}},[c]),J.useEffect(()=>{if(d){let _=setTimeout(()=>{j(!0)},100);return()=>{clearTimeout(_)}}},[d]);let v=()=>{y(!0)},M=()=>{y(!1),j(!1)};return g?c!=="intent"?[x,S,{}]:[x,S,{onFocus:sl(b,v),onBlur:sl(T,M),onMouseEnter:sl(O,v),onMouseLeave:sl(N,M),onTouchStart:sl(m,v)}]:[!1,S,{}]}function sl(c,f){return g=>{c&&c(g),g.defaultPrevented||f(g)}}function vv({page:c,...f}){let g=Lb(),{nonce:d}=uu(),{router:y}=Ff(),x=J.useMemo(()=>Vg(y.routes,c,y.basename),[y.routes,c,y.basename]);return x?(f.nonce==null&&d&&(f={...f,nonce:d}),g?J.createElement(Sv,{page:c,matches:x,...f}):J.createElement(Ev,{page:c,matches:x,...f})):null}function wv(c){let{manifest:f,routeModules:g}=uu(),[d,y]=J.useState([]);return J.useEffect(()=>{let x=!1;return hv(c,f,g).then(j=>{x||y(j)}),()=>{x=!0}},[c,f,g]),d}function Sv({page:c,matches:f,...g}){let d=rr(),{future:y}=uu(),{basename:x}=Ff(),j=J.useMemo(()=>{if(c===d.pathname+d.search+d.hash)return[];let b=sm(c,x,y.v8_trailingSlashAwareDataRequests,"rsc"),T=!1,O=[];for(let N of f)typeof N.route.shouldRevalidate=="function"?T=!0:O.push(N.route.id);return T&&O.length>0&&b.searchParams.set("_routes",O.join(",")),[b.pathname+b.search]},[x,y.v8_trailingSlashAwareDataRequests,c,d,f]);return J.createElement(J.Fragment,null,j.map(b=>J.createElement("link",{key:b,rel:"prefetch",as:"fetch",href:b,...g})))}function Ev({page:c,matches:f,...g}){let d=rr(),{future:y,manifest:x,routeModules:j}=uu(),{basename:b}=Ff(),{loaderData:T,matches:O}=yv(),N=J.useMemo(()=>xg(c,f,O,x,d,"data"),[c,f,O,x,d]),m=J.useMemo(()=>xg(c,f,O,x,d,"assets"),[c,f,O,x,d]),S=J.useMemo(()=>{if(c===d.pathname+d.search+d.hash)return[];let _=new Set,k=!1;if(f.forEach(H=>{let U=x.routes[H.route.id];!U||!U.hasLoader||(!N.some(L=>L.route.id===H.route.id)&&H.route.id in T&&j[H.route.id]?.shouldRevalidate||U.hasClientLoader?k=!0:_.add(H.route.id))}),_.size===0)return[];let R=sm(c,b,y.v8_trailingSlashAwareDataRequests,"data");return k&&_.size>0&&R.searchParams.set("_routes",f.filter(H=>_.has(H.route.id)).map(H=>H.route.id).join(",")),[R.pathname+R.search]},[b,y.v8_trailingSlashAwareDataRequests,T,d,x,N,f,c,j]),v=J.useMemo(()=>pv(m,x),[m,x]),M=wv(m);return J.createElement(J.Fragment,null,S.map(_=>J.createElement("link",{key:_,rel:"prefetch",as:"fetch",href:_,...g})),v.map(_=>J.createElement("link",{key:_,rel:"modulepreload",href:_,...g})),M.map(({key:_,link:k})=>J.createElement("link",{key:_,nonce:g.nonce,...k,crossOrigin:k.crossOrigin??g.crossOrigin})))}function kv(...c){return f=>{c.forEach(g=>{typeof g=="function"?g(f):g!=null&&(g.current=f)})}}var xv=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{xv&&(window.__reactRouterVersion="7.18.5")}catch{}function Tv({basename:c,children:f,useTransitions:g,window:d}){let y=J.useRef();y.current==null&&(y.current=tb({window:d,v5Compat:!0}));let x=y.current,[j,b]=J.useState({action:x.action,location:x.location}),T=J.useCallback(O=>{g===!1?b(O):J.startTransition(()=>b(O))},[g]);return J.useLayoutEffect(()=>x.listen(T),[x,T]),J.createElement(ev,{basename:c,children:f,location:j.location,navigationType:j.action,navigator:x,useTransitions:g})}var fr=J.forwardRef(function({onClick:f,discover:g="render",prefetch:d="none",relative:y,reloadDocument:x,replace:j,mask:b,state:T,target:O,to:N,preventScrollReset:m,viewTransition:S,defaultShouldRevalidate:v,...M},_){let{basename:k,navigator:R,useTransitions:H}=J.useContext(Bn),U=typeof N=="string"&&Wf.test(N),L=Pg(N,k);N=L.to;let C=zb(N,{relative:y}),A=rr(),G=null;if(b){let Oe=su(b,[],A.mask?A.mask.pathname:"/",!0);k!=="/"&&(Oe.pathname=Oe.pathname==="/"?k:er([k,Oe.pathname])),G=R.createHref(Oe)}let[X,I,$]=bv(d,M),ue=_v(N,{replace:j,mask:b,state:T,target:O,preventScrollReset:m,relative:y,viewTransition:S,defaultShouldRevalidate:v,useTransitions:H});function pe(Oe){f&&f(Oe),Oe.defaultPrevented||ue(Oe)}let ze=!(L.isExternal||x),Ke=J.createElement("a",{...M,...$,href:(ze?G:void 0)||L.absoluteURL||C,onClick:ze?pe:f,ref:kv(_,I),target:O,"data-discover":!U&&g==="render"?"true":void 0});return X&&!U?J.createElement(J.Fragment,null,Ke,J.createElement(vv,{page:C})):Ke});fr.displayName="Link";var lm=J.forwardRef(function({"aria-current":f="page",caseSensitive:g=!1,className:d="",end:y=!1,style:x,to:j,viewTransition:b,children:T,...O},N){let m=cl(j,{relative:O.relative}),S=rr(),v=J.useContext(lu),{navigator:M,basename:_}=J.useContext(Bn),k=v!=null&&Rv(m)&&b===!0,R=M.encodeLocation?M.encodeLocation(m).pathname:m.pathname,H=S.pathname,U=v&&v.navigation&&v.navigation.location?v.navigation.location.pathname:null;g||(H=H.toLowerCase(),U=U?U.toLowerCase():null,R=R.toLowerCase()),U&&_&&(U=Wr(U,_)||U);const L=R!=="/"&&R.endsWith("/")?R.length-1:R.length;let C=H===R||!y&&H.startsWith(R)&&H.charAt(L)==="/",A=U!=null&&(U===R||!y&&U.startsWith(R)&&U.charAt(R.length)==="/"),G={isActive:C,isPending:A,isTransitioning:k},X=C?f:void 0,I;typeof d=="function"?I=d(G):I=[d,C?"active":null,A?"pending":null,k?"transitioning":null].filter(Boolean).join(" ");let $=typeof x=="function"?x(G):x;return J.createElement(fr,{...O,"aria-current":X,className:I,ref:N,style:$,to:j,viewTransition:b},typeof T=="function"?T(G):T)});lm.displayName="NavLink";var Av=J.forwardRef(({discover:c="render",fetcherKey:f,navigate:g,reloadDocument:d,replace:y,state:x,method:j=$o,action:b,onSubmit:T,relative:O,preventScrollReset:N,viewTransition:m,defaultShouldRevalidate:S,...v},M)=>{let{useTransitions:_}=J.useContext(Bn),k=jv(),R=Ov(b,{relative:O}),H=j.toLowerCase()==="get"?"get":"post",U=typeof b=="string"&&Wf.test(b),L=C=>{if(T&&T(C),C.defaultPrevented)return;C.preventDefault();let A=C.nativeEvent.submitter,G=A?.getAttribute("formmethod")||j,X=()=>k(A||C.currentTarget,{fetcherKey:f,method:G,navigate:g,replace:y,state:x,relative:O,preventScrollReset:N,viewTransition:m,defaultShouldRevalidate:S});_&&g!==!1?J.startTransition(()=>X()):X()};return J.createElement("form",{ref:M,method:H,action:R,onSubmit:d?T:L,...v,"data-discover":!U&&c==="render"?"true":void 0})});Av.displayName="Form";function Cv(c){return`${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function om(c){let f=J.useContext(ns);return _t(f,Cv(c)),f}function _v(c,{target:f,replace:g,mask:d,state:y,preventScrollReset:x,relative:j,viewTransition:b,defaultShouldRevalidate:T,useTransitions:O}={}){let N=nm(),m=rr(),S=cl(c,{relative:j});return J.useCallback(v=>{if(sv(v,f)){v.preventDefault();let M=g!==void 0?g:oi(m)===oi(S),_=()=>N(c,{replace:M,mask:d,state:y,preventScrollReset:x,relative:j,viewTransition:b,defaultShouldRevalidate:T});O?J.startTransition(()=>_()):_()}},[m,N,S,g,d,y,f,c,x,j,b,T,O])}var Mv=0,Lv=()=>`__${String(++Mv)}__`;function jv(){let{router:c}=om("useSubmit"),{basename:f}=J.useContext(Bn),g=Pb(),d=c.fetch,y=c.navigate;return J.useCallback(async(x,j={})=>{let{action:b,method:T,encType:O,formData:N,body:m}=uv(x,f);if(j.navigate===!1){let S=j.fetcherKey||Lv();await d(S,g,j.action||b,{defaultShouldRevalidate:j.defaultShouldRevalidate,preventScrollReset:j.preventScrollReset,formData:N,body:m,formMethod:j.method||T,formEncType:j.encType||O,flushSync:j.flushSync})}else await y(j.action||b,{defaultShouldRevalidate:j.defaultShouldRevalidate,preventScrollReset:j.preventScrollReset,formData:N,body:m,formMethod:j.method||T,formEncType:j.encType||O,replace:j.replace,state:j.state,fromRouteId:g,flushSync:j.flushSync,viewTransition:j.viewTransition})},[d,y,f,g])}function Ov(c,{relative:f}={}){let{basename:g}=J.useContext(Bn),d=J.useContext(nr);_t(d,"useFormAction must be used inside a RouteContext");let[y]=d.matches.slice(-1),x={...cl(c||".",{relative:f})},j=rr();if(c==null){x.search=j.search;let b=new URLSearchParams(x.search),T=b.getAll("index");if(T.some(N=>N==="")){b.delete("index"),T.filter(m=>m).forEach(m=>b.append("index",m));let N=b.toString();x.search=N?`?${N}`:""}}return(!c||c===".")&&y.route.index&&(x.search=x.search?x.search.replace(/^\?/,"?index&"):"?index"),g!=="/"&&(x.pathname=x.pathname==="/"?g:er([g,x.pathname])),oi(x)}function Rv(c,{relative:f}={}){let g=J.useContext(Jg);_t(g!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:d}=om("useViewTransitionState"),y=cl(c,{relative:f});if(!g.isTransitioning)return!1;let x=Wr(g.currentLocation.pathname,d)||g.currentLocation.pathname,j=Wr(g.nextLocation.pathname,d)||g.nextLocation.pathname;return nu(y.pathname,j)!=null||nu(y.pathname,x)!=null}const Dv={zh:"咩都有艺术小组",en:"Omni-here Art Group"},Nv={zh:"一个流动于粤港澳大湾区的艺术小组",en:"A collective moving across the Greater Bay Area"},Hv={index:{zh:"索引",en:"Index"},about:{zh:"关于",en:"About"},contact:{zh:"联系",en:"Contact"}},zv={zh:"© 咩都有艺术小组",en:"© Omni-here Art Group"},Bv={name:Dv,tagline:Nv,nav:Hv,footer:zv},Uv=`我们是「咩都有小组」（Omni-here Art Group），一个流动于粤港澳大湾区的艺术小组。我们的日常，是在珠三角一带的具体生活里，琢磨「社区」怎么自然而然地长出来，人们又是怎么在「一起玩」当中成为朋友的。

小组于 2023 年 12 月在广州组建，目前成员有何毅婷、刘婷欣、魏蓝和李润坚。我们关注文本视角、观念诱因，以及日常玩乐和劳作中的身体行为，探索时代变迁中社区／共同体的生成方式。
`,qv=`We are Omni-here Art Group, a collective moving through the Guangdong–Hong Kong–Macao Greater Bay Area. We explore how community takes shape organically in everyday life across the Pearl River Delta, and how people become friends through the simple act of playing together.

Formed in Guangzhou in December 2023, the group includes He Yiting, Liu Tingxin, Wei Lan and Li Runjian.
`,Gv={about_md:Uv,about_md_en:qv},Vv=`合作、驻地邀请或只是想打个招呼，欢迎来信。

[hello@omnihere.art](mailto:hello@omnihere.art)
`,Wv=`For collaborations, residency invitations, or just to say hello, write to us.

[hello@omnihere.art](mailto:hello@omnihere.art)
`,Yv={body_md:Vv,body_md_en:Wv},Iv=`---\r
title: "Creation Notes | Clatter-Clatter, a Butterfly Arrives!"\r
date: "2026-09-28"\r
categories: "Notes"\r
tags: ""\r
thumb: "/assets/img/p4/01.jpg"\r
lang: en\r
slug: "butterfly-sign"\r
order: 4\r
excerpt: "Co-creating a sign for the butterfly garden at the Guangzhou Zoo with Nature Folding."\r
---\r
\r
We are Omni-here Art Group, a collective moving through the Guangdong–Hong Kong–Macao Greater Bay Area. In our daily practice, we explore how "community" takes shape organically in the concrete realities of life across the Pearl River Delta, and how people become friends through the simple act of "playing together."\r
\r
![](/assets/img/p4/01.jpg)\r
On 19 September, a weekend turned into a one-day break by the swap of holidays, Omni-here Art Group and Nature Folding together organised a habitat-creation art workshop at the Guangzhou Zoo. And it all begins very, very long ago…\r
\r
![](/assets/img/p4/02.png)\r
The butterfly garden's new sign\r
\r
![](/assets/img/p4/03.png)\r
Long, long ago, when butterflies outnumbered humans, a large part of this world was a garden for butterflies. Back then, Omni-here Art Group and Nature Folding shared the same ancestor. Then I'll skip over ten thousand years of plot and go straight to the new developments of the story:\r
\r
![](/assets/img/p4/04.png)\r
This summer, by chance, we met our ancient relative Nature Folding, and learned that they recently had a project — at the Guangzhou Zoo, planting grass for native butterflies to live in and flowers for them to eat.\r
\r
![](/assets/img/p4/05.png)\r
Since ancient times, humans have farmed land to feed humans; this is only natural. But now, to fill our bellies, a famine for the non-human sweeps the globe: dolphins compete with us for pan-fried small fish, brown bears compete with us for salmon sashimi, forests compete with us for Wuchang rice, weasels still compete with us for chickens, and seagulls compete with us for French fries.\r
\r
![](/assets/img/p4/06.png)\r
In the heart of Guangzhou, where land is worth its weight in gold, there is a plot of ground given over to butterflies.\r
\r
![](/assets/img/p4/07.png)\r
My never-practised farming genes began to stir: it's a garden! It's land! What can we do?\r
\r
![](/assets/img/p4/08.png)\r
When I first met Jia Ci, founder of Nature Folding, he said they were recently preparing to make some signs for the garden. Hearing that, I thought — what a coincidence. When it comes to us broke artists, especially those with an art-school background, from childhood we made countless handwritten newspapers, blackboard newspapers and posters; on the matter of making signs, we would absolutely never concede! Making signs is our foundation, life's original positive feedback. After years of fighting in this arena, I've learned only one thing: a sign is made to be seen.\r
\r
![](/assets/img/p4/09.png)\r
This is also closely tied to what I consider the most effective field for art to intervene in ecology, and one of the problems art can best help solve:\r
\r
![](/assets/img/p4/10.png)\r
At first hearing this is a big problem, involving in-situ habitat, community building, the spread of action… But falling back into a small butterfly garden, the problem can also become very small. We only need to solve: how can this "sign" be seen by more people; how can it be attractive enough that people are willing to come see it.\r
\r
![](/assets/img/p4/11.png)\r
After visiting the butterfly garden on site, we found that, rather than exquisite hardcore science boards, what the butterfly garden most needs is to be "eye-catching"! The existing butterfly garden hides inside the Guangzhou Zoo's nature-reserve zone; everything is a mass of green, easily overlooked as ordinary landscaping.\r
\r
![](/assets/img/p4/12.png)\r
The not-so-conspicuous butterfly garden\r
\r
![](/assets/img/p4/13.png)\r
First, we had to let passers-by know there are butterflies here. So, after some discussion with Nature Folding, we decided: let's invite everyone to co-create a sign for the butterfly garden!\r
\r
![](/assets/img/p4/14.png)\r
For the sign soon to be born in the ecological garden, we intended to design with ecological priority in mind — being pretty comes second here.\r
\r
![](/assets/img/p4/15.png)\r
Initial scheme drawn by ©️Tingxin\r
\r
![](/assets/img/p4/16.png)\r
Model scuffed by Nature Folding ©️Naive and Melancholy Pigeon\r
\r
![](/assets/img/p4/17.png)\r
In the early stage of design I was very torn. As a member of the butterfly garden, I hoped this sign would belong not only to humans but also be usable by butterflies. At first I considered the more common "Butterfly Puddling Station" form. It can let some butterflies rest and eat, and helps visitors more easily spot butterflies, aiding education.\r
\r
![](/assets/img/p4/18.png)\r
One common type of butterfly puddling station (image source: @homeandgarden)\r
\r
![](/assets/img/p4/19.png)\r
But on second thought, the puddling station's proper context is actually a more "conventional" man-made garden that hasn't considered insects, into which one adds some spots that help butterflies survive. But the butterfly garden is itself made for butterflies — everywhere there is grass butterflies can live in, nectar they can eat, water they can sip. To specially build a station that needs human maintenance is a bit redundant.\r
\r
![](/assets/img/p4/20.png)\r
As for the sign's material, we planned to use mainly ceramic mosaic. Mosaic tiles are a household and roadside staple in the damp regions of Guangdong and Guangxi — both beautiful and practical, and full of local flavour.\r
\r
![](/assets/img/p4/21.png)\r
A Guangdong provincial staple\r
\r
![](/assets/img/p4/22.png)\r
Mosaic also often appears in Omni-here Art Group's past creations; during our residency in Zuotan Village in Shunde we "planted" various playful mosaics in the village, and held a fun mosaic workshop in Shatou Village. Though not a match for professional mosaic artisans, we're something of half-veterans!\r
\r
![](/assets/img/p4/23.png)\r
Omni-here Art Group's small creation in Zuotan Village, Shunde\r
\r
![](/assets/img/p4/24.png)\r
Omni-here Art Group playing with mosaics with everyone in Shatou Village, Shunde\r
\r
![](/assets/img/p4/25.png)\r
Ceramic mosaic, as a material, is also quite eco-friendly in the world of display boards. Not only is it durable and moisture-proof, its main components are inorganic compounds such as silicates; its chemical properties are very stable and it has almost no impact on air, water or soil.\r
\r
![](/assets/img/p4/26.png)\r
Omni-here Art Group shopping at a mosaic factory in Foshan\r
\r
![](/assets/img/p4/27.png)\r
But having chosen the eco-friendly mosaic, a new problem followed: ceramic mosaic is unusually heavy — how to stand it up in a garden with no building facade? What material for the backing could let it survive in a rainy, damp garden? What creative process could ensure the public takes part happily, rather than all of us turning into construction workers?\r
\r
![](/assets/img/p4/28.png)\r
A golden-quote moment from Jia Ci\r
\r
![](/assets/img/p4/29.png)\r
After all these considerations, though we very much wanted to use wood, to let this sign one day return to dust, dust to earth — in extremely hot, humid Guangzhou, even waterproof-treated wood struggles to survive in a garden. We finally chose to partly embrace modern technology, using acrylic as the base board, turning it into a "long-termist" sign.\r
\r
![](/assets/img/p4/30.png)\r
After round after round of brainstorming and wrangling over all the issues above, three butterfly signs finally entered the final contest: the "Box Butterfly", which cannot fly but is accompanied by flowers; the "Chair Butterfly", with old-Guangdong flavour, movable at will; and the "Cage Butterfly", stuffed with all sorts of small things and insects.\r
\r
![](/assets/img/p4/31.png)\r
Three sign schemes ©️lolo — the winner is revealed at the end of the article~\r
\r
![](/assets/img/p4/32.png)\r
"Dawdling" for a few months, the day of making butterflies finally drew near. For this event we chose a participatory workshop, hoping the butterfly garden would not only be eye-catching in appearance but be seen in another form too — making more people realise: these butterflies can be related to me, there are butterflies around me too, and so they are often remembered.\r
\r
![](/assets/img/p4/33.png)\r
So for the event's key visual we chose a butterfly you can easily spot beside the planters on an ordinary street — also a representative of the first batch of butterfly-garden residents: the common Mormon (Papilio polytes). I wonder if anyone has already spotted the little design on this butterfly ↓ :)\r
\r
![](/assets/img/p4/34.png)\r
A "mosaic" common Mormon blending host plant and nectar plant ©️lolo\r
\r
![](/assets/img/p4/35.png)\r
Event recruitment poster! ©️eating\r
\r
![](/assets/img/p4/36.png)\r
On the day of the event, everyone arrived early at the zoo gate and followed the zoo's teacher Sunfish to the science building. Indoors, ready to show their skills!\r
\r
![](/assets/img/p4/37.png)\r
Tingxin introduces the mosaic collage method\r
\r
![](/assets/img/p4/38.png)\r
We invited the adults to co-create the more difficult large sign and lettered signboard, while the children each received a special little butterfly and let their imagination run free — every butterfly was the embodiment of each person's unique creativity!\r
\r
![](/assets/img/p4/39.png)\r
Making the large sign\r
\r
![](/assets/img/p4/40.png)\r
These pretty little butterflies — which one do you pick?\r
\r
![](/assets/img/p4/41.png)\r
Once the beautiful butterflies made together were freshly out, everyone went to visit the butterfly garden, got to know the insects and plants there, and had a live butterfly "trial stay"~\r
\r
![](/assets/img/p4/42.jpg)\r
The beautiful large butterfly sign\r
\r
![](/assets/img/p4/43.png)\r
Sunlight through butterfly wings\r
\r
![](/assets/img/p4/44.jpg)\r
The butterflies hanging on the "branches"\r
\r
![](/assets/img/p4/45.jpg)\r
At the very end, after final reinforcement, the sign officially moved into the butterfly garden! Yes — the one that became Butterfly Garden Sign No. 1 is the "Box Butterfly"!\r
\r
![](/assets/img/p4/46.jpg)\r
The Box Butterfly is finally born!\r
\r
And so Omni-here Art Group × Nature Folding's first ecological art workshop came off successfully. Where will the next event be? Will there be new butterfly signs? Let's wait and see…\r
\r
Author | lolo\r
\r
Member of Omni-here Art Group\r
\r
A monkey longing to return to nature, lately getting to know butterflies slowly\r
\r
Art collective | Omni-here Art Group\r
\r
Omni-here Art Group was formed in Guangzhou in 2023. It is an independent art collective of members from different professional backgrounds, from visual art, dance choreography, art history and human geography. Centred on the Greater Bay Area and radiating outward, the group seeks, in the concrete life of a local perspective, to explore how community takes shape amid southern China's changing times, and how individual worldviews meet and collide in everyday labour and collective entertainment, narrating these through contemporary performance, visual communication, video/installation and text.\r
\r
In its creative process, the group attends to the simultaneous generation of relationships and works, hoping through shared living, long-term observation, bodily practice and collaboration across media to respond to concrete people, places and real situations.\r
\r
Partner | Nature Folding\r
\r
Nature Folding is a team long devoted to urban biodiversity, climate change and nature education. With a focus on butterflies and fireflies, they have accumulated professional knowledge and practical experience, forming a distinctive set of working methods; with "public participation" as the core method, they systematically carry out ecological surveys, science education and conservation work based on urban biodiversity.\r
`,Zv=`---\r
title: "创作手记｜拼哩啪啦，有蝶到！"\r
date: "2026-09-28"\r
categories: "创作手记"\r
tags: ""\r
thumb: "/assets/img/p4/01.jpg"\r
lang: zh\r
slug: "butterfly-sign"\r
order: 4\r
excerpt: "我们是 「咩都有小组」(Omni-here Art Group) ，一个流动于粤港澳大湾区的艺术小组。我们的日常，是在珠…"\r
---\r
\r
我们是 「咩都有小组」(Omni-here Art Group) ，一个流动于粤港澳大湾区的艺术小组。我们的日常，是在珠三角一带的具体生活中，琢磨“社区”怎么自然而然地长出来，人们又是怎么在“一起玩”中做朋友的。\r
\r
![](/assets/img/p4/01.jpg)\r
9月19日，一个因调休而变成单休的周末，咩都有小组和自然折叠一起在广州动物园组织了一场生境营造艺术工作坊，而一切，要从很久很久以前说起……\r
\r
![](/assets/img/p4/02.png)\r
蝴蝶花园的新门牌\r
\r
![](/assets/img/p4/03.png)\r
很久很久以前，在蝴蝶比人类还多的时候，这个世界的很大一部分，都是蝴蝶的花园。那时候，咩都有小组和自然折叠共享着同一个祖先，然后我省略了上万年的剧情，直接和大家讲故事的新进展：\r
\r
![](/assets/img/p4/04.png)\r
在今年夏天，一次偶然的机会，我们认识了我们的远古亲戚自然折叠，了解到了他们最近有一个项目——在广州动物园给本土蝴蝶种草住，种花吃。\r
\r
![](/assets/img/p4/05.png)\r
自古以来，人种地给人吃，天经地义。但是现在，为了喂饱我们的肚子，非人的饥荒横扫全球，海豚在和我们抢香煎杂鱼、棕熊在和我们抢三文鱼刺身、树林在和我们抢五常大米、黄鼠狼还在和我们抢鸡，海鸥在和我们抢薯条。\r
\r
![](/assets/img/p4/06.png)\r
在广州寸土寸金的市中心，却有这么一块地，让给了蝴蝶。\r
\r
![](/assets/img/p4/07.png)\r
我并未能实践的农耕基因开始悸动，是花园呀！是地呀！我们可以做些什么？\r
\r
![](/assets/img/p4/08.png)\r
第一次碰见自然折叠创始人嘉辞的时候，他说他们最近正在准备给花园做些牌子。我一听这不是巧了，要说我们这些破搞艺术的，尤其是美术出身，从小到大无数的手抄报黑板报海报，唯独在搞牌子这种事上，绝对不会拱手相让！做牌子是我们的立身之本，是生命原初的正向反馈，在这条赛道厮杀多年，我只学会了一件事：牌子，是做给人看的。\r
\r
![](/assets/img/p4/09.png)\r
这也与我认为艺术介入生态最有效的领域，也是艺术最能帮忙解决的问题之一密切相关：\r
\r
![](/assets/img/p4/10.png)\r
这乍一听是一个很大的问题，涉及到在地生境、社区营造、行动的传播……但落回到小小的蝴蝶花园里，这个问题也可以变得很小。我们只需要解决：这个“牌子”怎么能够让更多人看到；怎么足够吸引，让人愿意来看。\r
\r
![](/assets/img/p4/11.png)\r
在实地参观过蝴蝶花园后，我们发现，比起精致硬核的科普展板，蝴蝶花园更需要的是“吸睛”！现有的蝴蝶花园隐藏在广州动物园的自然保护小区内，大家都是绿绿的一片，很容易就被当作是普通绿化忽略掉。\r
\r
![](/assets/img/p4/12.png)\r
并不显眼的蝴蝶花园\r
\r
![](/assets/img/p4/13.png)\r
首先，我们得让路过的大家知道这里有蝴蝶。于是在和自然折叠商讨了一番后，我们决定：邀请大家共创，给蝴蝶花园做个门牌吧！\r
\r
![](/assets/img/p4/14.png)\r
即将诞生在生态花园的门牌，我们打算抱着生态优先的想法去设计它，好看在这里是第二位的。\r
\r
![](/assets/img/p4/15.png)\r
最初©️婷欣 绘制的方案\r
\r
![](/assets/img/p4/16.png)\r
自然折叠©️天真和伤感的小鸽 师傅搓的模型\r
\r
![](/assets/img/p4/17.png)\r
设计初期时候我十分纠结，作为蝴蝶花园的一员，我希望这个门牌不止属于人类，也可以被蝴蝶使用。开始，我有考虑市面上比较常见的“蝴蝶饮水站”（Butterfly Puddling Station）的形式。可以让一些蝴蝶休息吃饭、也可以让来参观的人们更容易发现蝴蝶，有助科普。\r
\r
![](/assets/img/p4/18.png)\r
常见的蝴蝶饮水站款式之一（图片来源：@homeandgarden）\r
\r
![](/assets/img/p4/19.png)\r
但是转念一想，蝴蝶饮水站的适用场景其实是更“常规”、并没有考虑昆虫的人造花园，在其中增加一些有助于蝴蝶生存的点位。而蝴蝶花园本身就是为蝴蝶打造的，到处都是蝴蝶可以住的草、吃的蜜、吸的水，专门再打造一个需要人工维护的饮水站，有点多此一举。\r
\r
![](/assets/img/p4/20.png)\r
而在制作牌子的材料上，我们计划主要使用陶瓷马赛克做创作。马赛克瓷砖，可谓两广潮湿之地家中路边处处可见的生活好物，既美观又实用，还很有本土风味。\r
\r
![](/assets/img/p4/21.png)\r
广东省省地\r
\r
![](/assets/img/p4/22.png)\r
马赛克的身影，也经常出现在咩都有小组过往的创作之中，我们也曾在顺德的左滩村驻地的过程中，在村里“种”下各种好玩的马赛克；在沙头村举办好玩的马赛克工作坊。虽然比不上专业的马赛克师傅，但也算是半个老手了！\r
\r
![](/assets/img/p4/23.png)\r
咩都有小组在顺德左滩村的小创作\r
\r
![](/assets/img/p4/24.png)\r
咩都有小组在顺德沙头村带大家玩马赛克\r
\r
![](/assets/img/p4/25.png)\r
陶瓷马赛克作为材料本身，在展板届也是相当生态友好的存在。不仅十分耐用、防潮，主要成分还是硅酸盐等无机化合物，化学性质十分稳定，对环境空气、水源，土壤几乎都没有影响。\r
\r
![](/assets/img/p4/26.png)\r
咩都有小组在佛山马赛克工厂采购中\r
\r
![](/assets/img/p4/27.png)\r
但是选择了环境友好的马赛克，新的问题也随之而来：陶瓷马赛克重量非凡，如何在没有建筑外立面的花园里把它立起来？什么样的材质的背板才可以使它在多雨阴湿的花园中撑下去？什么样的创作流程才能保证公众能快乐愉快的参与，而不是和我们一起变身建筑工人？\r
\r
![](/assets/img/p4/28.png)\r
嘉辞金句时刻\r
\r
![](/assets/img/p4/29.png)\r
在种种考虑过后，虽然很想使用木板，让这块门牌有朝一日能尘归尘，土归土。但在极端湿热的广州，哪怕是做过防水处理的木头在花园里也很难存活，我们最后选择部分拥抱现代科技，使用亚克力作为底板，让它变成一块“长期主义”门牌。\r
\r
![](/assets/img/p4/30.png)\r
在一轮又一轮的脑暴，在上述种种问题的纠结之后，最终有三款蝴蝶门牌进入了优胜者的角逐，他们分别是：不会飞舞也有花相伴的“箱子蝶”； 老广风味、随搬随走的“椅子蝶”和塞满各种小东西和昆虫的“笼子蝶”。\r
\r
![](/assets/img/p4/31.png)\r
三个门牌方案©️lolo，胜负文末自见分晓～\r
\r
![](/assets/img/p4/32.png)\r
“磨磨蹭蹭”了几个月，终于快到制作蝴蝶的日子。这次活动，我们选择参与式的工作坊，也是希望蝴蝶花园此后不仅能在外貌上亮眼，还能以另一种形式被看见——让更多人意识到：这些蝴蝶可以与我相关，身边也有一些蝴蝶，因此能常被挂念。\r
\r
![](/assets/img/p4/33.png)\r
所以活动的主视觉，我们选择了日常走在马路街道花箱旁就能轻易发现的蝴蝶；也是首批蝴蝶花园住户的代表——玉带凤蝶（Papilio polytes）。不知道有没有人已经发现了这只蝴蝶身上的小巧思↓：）\r
\r
![](/assets/img/p4/34.png)\r
融合了宿主植物和蜜源植物的“马赛克”玉带凤蝶©️lolo\r
\r
![](/assets/img/p4/35.png)\r
活动招募海报！©️eating\r
\r
![](/assets/img/p4/36.png)\r
活动当天，大家都早早到达了动物园门口，跟随着动物园的翻车鱼老师到达科教楼。在室内准备大展身手！\r
\r
![](/assets/img/p4/37.png)\r
婷欣向大家介绍马赛克的拼贴方式\r
\r
![](/assets/img/p4/38.png)\r
我们邀请大朋友们一起创作难度更高的大门牌和文字招牌，小朋友们则领取一只专属的小蝴蝶，自由发挥，每只蝴蝶都是大家独一无二创意的化身！\r
\r
![](/assets/img/p4/39.png)\r
大门牌制作中\r
\r
![](/assets/img/p4/40.png)\r
这些漂亮小蝴蝶，你pick哪只？\r
\r
![](/assets/img/p4/41.png)\r
在一起制作的漂亮蝴蝶都新鲜出炉后，大家便一起前往参观蝴蝶花园，认识花园里的昆虫植物，还来了一场蝴蝶现场试住～\r
\r
![](/assets/img/p4/42.jpg)\r
漂亮的蝴蝶大门牌\r
\r
![](/assets/img/p4/43.png)\r
阳光穿过蝶翼\r
\r
![](/assets/img/p4/44.jpg)\r
挂在“枝头”的蝴蝶们\r
\r
![](/assets/img/p4/45.jpg)\r
最后的最后，我们对门牌进行完最后的加固处理，门牌终于正式入住蝴蝶花园！没错，最后成为蝴蝶花园一号门牌的是“箱子蝶”！\r
\r
![](/assets/img/p4/46.jpg)\r
箱子蝶终于出生！\r
\r
咩都有小组x自然折叠的第一次生态艺术工作坊就这样大功告成，下一次的活动会在哪里呢？还会有新的蝴蝶门牌吗？让我们拭目以待……\r
\r
本文作者｜lolo\r
\r
咩都有小组成员\r
\r
渴望回归自然的吗喽，最近有在缓慢认识蝴蝶\r
\r
艺术团体｜咩都有小组\r
\r
咩都有小组（Omni-here Art Group）2023年于广州组建起，是一个由不同专业背景成员组成的独立艺术团体，成员来自视觉艺术、舞蹈编导、美术史、人文地理等领域。小组日常关注以大湾区为圆心，研究辐射周边地区，试图在一种地方视角的具体生活中探索中国南方时代变迁中社区/共同体（community） 的生成方式以及日常劳作与集体娱乐行为中个人世界观的相遇及碰撞，并用当代表演、视觉传达、影像/装置和文本写作的方式进行叙述。\r
\r
在创作过程中，小组关注关系和作品的同步生成，希望通过共同生活、长期观察、身体实践和不同媒介之间的合作来回应具体的人、地方和现实处境。\r
\r
合作伙伴｜自然折叠\r
\r
自然折叠是长期关注城市生物多样性、气候变化与自然教育的团队。以蝴蝶和萤火虫为重点，积累专业知识与实践经验，形成一套特色的工作手法；同时以“公众参与”为核心方法，系统开展基于城市生物多样性的生态调查、科普教育与保护工作。\r
`,Kv=`---\r
title: "Field Review | We Once Traded Heartbeats in the Same Drumbeat."\r
date: "2025-08-29"\r
categories: "Field Notes"\r
tags: ""\r
thumb: "/assets/img/p5/01.jpg"\r
lang: en\r
slug: "drum-circle"\r
order: 5\r
excerpt: "A drum circle at Jinshan Botanical Park: how rhythm generates community."\r
---\r
\r
Sound\r
\r
Trace\r
\r
GDRUM\r
\r
CLUB\r
\r
![](/assets/img/p5/01.jpg)\r
&lt; Prologue &gt;\r
\r
When the Manding drumbeat collides with a choreographer's body,\r
\r
when the observer steps into the core of a soundscape —\r
\r
an ordinary Saturday at Jinshan Botanical Park,\r
\r
![](/assets/img/p5/02.jpg)\r
through an improvised encounter, becomes a field for measuring "collective joy." We record the clamour, and also ask after its echo.\r
\r
2025\r
\r
08.29\r
\r
﹀\r
\r
![](/assets/img/p5/03.jpg)\r
﹀\r
\r
﹀\r
\r
PART.01\r
\r
Scene: How rhythm generates community\r
\r
![](/assets/img/p5/04.jpg)\r
↙\r
\r
SUMMER\r
\r
At ten in the morning on 23 August, at the smart-agriculture pocket park of Jinshan Botanical Park. The banyan's sparse shadows had not yet fully gathered, and more than thirty people were already seated in a circle.\r
\r
This was not a performance in the traditional sense, but an everyday practice of the Hailing Chronicle sub-project "Gongguoda": weaving place with sound, activating community with drums.\r
\r
![](/assets/img/p5/05.jpg)\r
As its philosophy advocates: "Music is the harmony of notes, but our sounding-out is to reach a better state of life."\r
\r
The drum circle scene\r
\r
Gongguoda's drummer Fang Yixiu led everyone from the basic rhythm of the Manding piece "yankadi" — not merely learning a beat, but turning the park into a temporary "sound island," a community breathing with a shared rhythm.\r
\r
Omni-here Art Group's dancer — Runjian, from a choreography background — was the first to respond, opening a gap in the rhythm with a solo dance and quietly igniting the energy of the drum circle.\r
\r
![](/assets/img/p5/06.jpg)\r
Dance &amp; music, live\r
\r
Triple improvisation in the park\r
\r
Omni-here Art Group member — Runjian, from a choreography background, solo\r
\r
Then the turning point came:\r
\r
![](/assets/img/p5/07.jpg)\r
Omni-here members began to lead the audience into the centre of the circle.\r
\r
There was no longer a boundary between "performer" and "viewer" — only drumbeats, dancing, laughter and the occasional babble of a toddler wandering in, all sounds woven into a temporary yet solid acoustic network.\r
\r
Omni-here Art Group member Tingxin inviting the audience to play together\r
\r
A child jumping on the drumbeats\r
\r
![](/assets/img/p5/08.jpg)\r
As member Yiting observed:\r
\r
"Everyone around the circle, drumming together, helping each other, kids laughing nearby… these sounds intertwine, making the atmosphere livelier and more infectious."\r
\r
Audience clapping the rhythm together at the drum circle\r
\r
PART.02\r
\r
![](/assets/img/p5/09.jpg)\r
Talk: Sound enters the body, dance steps become text\r
\r
↙\r
\r
SUMMER\r
\r
As the clamour briefly subsided, we held a short talk with Omni-here Art Group, seeking an academic anchor for this bodily carnival.\r
\r
![](/assets/img/p5/10.jpg)\r
This encounter at the Jinshan Park drum circle was, for the Hailing Chronicle, a unique "field experience." We specially invited Omni-here Art Group to share feelings of several moments from the dual perspectives of "dance choreography" and "visual art."\r
\r
Omni-here Art Group &amp; Hailing Chronicle\r
\r
Question 1: On "the perception of sound."\r
\r
In the park's drum-circle environment, how did you "listen"? Did you hear a clear rhythm, or feel a more holistic sound atmosphere? How did this way of "listening" affect your body's response?\r
\r
![](/assets/img/p5/11.jpg)\r
Swipe to read the talk\r
\r
Tingxin: The body's response happened naturally according to the drumbeats and atmosphere on site. At first, when everyone was focused on practising the drumming, though there was rhythm, the body's response wasn't strong. When Runjian danced alone, the atmosphere lifted. Everyone watched Runjian drumming and smiling, feeling this slightly unexpected yet quite smooth improvisational collaboration. We then joined the dance with more people; at one point a child broke into the crowd wanting to dance too, and people began to interact with them. During it we saw the drummers exchange glances with us, and we responded by dancing closer to everyone. The body's response is a way of communicating with everyone, a mutual feedback.\r
\r
Runjian: In the park's live setting, sound was bound to my heart the whole time. The Manding drum's rhythm became my heartbeat. Besides the drum, the conversation between people, a child's fleeting laughter, and the distant cry of an ice-cream seller all formed one picture together; each other's sounds brought us closer.\r
\r
Wei Lan: As the drum sounds gradually converged and the rhythm became clearer, everyone began to join the interaction of sound and body with ease. I could feel this was unlike listening to a melody with an act of discrimination — the drumbeat can bring a more direct, passive tremor; the sound frequency produced by the African drum's vibration directly brings the body an impulse to move.\r
\r
![](/assets/img/p5/12.jpg)\r
Yiting: At first I noticed the drum's rhythm; at that point everyone was still practising and the sound was a bit scattered, so I rather wanted to hear what rhythm everyone was playing. As it gradually entered a unified rhythm, my attention slowly shifted from the rhythm to the overall atmosphere. The body first responded to the accents in the rhythm and moved naturally. At the same time I saw everyone in the open space forming a circle, drumming together, helping each other, with kids laughing nearby; these sounds intertwined, making the atmosphere livelier and more infectious.\r
\r
Question 2: On "the dialogue of the body."\r
\r
We observed that you moved quickly from "observing" to "dancing together." Could you share how you chose the timing, and with what body language you entered into dialogue with our (Gongguoda) drumbeats? Was this a conscious strategy, or a bodily instinct?\r
\r
Swipe to read the talk\r
\r
![](/assets/img/p5/13.jpg)\r
Runjian: For a dancer, not dancing in such an environment would be something to regret. With everyone seated around the park, drum sounds at the same frequency converging from all directions toward the central space, putting the body into it at such a moment would surely let one perceive these energies. In the process, drummers would sometimes miss a beat or have their own improvised ideas; everyone seemed to treat enthusiasm as firewood, continually giving the energy needed for burning to those of us dancing in the middle. We also kept responding with different bodily rhythms and language, moving together into a very tolerant feeling.\r
\r
Yiting: For me, the rhythm itself is full of joy and infectiousness. So from the very start my body was unconsciously carried along. I followed the feel of the rhythm, using sound and limbs to match it. And I could clearly feel everyone was very engaged; this collective atmosphere was very comfortable, and naturally made one want to join. Led by Runjian, we danced together with everyone in the drum circle.\r
\r
Tingxin: Consistent with my answer to question 1, though for me it's something like a method — I'm an introvert, dancing will never become my instinct for life, it depends on the environment and atmosphere.\r
\r
Wei Lan: When I couldn't suppress the desire for this rhythm, I made up my mind to find the right moment to join. This process came along with Runjian's guiding prompts, feeling the emotional ups and downs of everyone making sound on site. For me there was no pre-set strategy on site; my bodily action was a pure "playing it by ear," an immediate reaction. The drumbeat itself has a kind of incitement for the body.\r
\r
![](/assets/img/p5/14.jpg)\r
Question 3: On "the boundaries of the field."\r
\r
Your previous residency fieldwork was in a village in Shunde. Was this improvised interaction at the Yangjiang park drum circle also, for you, a "micro, mobile field practice happening between bodies"?\r
\r
What do you think such a brief encounter can capture that goes beyond a fixed residency?\r
\r
Swipe to read the talk\r
\r
![](/assets/img/p5/15.jpg)\r
Wei Lan: This time we came to Yangjiang for only three short days, quickly moving to such an unfamiliar place, feeling a different climate, different eating habits and a different way of life; every mode of perception became especially acute. In this park gathering action with the Hailing Chronicle, we continued the group's "playing together" method to Yangjiang. Meeting the Manding African drum for the first time, everyone quickly built a temporary/fluid entertainment community with rhythm as its boundary.\r
\r
Runjian: I think in the field, unfamiliar friendship is very important communication. Rather than deep contact and familiarity in one place over a long time, a brief, immediate encounter — and within a positive kind of play — letting one offer some interaction and blessing to a stranger met for the first time is very fortunate. Since even the next meeting depends on fate, we treasure the present moment. This improvised local flavour also lets us perceive more of the in-situ entertainment spirit.\r
\r
Tingxin: Sort of. I felt a kind of tacit understanding and intuition beyond plans.\r
\r
Yiting: This park drum-circle experience felt more like a brief, fluid field. The body could directly enter the rhythm and atmosphere, responding to the scene with movement. What this interaction made me feel was not just the place itself, but the connections between people and the temporarily formed community atmosphere.\r
\r
![](/assets/img/p5/16.jpg)\r
Question 4: On "future intertextuality."\r
\r
Will this experience of sound and body feed back into your future creation or research?\r
\r
Swipe to read the talk\r
\r
Yiting: This experience of sound and body was rare. Previous workshops also had bodily parts, but lacked direct interaction with music. This time the live exchange with musician friends brought a very different feeling, perhaps inspiring our later practice.\r
\r
![](/assets/img/p5/17.jpg)\r
Wei Lan: This exchange with the Hailing Chronicle let us unexpectedly play in a band in Yangjiang, and made us realise there is still much room for trying in the sound part of the group's work and bodily practice. Inspired by this experience, we may put our previously shelved sound-experiment plan back on the agenda in the future.\r
\r
Tingxin: Yes, it will. Though we often joke that our group has "everything" (mieh dou you) — just missing someone who plays music — this time we truly felt the beauty of combining with sound; everything happened naturally.\r
\r
Runjian: Of course. Being able to create some intersection with people is always an important action. This experience gave me more gains in the space of gathering, a path toward more natural forms; it seems everyone can co-build some body-driven entertainment to respond to some living public places — parks, islands, woods and so on.\r
\r
Omni-here Art Group was formed in Guangzhou in December 2023 as a residency working group; current members include Li Runjian from a dance-choreography background and Wei Lan, He Yiting and Liu Tingxin from visual-art backgrounds. The group currently lives and works fluidly across the Greater Bay Area, centred on Foshan's Shunde and radiating outward, seeking in the concrete life of a local perspective to explore how community takes shape amid southern China's changing times, and the ways individual relationships are formed in collective entertainment.\r
\r
![](/assets/img/p5/18.jpg)\r
Through collective living and co-creation, Omni-here members re-examine their surroundings in the interdisciplinary exploration of visual art and dance choreography, taking the historical changes of southern Chinese entertainment as a thread, and "playing together" and observation of bodily participation as residency methods, trying to build self-based social networks in unfamiliar places. The group carries out oral-history collection and case-study work in communities, and through initiating public activities and process-based curating, expounds research and action in a place from a "we" perspective, thus conducting a stylised micro-ethnographic practice.\r
\r
About Omni-here Art Group\r
\r
Omni-here Art Group members (from left): Liu Tingxin, Wei Lan, Li Runjian, He Yiting\r
\r
PART.03\r
\r
![](/assets/img/p5/19.jpg)\r
Setting the tone: when laughter becomes the most moving instrument\r
\r
↙\r
\r
SUMMER\r
\r
In the end, all theory returns to a pure joy. As Runjian said, this is a "body-driven entertainment," responding to the essence of living public places — parks, islands, woods.\r
\r
![](/assets/img/p5/20.jpg)\r
﹀\r
\r
﹀\r
\r
﹀\r
\r
When the drum circle becomes a field\r
\r
![](/assets/img/p5/21.jpg)\r
Park improvisation, live\r
\r
From this park improvisation Omni-here Art Group also captured new threads: Wei Lan considered restarting the sound-experiment plan; Yiting treasured the rare experience of direct interaction with music; Tingxin experienced "the beauty of combining with sound"; Runjian pondered how to co-build public space through entertainment.\r
\r
For the Hailing Chronicle, this interaction is a footnote to its long-term practice: continuously cultivating an ecological network that weaves place with soundscape and expands friendship through the body. Every drum circle is not a repetition, but an archive of the body temperature of local spirit.\r
\r
Finally, special thanks to the smart-agriculture pocket park of Jinshan Botanical Park for providing the green stage, and to Feng Wenqi, member of Jieli Studio, for planning this event.\r
\r
![](/assets/img/p5/22.jpg)\r
Gongguoda drummer Fang Yixiu\r
\r
Group photo of friends at the drum circle\r
\r
🌿 Next drum circle preview:\r
\r
31 August (Sunday) 10:00–12:00, the usual spot at the smart-agriculture pocket park of Jinshan Botanical Park.\r
\r
Manding passion undimmed, waiting for you.\r
\r
| Editor Zhang Huimin\r
\r
The continuing urban beat — the weekly drum circle keeps growing.\r
\r
Public drum circle · participation notes:\r
\r
🌿 Smart-agriculture pocket park, Jinshan Botanical Park\r
▸ Time: every Saturday or Sunday (for the specific date of the week, see the account's post)\r
▸ Venue: the lawn of the pocket park (in light rain: the drum circle goes on under the banyan)\r
\r
🌾 Tinghai Gengtian Farm, Beiting Village, Hailing Island\r
▸ Special rule: only groups with advance booking\r
▸ Booking: 📞 call 18826253901 (Teacher Zhang) / 📮 message the account: "farm + number of people + contact"\r
\r
Bring your curiosity — you are the next rhythm co-creator!\r
\r
Click the card to follow us\r
\r
Hailing Story\r
\r
Email: hailingstory@163.com Contact: hailingstory@163.com\r
`,Xv=`---\r
title: "田野回顾 | 我们曾在同一个鼓点里，交换过心跳。"\r
date: "2025-08-29"\r
categories: "田野回顾"\r
tags: ""\r
thumb: "/assets/img/p5/01.jpg"\r
lang: zh\r
slug: "drum-circle"\r
order: 5\r
excerpt: "声·音…"\r
---\r
\r
声·音\r
\r
足·迹\r
\r
GDRUM\r
\r
CLUB\r
\r
![](/assets/img/p5/01.jpg)\r
&lt; 序 &gt;\r
\r
当曼丁鼓点撞上编舞者的身体，\r
\r
当观察者踏入声景的核心——\r
\r
金山植物公园的寻常周六，\r
\r
![](/assets/img/p5/02.jpg)\r
因一场即兴相遇，\r
变成了测量「集体欢愉」的温度场。\r
我们记录喧哗，也追问喧哗之后的余响。\r
\r
2025\r
\r
08.29\r
\r
PART.01\r
\r
![](/assets/img/p5/03.jpg)\r
现场：节奏如何生成共同体\r
\r
SUMMER\r
\r
8月23日上午十点，金山植物公园智慧农业小公园。榕树的疏影尚未完全收拢，三十余人已围圈而坐。\r
\r
这并非一场传统意义的演出，而是海陵纪事子项目“拱咕跶”以声音编织地方、以鼓聚活化社群的一次日常实践。\r
\r
![](/assets/img/p5/04.jpg)\r
正如其理念所倡导的：“音乐是音符的和声，而我们的发声，是为了抵达更美好的生活状态。”\r
\r
鼓聚现场\r
\r
拱咕跶的鼓者方亦秀带领大家从曼丁曲目「yankadi」的基础节奏入手——这不仅是学习节拍，更是将公园转化为一个临时的“声岛”，一个由共同节奏呼吸的共同体。\r
\r
咩都有小组的舞者——编舞背景的润坚率先回应，以独舞剖开节奏的缝隙，将鼓圈能量悄然引燃。\r
\r
![](/assets/img/p5/05.jpg)\r
舞蹈&amp;音乐 现场\r
\r
公园里的三重即兴\r
\r
咩都有小组成员——编舞背景的润坚独舞\r
\r
随后，转折点发生：\r
\r
![](/assets/img/p5/06.jpg)\r
咩都有成员开始引导现场观众步入圈心。\r
\r
不再有“表演者”与“观看者”的界限，只有鼓点、舞动、笑声与偶尔闯入学步儿童的咿呀，所有声响织成一张临时却坚固的声觉网络。\r
\r
咩都有小组成员婷欣邀请现场的观众一起玩\r
\r
踩着鼓点跳跃的小朋友\r
\r
![](/assets/img/p5/07.jpg)\r
正如成员毅婷所观察：\r
\r
“大家围着圈，一起打鼓、相互帮助，旁边小朋友在嬉笑…这些声音交织在一起，让氛围更热闹，也更有感染力。”\r
\r
鼓聚现场一起拍节奏的观众\r
\r
PART.02\r
\r
![](/assets/img/p5/08.jpg)\r
对谈：声音入身，舞步成文\r
\r
SUMMER\r
\r
喧哗稍歇，我们与咩都有小组展开简短对谈，为这场身体的狂欢寻找学术的锚点。\r
\r
此次金山公园鼓聚的相遇，于海陵纪事而言，是一次独特的“田野经验”。我们特邀咩都有小组，从其“舞蹈编导”与“视觉艺术”的双重视角，分享几个瞬间的感受。\r
\r
![](/assets/img/p5/09.jpg)\r
咩都有小组 &amp; 海陵纪事\r
\r
问题1：关于“声音的感知”。\r
\r
在公园的鼓圈环境中，你们是如何‘倾听’的？是听到了清晰的节奏，还是感受到了一种更整体的声音氛围？这种‘听’的方式，如何影响你们身体的反应？\r
\r
滑动阅览 对谈\r
\r
![](/assets/img/p5/10.jpg)\r
婷欣：身体的反应是根据现场的鼓点与氛围自然而然发生的，起初大家只是专注于打鼓练习状态的时候，虽然有节奏，但身体的反应并不强烈。润坚单独起舞的时候，氛围就起来了。大家看着润坚一边拍着鼓一边笑着，感受着这有些许意外、但又有些丝滑的即兴合作。随即我们和更多人一起加入舞蹈中，期间有小朋友闯入人群想要一起跳，大家开始与其互动。过程中看见打鼓的小伙伴与我们有眼神交流，我们也用舞蹈靠近大家以此回应。身体的反应是与大家交流的方式，是相互的反馈。\r
\r
润坚：声音在公园的现场中，一直与我的心脏绑定。曼丁鼓的节奏成为了我的心跳。现场除了鼓声，人与人之间的交谈，小孩一闪而过的欢笑，远处吆喝的卖冰棍声也在共同形成一个画面，彼此的声音让我们距离更近。\r
\r
魏蓝：当鼓声逐渐汇聚起来、节奏逐渐明晰，大家开始自如地加入进声音和身体的互动之中。我能体会到这种感受不同于对旋律带有分辨行为的聆听，鼓点节奏能够给人带来一种更为直接的被动性震颤，非洲鼓震动产生的声音频率直接给身体带来一种律动的冲动。\r
\r
毅婷：一开始注意到的是鼓的节奏声，当时大家还处在练习的状态，声音略显分散，所以会比较想听到大家在打的节奏是什么样的，随着逐渐进入统一的节奏，我的注意力也慢慢从节奏转向整体氛围。身体先对节奏里的重音产生反应，自然而然地动了起来。同时也看到大家在敞开的空间里围成一圈，一起打鼓、相互帮助，旁边还有小朋友在嬉笑，这些声音交织在一起，让氛围更热闹，也更有感染力。\r
\r
![](/assets/img/p5/11.jpg)\r
问题2：关于“身体的对话”。\r
\r
我们观察到你们很快地从‘观察’步入了‘共舞’。能否分享一下，你们是如何选择时机、以何种身体语言来与我们（拱咕跶）的鼓点进行对话的？这个过程是有意识的策略，还是身体的本能反应？\r
\r
滑动阅览 对谈\r
\r
润坚：对一个舞者来说，在这样的环境不舞动起来是会后悔的。大家在公园围坐，同频率的鼓声从各个方向朝着中间的空间集中，在这时把身体放入到其中，一定能够感知到这些能量。在过程中会有鼓友们打错一下节奏，或者有自己的即兴想法，大家都像是在把热情当作柴火，给在中间跳舞的我们不断给予燃烧需要的能源支持。我们也会不断用不同的身体节奏和语言去互相回应，一起去到一种很宽容的感受中去。\r
\r
![](/assets/img/p5/12.jpg)\r
毅婷：对我来说，节奏本身就充满欢乐和感染力。所以在刚开始的时候，身体就已经不自觉地被带动了。我跟着节奏的感受来，用声音，用肢体去配合节奏。而且能明显感觉到大家都很投入，这种群体氛围让人觉得很舒服，也让人自然想要加入其中。在润坚的引导下，我们和大家一起在鼓圈中舞动起来。\r
\r
婷欣：和问题1的回答是一致的，不过对我来说算是一种方法吧，我是一个i人，跳舞这辈子都不会成为我的本能，需要看环境和氛围。\r
\r
魏蓝：在抑制不住这种律动的欲望时，下定决心找到合适的契机加入。这个过程还伴随着润坚的引导提示，感受着在场制作声音的大家的情绪起伏。对我来说现场不存在一种预先设定好的策略，我的身体行动是一种纯粹的“见机行事”，即时反应。鼓点本身对身体具备一种煽动性。\r
\r
问题3：关于“田野的边界”。\r
\r
![](/assets/img/p5/13.jpg)\r
你们之前驻地的田野是在顺德的村落。这次在阳江公园鼓聚的即兴互动，对你们来说，是否也是一次‘微观的、移动的、发生在身体之间的田野实践’？\r
\r
你们认为这种短暂的相遇，能捕捉到哪些固定驻地之外的东西？\r
\r
滑动阅览 对谈\r
\r
魏蓝：这次来到阳江的时间只有短短三天，我们快速移动至这样一个陌生地方，感受不同的气候、不同的饮食习惯以及不同的生活方式，一切知觉方式都变得格外敏锐。我们在这次和海陵纪事合作的公园聚会行动中继续将小组“一起玩”的方法延续至阳江，第一次接触到曼丁非洲鼓，大家共同以节奏为界快速建立起一个临时/流动娱乐社群。\r
\r
![](/assets/img/p5/14.jpg)\r
润坚：我认为在田野里，陌生的友谊是很重要的沟通。比起长时间在一个地方的深入接触和熟悉，短暂即刻的相遇并且在一种积极的娱乐中，能够对第一次见面的陌生人交出一些互动和祝福是很幸福的。由于彼此连下一次见面都得看缘分，我们会很珍惜现在的时刻。这种即兴的地方风情，也会让我们更感知到在地的娱乐精神。\r
\r
婷欣：算是。感受到了脱离计划的一种默契与直觉。\r
\r
毅婷：这次在公园鼓聚的体验更像是一种短暂的、流动的田野。身体可以直接进入到节奏和氛围中，用动作去回应当下的场景。这种互动让我感受到的不只是这个地方本身，而是人与人之间的联系和临时形成的社群氛围。\r
\r
问题4：关于“未来的互文”。\r
\r
![](/assets/img/p5/15.jpg)\r
这次的声音与身体经验，是否会反哺你们未来的创作或研究？\r
\r
滑动阅览 对谈\r
\r
毅婷：这次的声音与身体体验很难得。之前的工作坊里也有身体的部分，但少了与音乐的直接互动。这次和音乐朋友的现场交流带来了很不一样的感受，或许会对我们之后的实践有所启发。\r
\r
魏蓝：这次与海陵纪事的交流让我们意外地在阳江玩起了乐队，也意识到在小组的工作与身体实践中声音的部分还有很多尝试的空间。受到这段经历的启发，我们在未来可能会把此前暂时搁置的声音实验计划重新提上日程。\r
\r
![](/assets/img/p5/16.jpg)\r
婷欣：会的。虽然我们经常调侃说，我们小组咩都有（什么都有），就是缺了玩音乐的，但这次是真实地感受到与声音结合的美妙，一切都自然而然地发生了。\r
\r
润坚：当然会，能够和人产生某种交集，都是很重要的行动。这次的体验让我在聚会的空间上会有更多的收获，有了去往更自然的样式，大家似乎可以共建一些靠身体驱动的娱乐去回应一些生命公共场所，公园，海岛，树林等等。\r
\r
咩都有小组（Omni-here Art Group）是 2023 年 12 月于广州组建起的驻地工作小组，目前成员有舞蹈编导背景的李润坚以及视觉艺术背景的魏蓝、何毅婷和刘婷欣。小组目前生活工作流动于大湾区，日常关注以佛山顺德为圆心，研究辐射周边地区，试图在一种地方视角的具体生活中探索中国南方时代变迁中社区/共同体（community）的生成方式以及集体娱乐行为中个体间关系的建立形式。\r
\r
咩都有小组成员通过集体生活、共同创作的方式，于视觉艺术及舞蹈编导交叉学科的探索中重审周遭，以中国南方娱乐方式的历史变迁作为线索，把“一起玩”以及身体参与的观察作为驻地方法，尝试在陌生地方建立起基于自身的社会关系网络。小组在社区开展口述史收集、个案研究工作，通过发起公共活动和过程性策展的形式，以“我们”的视角阐述在地方的研究与行动，从而进行一种风格化的微观民族志实践。\r
\r
![](/assets/img/p5/17.jpg)\r
关于咩都有小组\r
\r
咩都有小组成员（左起）：刘婷欣、魏蓝、李润坚、何毅婷\r
\r
PART.03\r
\r
定调：当笑声成为最动人的乐器\r
\r
![](/assets/img/p5/18.jpg)\r
SUMMER\r
\r
最终，所有理论都回归一场纯粹的欢愉。正如润坚所言，这是一次 “靠身体驱动的娱乐” ，回应着公园、海岛、树林这些生命公共场所的本质。\r
\r
当鼓圈成为田野\r
\r
公园即兴现场\r
\r
![](/assets/img/p5/19.jpg)\r
这次公园即兴咩都有小组也从中捕获新线索：魏蓝考虑重启声音实验计划；毅婷珍视与音乐直接互动的稀有经验；婷欣体验到 “与声音结合的美妙” ；润坚则思索如何用娱乐共建公共空间。\r
\r
对于海陵纪事而言，这次互动正是其长期实践的注脚：持续耕耘一个以声景编织地方、以身体拓展友谊的生态网络。每一次鼓聚都不是重复，而是一份关于地方精神的体温存档。\r
\r
最后，特别感谢金山植物公园智慧农业小公园提供绿荫舞台，以及界里工作室成员冯文麒对本次活动的策划。\r
\r
拱咕跶鼓者 方亦秀\r
\r
![](/assets/img/p5/20.jpg)\r
鼓聚现场的朋友们合影\r
\r
🌿 下期鼓聚预告：\r
\r
8月31日（周日）上午10：00-12：00，金山植物公园智慧农业小公园老地方。\r
\r
曼丁热情不降温，等你来。\r
\r
![](/assets/img/p5/21.jpg)\r
| 编辑 张惠敏\r
\r
延续的城市节拍，每周鼓圈仍在生长。\r
\r
公益鼓圈 · 参与须知：\r
\r
🌿 金山植物公园智慧农业小公园\r
▸ 时间：每周六或周日（当周具体日期见公众号推文）\r
▸ 地点：农业小公园草地（如遇小雨：榕树下鼓圈照常进行）\r
\r
![](/assets/img/p5/22.jpg)\r
🌾 海陵岛北汀村听海耕田农场\r
▸ 专属规则：仅接待提前预约团体\r
▸ 预约方式：\r
　📞 致电 18826253901（张老师）\r
　📮 留言公众号：“农场+人数+联系方式”\r
\r
带上好奇心，你就是下个节奏共创者！\r
\r
点击名片关注我们\r
\r
Hailing Story\r
\r
邮箱：hailingstory@163.comContact：hailingstory@163.com\r
`,Pv=`---\r
title: "Yes, I Am Fermenting."\r
date: "2026-08-17"\r
categories: "Practice"\r
tags: ""\r
thumb: "/assets/img/p2/02.jpg"\r
lang: en\r
slug: "fermenting"\r
order: 2\r
excerpt: "Omni-here's contemporary performance \\"Yes, I Am Fermenting\\" shows at the Qiandeng Lake Youth Theatre Festival."\r
---\r
\r
We are Omni-here Art Group, a collective moving through the Guangdong–Hong Kong–Macao Greater Bay Area. In our daily practice, we explore how "community" takes shape organically in the concrete realities of life across the Pearl River Delta, and how people become friends through the simple act of "playing together."\r
\r
On 29 and 30 August 2026, Omni-here's contemporary performance work "Yes, I Am Fermenting" will be shown as a work-in-progress at the Qiandeng Lake Youth Theatre Festival.\r
\r
![](/assets/img/p2/02.jpg)\r
Performance poster for "Yes, I Am Fermenting"\r
\r
What is fermentation?\r
\r
![](/assets/img/p2/03.jpg)\r
This year, Omni-here set out on a journey around "fermentation."\r
\r
We ate fermented foods everywhere, and talked with various "fermentation practitioners" about how they live alongside these hard-to-see microorganisms. Along the way, in kitchen after kitchen we heard about the many roles of fermentation: it is a preparation for gathering; it can store perishable fruit and vegetables for a long time in flavour; it makes dough rise and smells sour; it eats up kitchen waste, and it can be used for playful flavour experiments. It even has the power to purify things almost divinely and to heal wounds quickly!\r
\r
![](/assets/img/p2/04.png)\r
Recruiting fermentation masters is still ongoing!\r
\r
Between rot and flavour lies a hair's breadth of difference; between balance and imbalance the line seems hardly clear. The same people meeting this group of microorganisms at different times will produce different results.\r
\r
![](/assets/img/p2/05.jpg)\r
Specially made fermented foods\r
\r
[Introduction]\r
\r
![](/assets/img/p2/06.jpg)\r
In "Yes, I Am Fermenting," Omni-here Art Group uses dance, video and installation to open a discussion about fermentation. A person is like a vessel, constantly filling itself through interaction and co-existence; we receive experiences from family, others and the environment, slowly transforming them within the body. The creators also find, in exchanging starters and care experiences, a power of sharing and connection.\r
\r
Fermentation is not only a technique but also a state — it means waiting, tending, and going through change together. When we are ready to share, the fermentation truly begins. The performance starts from the double meaning of "cure" in cured meat — both "preserving" and "healing" — responding to present-day experiences of time, body and relationships, and inviting the audience to undergo together a slowly growing process of fermentation.\r
\r
![](/assets/img/p2/07.png)\r
Rehearsal scene ©WAIN\r
\r
Rehearsal scene ©WAIN\r
\r
![](/assets/img/p2/08.png)\r
[Creation Notes]\r
\r
"Yes, I Am Fermenting" began with one complete experience of returning home for the New Year.\r
\r
![](/assets/img/p2/09.jpg)\r
Last Spring Festival, director Li Runjian returned to his hometown in Hunan. Many years earlier, an accidental fire had destroyed the ancestral house, leaving the family unable to gather in the village for years. Only when the new house was rebuilt did the family have the chance to spend the New Year together in a familiar place.\r
\r
In the process, he noticed anew cured meat — the most familiar presence on the family dining table. His grandfather processed, salted and hung fresh pork; after a year of smoking it became the reason for the next year's reunion. As a way of preserving food, cured meat preserves both itself and the people who made it — a year of firewood, weather, labour and waiting — mirroring a family's bonds across time.\r
\r
![](/assets/img/p2/10.jpg)\r
Fermentation requires waiting and tending; it changes little by little over time. So too do the relationships between people, and between people and their environment: we bring each other's experiences, memories and habits into shared life and slowly influence one another through ongoing co-existence, becoming who we are today.\r
\r
Authentic Hunan cured meat\r
\r
![](/assets/img/p2/11.jpg)\r
As part of Omni-here's "fermentation" creative research series, during the creation process we kept visiting fermentation practitioners in different fields: stepping into their kitchens, learning fermentation techniques from them while also hearing the stories closely tied to life behind these techniques.\r
\r
We began to imagine the body as a vessel. We keep putting things from the outside into the body: family experiences, learned movements, others' stories, things seen on the road, and online knowledge. These contents keep mixing and changing inside the body, just like the course of a starter fermenting.\r
\r
![](/assets/img/p2/12.jpg)\r
The fermentation continues\r
\r
The performance begins with a family memory related to fermented food, following these foods that can be preserved and carried, tracing the migration, labour and bodily experiences they contain. We try to imagine: if we looked at the world differently, would we discover more hidden threads of relationship/cooperation behind fermentation?\r
\r
![](/assets/img/p2/13.png)\r
The scale of viewing gradually shifts during the performance — from the human body, to food, to starters and microorganisms. Those lives that co-exist with us yet are hard to attend to connect our bodies and memories in hidden corners; in this simplest act of "making," relationships slowly take shape and eventually gain a flavour of their own.\r
\r
Rehearsal scene ©WAIN\r
\r
![](/assets/img/p2/14.png)\r
Performance times:\r
\r
29 and 30 August 2026, 12:30\r
\r
![](/assets/img/p2/15.png)\r
Venue:\r
\r
Zimei Hall, Xiazhao Grain Depot, Nanhai District, Foshan, Guangdong\r
\r
![](/assets/img/p2/16.png)\r
Director / Performer: Li Runjian\r
\r
Director / Performer: Li Runjian\r
\r
![](/assets/img/p2/17.png)\r
Dancer and choreographer. In his development he underwent systematic training in ballet and dance choreography at the Beijing Dance Academy and the Shanghai Theatre Academy. Recently, in creative collaborations with artists from different backgrounds, he has combined visual art, experimental music, mixed media and digital media to re-sort his own bodily awareness and project it into performance and everyday spatial activity. Current works include "Informal Growth.exe" and "Lines and Hooks."\r
\r
In residency work he brings a disciplined body into everyday community life, capturing in the process how different groups interact and play with the body as boundary. While bringing more bodily imagination to the locality through his own training, he is also nourished by the place and tries to deconstruct his past bodily training. From the perspective of materials and media, he discovers the flowing changes of the body in local development.\r
\r
![](/assets/img/p2/18.png)\r
Dramaturgy / Installation Design: Wei Lan\r
\r
Dramaturgy / Installation Design: Wei Lan\r
\r
![](/assets/img/p2/19.png)\r
Visual art practitioner and writer. Her works are mainly text, video and mixed-media installation, arising from attention to the theatricality among everyday objects. Through intuition-based mixed-media practice, she explores the dialogue between media and text, and the narrative and interpretive questions raised by shifting relations of viewing.\r
\r
Her recent practice focuses on participatory observation and archival research in residency settings, attending to the flow of individual identity and the ways identity is established within communities under the act of viewing landscape, arranging from material flows and oral accounts a thread of the changing forms of entertainment in southern China.\r
\r
![](/assets/img/p2/20.png)\r
Project Development: Lolo\r
\r
Project Development: Lolo\r
\r
![](/assets/img/p2/21.png)\r
An observer wandering across fields and a nature lover; a former graduate in art history and arts management who has worked at a PR firm, taught art at an institution, helped run events at a theatre, and served as manager of a space under a nature-education organisation; she has also gone to tropical islands to band plovers and sandpipers, travelled to the Northeast to search for chum salmon in rivers, and slipped into Korean villages to interview left-behind elders…\r
\r
Her works are mainly illustration, text and project planning; her daily focus is on natural ecology, popular-culture research and community building. Recently she has been trying to cultivate the "creative life" of her own imagination, seeking new possibilities through constant encounters and collisions.\r
\r
![](/assets/img/p2/22.png)\r
Lighting Design: Fan Zhihao\r
\r
Lighting Design: Fan Zhihao\r
\r
![](/assets/img/p2/23.jpg)\r
A graduate of the Central Academy of Drama in lighting design, he has held lighting-design roles for many types of productions and is widely recognised. His lighting designs have been selected several times for international exchange exhibitions, and he has received the Central Academy of Drama's Outstanding Graduation Work Award as a professional representative.\r
\r
In daily life he loves observing the changes of light and shadow and drawing inspiration from them. His practice spans many forms of lighting design, including theatre, film, games and interactive installations; he has worked on the game PV and VR lighting for "Infinity Nikki" and on lighting-design direction for immersive live-action games, with a multi-dimensional perspective and reserve of knowledge and experience in lighting design.\r
\r
![](/assets/img/p2/24.jpg)\r
Original Music: Yu Yaoyao\r
\r
Composer: Yu Yaoyao\r
\r
![](/assets/img/p2/25.jpg)\r
She works in film scoring, multimedia installation, site-specific creation and cross-media art practice. She uses sound as her primary medium for organising space, relationships and experience, developing it into a core language connecting film, theatre, installation and site-specific creation.\r
\r
Her works have been exhibited in China, the Czech Republic, the UK and Georgia. In 2015 she was selected by the China Photographers Association as one of the "20 Emerging Asian Photographers"; in 2023 she was selected for the Shunde He Art Museum × Yangshuo Sugar House arts residency. In 2026 her original score works "Throw Your Cat" and "Pearl on the Palm" were shortlisted for the main competition of the 20th FIRST Youth Film Festival. Her studio and artist project space "Shunde Party A" continues creative practice and cross-disciplinary collaboration through open studios, public projects and artist residencies.\r
\r
![](/assets/img/p2/26.png)\r
Motion Design: He Yiting\r
\r
Motion Design: He Yiting\r
\r
![](/assets/img/p2/27.png)\r
Illustrator and designer. A graduate of the Guangzhou Academy of Fine Arts, she now focuses on visual design, animation and handicraft. She is skilled at re-presenting interesting fragments of life in visual-art form. Her inspiration comes largely from observing and recording the often-overlooked details of daily life; she hopes to express the delicate emotions of life through light, playful narrative images and make them communicable.\r
\r
Academic Advisor: Wu Shuailin\r
\r
![](/assets/img/p2/28.jpg)\r
Academic Advisor: Wu Shuailin\r
\r
Researcher, national-level beer judge and Donghaochong scholar. With a multidisciplinary background in landscape architecture and human geography, he now moves between the academic system and everyday experience, turning downward to attend to concrete, minute bodily experience, trying to recover an intuitive perception of the real world.\r
\r
![](/assets/img/p2/29.jpg)\r
His recent creative and field actions: taking fermentation as an entry point, turning his own body into an archive, recording the tacit knowledge and memories that cannot be captured in text, through interactions and loss of control with microorganisms, climate and local produce.\r
\r
Costume Director: Zou Xingmei\r
\r
Costume Director: Zou Xingmei\r
\r
A graduate of the Guangzhou Academy of Fine Arts in fashion design.\r
\r
A veteran Guangdong monkey, a swift pig keeper, a heavy milk-tea dependent, a representative of the Rhodes Island residents. Her creation is mainly illustration; she is devoted to a cute, healing style and hopes to bring more beauty.\r
\r
Producer: Annie\r
\r
Producer: Annie Feng\r
\r
Theatre producer, media person, performing-arts curator and critic; she holds a bachelor's from the School of Literature of Nanjing University and a master's from the Department of Dramatic Literature of the Central Academy of Drama.\r
\r
Advisor to the Beijing Nanyang Shared Space Theatre; advisor to the Suzhou Suyi Performing Arts Cluster; advisor to the Yinchuan Remote Theatre; council member of the China branch of the International Association of Theatre Critics (IATC); editor-in-chief of the well-known theatre WeChat account "Annie Watches Theatre / wowtheatre." Producer of Japan's shelf theatre company (China); co-producer of Ergao; co-producer of Sino-French; production and promotion partner of Hong Kong's Green Leaf Theatre (mainland). The works she has produced have been invited to the Festival d'Avignon OFF, the Edinburgh Festival Fringe, Japan's YPAM, the Taipei Arts Festival, Hong Kong's Tai Kwun Spotlight, the Aranya Theatre Festival, the Beijing International Youth Theatre Festival, the Cross-Strait Little Theatre Festival, the Norwegian Ibsen Festival and other performing-arts festivals.\r
\r
Project Observer: Luo Kehui\r
\r
Project Observer: Luo Kehui\r
\r
Art practitioner and researcher, continuing her studies.\r
\r
Her works are mainly mixed-media installation and video, involving exploration of technology and theory such as virtual reality. Recently she has focused on combining artificial intelligence with Chinese folk art through the perspective and techniques of contemporary art, attempting human–machine collaborative creation. She hopes to solve real problems amid the flood of high technology while finding more possibilities for a sense of value.\r
\r
Creative collective | Omni-here Art Group\r
\r
Omni-here Art Group was formed in Guangzhou in 2023. It is an independent art collective of members from different professional backgrounds, from visual art, dance choreography, art history and human geography. Centred on the Greater Bay Area and radiating outward, the group seeks, in the concrete life of a local perspective, to explore how community takes shape amid southern China's changing times, and how individual worldviews meet and collide in everyday labour and collective entertainment, narrating these through contemporary performance, visual communication, video/installation and text.\r
\r
In its creative process, the group attends to the simultaneous generation of relationships and works, hoping through shared living, long-term observation, bodily practice and collaboration across media to respond to concrete people, places and real situations.\r
\r
Ticketing link (only 2 yuan — a test of hand speed!)\r
\r
Sales open punctually at 12:00 noon on 18 August\r
\r
If you also like fermentation and have your own views (no…)\r
\r
Welcome to join the "Ferment Friends Group"! More activities will be shared here later~\r
\r
Please come ⬆️\r
\r
Residency and commissioning institution | Xianan Lab\r
\r
Project support | Ditan Society\r
\r
Fermentation partner | Matian Brewing\r
`,Qv=`---\r
title: "是的，我在发酵。"\r
date: "2026-08-17"\r
categories: "创作"\r
tags: ""\r
thumb: "/assets/img/p2/02.jpg"\r
lang: zh\r
slug: "fermenting"\r
order: 2\r
excerpt: "我们是 「咩都有小组」(Omni-here Art Group) ，一个流动于粤港澳大湾区的艺术小组。我们的日常，是在珠…"\r
---\r
\r
我们是 「咩都有小组」(Omni-here Art Group) ，一个流动于粤港澳大湾区的艺术小组。我们的日常，是在珠三角一带的具体生活中，琢磨“社区”怎么自然而然地长出来，人们又是怎么在“一起玩”中做朋友的。\r
\r
2026年8月29日及30日，咩都有《是的，我在发酵》当代表演作品将阶段性呈现于千灯湖青年戏剧节。\r
\r
![](/assets/img/p2/02.jpg)\r
《是的，我在发酵》表演海报\r
\r
发酵是什么？\r
\r
![](/assets/img/p2/03.jpg)\r
今年，咩都有围绕着“发酵”展开一场旅程。\r
\r
我们四处吃着发酵食物，和诸位“发酵实践者”聊着他们如何和这些难以被看见的微生物相处。在这个过程中，我们于一间间厨房道听途说到发酵的诸多作用：它是一种团聚准备、能够长期储存易腐烂蔬果的味道、它让面团膨胀、让气味发酸，它吃掉厨余垃圾、利用它可以做好玩的风味实验。它甚至有能力具有神性地净化一切，让伤口快速愈合！\r
\r
![](/assets/img/p2/04.png)\r
发酵大师招募仍在进行中！\r
\r
腐败和风味间只有一念之差，平衡和失衡似乎没有太明显的界限，同样的人在不同的时间里遇到这群微生物也会产生不同的效果。\r
\r
![](/assets/img/p2/05.jpg)\r
特制发酵食物们\r
\r
【内容介绍】\r
\r
![](/assets/img/p2/06.jpg)\r
《是的，我在发酵》中，咩都有小组以舞蹈、影像和装置展开对发酵的讨论。人如同一个容器，在交往和相处中不断将自己填充，我们接收来自家庭、他人和环境的经验，在身体内部缓慢转化。主创们也在菌种与养护经验的互换中找到一种分享与连接的力量。\r
\r
发酵不仅是一种技术，也是一种状态，它意味着等待、照料和共同经历变化。当我们准备好分享的时候，这场发酵便真正开始了。表演从腊肉（cured meat）中“cure”包含的“腌制”与“疗愈”双重含义出发，回应当下关于时间、身体和关系的经验，并邀请观众共同经历一次缓慢生长的发酵过程。\r
\r
![](/assets/img/p2/07.png)\r
排练现场©️WAIN\r
\r
排练现场©️WAIN\r
\r
![](/assets/img/p2/08.png)\r
【创作笔记】\r
\r
《是的，我在发酵》起始于一次完整返乡过年的经验。\r
\r
![](/assets/img/p2/09.jpg)\r
去年春节导演李润坚回到湖南老家过年，很多年前祖屋的意外烧毁让家人多年没有机会在村里团聚。直到新房重建，一家人才有了在熟悉地方一起过年的机会。\r
\r
在这个过程中，他重新注意到腊肉这种家庭餐桌上最熟悉的存在。外公将新鲜猪肉处理、腌制、悬挂，经过一年时间的熏制后成为下一年团聚的原因。腊肉作为一种保存食物的方式，在保存自身的同时也保存着制作它的人、一年内的柴火、天气、劳作和等待，映照着一家人在时间中的联系。\r
\r
![](/assets/img/p2/10.jpg)\r
发酵需要等待与照料，它在时间里一点一点发生变化。人与人、人与环境的关系也是如此，我们把彼此的经验、记忆和习惯带入共同生活，在持续的相处中慢慢相互影响，成为当下的自己。\r
\r
纯正湖南腊肉\r
\r
![](/assets/img/p2/11.jpg)\r
作为咩都有小组“发酵”系列创作研究的一部分，在创作过程中，我们持续拜访着不同领域的发酵实践者：走进他们的厨房，在向他们学习发酵技术的同时，也听到这些技术背后与生活紧密相连的故事。\r
\r
我们开始把身体想象成一个容器。我们不断把外界的东西放进身体：家庭经验、习得动作、他人故事、路途见闻以及网络知识。这些内容在身体里不断混合、变化，就像菌种发酵的历程。\r
\r
![](/assets/img/p2/12.jpg)\r
发酵一直在继续\r
\r
表演从一段与发酵食物相关的家庭记忆开始，沿着这些可以被保存和携带的食物，追寻其中包含的迁移、劳动及肉身经验分享。我们试着想象：如果换一种观看世界的方式，我们是否会发现发酵背后隐藏的更多关系/合作线索？\r
\r
![](/assets/img/p2/13.png)\r
观看的尺度在演出进行中逐渐调整——从人的身体，到食物，再到菌种和微生物。那些与我们共存却难以被关注的生命在隐秘的角落连接着我们的身体和记忆，在这种最简单的“制作”行为中，关系缓缓成型，最终拥有属于自己的风味。\r
\r
排练现场©️WAIN\r
\r
![](/assets/img/p2/14.png)\r
演出时间：\r
\r
2026年8月29日及8月30日，12:30\r
\r
![](/assets/img/p2/15.png)\r
演出地点：\r
\r
广东省佛山市南海区夏漖粮园·籽眉厅\r
\r
![](/assets/img/p2/16.png)\r
导演/表演：李润坚\r
\r
Director/ Performer: Li Runjian\r
\r
![](/assets/img/p2/17.png)\r
舞者、编导。成长过程中于北京舞蹈学院、上海戏剧学院经历芭蕾、舞蹈编导的系统学习。 近期在与不同背景艺术家的创作合作中结合视觉艺术、实验音乐、综合材料、数字媒介等重新梳理自身的身体意识，并投射到表演与日常的空间活动中。现阶段作品《非正式生长.exe》、《线与钩》等。\r
\r
在驻地工作中带着被规训的身体进入社区日常，在驻地过程中捕捉不同群体以身体为界交往娱乐的方式，在用自己的训练经验给本土带来更多身体的想象的同时，也被地方滋养、尝试解构过往的身体训练经验。在材料媒介的视角下发现关于身体在地方发展中的流动变化。\r
\r
![](/assets/img/p2/18.png)\r
戏剧构作/装置设计：魏蓝\r
\r
Dramaturgy/ Installation Design: Wei Lan\r
\r
![](/assets/img/p2/19.png)\r
视觉艺术实践者和写作者。作品以文本、影像、综合材料装置为主，创作来自对日常物件间剧场性的关注。通过基于直觉的综合材料实践，探索媒介和文本间的对话关系以及观看关系转变带来的叙事与理解的问题。\r
\r
近期实践侧重于驻地场域进行参与式观察及档案研究，关注风景观看行为下社群内部个体身份流动及其认同确立的方式，在材料流动及口述信息中整理出一条中国南方娱乐方式变迁的线索。\r
\r
![](/assets/img/p2/20.png)\r
项目策划：庄千乐\r
\r
Project Development: Lolo\r
\r
![](/assets/img/p2/21.png)\r
游走于各领域的观察者和自然爱好者，前美术史和艺术管理专业毕业生，曾在公关公司上过班、在机构教过美术、在剧院协助执行活动、在自然教育机构下属空间当主理人；也去过热带海岛环志鸻鹬、远赴东北下河寻找大马哈鱼，混入朝鲜族村庄访谈留守老人……\r
\r
作品以插画、文本、方案策划为主，日常聚焦于自然生态、大众文化研究及社区营造，近期正尝试营造自我妄想中的“创作生活”，在不断的相遇和碰撞中寻找新的可能性。\r
\r
![](/assets/img/p2/22.png)\r
灯光设计：范智豪\r
\r
Lighting Design: Fan Zhihao\r
\r
![](/assets/img/p2/23.jpg)\r
毕业于中央戏剧学院灯光设计专业，担任多种类型剧目的灯光设计职位并广受认可。剧目灯光设计作品多次被选入对外交流展览，曾作为专业代表获得中央戏剧学院毕业生优秀作品奖。\r
\r
在日常中热爱观察生活中的光影变化，并从中汲取灵感。实践涉猎多种灯光设计形式，包括戏剧、影视、游戏、互动装置等，参与《无限暖暖》游戏PV、VR灯光制作以及沉浸式实景游戏灯光设计指导，具备多维度的灯光设计视角和知识经验储备。\r
\r
![](/assets/img/p2/24.jpg)\r
原创音乐：余姚瑶\r
\r
Composer: Yu yaoyao\r
\r
![](/assets/img/p2/25.jpg)\r
从事电影配乐、多媒体装置、场域特定创作及跨媒介艺术实践。她以声音作为组织空间、关系与经验的主要媒介，并将其发展为连接电影、剧场、装置及场域创作的核心语言。\r
\r
作品曾于中国、捷克、英国及格鲁吉亚等地展出。2015年被中国摄影家协会选为“20位亚洲新锐摄影师”之一；2023年，入选顺德和美术馆 x阳朔糖舍艺文驻留计划。2026年，原创配乐作品《扔你的猫》、《掌上明珠》入围第二十届 FIRST 青年电影展主竞赛单元。她的工作室及艺术家项目空间“顺德甲方”，通过开放工作室、公共项目及艺术家驻留持续开展创作实践与跨领域合作。\r
\r
![](/assets/img/p2/26.png)\r
动画设计：何毅婷\r
\r
Motion Design: He Yiting\r
\r
![](/assets/img/p2/27.png)\r
插画师、设计师。毕业于广州美术学院，目前专注于视觉设计、动画与手工艺领域创作。擅长将生活中的趣味片段以视觉艺术形式进行再现。创作灵感多来源于对日常生活鲜少被关注细节的观察与记录，希望用轻松有趣的叙事性画面表达生活中的细腻情感并使其可传达。\r
\r
学术支持：吴帅霖\r
\r
![](/assets/img/p2/28.jpg)\r
Academic Advisor: Wu Shuailin\r
\r
研究者、国家级啤酒裁判以及东濠涌学者。拥有园林与人文地理等多学科背景，目前游走于学术系统与日常经验的交界地带，转而向下关注具体而微的身体经验，试图重新找回对现实世界直觉式的感知。\r
\r
![](/assets/img/p2/29.jpg)\r
近期的创作与田野行动：以发酵为切入口，将个人的身体化作档案库，在与微生物、气候和地方风物的互动与失控中，记录那些无法被文本捕捉的隐性知识记忆。\r
\r
服装指导：邹幸镁\r
\r
Costume Director: Zou Xingmei\r
\r
毕业于广州美术学院服装设计专业。\r
\r
资深广东吗喽，迅猛猪饲养员，奶茶重度依赖型人，罗德岛岛民代表。创作以插画为主，热衷可爱治愈画风，希望带来更多美好。\r
\r
制作人：安妮\r
\r
Producer：Annie Feng\r
\r
戏剧制作⼈、媒体⼈，表演艺术策展⼈、评论⼈，本科毕业于南京⼤学⽂学院，中央戏剧学院戏剧⽂学系硕⼠。\r
\r
北京南阳共享际剧场顾问；苏州苏艺演艺⽂化集聚区顾问；银川遥剧场顾问；国际戏剧评论家协会（IATC）中国分会理事；知名戏剧领域公众号“安妮看戏wowtheatre”主编。⽇本shelf剧团（中国）制作⼈；⼆⾼表演联合制作⼈；中法纵横联合制作⼈；⾹港绿叶剧团（内地）制作及宣传合作伙伴。参与制作作品受邀参加法国阿维尼翁OFF戏剧节、英国爱丁堡国际艺穗节、⽇本YPAM艺术节、台北艺术节、⾹港⼤馆spot light表演艺术季、阿那亚戏剧节、北京国际⻘年戏剧节、两岸⼩剧场艺术节、挪威易⼘⽣戏剧节等表演艺术节展。\r
\r
观察员：罗可慧\r
\r
Project Observer: Luo Kehui\r
\r
艺术实践者与研究者，继续求学深造中。\r
\r
作品以综合材料装置及影像为主，涉及虚拟现实等方面的技术与理论探索。近期关注以当代艺术的视角及创作手法将人工智能与中国民间艺术结合，尝试人机协作的艺术创作。期望在高科技的洪流之中解决现实问题的同时，找寻到价值感的更多可能。\r
\r
创作团体｜咩都有小组\r
\r
咩都有小组（Omni-here Art Group）2023年于广州组建起，是一个由不同专业背景成员组成的独立艺术团体，成员来自视觉艺术、舞蹈编导、美术史、人文地理等领域。小组日常关注以大湾区为圆心，研究辐射周边地区，试图在一种地方视角的具体生活中探索中国南方时代变迁中社区/共同体（community） 的生成方式以及日常劳作与集体娱乐行为中个人世界观的相遇及碰撞，并用当代表演、视觉传达、影像/装置和文本写作的方式进行叙述。\r
\r
在创作过程中，小组关注关系和作品的同步生成，希望通过共同生活、长期观察、身体实践和不同媒介之间的合作来回应具体的人、地方和现实处境。\r
\r
购票链接（只需2元，拼手速时刻！）\r
\r
8月18日中午12:00准时开抢\r
\r
如果你也喜欢发酵，并有自己的见解（不是\r
\r
欢迎加入“酵友群”！后续更多活动将会于此和大家交流～\r
\r
请来⬆️\r
\r
驻留及委约机构 | 夏南Lab\r
\r
项目支持| 地胆社\r
\r
发酵伙伴 |孖田酿造\r
`,Fv=`---\r
title: "Good News: Omni-here Opens!"\r
date: "2024-04-09"\r
categories: "Studio"\r
tags: ""\r
thumb: "/assets/img/p1/01.png"\r
lang: en\r
slug: "grand-opening"\r
order: 1\r
excerpt: "Omni-here Studio celebrates its official opening in Shatou Community, Jun'an, Shunde."\r
---\r
\r
Good news, good news!\r
\r
![](/assets/img/p1/01.png)\r
On Tuesday, 2 April 2024, Omni-here Studio was thrilled to reach an important milestone since its founding — we officially opened!\r
\r
![](/assets/img/p1/02.gif)\r
Omni-here Studio is a graduation project group formed by final-year students from the Guangzhou Academy of Fine Arts, based in the Shatou Community with the support of its Residents' Committee. The studio focuses on the quyi (folk performance) culture and community life of Shatou, creating more playful interactions with the community and its residents, telling the story of Shatou through artistic creation.\r
\r
![](/assets/img/p1/03.png)\r
[For full details, please click to revisit: There is a free-to-play studio in the Jun'an Shatou Community of Shunde, Foshan — and it is "Omni-here Studio"!]\r
\r
![](/assets/img/p1/04.gif)\r
Now let us look back at the wonderful moments of the opening ceremony!\r
\r
![](/assets/img/p1/05.jpg)\r
Swipe left and right to see more photos~\r
\r
![](/assets/img/p1/06.jpg)\r
Omni-here Studio prepared a handmade, playful sign-in board combining printmaking elements for all our guests! We sincerely thank every guest who came to support us — your presence made us feel greatly honoured.\r
\r
![](/assets/img/p1/07.jpg)\r
The camera turns to the podium surrounded by silk flowers!\r
\r
![](/assets/img/p1/08.jpg)\r
A representative of the studio members speaks\r
\r
![](/assets/img/p1/09.gif)\r
To help everyone better understand Omni-here Studio, member and host Liu Tingxin briefly introduced the studio's composition and its current programme of activities. She also expressed the members' sincere wish to further explore and promote quyi culture through their own efforts, bringing more joy and vitality to the community.\r
\r
![](/assets/img/p1/10.jpg)\r
The studio was honoured to invite Ms. Huang Yanwen, Director of the Women's Federation of the Shatou Community in Jun'an Town, to attend and address the opening ceremony.\r
\r
![](/assets/img/p1/11.gif)\r
Director Huang giving her speech\r
\r
![](/assets/img/p1/12.jpg)\r
Director Huang briefly introduced to the residents attending the opening the work Omni-here Studio has been carrying out since moving into the Jun'an Shatou Community. While affirming the studio's vision, she spoke of the necessity of introducing artistic co-creation into the current transmission of community quyi culture. She noted that quyi culture is one of the important brands of the Shatou Community, and that linking the Guangzhou Academy of Fine Arts with Shatou through aesthetic-education co-creation could open a new path to transmit quyi culture to the next generation in a more relaxed way.\r
\r
![](/assets/img/p1/13.gif)\r
Director Huang's encouragement and support gave the studio members confidence and motivation to launch more projects and bring more interesting and deeper community cultural activities to the residents of Shatou!\r
\r
![](/assets/img/p1/14.jpg)\r
(We are full of energy right now!)\r
\r
![](/assets/img/p1/15.gif)\r
All the guests took part in a simple yet solemn ribbon-cutting ceremony. The props were entirely handmade; the sun shone brightly, kapok flowers bloomed overhead, and happiness spread across the participants' faces as a festive atmosphere filled the air. With a "bang", the streamers burst out and the guests cut the ribbon, carving out a beautiful vision for Omni-here Studio.\r
\r
![](/assets/img/p1/16.jpg)\r
In that moment, the relationship between Omni-here Studio and the community became, wordlessly, more closely intertwined.\r
\r
![](/assets/img/p1/17.jpg)\r
The moment of the ribbon-cutting\r
\r
![](/assets/img/p1/18.jpg)\r
After the ribbon-cutting, the studio held a tense lucky draw for the guests present. The winning guests got to print a canvas bag by hand and posed for photos with the studio members holding their prizes.\r
\r
![](/assets/img/p1/19.jpg)\r
Swipe left and right to see more photos~\r
\r
![](/assets/img/p1/20.png)\r
This opening ceremony was a valuable opportunity for Omni-here Studio to formally introduce itself to the public.\r
\r
![](/assets/img/p1/21.gif)\r
In the future, Omni-here Studio will continue to launch more art activities rooted in Shatou's community culture. We will invite residents to enjoy the fun of artistic creation together with the studio, and to co-create an even more colourful community cultural life!\r
\r
![](/assets/img/p1/22.jpg)\r
Swipe left and right to see more photos~\r
\r
![](/assets/img/p1/23.jpg)\r
Through a three-month residency experiment, Omni-here Studio hopes to focus its gaze on the quyi culture and community life of Shatou. In the course of deeply experiencing community life, it seeks more playful interactions with the community and its residents, telling Shatou's story together through artistic creation!\r
\r
![](/assets/img/p1/24.jpg)\r
With the help of the Shatou Community Residents' Committee, the studio came to better understand community culture and quickly integrate into local life. All the members of the studio especially thank the Shatou Community Residents' Committee for its great help!\r
\r
![](/assets/img/p1/25.jpg)\r
We also thank Xinzao Art Study for its financial support!\r
\r
![](/assets/img/p1/26.png)\r
Together, mieh mieh mieh!\r
\r
![](/assets/img/p1/27.gif)\r
Contact us\r
\r
![](/assets/img/p1/28.jpg)\r
Opposite the Shatou Community Health Service Station, Jun'an Town, Shunde District, Foshan\r
\r
![](/assets/img/p1/29.jpg)\r
(In front of the Huang Clan Ancestral Hall)\r
\r
![](/assets/img/p1/30.jpg)\r
14:00–20:00\r
\r
![](/assets/img/p1/31.jpg)\r
Join us and help create even more interesting community cultural activities together!\r
\r
![](/assets/img/p1/32.png)\r
END\r
\r
![](/assets/img/p1/33.jpg)\r
Scan the code to join the Omni-here happy group and never miss a fun event\r
\r
![](/assets/img/p1/34.jpg)\r
Supporting organisations\r
\r
Editor: He Yiting\r
\r
Photography: Wei Lan\r
\r
Text: Wei Lan, He Yiting, Mao Ze'en\r
\r
Review: Wang Chaohong, Huang Yanwen, Liu Tingxin\r
\r
Supporting organisations: Guangzhou Academy of Fine Arts, School of Art Education of the Guangzhou Academy of Fine Arts,\r
\r
Shatou Community Residents' Committee of Jun'an Town, Xinzao Art Study\r
`,Jv=`---\r
title: "喜报:咩都有迎开张！"\r
date: "2024-04-09"\r
categories: "工作室"\r
tags: ""\r
thumb: "/assets/img/p1/01.png"\r
lang: zh\r
slug: "grand-opening"\r
order: 1\r
excerpt: "好消息好消息！…"\r
---\r
\r
好消息好消息！\r
\r
![](/assets/img/p1/01.png)\r
2024年4月2日星期二，咩都有工作室激情澎湃地迎来了成立以来的重要时刻——我们正式开业啦！\r
\r
![](/assets/img/p1/02.gif)\r
咩都有工作室是由广州美术学院的大四学生组建的毕业设计小组，在沙头社区居委会的支持下驻扎于沙头社区。咩都有工作室聚焦于沙头社区的曲艺文化和社区生活，与社区和居民产生更多有趣的互动，一起通过艺术创作讲述沙头社区的故事！\r
\r
![](/assets/img/p1/03.png)\r
【详细内容请点击回顾：佛山顺德的均安沙头社区有一家免费玩的工作室，就是“咩都有工作室”！】\r
\r
![](/assets/img/p1/04.gif)\r
接下来，就让我们一起回顾开业仪式的精彩瞬间吧！\r
\r
![](/assets/img/p1/05.jpg)\r
咩都有工作室为各位嘉宾的到来精心准备了结合版画元素、纯手工制作的趣味签到板！在此，我们由衷感谢各位前来捧场的参与嘉宾，大家的到来让我们倍感荣幸！\r
\r
![](/assets/img/p1/06.jpg)\r
镜头转向丝网花簇拥着的演讲台！\r
\r
![](/assets/img/p1/07.jpg)\r
工作室成员代表发言\r
\r
![](/assets/img/p1/08.jpg)\r
为了让大家更好地了解咩都有工作室，工作室成员兼主持人刘婷欣向大家简要介绍了工作室的构成以及目前开设的活动栏目。与此同时，她表达了工作室成员们希望通过自身的努力，进一步挖掘弘扬曲艺文化、为社区带来更多的乐趣与活力的真挚期许。\r
\r
![](/assets/img/p1/09.gif)\r
工作室有幸邀请到了均安镇沙头社区的妇联主任黄艳雯女士莅临现场为开业仪式致词。\r
\r
![](/assets/img/p1/10.jpg)\r
致辞的黄主任\r
\r
![](/assets/img/p1/11.gif)\r
黄主任向参与开张仪式的居民们简要介绍了咩都有工作室入驻均安沙头社区以来正在进行的工作。她在肯定工作室工作愿景的同时，向居民们讲述了在当下社区曲艺文化传播过程中引进艺术共创的必要性。她提出，曲艺文化是沙头社区的重要品牌之一，通过美育共创的形式将广州美术学院与均安沙头社区联系在一起，可探索出一条将曲艺文化用更轻松的方式传播给下一代的全新路径 。\r
\r
![](/assets/img/p1/12.jpg)\r
黄主任的鼓励与支持让工作室成员们对接下来推出更多项目、为沙头社区的居民们带来更有趣且更有深度的社区文化活动充满信心和动力！\r
\r
![](/assets/img/p1/13.gif)\r
（我们现在干劲满满！）\r
\r
![](/assets/img/p1/14.jpg)\r
全场嘉宾共同参与了简单但不失隆重的剪彩仪式，仪式道具全手工制作，现场艳阳高照、木棉花在头顶怒放，仪式参与者的脸上纷纷洋溢着快乐的笑容，喜庆的氛围在空气中蔓延。“砰”地一声，彩带喷涌而出，嘉宾们手起刀落，剪出了对于咩都有工作室美好的愿景。\r
\r
![](/assets/img/p1/15.gif)\r
这一刻，咩都有工作室与社区的关系在无言中更为密切地结合在了一起。\r
\r
![](/assets/img/p1/16.jpg)\r
剪彩的瞬间\r
\r
![](/assets/img/p1/17.jpg)\r
在剪彩仪式结束后，工作室为到场的嘉宾进行了气氛紧张的抽奖活动，获奖嘉宾体验亲手印制版画帆布包并手持奖品与工作室成员合影留念。\r
\r
![](/assets/img/p1/18.jpg)\r
这次的开业仪式是咩都有工作室正式对外进行自我介绍的一个宝贵契机。\r
\r
![](/assets/img/p1/19.jpg)\r
未来，咩都有工作室将陆续推出更多以沙头社区文化为出发点的艺术活动，我们将会邀请居民们和工作室一起享受艺术创作的乐趣、共同打造更加多彩的社区文化生活！\r
\r
![](/assets/img/p1/20.png)\r
咩都有工作室希望通过为期三个月的驻地实验，将目光聚焦于沙头社区的曲艺文化和社区生活。在进行深度社区生活体验的过程中与社区和居民产生更多有趣的互动，一起通过艺术创作讲述沙头社区的故事！\r
\r
![](/assets/img/p1/21.gif)\r
工作室在沙头社区居委会的帮助下更好地了解社区文化并快速融入当地群众生活，在此，工作室全体成员特别感谢沙头社区居委会提供的大力帮助！\r
\r
![](/assets/img/p1/22.jpg)\r
同时鸣谢新造艺术研学提供的资金支持！\r
\r
![](/assets/img/p1/23.jpg)\r
一起咩咩咩！\r
\r
![](/assets/img/p1/24.jpg)\r
联系我们\r
\r
![](/assets/img/p1/25.jpg)\r
佛山顺德区均安镇沙头社区卫生服务站对面\r
\r
![](/assets/img/p1/26.png)\r
（黄氏大宗祠前面）\r
\r
![](/assets/img/p1/27.gif)\r
14:00-20:00\r
\r
![](/assets/img/p1/28.jpg)\r
加入我们，一起打造更多有意思的社区文化活动！\r
\r
![](/assets/img/p1/29.jpg)\r
END\r
\r
![](/assets/img/p1/30.jpg)\r
扫码加入咩都有快乐群，趣味活动不错过\r
\r
![](/assets/img/p1/31.jpg)\r
支持单位\r
\r
![](/assets/img/p1/32.png)\r
编辑：何毅婷\r
\r
![](/assets/img/p1/33.jpg)\r
摄影：魏蓝\r
\r
![](/assets/img/p1/34.jpg)\r
文字：魏蓝、何毅婷、毛泽恩\r
\r
审核：王朝虹、黄艳雯、刘婷欣\r
\r
支持单位：广州美术学院、广州美术学院美术教育学院、\r
\r
均安镇沙头社区居民委员会、新造艺术研学\r
`,$v=`---\r
title: "Workshop Review | Parent-Child Quyi Paperboard Printmaking Workshop"\r
date: "2024-04-12"\r
categories: "Workshop"\r
tags: ""\r
thumb: "/assets/img/p10/01.gif"\r
lang: en\r
slug: "paperboard-puppet"\r
order: 10\r
excerpt: "A parent-child quyi paperboard printmaking workshop in Shatou Community, Shunde."\r
---\r
\r
On Saturday, 23 March 2024, Omni-here Studio — founded by four young artists from the Guangzhou Academy of Fine Arts — together with the Shatou Residents' Committee of Jun'an Town, Shunde District, Foshan, held the parent-child quyi paperboard printmaking workshop "Striving for the Hundred-Thousand, Quyi Culture Carries On."\r
\r
![](/assets/img/p10/01.gif)\r
Guided by Omni-here Studio members, participants set out, in the gentle, comfortable spring breeze, on a journey of exploring quyi culture.\r
\r
![](/assets/img/p10/02.png)\r
Led by the docent Liu Tingxin, the group first came to the first stop of Shatou Community's "Quyi Culture Street" — the Shatou Quyi Exhibition Hall. The hall displays quyi instruments, Cantonese-opera scripts, old scores and old stage costumes, and gives a detailed introduction to the history and development of Shatou Community's quyi culture.\r
\r
![](/assets/img/p10/03.png)\r
Following the docent's explanation and using the questions on the study sheets as a starting point for thought, the participants carefully viewed the displays and absorbed knowledge, gaining a quick and comprehensive understanding of the basics of Shatou's quyi culture, laying the groundwork for the paperboard printmaking that followed.\r
\r
![](/assets/img/p10/04.png)\r
The second stop of the tour — following the lively sound of gongs and drums, everyone came to the Gong-and-Drum Bo Bo Studio. To cultivate successors to quyi culture, the Shatou Community Residents' Committee and the retired gong-and-drum inheritor Mr. Huang Zhongtian jointly set up a gong-and-drum teaching space. Every summer, young people aged 6–16 in the community can join the free gong-and-drum training class.\r
\r
![](/assets/img/p10/05.jpg)\r
Several young gong-and-drum "little teachers" were earnestly performing an ensemble. After enjoying the gong-and-drum ensemble, the workshop participants, under the patient guidance of the little teachers, tried playing the instruments, exploring the varied sounds produced by different instruments.\r
\r
![](/assets/img/p10/06.png)\r
During the experience, participants also thought about the following questions according to the study sheets in their hands:\r
\r
![](/assets/img/p10/07.jpg)\r
1. What feelings do the gong-and-drum sounds bring you?\r
\r
![](/assets/img/p10/08.png)\r
2. When you strike this instrument, what are the characteristics of its sound? What feeling does it bring you?\r
\r
![](/assets/img/p10/09.jpg)\r
3. When you hear this instrument's sound, what emotions or stories does it make you associate with?\r
\r
![](/assets/img/p10/10.jpg)\r
4. If you imagined this instrument as a colour, what colour would it be? Why?\r
\r
![](/assets/img/p10/11.jpg)\r
5. In what opera plot might this instrument be used? What role does it play?\r
\r
![](/assets/img/p10/12.jpg)\r
6. What role do you think quyi plays in Shatou culture?\r
\r
![](/assets/img/p10/13.jpg)\r
After the tour, the group moved to the Bozhai Book House to begin the second part of the workshop — the creation session. After hearing the instructor explain the principles of printmaking, the appreciation of printmaking works, and the methods of paperboard printmaking, participants began creating their quyi paperboard printmaking canvas bags.\r
\r
![](/assets/img/p10/14.png)\r
The children first chose their favourite instrument shape, drew a sketch based on it, then transferred the sketch onto cardboard, "dividing it into layers."\r
\r
![](/assets/img/p10/15.png)\r
Copying one component, then another\r
\r
![](/assets/img/p10/16.jpg)\r
Creative play, bathed in sunlight\r
\r
![](/assets/img/p10/17.png)\r
Next, children and parents divided the work, cutting out and pasting the instrument parts from the draft in turn, completing the most crucial plate-making work. In this step participants had to keep focused and patient, pasting paper layer by layer to create height differences, finally printing a one-of-a-kind quyi print.\r
\r
![](/assets/img/p10/18.png)\r
Swipe left and right to see more photos~\r
\r
![](/assets/img/p10/19.png)\r
With the help of the instructing teachers and volunteers, the children inked up their cardboard works, printed them onto canvas bags, and added rich decorative elements.\r
\r
![](/assets/img/p10/20.png)\r
Young artists from the Guangzhou Academy of Fine Arts guiding the children hand in hand\r
\r
![](/assets/img/p10/21.png)\r
Swipe left and right to see more fun quyi paperboard printmaking creations~\r
\r
![](/assets/img/p10/22.png)\r
Workshop group photo, swipe to see more\r
\r
![](/assets/img/p10/23.png)\r
Through the joint efforts of the Shatou Community Residents' Committee of Jun'an Town and local veteran quyi artists, quyi culture has been truly and effectively passed on. The quyi sounds threading through the streets and lanes make daily life more interesting, while the sound of gongs and drums makes important festivals more festive and lively.\r
\r
![](/assets/img/p10/24.png)\r
This parent-child quyi paperboard printmaking co-creation workshop focused on introducing Shatou Community's quyi culture, spreading and passing on quyi culture through artistic expression. The existence of quyi fills Shatou Community with vitality and spirit; we hope this workshop can bring Shatou's quyi culture even further into people's hearts.\r
\r
![](/assets/img/p10/25.png)\r
This workshop was the first event held officially since Omni-here Studio moved into Jun'an Shatou Community. We hope neighbours will keep following information from the Shatou Community Residents' Committee of Jun'an Town and the Omni-here Studio account, and watch out for event news. In the future Omni-here Studio will bring everyone more rich and interesting activities!\r
\r
![](/assets/img/p10/26.png)\r
Omni-here Studio location: opposite the health service station of Shatou Community, Jun'an Town, Shunde District, Foshan\r
\r
![](/assets/img/p10/27.png)\r
(In front of the Huang Clan Ancestral Hall)\r
\r
![](/assets/img/p10/28.png)\r
Opening hours 14:00–20:00\r
\r
![](/assets/img/p10/29.jpg)\r
Omni-here Studio members\r
\r
![](/assets/img/p10/30.jpg)\r
Liu Tingxin, member of the Guangzhou Academy of Fine Arts graduation creation group (Omni-here Studio), research direction social aesthetic education, skilled at unearthing community culture and presenting it through artistic transformation. Rich experience in co-creating art workshops.\r
\r
![](/assets/img/p10/31.jpg)\r
Wei Lan, member of the Guangzhou Academy of Fine Arts graduation creation group (Omni-here Studio). Skilled in handicraft creation and photography. Experience in theatre project creation and execution, art education and design project planning; hopes for more diverse aesthetic-education practice and creative exploration.\r
\r
![](/assets/img/p10/32.jpg)\r
He Yiting, member of the Guangzhou Academy of Fine Arts graduation creation group (Omni-here Studio). Skilled in photography, graphic design, handicraft. Experience related to art education; hopes to explore aesthetic education in a light, interesting way.\r
\r
![](/assets/img/p10/33.jpg)\r
Mao Ze'en, member of the Guangzhou Academy of Fine Arts graduation creation group (Omni-here Studio), craft direction. Skilled at handicraft production, with some relevant art-education experience.\r
\r
![](/assets/img/p10/34.jpg)\r
Sea Urchin, companion of the Guangzhou Academy of Fine Arts graduation creation group (Omni-here Studio) members; skilled at finding good food, fond of wandering everywhere, with rich experience getting along with humans.\r
\r
![](/assets/img/p10/35.jpg)\r
Other kinds of activities Omni-here Studio will hold later will be announced in advance through the account's posts; friends who are interested can follow the account and watch for the posts.\r
\r
![](/assets/img/p10/36.jpg)\r
Come quickly to Omni-here Studio\r
\r
![](/assets/img/p10/37.jpg)\r
Enjoy the fun of playing for free\r
\r
![](/assets/img/p10/38.png)\r
Co-create an even more colourful community cultural life\r
\r
![](/assets/img/p10/39.jpg)\r
Scan the code to join the Omni-here happy group and never miss a fun event\r
\r
![](/assets/img/p10/40.jpg)\r
QR code valid for 7 days (before 19 April 2024)\r
\r
![](/assets/img/p10/41.png)\r
Scan the code to follow Omni-here Studio, co-create aesthetic-education activities\r
\r
![](/assets/img/p10/42.jpg)\r
About Omni-here Studio\r
\r
![](/assets/img/p10/43.png)\r
Omni-here Studio is a graduation project group formed by final-year students from the Guangzhou Academy of Fine Arts, based in the Shatou Community with the support of its Residents' Committee. The studio focuses on the quyi culture and community life of Shatou, creating more playful interactions with the community and its residents, telling the story of Shatou through artistic creation!\r
\r
![](/assets/img/p10/44.jpg)\r
Supporting organisations\r
\r
Organiser: Shatou Community Residents' Committee of Jun'an Town, Shunde District, Foshan; School of Art Education of the Guangzhou Academy of Fine Arts\r
\r
Supporting organisations: Guangzhou Academy of Fine Arts; School of Art Education of the Guangzhou Academy of Fine Arts; Family Planning Association of Shatou Community, Jun'an Town\r
\r
Shatou Community Residents' Committee of Jun'an Town; Child-Friendly City; Xinzao Art Study\r
\r
Shunde District Community Elderly Care Service Centre; Women's Federation of Shatou Community, Jun'an Town\r
\r
Teaching team: Liu Tingxin, Mao Ze'en, Wei Lan, Huang Peiling; Gong-and-drum demonstration team: Huang Yunxi, Ouyang Yongtong, Huang Zejin, Huang Enzheng, Huang Zhihao, Li Yixuan\r
\r
Photography: Wei Lan\r
\r
Account editor: Liu Tingxin\r
\r
Images and text: Wei Lan, Liu Tingxin\r
\r
Review: Wang Chaohong, Huang Yanwen, He Yiting\r
`,e0=`---\r
title: "【工作坊回顾】亲子曲艺纸板画共创工作坊"\r
date: "2024-04-12"\r
categories: "工作坊"\r
tags: ""\r
thumb: "/assets/img/p10/01.gif"\r
lang: zh\r
slug: "paperboard-puppet"\r
order: 10\r
excerpt: "2024年3月23日星期六，来自广州美术学院的四位青年艺术家创立的咩都有工作室联合佛山顺德区均安镇沙头居委会一同举办了“…"\r
---\r
\r
2024年3月23日星期六，来自广州美术学院的四位青年艺术家创立的咩都有工作室联合佛山顺德区均安镇沙头居委会一同举办了“奋进百千万，曲艺文化有传承”亲子曲艺纸版画工作坊。\r
\r
![](/assets/img/p10/01.gif)\r
在咩都有工作室成员的引导下，参与者于温和舒适的春风中，一同踏上了曲艺文化探索之旅。\r
\r
![](/assets/img/p10/02.png)\r
在导览者刘婷欣的带领下，队伍先来到了沙头社区“曲艺文化一条街”的第一站——沙头曲艺展览馆。展览馆内陈列有曲艺乐器、粤剧剧本、旧乐谱、旧戏服等，馆内详尽地介绍了沙头社区曲艺文化的历史及发展。\r
\r
![](/assets/img/p10/03.png)\r
参与者们跟随导览员的讲解，以学习纸上的问题为思考起点，认真观看厅内陈列并吸收知识，对沙头曲艺文化基本情况进行了迅速而全面的了解，为接下来的纸版画创作做好知识铺垫。\r
\r
![](/assets/img/p10/04.png)\r
导览环节的第二站，大家寻着热闹的锣鼓声来到了锣鼓卜卜斋。为了培养曲艺文化接班人，沙头社区居民委员会与退休的锣鼓传承人黄仲甜先生联合组建了锣鼓教学培训空间。每当暑假来临时，社区里6-16岁的青少年均可加入免费的锣鼓培训班。\r
\r
![](/assets/img/p10/05.jpg)\r
几位锣鼓“小老师”此时正在认真地进行合奏展示。工作坊参与者们欣赏了锣鼓合奏后，在小老师们的耐心指导下尝试了乐器演奏，探索不同乐器发出的多样声音。\r
\r
![](/assets/img/p10/06.png)\r
在体验的过程中，参与者也根据手中的导学纸张思考着以下问题：\r
\r
![](/assets/img/p10/07.jpg)\r
1.锣鼓声给你带来怎么样的感受？\r
\r
![](/assets/img/p10/08.png)\r
2.当你敲击这个乐器时，它的声音有什么特点？给你带来什么样的感觉？\r
\r
![](/assets/img/p10/09.jpg)\r
3.当你听到这个乐器的声音时，你联想到了什么样的情感或故事？\r
\r
![](/assets/img/p10/10.jpg)\r
4.如果你把这个乐器想象成一种颜色，它会是什么颜色？为什么？\r
\r
![](/assets/img/p10/11.jpg)\r
5.这个乐器可能会在什么戏曲情节中被使用？它有什么作用呢？\r
\r
![](/assets/img/p10/12.jpg)\r
6.你觉得曲艺对于沙头文化有着怎样的作用？\r
\r
![](/assets/img/p10/13.jpg)\r
导览环节结束后，参与者队伍移步至博斋书屋开启工作坊的第二部分——创作环节。在听导师讲解完版画的原理、版画作品鉴赏以及纸版画的创作方式后，参与者便开始了曲艺纸版画帆布包的创作。\r
\r
![](/assets/img/p10/14.png)\r
小朋友首先选择了自己喜欢的乐器造型，以其为基础画出造型草图，随后将草图“分好图层”转印至卡纸上。\r
\r
![](/assets/img/p10/15.png)\r
复写完一个部件再接着另一个部件\r
\r
![](/assets/img/p10/16.jpg)\r
在阳光的沐浴下进行趣味创作\r
\r
![](/assets/img/p10/17.png)\r
接着小朋友与家长分工合作，将草稿中的乐器部件依次剪下、粘贴，完成最为关键的制版工作。参与者在这个环节中都需要保持着专注与耐心，通过将纸张一层一层的粘贴，形成高度差，最后印制出独一无二的曲艺版画。\r
\r
![](/assets/img/p10/18.png)\r
左右滑动查看更多照片~\r
\r
![](/assets/img/p10/19.png)\r
在指导老师和志愿者们的帮助下，小朋友们给自己的纸板作品刷好油墨，印在帆布包上，并添增丰富的装饰元素。\r
\r
![](/assets/img/p10/20.png)\r
来自广州美术学院的青年艺术家手把手地指导小朋友\r
\r
![](/assets/img/p10/21.png)\r
左右滑动查看更多趣味曲艺纸板画创作~\r
\r
![](/assets/img/p10/22.png)\r
工作坊集体合影，左右滑动查看更多\r
\r
![](/assets/img/p10/23.png)\r
在均安镇沙头社区居民委员会与当地曲艺老艺人的共同努力下，曲艺文化得到了真正有效的传承。穿梭于大街小巷的曲艺声使日常生活变得更为有趣，锣鼓的声音则让重要节日变得更为喜庆、热闹。\r
\r
![](/assets/img/p10/24.png)\r
本次亲子曲艺纸板画共创工作坊着重介绍了沙头社区的曲艺文化，通过艺术的表达将曲艺文化进行传播与传承。曲艺的存在令沙头社区充满了活力与精气神，希望通过本次工作坊能让沙头社区的曲艺文化更进一步地深入到群众心中。\r
\r
![](/assets/img/p10/25.png)\r
本次工作坊活动是咩都有工作室入驻均安沙头社区正式举办的第一场活动，望各位邻里持续关注均安镇沙头社区居民委会信息以及咩都有工作室公众号，多多留意活动信息。今后咩都有工作室将会为大家带来更多丰富有趣的活动！\r
\r
![](/assets/img/p10/26.png)\r
咩都有工作室地点佛山顺德区均安镇沙头社区的卫生服务站对面\r
\r
![](/assets/img/p10/27.png)\r
（黄氏大宗祠前面）\r
\r
![](/assets/img/p10/28.png)\r
开放时间14:00-20:00\r
\r
![](/assets/img/p10/29.jpg)\r
咩都有工作室成员\r
\r
![](/assets/img/p10/30.jpg)\r
刘婷欣，广州美术学院毕业创作小组（咩都有工作室）成员，研究方向为社会美育，擅长挖掘社区文化，并通过艺术转化进行呈现。有丰富的艺术工作坊共创经验。\r
\r
![](/assets/img/p10/31.jpg)\r
魏蓝，广州美术学院毕业创作小组（咩都有工作室）成员。擅长手工艺创作、摄影。有戏剧项目创作执行、美术教育和设计项目策划经验，希望进行更加多元的美育实践和创作探索。\r
\r
![](/assets/img/p10/32.jpg)\r
何毅婷，广州美术学院毕业创作小组（咩都有工作室）成员。擅长摄影、平面设计、手工艺。有艺术教育相关经验，希望以轻松有趣的方式进行美育探索。\r
\r
![](/assets/img/p10/33.jpg)\r
毛泽恩，广州美术学院毕业创作小组（咩都有工作室）成员，工艺方向。擅长手工艺品制作，有一定的艺术教育相关经验。\r
\r
![](/assets/img/p10/34.jpg)\r
海胆，广州美术学院毕业创作小组（咩都有工作室）成员的伙伴，擅长寻找美食，爱好到处乱串，有丰富的和人类相处经验。\r
\r
![](/assets/img/p10/35.jpg)\r
咩都有工作室后续展开的其它类型活动，将会以公众号推文的形式提前告知大家，感兴趣的小伙伴可以关注公众号并留意推文。\r
\r
![](/assets/img/p10/36.jpg)\r
大家快来咩都有工作室\r
\r
![](/assets/img/p10/37.jpg)\r
一起享受免费玩的乐趣\r
\r
![](/assets/img/p10/38.png)\r
一起打造更加多彩的社区文化活动\r
\r
![](/assets/img/p10/39.jpg)\r
扫码加入咩都有快乐群，趣味活动不错过\r
\r
![](/assets/img/p10/40.jpg)\r
二维码7天内（2024年4月19日前）有效\r
\r
![](/assets/img/p10/41.png)\r
扫码关注咩都有工作室，美育活动齐共创\r
\r
![](/assets/img/p10/42.jpg)\r
关于咩都有工作室\r
\r
![](/assets/img/p10/43.png)\r
咩都有工作室是由广州美术学院的大四学生组建的毕业设计小组，在沙头社区居委会的支持下驻扎于沙头社区。咩都有工作室聚焦于沙头社区的曲艺文化和社区生活，与社区和居民产生更多有趣的互动，一起通过艺术创作讲述沙头社区的故事！\r
\r
![](/assets/img/p10/44.jpg)\r
支持单位\r
\r
主办单位：佛山市顺德区均安镇沙头社区居民委员会 广州美术学院美术教育学院\r
\r
支持单位：广州美术学院 广州美术学院美术教育学院 均安镇沙头社区计生协会\r
\r
均安镇沙头社区居民委员会 儿童友好城市 新造艺术研学\r
\r
顺德区社区养老服务中心 均安镇沙头社区妇女联合会\r
\r
教师团队：刘婷欣 毛泽恩 魏蓝 黄佩玲锣鼓示范团队：黄芸熙 欧阳泳彤 黄泽锦 黄恩政 黄志浩 李逸轩\r
\r
摄影：魏蓝\r
\r
公众号编辑：刘婷欣\r
\r
图片及文案：魏蓝 刘婷欣\r
\r
审核：王朝虹 黄艳雯 何毅婷\r
`,t0=`---\r
title: "Workshop Review | Welcoming Spring Together in Shatou, Shunde!"\r
date: "2025-01-18"\r
categories: "Workshop"\r
tags: ""\r
thumb: "/assets/img/p9/01.gif"\r
lang: en\r
slug: "shatou-spring"\r
order: 9\r
excerpt: "A printmaking calendar workshop in Shatou Community, welcoming the 2025 New Year."\r
---\r
\r
During Omni-here Art Group's art residency in Shatou Community, we visited neighbours and integrated into local life, exploring our surroundings around Shatou's quyi culture. We leafed through the Shatou village chronicle, tracing history along the traces present in the village today.\r
\r
![](/assets/img/p9/01.gif)\r
On 15 January 2025, the group held a printmaking calendar workshop in Shatou Community; this article looks back on it.\r
\r
![](/assets/img/p9/02.gif)\r
While the members were active in Shatou Community, we observed that calendars are a constant presence in residents' homes; when talking about dates, people habitually leaf through the calendar and mark and record on it.\r
\r
![](/assets/img/p9/03.gif)\r
In the impression of us four post-2000 members, paper calendars had long since been replaced by phone calendars and various scheduling apps. These interactions of Shatou villagers with calendars reawakened our memory of paper calendars — these calendars of different styles carry everyone's memories and also offer a prospect of the future. In the interaction between person and calendar there seems to arise a more intimate way of connecting person and time.\r
\r
![](/assets/img/p9/04.jpg)\r
A calendar in a Shatou villager's home\r
\r
![](/assets/img/p9/05.jpg)\r
(Swipe to see more)\r
\r
![](/assets/img/p9/06.gif)\r
So, as the 2025 New Year approached, we decided to hold an easy-to-pick-up printmaking calendar workshop at the Shatou Book House, using foam printmaking as a medium to lead everyone in making their own calendars by hand, turning their Shatou memories and New Year prospects into images printed on the calendar.\r
\r
![](/assets/img/p9/07.gif)\r
We hoped, in the co-creating process, to hear the stories everyone shared and to feel, together with everyone, the joy of improvisation and collaborative communication through printmaking materials, so as to bring the neighbours a bit of New Year flavour!\r
\r
![](/assets/img/p9/08.jpg)\r
On 15 January, we came to Shatou Community, raised the roller shutter, and Omni-here Studio's Shatou branch opened once again!\r
\r
![](/assets/img/p9/09.gif)\r
We prepared the materials needed for the workshop in the studio and continued advancing our printmaking-material experiments. In the process, neighbours, as usual, dropped by on their way past, casually pulled up a chair and sat down, chatted about daily life with us, shared recent news, and offered some guidance on our event.\r
\r
![](/assets/img/p9/10.png)\r
Setting up the event\r
\r
![](/assets/img/p9/11.jpg)\r
It is exactly this residency everyday that let us truly feel a sense of belonging — we were finally no longer that group of strange outsiders suddenly appearing in the village.\r
\r
![](/assets/img/p9/12.jpg)\r
In the afternoon the workshop officially began!\r
\r
![](/assets/img/p9/13.jpg)\r
Omni-here Art Group members set up the venue together and prepared the printmaking tools, opening the doors to welcome the guests, who arrived as promised. Community youth who came early to take part in the activity proactively helped us with the workshop preparation, becoming our volunteers and helping keep order at the workshop.\r
\r
![](/assets/img/p9/14.jpg)\r
Workshop participants spanned all ages — elders, young and middle-aged adults, and children all took part.\r
\r
![](/assets/img/p9/15.jpg)\r
Swipe left and right to see more\r
\r
![](/assets/img/p9/16.jpg)\r
At the start of the workshop, guided by the questions we prepared on the study sheets, everyone looked back on their own daily experience and shared their observations of the community with each other. In the exchange, everyone realised that Shatou Community had undergone all kinds of small changes in this short period — for example, the manhole covers had been redesigned with shapes of quyi instruments. It is exactly these little changes that keep shaping today's Shatou.\r
\r
![](/assets/img/p9/17.jpg)\r
Based on the discussion of these questions, participants drew their clearest Shatou memories on draft paper, adding more graphic elements to their creation and making good wishes for the New Year.\r
\r
![](/assets/img/p9/18.gif)\r
Swipe to see the workshop scene\r
\r
![](/assets/img/p9/19.jpg)\r
Next, the group members introduced the principle of printmaking to the participants and demonstrated the process of foam printmaking. Everyone focused on carving their drafts onto the foam boards.\r
\r
![](/assets/img/p9/20.jpg)\r
An Omni-here member explaining\r
\r
![](/assets/img/p9/21.jpg)\r
The group members worked in turns to help the participants cut out the carved image elements, and guided them in using ink, rollers, baren and wooden mushrooms and other printmaking tools to print the images. Everyone overcame one difficulty after another in the printing process, completed their works, and broke into satisfied smiles.\r
\r
![](/assets/img/p9/22.png)\r
Selected works by participants\r
\r
![](/assets/img/p9/23.png)\r
Everyone admired and commented on each other's images; amid much laughter, the group members and workshop participants held up their works and took a group photo together.\r
\r
![](/assets/img/p9/24.jpg)\r
Swipe left and right to see the group photo\r
\r
![](/assets/img/p9/25.png)\r
The workshop concluded successfully!\r
\r
![](/assets/img/p9/26.jpg)\r
"We took a freshly made quyi-themed printmaking calendar to Uncle Bangsheng's home, invited to a hotpot together. When Brother Sheng saw the calendar in our hands, he immediately led us to the wall beside us. There he yanked down and tossed away the 2024 calendar whose edges had curled slightly from damp, saying with a laugh, 'This one's expired!', and hung our workshop's result up in its place. Watching our creation finally begin its mission hung in a resident's home, we felt great warmth and honour."\r
\r
![](/assets/img/p9/27.jpg)\r
"In the past, when I ran art workshops, I hoped everyone would complete all the steps as independently as possible, but in fact not everyone can manage everything with ease — for example this drawing part. I told everyone that if it felt difficult, we could just draw the difficult parts for them, and they could lean on us freely; after all, the original intention of the workshop is to hope everyone can be happy, not to feel pressure. In the end, seeing everyone's heartfelt pride after finishing the calendars, I felt this was really wonderful!"\r
\r
![](/assets/img/p9/28.jpg)\r
"During (the workshop) I felt that the process of carving the print was deepening and affirming some memory I had of a place. After all, memory is blurry, but printmaking carves out the edges of these blurry memories bit by bit. When printing, the forms that emerged quite exceeded my expectations."\r
\r
— excerpted from the Omni-here Work Diary\r
\r
2025.1.15\r
\r
Contact us\r
\r
Opposite the Shatou Community Health Service Station, Jun'an Town, Shunde District, Foshan\r
\r
(In front of the Huang Clan Ancestral Hall)\r
\r
Scan the code to join the Omni-here happy group and never miss a fun event\r
\r
Same name across all platforms, welcome to follow~\r
\r
Supporting organisations\r
\r
Organised by: Omni-here Art Group\r
\r
Photography: Li Runjian\r
\r
Editor: He Yiting\r
\r
Speaker: Liu Tingxin\r
\r
Text: Wei Lan\r
\r
Supporting organisations:\r
\r
Guangdong Desheng Community Charitable Foundation "Deyi Youth Public Welfare Action", Shatou Community Residents' Committee of Jun'an Town, Ergao Dance Production EDPG, Omni-here Studio\r
`,n0=`---\r
title: "【工作坊回顾】和咩都有一起，在顺德沙头迎新春！"\r
date: "2025-01-18"\r
categories: "工作坊"\r
tags: ""\r
thumb: "/assets/img/p9/01.gif"\r
lang: zh\r
slug: "shatou-spring"\r
order: 9\r
excerpt: "咩都有小组在沙头社区进行艺术驻地的过程中走访居民邻里、融入当地生活，围绕着沙头曲艺文化探索着周遭。我们翻阅沙头村史，沿着…"\r
---\r
\r
咩都有小组在沙头社区进行艺术驻地的过程中走访居民邻里、融入当地生活，围绕着沙头曲艺文化探索着周遭。我们翻阅沙头村史，沿着当下沙头村内的痕迹追溯历史。\r
\r
![](/assets/img/p9/01.gif)\r
2025年1月15日，小组在沙头社区举办了一次版画年历工作坊，借此文进行回顾。\r
\r
![](/assets/img/p9/02.gif)\r
在小组成员活跃于沙头社区的过程中，观察到在各位居民家中年历是常备物品，大家会在谈论日期时习惯性地翻阅年历，在上面进行勾画记录。\r
\r
![](/assets/img/p9/03.gif)\r
在我们四位00后小组成员的印象中，纸质年历早已被手机电子日历以及各类日程规划app取代。沙头村民的这些与日历的互动重新唤起了我们对纸质年历的记忆，这些不同样式的日历承载着大家的回忆，也提供了对未来的展望。在人和日历的互动中似乎产生了一种人与时间之间更加亲密的连结方式。\r
\r
![](/assets/img/p9/04.jpg)\r
沙头村一村民家中的年历\r
\r
![](/assets/img/p9/05.jpg)\r
（滑动查看更多）\r
\r
![](/assets/img/p9/06.gif)\r
由此，在2025新春到来之际，我们决定在沙头书屋举办一场易上手的版画年历工作坊，以吹塑版画为媒介带领大家一同亲手制作独属自己的年历，将自己的沙头记忆以及新春展望化作图像的创作印于年历之上。\r
\r
![](/assets/img/p9/07.gif)\r
我们希望在共创过程中听听大家分享的故事，和大家一同用版画材料体会即兴创作和协作沟通的乐趣，以期给社区的邻里们带来一些年味儿！\r
\r
![](/assets/img/p9/08.jpg)\r
1月15日，我们来到沙头社区，升起卷帘门，咩都有工作室沙头分室再次开张！\r
\r
![](/assets/img/p9/09.gif)\r
我们在工作室里准备着工作坊需要的物资，并继续推进着版画材料实验。在这个过程中，邻里们像往常一样走过路过顺便前来串一串门，顺手拉过一张椅子随意坐下，和我们唠起家常、分享近期新鲜事，并给我们的活动提供一些指导意见。\r
\r
![](/assets/img/p9/10.png)\r
活动布置现场\r
\r
![](/assets/img/p9/11.jpg)\r
正是这种驻地日常让我们真正感受到一种归属感——我们终于不再是突然出现在村落里的那群陌生的外来者了。\r
\r
![](/assets/img/p9/12.jpg)\r
下午工作坊正式开始！\r
\r
![](/assets/img/p9/13.jpg)\r
咩都有小组成员一起布置好场地，准备好版画工具，开门迎客，大家如约而至。提前到来参加活动的社区青年主动帮助我们进行工作坊的准备工作，成为我们的志愿者，协助维持工作坊的秩序。\r
\r
![](/assets/img/p9/14.jpg)\r
工作坊参与者覆盖全年龄段，长者、中青年和儿童共同参与。\r
\r
![](/assets/img/p9/15.jpg)\r
左右滑动查看更多\r
\r
![](/assets/img/p9/16.jpg)\r
工作坊的开始，大家在我们准备的导学案问题引导下回溯自身的日常经验，互相分享自己的社区观察。在交流的过程中，大家意识到沙头社区在这短短一段时间之中发生了各种细小的改变，例如井盖的外观已结合起曲艺乐器的形状进行了重新设计。正是这些一点点的改变不断塑造着当下的沙头形象。\r
\r
![](/assets/img/p9/17.jpg)\r
以这些问题讨论为基，参与者们将自己记忆中最为明晰的沙头记忆画在稿纸上，对自己的创作加入更多图形元素对新的一年进行美好祈愿。\r
\r
![](/assets/img/p9/18.gif)\r
滑动查看工作坊现场\r
\r
![](/assets/img/p9/19.jpg)\r
接着，小组成员向参与者们介绍了版画制作的原理，演示吹塑版画的制作过程。大家专注地将自己的创作草稿刻制在吹塑板上。\r
\r
![](/assets/img/p9/20.jpg)\r
咩都有组员正在讲解中\r
\r
![](/assets/img/p9/21.jpg)\r
小组成员们分工协助参与者们将他们刻制完成的画面元素裁切下来，并指导他们使用油墨、滚筒、马莲以及木蘑菇等版画工具进行画面印制。大家接连克服印制过程中的种种难题，完成了自己的作品，露出了满意的笑容。\r
\r
![](/assets/img/p9/22.png)\r
参与者作品节选\r
\r
![](/assets/img/p9/23.png)\r
大家互相欣赏评论着其他人的画面，在一片欢笑之中，小组成员和工作坊参与者们举起作品，一起拍下大合照。\r
\r
![](/assets/img/p9/24.jpg)\r
左右滑动查看合照\r
\r
![](/assets/img/p9/25.png)\r
工作坊圆满结束！\r
\r
![](/assets/img/p9/26.jpg)\r
“我们带着一份新鲜创作的曲艺主题版画年历来到邦胜叔家，应邀和大家一起打边炉。昇哥看到我们手中拿着的年历，立马指引我们来到旁边的墙壁。只见他一把将墙上因潮湿页面边缘稍稍翘起的2024年年历扯下丢掉，一边笑着说“这个过期了！”，一边把我们的工作坊成果挂上墙取而代之。我们看着创作被挂在居民家中终于开始了它的使命，倍感温馨与荣幸。”\r
\r
![](/assets/img/p9/27.jpg)\r
“以前的我开展艺术工作坊，会希望大家能尽可能地独立地完成所有环节，但其实部分并不是所有人都能做到信手拈来的，比如这次的绘画环节。我和大家说，如果感到困难，我们能直接帮大家画出觉得困难的部分，大家可以尽情的依靠我们，毕竟工作坊开展的初衷就是希望大家可以开心，而不是感到压力。最后看到大家完成年历后发自内心的自豪，就觉得这件事情真的太棒了！”\r
\r
![](/assets/img/p9/28.jpg)\r
“在（工作坊）过程中感觉，版画雕刻的过程，有在加深和肯定我对一个地方的某种记忆。毕竟回忆是模糊的，但版画会将这些模糊记忆的边缘一点点的雕刻出来。在翻印的时候，出来的图案形态，蛮超出自己的期待的。”\r
\r
——节选自《咩都有工作日记》\r
\r
2025.1.15\r
\r
联系我们\r
\r
佛山顺德区均安镇沙头社区卫生服务站对面\r
\r
（黄氏大宗祠前面）\r
\r
扫码加入咩都有开心群，趣味活动不错过\r
\r
全平台同名，欢迎关注~\r
\r
支持单位\r
\r
组织：咩都有小组（Omni-here Art Group)\r
\r
摄影：李润坚\r
\r
编辑：何毅婷\r
\r
主讲：刘婷欣\r
\r
文案：魏蓝\r
\r
支持单位：\r
\r
广东省德胜社区慈善基金会“德益青年公益行动”、均安镇沙头社区居民委员会、二高表演EDPG、咩都有工作室\r
`,r0=`---\r
title: "If One Day, I Start to Sour | Ditan 2026 Review 03"\r
date: "2026-12-06"\r
categories: "Review"\r
tags: ""\r
thumb: "/assets/img/p3/01.jpg"\r
lang: en\r
slug: "start-to-sour"\r
order: 3\r
excerpt: "How do we perceive invisible microorganisms? Omni-here's long-term collective research on fermentation."\r
---\r
\r
Ditan 2026 Creative Review 03\r
\r
Omni-here and "Yes, I Am Fermenting"\r
\r
![](/assets/img/p3/01.jpg)\r
Microorganisms we cannot see — how might we perceive their existence?\r
\r
"Omni-here" is an interdisciplinary art collective whose members come from visual art, dance choreography, art history and human geography. Early this year, they began a long-term collective study and co-creation around fermented food, titled "Yes, I Am Fermenting."\r
\r
![](/assets/img/p3/02.jpg)\r
Starting from learning to make fermented foods themselves, Omni-here used theatre performance and body workshops to lead everyone through everyday human life into a microscopic world built of micron-wide lactic-acid bacteria and yeast.\r
\r
🎦 Watch the interview with Omni-here\r
\r
![](/assets/img/p3/03.jpg)\r
"Through bodily, physical learning, we learn fermentation knowledge that may not be sayable in words."\r
\r
Omni-here's first step in "fermenting" was to step into other people's kitchens as apprentices.\r
\r
![](/assets/img/p3/04.jpg)\r
"Some things can be put into words — what goes into a recipe, what the proportions are. But many more things are things practitioners do so often they take them for granted, and it's hard to say them directly. So we can only learn by following them in person, observing, imitating, and then doing it ourselves afterwards."\r
\r
Omni-here hopes to gather these bodily memories into a kind of archive.\r
\r
![](/assets/img/p3/05.jpg)\r
Folk fermentation masters visited (partial)\r
\r
Michael makes sourdough at Yinlin Farm. His way of making bread is very different from other bakers. He waits slowly for it to ferment: preparing the dough in advance, letting it chill, giving it a longer fermentation time.\r
\r
![](/assets/img/p3/06.jpg)\r
Image provided by the artist\r
\r
Jessie makes kombucha, enzymes and compost at home. She uses enzymes to make shampoo, soap, body wash and more. She also has her own vegetable plot, turning leftovers and tea into nutrients. She even uses yeast to make drinking water and stay healthy. Everything in her life is connected to yeast.\r
\r
![](/assets/img/p3/07.jpg)\r
Image provided by the artist\r
\r
Uniqlo is an anthropologist from Korea. He makes kimchi and many fruit wines at home. His way of making kimchi is especially loose — he adds whatever interesting ingredient he sees, and loves running experiments of his own.\r
\r
![](/assets/img/p3/08.jpg)\r
Image provided by the artist\r
\r
Omni-here found that many people's fermentation methods are very loose: within a basic framework they rarely go wrong, but the flavour varies each time. Runjian said they find this quite fascinating.\r
\r
![](/assets/img/p3/09.jpg)\r
For Lin, who brews beer, this "looseness" is a new attempt. Beer brewing is a very modern, industrialised, systematised concept — "the moment you slack off or are careless, it often drifts away from the direction you originally designed."\r
\r
But much folk fermentation practice pushes control to the background, fostering the microorganisms you want and naturally suppressing harmful strains. "We're not trying to eliminate everything, but to let what we want take the dominant position and let it govern the whole fermentation."\r
\r
![](/assets/img/p3/10.jpg)\r
Lin's fermentation map | image provided by the artist\r
\r
"Starters are tiny microorganisms — something very hard to perceive."\r
\r
![](/assets/img/p3/11.jpg)\r
While learning to make bread with Michael, Runjian noticed the hand movements Michael used when working the dough and later folded them into the theatre performance: "Although the dance in the end is abstract, I think about his technique during making — that pushing, that kneading, that process of growing together with the fermenting substance."\r
\r
There is a "Fermentation God" segment inspired by Jessie; in her description the fermentation liquid is like holy water, carrying a kind of divinity. Omni-here believes fermentation is a ritual: through it, more perception of microscopic events opens up — you pay attention to weather, to temperature, and a feeling of caring begins to emerge.\r
\r
![](/assets/img/p3/12.jpg)\r
Wei Lan further explains the role of the "Fermentation God" in the performance. "It's hard to imagine microorganisms in a personified way, and so hard to feel empathy for them." Omni-here tries, through this character, to let the audience gradually shift from a human identity to a microorganism's perspective to feel change.\r
\r
The Fermentation God | image provided by the artist\r
\r
![](/assets/img/p3/13.jpg)\r
During the performance, a bottle of beer was fermenting in the theatre corridor. Lin had started brewing it a few days before the show and brought it into the theatre to keep fermenting. After the performance, the audience could take it home for a second fermentation — drinkable in 5–7 days.\r
\r
Lin had not brewed outside his home for a long time; the equipment and materials were less ample than at home, which made him a little uneasy during brewing. At first, to better show the jar to the audience, they took off its light-blocking cover. In the end Lin decided to wrap it up again — he would rather the beer not be exposed to light. "I have a feeling of treasuring and tending it."\r
\r
![](/assets/img/p3/14.jpg)\r
To Lin, this bottle of beer drifting outside the whole field also neatly presents a contrast: "Time on stage is choreographed, can be compressed or stretched, made to be shown to others. But the fermenting beer is time that cannot be compressed — its fermentation rhythm is just that, the yeast developing on its own."\r
\r
Beer fermenting in the theatre | image provided by the artist\r
\r
![](/assets/img/p3/15.jpg)\r
"Both climate change and fermentation are things on a scale different from what humans are used to."\r
\r
"One day I woke up and began to sour." This is an opening Omni-here left for creative writing in the public workshop "A Rough Guide to Cosmic Fermentation."\r
\r
![](/assets/img/p3/16.jpg)\r
One participant said: "Normally people don't describe their body this way, nor perceive the world this way — this is imagining the world from the subjective perspective of yeast or lactic-acid bacteria. It lets me think beyond the boundaries of this body."\r
\r
There was also a lot of eating and drinking in the workshop. Omni-here led everyone to make kimchi together, with kombucha, beer and bread on the table to taste. At the end, they shared their starters with the participants to take home and grow slowly.\r
\r
![](/assets/img/p3/17.jpg)\r
Swipe left for the workshop scene | image provided by the artist\r
\r
Looking back at the project, Wei Lan said that microorganisms are tiny and climate change is huge, and it's hard for people to feel a visceral sense of them — but once we truly start making fermented foods, tending a jar of kombucha, tending kimchi, we become very sensitive to the changes around us. Lolo believes that making fermentation is itself a process of opening the senses: it takes a long time, and one must accept that fermentation is closely tied to the environment, so we notice things we usually wouldn't.\r
\r
![](/assets/img/p3/18.jpg)\r
This article is compiled from\r
\r
artists' interviews and their accounts during talks\r
\r
![](/assets/img/p3/19.jpg)\r
Interview | Jianing\r
\r
Talk host | Atong\r
\r
![](/assets/img/p3/20.jpg)\r
Editing &amp; layout | Ming\r
\r
Visual design | lolo\r
\r
![](/assets/img/p3/21.jpg)\r
💬 Welcome to scan and join the group chat\r
\r
Don't miss the latest from Ditan Society\r
\r
*If the QR code expires, add the assistant on WeChat: eco-handmade, note: ditan group\r
\r
Ditan 2026 Creative Review\r
\r
01 | Bianjiaoliao and "Bianzhualiao: A Participatory Making about 'Landing'"\r
\r
02 | Dibaoatian and "The Tree-Hitting Company Ltd."\r
\r
About Ditan Society 2026\r
\r
Doudan Art Season\r
\r
Members selected this term\r
\r
Creative theme this term\r
\r
Project support\r
\r
A community of creative actors rooted in the Pearl River Delta, initiated by imPACKED in 2023, dedicated to responding to pressing social issues through participatory artistic action.\r
\r
Founded in 2020, it influences key actors to engage with public issues through community incubation, capacity building and collaborative facilitation, co-creating fascinating alternative public-participation experiences.\r
`,a0=`---\r
title: "如果有一天，我开始发酸｜2026地胆创作回顾03"\r
date: "2026-12-06"\r
categories: "回顾"\r
tags: ""\r
thumb: "/assets/img/p3/01.jpg"\r
lang: zh\r
slug: "start-to-sour"\r
order: 3\r
excerpt: "2026地胆创作回顾03…"\r
---\r
\r
2026地胆创作回顾03\r
\r
咩都有与《是的，我在发酵》\r
\r
![](/assets/img/p3/01.jpg)\r
看不见微生物，我们可以怎么感知它们的存在？\r
\r
“咩都有”是一个跨学科的艺术小组，成员来自视觉艺术、舞蹈编导、美术史、人文地理等领域。今年年初，他们开启了围绕发酵食物展开的长期集体研究与共同创作《是的，我在发酵》。\r
\r
![](/assets/img/p3/02.jpg)\r
从亲自学习制作发酵食物开始，咩都有通过剧场表演、身体工作坊等，带大家一起穿透人类的日常，进入由几微米宽的乳酸菌和酵母构成的微观世界。\r
\r
🎦看看咩都有的采访\r
\r
![](/assets/img/p3/03.jpg)\r
“通过身体、肢体上的学习，学到未必能从嘴上说出来的发酵知识。”\r
\r
咩都有开始“发酵”的第一步，是走进别人的厨房拜师学艺。\r
\r
![](/assets/img/p3/04.jpg)\r
“有些东西是能够用语言说出来的，比如配方里加什么、比例是多少；但还有很多东西，是实践者做得太多，已经习以为常的，很难直接说出来，所以我们只能亲身跟着他们学，去观察、模仿，事后再自己做。”\r
\r
咩都有希望让这些身体记忆集合成一种档案。\r
\r
![](/assets/img/p3/05.jpg)\r
拜访的民间发酵大师 （部分）\r
\r
麦可在银林农场做酸面包。他制作面包的手法和其他师傅非常不一样。他会慢慢地等待它发酵：提前准备面团，让它冷藏，有更长的发酵时间。\r
\r
![](/assets/img/p3/06.jpg)\r
图片由艺术家提供\r
\r
Jessie在家里做康普茶、酵素和堆肥。她会用酵素做洗发水、香皂、沐浴露等等。她还有一片自己的菜地，会将茶余剩饭转化为养分。她也会用酵母做饮用水，保持身体健康。她生活里的一切都和酵母有关。\r
\r
![](/assets/img/p3/07.jpg)\r
图片由艺术家提供\r
\r
优衣库是来自韩国的人类学家，他会在家里面做泡菜，也会做很多果酒。他做泡菜的方式特别粗放，看到什么好玩的料都会往里面加，喜欢自己做很多实验。\r
\r
![](/assets/img/p3/08.jpg)\r
图片由艺术家提供\r
\r
咩都有发现很多人的发酵手法是非常粗放的，在基础的操作框架之下不太会出错，但是每一次的口味会有偏差。润坚说，他们觉得这件事蛮迷人的。\r
\r
![](/assets/img/p3/09.jpg)\r
对做啤酒的阿霖来说，这种“粗放”是一种新的尝试。啤酒酿造是一个非常现代、工业化、体系化的概念，“只要一懒散或者不讲究，它经常会偏离你原来设计的方向。”\r
\r
但很多民间发酵实践会把控制退到后面，通过扶持想要的微生物，自然压制有害的菌株。“我们不是试图消灭一切，而是让想要的东西站在优势位置，由它掌管整个发酵。”\r
\r
![](/assets/img/p3/10.jpg)\r
阿霖的发酵地图｜图片由艺术家提供\r
\r
“菌种是非常小的微生物，是一个很难被感知到的东西。”\r
\r
![](/assets/img/p3/11.jpg)\r
在和麦可学做面包时，润坚留意到了他做面团时的手部动作，并融入进了后来的剧场表演，“虽然最后舞蹈是抽象的，但我会想着他在制作时的手法，那种推动，那种运，跟发酵物一起制作生长的过程。”\r
\r
有一段“发酵之神”表演，灵感来自于Jessie，在她的描述中，发酵液就像圣水一样，带有一种神性。咩都有认为，发酵就是一种仪式，通过发酵，对微观事件的更多感知就被打开了，关注天气，关注温度，就会开始有一些照顾的感觉产生。\r
\r
![](/assets/img/p3/12.jpg)\r
魏蓝进一步解释“发酵之神”在表演中的作用。“我们很难用一种人格化的方式去想像微生物，也就很难对它产生共情。” 咩都有试图通过这一角色，让观众从人类身份，慢慢过渡到微生物的视角去感受变化。\r
\r
发酵之神｜图片由艺术家提供\r
\r
![](/assets/img/p3/13.jpg)\r
在演出的同时，剧场走廊有一瓶正在发酵的啤酒。这是阿霖在演出前几天开始酿的啤酒，接着带到剧场中继续发酵。演出结束后，观众可以带回家进行二次发酵，5-7天后就可以喝了。\r
\r
阿霖很久没有在外面酿酒了，设备和材料不如在自己家里酿充足，这让他在酿造过程中有点惴惴不安。一开始为了更好地向观众展示这罐酒，他们将遮光保护罩拿掉了。后来阿霖还是决定把它包起来，他宁愿酒不要被光照到，“我对它有一种宝贝、照料的感觉。”\r
\r
![](/assets/img/p3/14.jpg)\r
在阿霖看来，这瓶游离于整个场域之外的酒，也巧妙地呈现出一种对照：“舞台上的时间是经过编排的、是可以被压缩或拉长的，是为了展现给别人看的。但是发酵中的酒，本身是不能被压缩的时间，它的发酵节奏就是那样，酵母就那里自己发展。”\r
\r
在剧场发酵的啤酒｜图片由艺术家提供\r
\r
![](/assets/img/p3/15.jpg)\r
“气候变化和发酵，都是一种和人类习以为常的尺度不一样的东西。”\r
\r
“有一天醒来，我开始发酸。”这是咩都有在公众工作坊“宇宙发酵指北”里，给创意写作留下的一个开头。\r
\r
![](/assets/img/p3/16.jpg)\r
一位参与者说：“平时大家不会这样去形容自己的身体，也不会这样去感知世界，这是以酵母或者乳酸菌的主观视角在想象这个世界，它可以让我脱离这具身体的边界去思考问题。”\r
\r
工作坊里还有很多吃吃喝喝的时间。咩都有带着大家一起做泡菜，桌上还有康普茶、啤酒和面包可以品尝。活动结束时，他们将自己的菌种分享给了参与者，让大家带回家慢慢养。\r
\r
![](/assets/img/p3/17.jpg)\r
左滑查看工作坊现场｜图片由艺术家提供\r
\r
回顾这个项目，魏蓝说，微生物很小，气候变化很大，人们很难对它们产生一种体认，但是当我们真正开始去制作发酵食物，去照料一罐康普茶，照料泡菜的时候，就会对候身边的变化变得非常的敏锐。lolo则认为，做发酵本身就是一个打开感官的过程，要经历漫长的过程，又要接受发酵与环境密切相关，因此会注意到平常不曾留意的东西。\r
\r
![](/assets/img/p3/18.jpg)\r
本文整理自\r
\r
艺术家采访及对谈活动中的叙述\r
\r
![](/assets/img/p3/19.jpg)\r
采访｜嘉宁\r
\r
对谈主持｜阿童\r
\r
![](/assets/img/p3/20.jpg)\r
编辑&amp;排版｜Ming\r
\r
视觉设计｜lolo\r
\r
![](/assets/img/p3/21.jpg)\r
💬欢迎扫码入群聊聊天\r
\r
不错过地胆社的最新信息\r
\r
*如果二维码过期，请加小助手微信：eco-handmade，备注：地胆群\r
\r
2026地胆创作回顾\r
\r
01｜边脚料与《边爪料：一场关于「落脚」的参与式造物》\r
\r
02｜地包天与《打棵树有限公司》\r
\r
关于地胆社2026\r
\r
抖胆艺术季\r
\r
本期入选社员\r
\r
本期创作主题\r
\r
项目支持\r
\r
一个扎根珠三角地区的创意行动者社群，由imPACKED于2023年发起，致力于通过参与式艺术行动回应急迫的社会议题。\r
\r
2020年成立，通过社群孵化、能力建设、协作引导等方式，影响关键行动者介入公共议题，共创迷人的替代式公众参与体验。\r
`,i0=`---\r
title: "Workshop Vol.01 | Touching a Fish with Omni-here"\r
date: "2025-05-12"\r
categories: "Workshop"\r
tags: ""\r
thumb: "/assets/img/p8/01.gif"\r
lang: en\r
slug: "workshop-01-fish"\r
order: 8\r
excerpt: "The first public workshop during the Zuotan residency: wandering the riverbank and collaging what we caught."\r
---\r
\r
Omni-here Art Group is a residency working group formed in Guangzhou in December 2023; current members are He Yiting, Liu Tingxin, Wei Lan and Li Runjian. The group tries, in the concrete life of a place, to attend to textual perspectives, the triggers of ideas, and the bodily behaviour of everyday play and labour, exploring how community takes shape amid changing times and the ways relationships between individuals are formed.\r
\r
![](/assets/img/p8/01.gif)\r
On 5 May 2025, Omni-here Art Group initiated its first public workshop during the Zuotan residency at Ergao Dance Production's Southern Dance Hall. Since it is Omni-here's workshop, it must of course have "everything" (mieh dou you)!\r
\r
![](/assets/img/p8/02.jpg)\r
We named this workshop "Touching a Fish."\r
\r
![](/assets/img/p8/03.jpg)\r
Swipe to see the poster\r
\r
![](/assets/img/p8/04.png)\r
"Moyu" (slacking off) comes from the idiom "fish in troubled waters," meaning to muddy the water and seize the advantage; on today's Chinese internet it is extended to mean temporarily withdrawing from pressure and instantly grasping an unstable chance to relax.\r
\r
![](/assets/img/p8/05.jpg)\r
We use "moyu" to refer to the act, during the residency, of actively capturing narrative space from hazy memories and mismatched, interwoven impressions of events, in a relaxed way.\r
\r
![](/assets/img/p8/06.jpg)\r
Zuotan Village is built alongside water; the people living by the water and the creatures in it (and water itself) have a way of getting along that has become habit — understanding water's logic in daily life, following water's temper. Water can give, and can also take away. Beneath the calm surface hide many undercurrents; riverside residents leave the ground floor empty, reserved for a flood that might suddenly arrive one day.\r
\r
![](/assets/img/p8/07.jpg)\r
And Omni-here's way of getting along with its residency place is also a kind of moyu strategy — reducing its own utilitarianism, truly living within the everyday of the place.\r
\r
![](/assets/img/p8/08.jpg)\r
Move with the flow, then fish in muddy water, no matter what we will get.\r
\r
![](/assets/img/p8/09.jpg)\r
Omni-here, recently rising at six to row a dragon boat\r
\r
![](/assets/img/p8/10.jpg)\r
In this workshop, we invited friends from afar to wander together along the West River, to experience our everyday — to grasp local information through purposeful looking and bodily tactile behaviour, to feel through bodily action and so increase the channels of information. Then, based on the riverside stories we fished up, we wove, through collective writing, a set of impersonally narrated story webs.\r
\r
![](/assets/img/p8/11.jpg)\r
At the end of the workshop, everyone joined us in visualising the elements they had captured with mosaic tiles, fishing out their own "fish"!\r
\r
![](/assets/img/p8/12.jpg)\r
01. Workshop preparation\r
\r
![](/assets/img/p8/13.jpg)\r
This was the first workshop Omni-here Art Group initiated publicly after reorganising; everyone tried out many ways of playing drawn from the interdisciplinary crossing of visual art/mixed materials and dance choreography/bodily media, imagining how our play could be applied in the workshop.\r
\r
![](/assets/img/p8/14.jpg)\r
Body training\r
\r
![](/assets/img/p8/15.jpg)\r
Moving in the morning with Runjian, waking the body through yoga and ballet basics.\r
\r
![](/assets/img/p8/16.gif)\r
And so the three art-school members made a thoroughly deformed Animal Flow (a fitness method based on imitating animals' movements).\r
\r
![](/assets/img/p8/17.jpg)\r
Writing experiment\r
\r
![](/assets/img/p8/18.jpg)\r
Wei Lan wrote some story openings; starting from our respective residency experiences, we played a writing relay game. In this joint writing, many bizarre narrative plots emerged.\r
\r
![](/assets/img/p8/19.jpg)\r
Some stories whose continuation is unknown\r
\r
![](/assets/img/p8/20.gif)\r
Making a poster\r
\r
![](/assets/img/p8/21.jpg)\r
Yiting designed this workshop's visual using the river-related elements she had captured together with the theme, and shared with us the idea of extending the poster into participatory design after the workshop.\r
\r
![](/assets/img/p8/22.jpg)\r
The night-time design worker and the daytime mermaid\r
\r
![](/assets/img/p8/23.jpg)\r
(Bonus at the end: a motion poster Yiting made for the workshop works is attached!)\r
\r
![](/assets/img/p8/24.png)\r
Everyday wandering\r
\r
![](/assets/img/p8/25.jpg)\r
Often, halfway through a riverside stroll, the very chatty Tingxin would strike up a long conversation with villagers she met. We wandered the lanes looking for mosaics, and at night turned the hydroelectric-station bridge deck into a catwalk.\r
\r
![](/assets/img/p8/26.jpg)\r
Welcome! A gentleman visitor!\r
\r
![](/assets/img/p8/27.jpg)\r
Material experiment\r
\r
![](/assets/img/p8/28.jpg)\r
We decided to play with mosaics in the workshop! After the goods arrived, we counted the mosaic tiles together at the dance hall — looking just like a scene of dividing loot.\r
\r
![](/assets/img/p8/29.jpg)\r
Counting the loot\r
\r
![](/assets/img/p8/30.jpg)\r
02. Workshop process\r
\r
![](/assets/img/p8/31.jpg)\r
a. Wandering the riverside\r
\r
![](/assets/img/p8/32.jpg)\r
Gathering at the old silkworm room, with the mosquitoes on our bodies as the signal!\r
\r
![](/assets/img/p8/33.jpg)\r
Stepping out, wandering by the West River amid true and false stories\r
\r
![](/assets/img/p8/34.jpg)\r
Closing our eyes, crossing through fishy-smelling floats and fishing nets amid the rise and fall of the floating platform\r
\r
![](/assets/img/p8/35.png)\r
Looking at the fishing boats, touching the fish boxes\r
\r
![](/assets/img/p8/36.jpg)\r
Searching for fragments of an aquarium scattered along the river, looking for the hidden lucky fish\r
\r
![](/assets/img/p8/37.jpg)\r
Sheltering from a rain, doing a set of Baduanjin in an unheralded downpour\r
\r
![](/assets/img/p8/38.jpg)\r
Breathing the sticky air after the rain\r
\r
![](/assets/img/p8/39.jpg)\r
Passing a sheep's carcass on the landscape boardwalk\r
\r
![](/assets/img/p8/40.jpg)\r
Gripping the coarse surface of the Concrete Revolution-era power-station handrail\r
\r
![](/assets/img/p8/41.jpg)\r
Leaving a mark on the palm\r
\r
![](/assets/img/p8/42.jpg)\r
Getting ready, holding our breath\r
\r
![](/assets/img/p8/43.jpg)\r
Stepping gently down the notch marking the 1990s flood level\r
\r
![](/assets/img/p8/44.jpg)\r
b. Bodily awareness\r
\r
![](/assets/img/p8/45.jpg)\r
When we had walked ourselves exhausted, we returned indoors and everyone lay down together on the black rubber flooring.\r
\r
![](/assets/img/p8/46.jpg)\r
Closing our eyes, letting the damp, hot body cool after the weary walk, feeling the breathing slow. Letting ourselves temporarily become the constant, unchanging stone — half sunk in current and silt, half exposed to the air.\r
\r
![](/assets/img/p8/47.jpg)\r
Imagining its everyday and its perspective.\r
\r
![](/assets/img/p8/48.jpg)\r
Gradually waking from the stillness. Beginning from tiny limb movements, standing up, becoming a crab that scuttles sideways. If you were a crab, how would you interact with your surroundings?\r
\r
![](/assets/img/p8/49.jpg)\r
Two participants put on fish tails and, following the guide's narrative instructions, became unwilling raw-food grass carp, flapping their tails and glaring fiercely at the chef.\r
\r
![](/assets/img/p8/50.jpg)\r
Swipe to see two dazzling grass carp\r
\r
![](/assets/img/p8/51.jpg)\r
c. Collective writing\r
\r
![](/assets/img/p8/52.jpg)\r
Everyone recorded the objects they noticed while walking along the river as eight nouns, and quantified the clarity of their awareness of these objects as a percentage, recording it on cards. Using words or images, they described the "fish" with the largest percentage.\r
\r
![](/assets/img/p8/53.jpg)\r
Recording on the cards\r
\r
![](/assets/img/p8/54.jpg)\r
Swipe to see lots of fish\r
\r
![](/assets/img/p8/55.jpg)\r
When everyone sat in a circle sharing the "fish" they had caught, we realised that our awareness of things comes from the coordinated action of multiple senses to varying degrees, and is also disturbed by other sources of information external to ourselves.\r
\r
![](/assets/img/p8/56.jpg)\r
Moreover, under the effect of memory, as time flows, our "perception" of objects and events is long since different from the initial impression.\r
\r
![](/assets/img/p8/57.jpg)\r
The telling of life that happens on this basis of awareness is often accompanied by processed, not entirely "true" content. Carrying this more deliberate awareness — even an emphasis — of the "fictional" part in the act of narration, we began the collective-writing part of the workshop.\r
\r
![](/assets/img/p8/58.jpg)\r
Writing, writing, writing, writing\r
\r
![](/assets/img/p8/59.jpg)\r
Based on the eight "fish" each person had caught, everyone co-wrote ten stories.\r
\r
![](/assets/img/p8/60.jpg)\r
In the stories, flies danced "The Rite of Spring" around a sheep's carcass; the village committee met to decide whether to make the big catfish with the pitiful gaze into raw fish; a crab shunned for its pink complexion worked hard digging a hole to plan for its future; a land fish came to a newly opened seafood restaurant to eat the fish of the sea; a mosquito stretching its wings and gliding elegantly over the water fell into the sun's trap…\r
\r
![](/assets/img/p8/61.jpg)\r
Swipe left and right to see the stories\r
\r
![](/assets/img/p8/62.jpg)\r
Big, dense raindrops kept pounding down; some rain leaked in through the gaps in the roof. The dance hall's roof boomed under the water's blows, becoming the background sound for everyone's focused writing.\r
\r
![](/assets/img/p8/63.jpg)\r
d. Collaging mosaics\r
\r
![](/assets/img/p8/64.jpg)\r
As time flows, our "perception" of objects and events is long since different from the initial impression — this is like a kind of viewing underwater.\r
\r
![](/assets/img/p8/65.jpg)\r
One participant said this afternoon gave her a feeling of being wholly enveloped by water.\r
\r
![](/assets/img/p8/66.jpg)\r
Submerging into the hazy water, vision no longer clear, awareness no longer direct: everything seems covered with a layer of mosaic, heavy and broken.\r
\r
![](/assets/img/p8/67.jpg)\r
Mosaic tiles are common in Shunde's residential architecture, shaping the village's visual landscape.\r
\r
![](/assets/img/p8/68.jpg)\r
With the mosaic craft, everyone collaged the not-entirely-clear elements they had captured while wandering, making a pixel-visible transformation.\r
\r
![](/assets/img/p8/69.jpg)\r
Swipe, swipe, collage mosaics\r
\r
![](/assets/img/p8/70.jpg)\r
Bonus: we made some of the participants' mosaic works into motion posters!\r
\r
![](/assets/img/p8/71.jpg)\r
03. The workshop's close\r
\r
![](/assets/img/p8/72.jpg)\r
Enveloped in water, everyone fished out their own fish — telling, with words and pixel images, their understanding and imagination of the river. The content of this imagination is itself wonderful, but more crucial are the people doing the imagining.\r
\r
![](/assets/img/p8/73.jpg)\r
In Omni-here Art Group's residency work, we continuously collect oral histories, attending to concrete individuals under grand history. In the process we often realise that the question of what a story is can perhaps be set aside for now — the people who tell the stories, and their real lives, walk far ahead of these stories.\r
\r
![](/assets/img/p8/74.jpg)\r
Workshop group photo\r
\r
![](/assets/img/p8/75.jpg)\r
The first fish-touching in Zuotan concluded successfully!\r
\r
![](/assets/img/p8/76.jpg)\r
The concept and extensions of this workshop come from "Zuotan Plan Creative LAB 2024"\r
\r
![](/assets/img/p8/77.jpg)\r
Thanks to "Ergao Dance Production · Southern Dance Hall · He Di Zai Chuang" for supporting the group's residency.\r
\r
![](/assets/img/p8/78.jpg)\r
Contact us\r
\r
![](/assets/img/p8/79.jpg)\r
Next to 3500 Book House, Zuotan Village, Longjiang Town, Shunde District, Foshan — Ergao Dance Production · Southern Dance Hall\r
\r
![](/assets/img/p8/80.jpg)\r
In the future Omni-here will initiate more public activities\r
\r
![](/assets/img/p8/81.gif)\r
Same name across all platforms: "Omni-here Studio". Follow us for more information!\r
\r
![](/assets/img/p8/82.jpg)\r
Workshop initiated by | Omni-here Art Group\r
\r
![](/assets/img/p8/83.jpg)\r
`,s0=`---\r
title: "Workshop Vol.01 ｜和咩都有一起摸一条鱼"\r
date: "2025-05-12"\r
categories: "工作坊"\r
tags: ""\r
thumb: "/assets/img/p8/01.gif"\r
lang: zh\r
slug: "workshop-01-fish"\r
order: 8\r
excerpt: "咩都有小组（Omni-here Art Group）是2023年12月于广州组建起的驻地工作小组，目前成员有何毅婷、刘婷…"\r
---\r
\r
咩都有小组（Omni-here Art Group）是2023年12月于广州组建起的驻地工作小组，目前成员有何毅婷、刘婷欣、魏蓝和李润坚。小组试图于地方的具体生活中，关注文本的视角、观念的诱因以及日常玩乐和劳作中的身体行为，探索时代变迁中社区/共同体的生成方式以及个体间关系建立形式。\r
\r
![](/assets/img/p8/01.gif)\r
2025年5月5日，咩都有小组在二高表演·南方舞馆发起了左滩驻地期间的第一次公开工作坊。既然是咩都有的工作坊，那必然要做到“乜都有”（什么都有）！\r
\r
![](/assets/img/p8/02.jpg)\r
我们为这次工作坊起名叫“摸一条鱼”。\r
\r
![](/assets/img/p8/03.jpg)\r
滑动查看海报\r
\r
![](/assets/img/p8/04.png)\r
“摸鱼”源于成语浑水摸鱼，指把水搅混然后趁机捞取好处，在当下的中文互联网中被引申为在压力中暂时抽离，即时抓住一段不稳定的休闲机会。\r
\r
![](/assets/img/p8/05.jpg)\r
我们则用“摸鱼”来指代在驻地期间以轻松的方式主动从含混记忆与错位交织的事件印象中捕获叙事空间的行为。\r
\r
![](/assets/img/p8/06.jpg)\r
左滩村伴水而建，居住在水边的人和水中生物/水本身有一种已成为习惯的相处方式——在日常生活中理解水的逻辑、顺应水的脾气。水能给予，也能掠夺。平静的水面藏着许多暗流，江边的居民把一楼的空间空置起来，留给在未来某一天可能突然到来的洪水。\r
\r
![](/assets/img/p8/07.jpg)\r
而咩都有和驻地地方的相处方式也是一种近乎摸鱼的策略——减弱自己的功利性，真正生活在地方的日常当中。\r
\r
![](/assets/img/p8/08.jpg)\r
Move with the flow, then fish in muddy water, no matter what we will get.\r
\r
![](/assets/img/p8/09.jpg)\r
最近在六点起床划龙舟的咩都有\r
\r
![](/assets/img/p8/10.jpg)\r
在本次工作坊中，我们邀请远道而来的朋友们一起在西江边游荡，体验我们的日常——在有目的的观看以及身体触觉行为中抓取地方讯息，用身体行为进行感受以增加信息的来源渠道。然后，我们以打捞起的江岸故事为基，通过共同写作的形式编织起一套无人称的故事网。\r
\r
![](/assets/img/p8/11.jpg)\r
工作坊最后，大家和我们一起用马赛克瓷砖将自己捕获的元素可视化，摸出属于自己的那条“鱼”！\r
\r
![](/assets/img/p8/12.jpg)\r
01.工作坊前期准备\r
\r
![](/assets/img/p8/13.jpg)\r
这是咩都有小组在重组后对外发起的第一次工作坊，大家尝试了很多来源于视觉艺术/综合材料与舞蹈编导/身体媒介交叉学科玩的方式，设想我们的玩乐可以如何运用于工作坊中。\r
\r
![](/assets/img/p8/14.jpg)\r
身体训练\r
\r
![](/assets/img/p8/15.jpg)\r
跟着润坚在晨间动一动，通过瑜伽和芭蕾基训唤醒身体。\r
\r
![](/assets/img/p8/16.gif)\r
于是三位美院背景的成员艰难做出了超级变形的动物流（Animal Flow：是一种基于对动物动作行为进行模仿的健身方法）。\r
\r
![](/assets/img/p8/17.jpg)\r
写作实验\r
\r
![](/assets/img/p8/18.jpg)\r
魏蓝写了一些故事开头，我们从各自的驻地经验出发进行写作接力游戏。在这种合力写作中出现了很多莫名其妙的叙事情节。\r
\r
![](/assets/img/p8/19.jpg)\r
一些不知会如何续写下去的故事\r
\r
![](/assets/img/p8/20.gif)\r
做个海报\r
\r
![](/assets/img/p8/21.jpg)\r
毅婷用自己捕获的与江相关的元素结合主题设计了本次工作坊的视觉，并向我们分享了工作坊结束后将海报继续做参与式设计延伸的想法。\r
\r
![](/assets/img/p8/22.jpg)\r
夜晚的设计民工和白天的美人鱼\r
\r
![](/assets/img/p8/23.jpg)\r
（文末彩蛋：后面附有毅婷给工作坊作品做的动态海报！）\r
\r
![](/assets/img/p8/24.png)\r
日常闲逛\r
\r
![](/assets/img/p8/25.jpg)\r
时常在江边散步散到一半时，很会聊天的婷欣就会和遇上的村民们开启一场长谈。我们穿梭在巷子里找马赛克、在夜间将水电站桥面变成秀场。\r
\r
![](/assets/img/p8/26.jpg)\r
欢迎光临！一位男宾！\r
\r
![](/assets/img/p8/27.jpg)\r
材料实验\r
\r
![](/assets/img/p8/28.jpg)\r
决定在工作坊玩一玩马赛克！收到货后我们在舞馆集体清点马赛克瓷砖材料，酷似分赃现场。\r
\r
![](/assets/img/p8/29.jpg)\r
清点赃物中\r
\r
![](/assets/img/p8/30.jpg)\r
02.工作坊过程\r
\r
![](/assets/img/p8/31.jpg)\r
a.江边游荡\r
\r
![](/assets/img/p8/32.jpg)\r
在旧蚕房集合起来，以贴在身上的蚊子为令！\r
\r
![](/assets/img/p8/33.jpg)\r
走出去，伴着或真或假的故事游荡在西江边\r
\r
![](/assets/img/p8/34.jpg)\r
闭上眼睛，在浮台的起伏中穿过有鱼腥味的浮筒和渔网\r
\r
![](/assets/img/p8/35.png)\r
看一看渔船，摸一摸鱼箱\r
\r
![](/assets/img/p8/36.jpg)\r
寻觅散落江边的水族馆碎片，找找潜藏的招财鱼\r
\r
![](/assets/img/p8/37.jpg)\r
躲一场雨，在毫无预兆的暴雨中打了套八段锦\r
\r
![](/assets/img/p8/38.jpg)\r
呼吸着雨后黏腻的空气\r
\r
![](/assets/img/p8/39.jpg)\r
在景观栈道上路过羊的尸体\r
\r
![](/assets/img/p8/40.jpg)\r
紧握文革时期发电站混凝土扶手的粗粝表面\r
\r
![](/assets/img/p8/41.jpg)\r
在手心留下印记\r
\r
![](/assets/img/p8/42.jpg)\r
做好准备 屏住呼吸\r
\r
![](/assets/img/p8/43.jpg)\r
轻轻迈下九十年代大洪水水平面的刻痕\r
\r
![](/assets/img/p8/44.jpg)\r
b.肢体觉知\r
\r
![](/assets/img/p8/45.jpg)\r
行走到筋疲力尽之时，回到室内，大家一同躺倒在黑色地胶上。\r
\r
![](/assets/img/p8/46.jpg)\r
闭上眼睛，让疲乏的行走过后湿润而燥热的身体冷却下来，感受变得平缓的呼吸。让自己暂时成为一半扎在水流和淤泥里、一半暴露在空气中的，恒常不变的石头。\r
\r
![](/assets/img/p8/47.jpg)\r
想象它的日常和它的视角。\r
\r
![](/assets/img/p8/48.jpg)\r
渐渐从凝固中苏醒。从微小的肢体位移开始，立起身，成为一只横行的螃蟹。如果你是蟹，你会和周遭如何交往？\r
\r
![](/assets/img/p8/49.jpg)\r
两位参与者套上鱼尾，伴随引导者的叙事指令成为心怀不甘的鱼生用鱼，拍打鱼尾狠戾地看向厨子。\r
\r
![](/assets/img/p8/50.jpg)\r
滑动查看两条光彩照人的鲩鱼\r
\r
![](/assets/img/p8/51.jpg)\r
c.共同写作\r
\r
![](/assets/img/p8/52.jpg)\r
大家将沿着江行走过程中关注到的物以八个名词的形式记录下来，并将对它们觉察的明晰程度量化为百分比数值，记录在卡片上。用文字或图像描述占百分比最大的那条“鱼”。\r
\r
![](/assets/img/p8/53.jpg)\r
在卡片上记录\r
\r
![](/assets/img/p8/54.jpg)\r
滑动查看好多鱼\r
\r
![](/assets/img/p8/55.jpg)\r
当大家围坐在一起分享自己摸到的“鱼”时，意识到我们对于事物的觉察来源于多感官不同程度的协调作用，也会受到外在于自己的其他信息来源的干扰。\r
\r
![](/assets/img/p8/56.jpg)\r
此外，在记忆的作用下，随时间的流变，我们对于物和事件的“感知”也早已不同于初始的印象。\r
\r
![](/assets/img/p8/57.jpg)\r
在这种意识基础上发生的对于生活的讲述往往伴随着一些经过加工、不完全“真实”的内容。我们带着这种对于叙事行为中“虚构”部分的更加刻意的觉察，甚至是一种强调，开始了工作坊共同写作的部分。\r
\r
![](/assets/img/p8/58.jpg)\r
写啊写啊写啊写\r
\r
![](/assets/img/p8/59.jpg)\r
大家根据每个人摸到的这八条“鱼”共同写作着十个故事。\r
\r
![](/assets/img/p8/60.jpg)\r
在故事中，苍蝇围着羊的尸体跳起《春之祭》、村委会开会决议是否要将有着悲悯眼神的大鲶鱼做成鱼生、因粉色肤色不受待见的螃蟹努力打洞为自己的未来做着打算、陆上的鱼来新开业的海鲜饭店吃掉海里的鱼、伸张翅膀优雅滑翔过水面的蚊子落入了太阳的陷阱......\r
\r
![](/assets/img/p8/61.jpg)\r
左右滑动查看故事\r
\r
![](/assets/img/p8/62.jpg)\r
大而密的雨滴持续砸下，一些雨水顺着屋顶的缝隙漏了进来。舞馆屋顶在水的击打下轰鸣着，成为了大家专注写作的背景音。\r
\r
![](/assets/img/p8/63.jpg)\r
d.拼马赛克\r
\r
![](/assets/img/p8/64.jpg)\r
随时间的流变，我们对于物和事件的“感知”也早已不同于初始的印象——这就像一种在水下的观看。\r
\r
![](/assets/img/p8/65.jpg)\r
一位参与者说，这个下午给她带来一种被水全然包裹的感觉。\r
\r
![](/assets/img/p8/66.jpg)\r
潜入含混的水中，视野不再明晰，觉知不再直接：一切都像被蒙上了一层马赛克，厚重而间断。\r
\r
![](/assets/img/p8/67.jpg)\r
马赛克小瓷砖常见于顺德的居民建筑，塑造着乡村的视觉景观。\r
\r
![](/assets/img/p8/68.jpg)\r
大家借助马赛克工艺将自己在游荡过程中捕获的并不过分清晰的元素拼贴出来，做出像素可视的转化。\r
\r
![](/assets/img/p8/69.jpg)\r
左右滑动，拼拼马赛克\r
\r
![](/assets/img/p8/70.jpg)\r
彩蛋：我们把工作坊参与者的一些马赛克作品做成了动态海报喔！\r
\r
![](/assets/img/p8/71.jpg)\r
03.工作坊尾声\r
\r
![](/assets/img/p8/72.jpg)\r
在水的包裹中，大家摸出了自己的那一条鱼——用文字和像素图像讲出了自己对江的体悟和想象。这种想象的内容本身固然精彩，但更为关键的是进行着这些想象的人。\r
\r
![](/assets/img/p8/73.jpg)\r
在咩都有小组进行艺术驻地的工作中，我们持续进行着口述史的收集，关注宏大历史下具体的个人。在这个过程中我们时常意识到，故事是怎样的这个问题似乎可以暂且搁置，讲述故事的人及他们真实的生活远走在这些故事之前。\r
\r
![](/assets/img/p8/74.jpg)\r
工作坊大合照\r
\r
![](/assets/img/p8/75.jpg)\r
在左滩的第一次摸鱼圆满结束！\r
\r
![](/assets/img/p8/76.jpg)\r
本次工作坊概念及延伸来自“左滩计划Creative LAB 2024”\r
\r
![](/assets/img/p8/77.jpg)\r
感谢“二高表演·南方舞馆·和地在创”对小组的驻地提供的支持。\r
\r
![](/assets/img/p8/78.jpg)\r
联系我们\r
\r
![](/assets/img/p8/79.jpg)\r
佛山顺德区龙江镇左滩村3500书屋隔壁二高表演·南方舞馆\r
\r
![](/assets/img/p8/80.jpg)\r
未来咩都有还会发起更多的公共活动\r
\r
![](/assets/img/p8/81.gif)\r
全平台同名“咩都有工作室”。关注我们，获取更多咨询！\r
\r
![](/assets/img/p8/82.jpg)\r
工作坊发起 | 咩都有小组（Omni-here Art Group)\r
\r
![](/assets/img/p8/83.jpg)\r
`,l0=`---\r
title: "Workshop Vol.02 | Building a Mosquito's Landscape"\r
date: "2025-08-04"\r
categories: "Workshop"\r
tags: ""\r
thumb: "/assets/img/p7/01.gif"\r
lang: en\r
slug: "workshop-02-mosquito"\r
order: 7\r
excerpt: "The second public workshop during the Zuotan residency: using mosquito nets to discuss landscape building."\r
---\r
\r
Omni-here Art Group was formed in Guangzhou in December 2023 as a residency working group; current members are He Yiting, Liu Tingxin, Wei Lan and Li Runjian. The group seeks, in the concrete life of a place, to attend to textual perspectives, conceptual triggers and the bodily behaviour of everyday play and labour, exploring how community takes shape amid changing times and the ways relationships between individuals are formed.\r
\r
![](/assets/img/p7/01.gif)\r
On 24 May 2025, Omni-here Art Group initiated, at Ergao Dance Production's Southern Dance Hall, the second public workshop during the Zuotan residency: "Mosquito's Landscape — Zuotan Mosquito-Net Custom-Made" (Mosquito's Landscape and Scenic Spot).\r
\r
![](/assets/img/p7/02.jpg)\r
In the previous "Touching a Fish" workshop, we extended and summed up the group's internal "moyu-style" (slacking-off) working method during the residency; in this "Mosquito's Landscape" workshop, we planned to move on to discuss the questions the group cared about during the Zuotan residency.\r
\r
![](/assets/img/p7/03.jpg)\r
Workshop Vol.01 | Touching a Fish with Omni-here (click to read more about the "Touching a Fish" workshop)\r
\r
![](/assets/img/p7/04.jpg)\r
We began to recall the everyday of this period:\r
\r
![](/assets/img/p7/05.jpg)\r
The group's residency in Zuotan was also a process of daily, arduous struggle with mosquitoes. By May and June, Shunde had become humid and hot, and the mosquitoes grew ever more rampant. At night, lying in bed, one had to keep an electric mosquito swatter at hand, ready at any moment to spring up and strike hard at the provocative buzzing beside one's ear.\r
\r
![](/assets/img/p7/06.jpg)\r
But the actual effect of this was always negligible; in the dark the mosquitoes could always swiftly dodge our movements. What are mosquitoes thinking? How do they perceive space?\r
\r
![](/assets/img/p7/07.jpg)\r
We imagined discussing, in the second workshop, the question of building the Zuotan scenic area. Because the group's Zuotan residency project had a fairly long timeline, we had the chance to observe many changes happening in the village.\r
\r
![](/assets/img/p7/08.jpg)\r
The landscape boardwalk under construction by the West River\r
\r
![](/assets/img/p7/09.jpg)\r
One of our big impressions of Zuotan Village comes from construction sites — sites are an inescapable everyday in Zuotan; they are scattered all over the village, with building work following one after another. Here we witnessed road-surface materials changing, house facades changing, landscape boardwalks being raised, riverside car parks being newly built.\r
\r
![](/assets/img/p7/10.jpg)\r
As the weather gradually warmed, mosquitoes began hatching in large numbers. The roar of the construction sites and the buzzing of mosquitoes by our ears intertwined, together shaping our impression of Zuotan's soundscape.\r
\r
![](/assets/img/p7/11.jpg)\r
Swipe to see the poster\r
\r
![](/assets/img/p7/12.jpg)\r
After a few chats, we settled on the form of the second workshop — we hoped to use the mosquito net, together with everyone, as a method and medium to discuss the questions we had recently cared about relating to scenic-area building.\r
\r
![](/assets/img/p7/13.jpg)\r
A small poster pasted on the wall next to the Southern Dance Hall\r
\r
![](/assets/img/p7/14.jpg)\r
We chose to make mosquito nets for a very direct trigger: recently Zuotan had gained a new small private mosquito-net custom factory, and A4-sized black-on-white posters and flyers were pasted up everywhere, which immediately drew us in.\r
\r
![](/assets/img/p7/15.gif)\r
01. Workshop preparation\r
\r
![](/assets/img/p7/16.jpg)\r
[Visiting the private mosquito-net custom warehouse]\r
\r
![](/assets/img/p7/17.jpg)\r
Having decided to make mosquito nets, we set off to visit the mosquito-net custom studio. Buying some mosquito-net materials, we also asked the experienced Sister Hua about the techniques of making mosquito nets.\r
\r
![](/assets/img/p7/18.jpg)\r
When ballet's "Giselle" puts on mosquito-net cloth\r
\r
![](/assets/img/p7/19.jpg)\r
Sister Hua welcomed us warmly; introducing different specifications of mosquito-net products, she also eagerly stuffed extra mosquito-net fabric into our hands.\r
\r
![](/assets/img/p7/20.jpg)\r
The moment she talks about making mosquito nets her eyes light up; she told us outright that making mosquito nets is her greatest hobby, then talked on and on about her practical experience sewing them. Common mosquito-net mesh fabric is very elastic — how to minimise uncontrollable distortion when sewing such material? There is much learning in it.\r
\r
![](/assets/img/p7/21.jpg)\r
In Sister Hua's little shop\r
\r
![](/assets/img/p7/22.jpg)\r
[Reading the myth of the mosquito net]\r
\r
![](/assets/img/p7/23.jpg)\r
We read the legend of the mosquito net's earliest origin: splitting hair into fine threads, then weaving them into a mesh mosquito net.\r
\r
![](/assets/img/p7/24.jpg)\r
Hair, as an extension of the body — the lifeless part above a living being — was shaped into a barrier protecting the human body, so as to keep other creatures out. Thus hair, which comes from a living being, became a material used to create separation — like the relationship between the silkworm cocoon and silk.\r
\r
![](/assets/img/p7/25.jpg)\r
A comparison\r
\r
![](/assets/img/p7/26.jpg)\r
[Looking for the silk filature]\r
\r
![](/assets/img/p7/27.jpg)\r
Following the thread of the mosquito-net material, we chanced to hear that the first mechanical silk filature in late-Qing Shunde was in Longshan, not far from us; we at once connected this to the story of the Southern Dance Hall's predecessor as a silkworm room, and to our long-standing attention to the issue of self-combing women (zishunü).\r
\r
![](/assets/img/p7/28.jpg)\r
Starting from just a few lines in a news item from over a decade ago, we set out to find traces of the filature. The four of us wandered the lanes in confusion, amid mosquito bites, trying to find a place that exists on neither map navigation nor local signage.\r
\r
![](/assets/img/p7/29.jpg)\r
The site — a child playing, hanging from fitness equipment\r
\r
![](/assets/img/p7/30.jpg)\r
After many twists and turns, we finally found the site — right at the basketball court we had passed many times. The filature's original space had been levelled, the ground fully concreted into a public fitness and children's play space, while the branch waterway that once supplied the filature had also been filled in and diverted.\r
\r
![](/assets/img/p7/31.jpg)\r
We squat on the low wall around the filature site for a group photo\r
\r
![](/assets/img/p7/32.jpg)\r
[Chatting with Zuotan residents]\r
\r
![](/assets/img/p7/33.jpg)\r
We chatted with Zuotan residents, asking about their everyday life by the river and the changes in recent years.\r
\r
![](/assets/img/p7/34.jpg)\r
After the dragon-boat race, we sat on the boat chatting with the captain, Ahui (a member of the Zuotan security team). Talking about Zuotan's landscape planning, he said:\r
\r
![](/assets/img/p7/35.jpg)\r
"(Here) the air is good, the environment is good."\r
\r
![](/assets/img/p7/36.jpg)\r
"Development on this side of Zuotan is that there is little industry, very few factories; it must develop agriculture and tourism."\r
\r
![](/assets/img/p7/37.jpg)\r
"The riverside is planted full of flowers and plants, a feeling of being made new; the air is good."\r
\r
![](/assets/img/p7/38.jpg)\r
"Zuotan used to be the Siberia of Longjiang, a place no one opened up."\r
\r
![](/assets/img/p7/39.jpg)\r
Ahui, captain of the dragon-boat team of Zuotan Tin Hau Temple\r
\r
![](/assets/img/p7/40.jpg)\r
We invited the Zuotan ceramic artist A-De to the dance hall to chat. She said:\r
\r
![](/assets/img/p7/41.jpg)\r
"Some originally open spaces have become car parks or had large art installations put in; (the pace of life) has become very fast."\r
\r
![](/assets/img/p7/42.jpg)\r
"It has broken a kind of tranquillity. Zuotan has become very lively now; before, I could still swim in the wild river, get on a boat and catch some fish. Now it's become much more regulated, with many more rules."\r
\r
![](/assets/img/p7/43.jpg)\r
Zuotan ceramic artist A-De\r
\r
![](/assets/img/p7/44.jpg)\r
Going to the Chinese-painting studio to chat with Teacher Hu, he said:\r
\r
![](/assets/img/p7/45.gif)\r
"Zuotan has two main attractions: one is the food (river-fresh restaurants), one is the Ganzhu Beach power station."\r
\r
![](/assets/img/p7/46.jpg)\r
"There's no especially big scenery, but there is some small scenery."\r
\r
![](/assets/img/p7/47.jpg)\r
"There are also some historical stories here; if someone could tell them on a visit, it would be even better."\r
\r
![](/assets/img/p7/48.jpg)\r
Zuotan calligraphy-and-painting artist Teacher Hu\r
\r
![](/assets/img/p7/49.jpg)\r
The progress of building the Zuotan scenic area has brought many changes to residents' daily life; everyone has more or less their own views on these changes.\r
\r
02. Workshop process\r
\r
a. Talking about landscape (areas)\r
\r
Everyone sat in a circle, watching footage of Zuotan residents discussing the changes since their hometown began planning to develop tourism, sharing the process by which a place becomes a scenic area.\r
\r
Together we discussed schemes for the act of viewing landscape and for building a scenic area, and talked about the process by which everyday living space is transformed into an emphasised viewing space.\r
\r
Looking and talking\r
\r
b. Wandering and site-selection\r
\r
Out into the open air! We walked together inside and outside the scenic area under construction, noticing what was in the midst of changing and what was about to change. Together we imagined the possible spaces for action in the process of scenic-area planning.\r
\r
Wandering on the road\r
\r
Talking about what construction differs from violent, uniform planning?\r
\r
After on-site observation, what would you change about a place?\r
\r
What new perspectives does the purpose of developing tourism and building a scenic area bring to the act of viewing while walking?\r
\r
c. Mosquito-like viewing\r
\r
Starting from the mosquito's perspective, when considering environmental questions we attend to their ecological essentials, and to more of their non-essential items for survival — imagining the possible "aesthetic behaviour" of other species: what is an extremely alluring region/body part for a mosquito?\r
\r
Everyone did some body training together, truly swapping their identity to that of a mosquito.\r
\r
First, in the human–mosquito relationship, everyone experienced the active and the passive perspective respectively, sharing a recent scene of seeing a mosquito: what were the spatial information, the mosquito's state, and its trajectory?\r
\r
A body game that keeps switching "human–mosquito perspectives"\r
\r
We did sound exercises (a video bonus is attached at the end).\r
\r
Then the mosquito's perception training.\r
\r
Bitten into colourful welts\r
\r
d. Making a mosquito net\r
\r
Everyone completed the identity shift, received the mosquito passport issued by Omni-here, and began to custom-make a "mosquito's landscape" for individual mosquitoes.\r
\r
Swipe to see the mosquito passports\r
\r
Playing with some mixed materials, making a mosquito net.\r
\r
Swipe to see the mosquito-net making scene\r
\r
03. Back to the mosquito net itself\r
\r
From hair, to silk, and finally nylon.\r
\r
We began from myth, and glimpsed, in the changing times of the mosquito-net material itself, the ambiguous boundary between body and material, life and production.\r
\r
In the space of one afternoon, we set aside our preconceptions about landscape for a while, trying to return to the most straightforward relation of viewing with landscape. We began from the most basic re-examination of individual perception, viewing tempting fragments of nature from a distance through the mosquito's eyes.\r
\r
Swipe to see!\r
\r
In this workshop, we continued the question-awareness and collaborative method we had confirmed in the earlier "Touching a Fish" workshop — setting aside a decisive value judgement for now, and first trying to treat the fiction in narrative as a technique for simulating a place's concrete problems, inviting everyone to exchange ideas more lightly in a more concealed way.\r
\r
This time, we introduced the "non-human perspective" to try to more thoroughly remove the stance problems brought by narrative person.\r
\r
When everyone becomes a mosquito, all the questions seem to become, for the time being, no longer so heavy and complex.\r
\r
Under the mosquito's identity we spoke and interacted freely, trying to give answers. After we had re-examined the questions around us from a third-party perspective, and more directly realised the perspective behind our own views, we returned to the questions themselves, and more spaces of possibility appeared within them.\r
\r
Following this new method of collaborative residency work, we increasingly value the narrative possibilities hidden in a place's "materials" and "objects" themselves amid changing times; this line of thinking later extended further into the group's subsequent work and curating ideas.\r
\r
Workshop group photo\r
\r
Bonus: click to feel a swarm of mosquitoes buzzing by your ear 💥\r
\r
The concept and extensions of this workshop come from "Zuotan Plan Creative LAB 2024"\r
\r
Thanks to "Ergao Dance Production · Southern Dance Hall · He Di Zai Chuang" for supporting the group's residency.\r
\r
Workshop initiated by | Omni-here Art Group\r
`,o0=`---\r
title: "Workshop Vol.02 | 建设一个蚊子的风景区"\r
date: "2025-08-04"\r
categories: "工作坊"\r
tags: ""\r
thumb: "/assets/img/p7/01.gif"\r
lang: zh\r
slug: "workshop-02-mosquito"\r
order: 7\r
excerpt: "咩都有小组（Omni-here Art Group）是2023年12月于广州组建起的驻地工作小组，目前成员有何毅婷、刘婷…"\r
---\r
\r
咩都有小组（Omni-here Art Group）是2023年12月于广州组建起的驻地工作小组，目前成员有何毅婷、刘婷欣、魏蓝和李润坚。小组试图于地方的具体生活中，关注文本的视角、观念的诱因以及日常玩乐和劳作中的身体行为，探索时代变迁中社区/共同体的生成方式以及个体间关系建立形式。\r
\r
![](/assets/img/p7/01.gif)\r
2025年5月24日，咩都有小组在二高表演·南方舞馆发起了左滩驻地期间的第二次公开工作坊“蚊子的风景区⸺左滩蚊帐定制”（Mosquito's Lanscape and Scenic Spot）。\r
\r
![](/assets/img/p7/02.jpg)\r
在上一次“摸一条鱼”工作坊中，我们将小组内部驻地期间的“摸鱼式”工作方法进行了一种延伸和总结，而在这一次工作坊中“蚊子的风景区”中，我们则计划过渡至讨论小组在左滩驻留期间关心的问题。\r
\r
![](/assets/img/p7/03.jpg)\r
Workshop Vol.01 ｜和咩都有一起摸一条鱼（点此查阅“摸一条鱼”工作坊详情）\r
\r
![](/assets/img/p7/04.jpg)\r
我们开始回想这段时间的日常：\r
\r
![](/assets/img/p7/05.jpg)\r
小组在左滩驻留的过程也是我们每天和蚊子做艰辛斗争的过程。五六月的顺德已经变得湿润炎热，蚊子也愈发猖狂。晚上躺在床上睡觉的时候需要在手边备上一把电蚊拍，随时做好准备，听到耳畔挑衅式的嗡嗡声就弹起来给出奋力一击。\r
\r
![](/assets/img/p7/06.jpg)\r
但这种操作的实际效果却总是微乎其微，蚊子总能在黑暗中飞快地躲开我们的动作。蚊子在想什么？它们是怎么去进行空间感知的？\r
\r
![](/assets/img/p7/07.jpg)\r
我们设想在第二次工作坊里讨论一下左滩风景区建设的问题。由于我们小组左滩驻留项目的时间线拉得比较长，得以有机会观察村落中发生的很多变化。\r
\r
![](/assets/img/p7/08.jpg)\r
西江边景观栈道施工现场\r
\r
![](/assets/img/p7/09.jpg)\r
我们对于左滩村的一大印象来源于工地⸺工地是在左滩生活绕不开的日常，这里的工地遍布村落各处，施工工程接连不断。我们在这里目睹着路面材料更替、住房外观变化、景观步道架起、江边停车场新建起来。\r
\r
![](/assets/img/p7/10.jpg)\r
天气逐渐变热，蚊子开始大批量孵化。工地的轰鸣声和我们耳边蚊子的嗡嗡声交织着，共同塑造着我们对左滩的声景印象。\r
\r
![](/assets/img/p7/11.jpg)\r
滑动查看海报\r
\r
![](/assets/img/p7/12.jpg)\r
在几次闲聊闲谈之后，我们定下了第二次工作坊的形式⸺我们希望和大家一起，将蚊帐作为方法与中介来讨论近期关注的与风景区建设相关联的问题。\r
\r
![](/assets/img/p7/13.jpg)\r
南方舞馆隔壁墙上张贴的小海报\r
\r
![](/assets/img/p7/14.jpg)\r
我们选择做蚊帐有个非常直接的引子：最近左滩新增了一个蚊帐定制私人小工厂，a4大小的白底黑体字海报传单张贴得四处可见，我们立马被深深吸引了。\r
\r
![](/assets/img/p7/15.gif)\r
01.工作坊前期准备\r
\r
![](/assets/img/p7/16.jpg)\r
【探访蚊帐私家定制仓库】\r
\r
![](/assets/img/p7/17.jpg)\r
决定做蚊帐后，我们出发去探访蚊帐定制工作室。买点蚊帐材料的同时，也向经验丰富的花姐打探一下制作蚊帐的技巧。\r
\r
![](/assets/img/p7/18.jpg)\r
当芭蕾“吉赛尔”披上蚊帐布\r
\r
![](/assets/img/p7/19.jpg)\r
花姐非常欢迎我们的到来，一边给我们介绍不同规格的蚊帐产品，一边热情地多塞了很多蚊帐布料给我们。\r
\r
![](/assets/img/p7/20.jpg)\r
她一聊到做蚊帐便双目放光，向我们直言道做蚊帐是她最大的爱好，接着便滔滔不绝地谈论起她对车蚊帐的实用经验。常见的蚊帐网眼布料弹力很大，在缝纫这种料子的时候如何将不可控的变形降低到最少？这里面大有学问。\r
\r
![](/assets/img/p7/21.jpg)\r
在花姐的小店\r
\r
![](/assets/img/p7/22.jpg)\r
【读读蚊帐的神话】\r
\r
![](/assets/img/p7/23.jpg)\r
读到蚊帐最初起源的传说：将头发劈成细丝，然后编织成为网眼蚊帐。\r
\r
![](/assets/img/p7/24.jpg)\r
头发作为身体的延伸、生命体之上的无生命部分被塑形成为保护人体的屏障，以此来隔绝其它生物的入侵。就这样来源于生物的头发成为了一种用来制造间离的材料⸺像蚕茧和蚕丝的关系那样。\r
\r
![](/assets/img/p7/25.jpg)\r
一个对照\r
\r
![](/assets/img/p7/26.jpg)\r
【寻找缫丝厂】\r
\r
![](/assets/img/p7/27.jpg)\r
顺着蚊帐材料的线索继续探索，我们偶然间听闻清末顺德第一家机械缫丝厂就在距我们不远的龙山，立马将这条讯息联系上南方舞馆空间前身蚕房故事以及一直以来对自梳女议题的关注。\r
\r
![](/assets/img/p7/28.jpg)\r
我们凭十几年前一则新闻中寥寥数行的讯息出发寻找缫丝厂的痕迹。我们四人在巷子里伴着蚊子的叮咬茫然地走来走去，试图找到一个在地图导航以及当地标识上都不存在的地点。\r
\r
![](/assets/img/p7/29.jpg)\r
遗址现场 吊在健身器材上玩耍的儿童\r
\r
![](/assets/img/p7/30.jpg)\r
经过种种波折，我们终于找到了遗址——就在我们路过了很多次的篮球场。缫丝厂原本的空间已经被推平，地面全面做了水泥硬化成为了公共健身和儿童游乐空间，而原本给缫丝厂供水的分支河道已也被填平、改了道。\r
\r
![](/assets/img/p7/31.jpg)\r
我们蹲在缫丝厂外围的矮墙上留下合影\r
\r
![](/assets/img/p7/32.jpg)\r
【和左滩居民聊聊天】\r
\r
![](/assets/img/p7/33.jpg)\r
和左滩居民们闲聊一下，问问大家来江边居住日常和近年来生活的变化。\r
\r
![](/assets/img/p7/34.jpg)\r
划完龙舟，我们坐在船上和船长阿晖（左滩保安队成员）聊天。聊到左滩的风景规划，他讲道：\r
\r
![](/assets/img/p7/35.jpg)\r
“（这里）空气好，环境好。”\r
\r
![](/assets/img/p7/36.jpg)\r
“左滩这边的发展就是工业少，厂很少，必然要发展农业和旅游业。”\r
\r
![](/assets/img/p7/37.jpg)\r
“河边种满了花花草草，焕然一新的感觉，空气好。”\r
\r
![](/assets/img/p7/38.jpg)\r
“左滩这里之前是龙江的西伯利亚，是没有人开荒的地方。”\r
\r
![](/assets/img/p7/39.jpg)\r
左滩天后宫龙船队船长阿晖\r
\r
![](/assets/img/p7/40.jpg)\r
邀请左滩陶瓷艺术家阿嘚来舞馆聊天，她说：\r
\r
![](/assets/img/p7/41.jpg)\r
“一些原本空旷的地方变成了停车场或是安上了大型的艺术装置，（生活节奏）变得很快。”\r
\r
![](/assets/img/p7/42.jpg)\r
“打破了一种宁静吧。现在左滩变得很热闹，以前的话我还能去游一游野泳、上船捞一下鱼之类的。现在变得正规了许多，多了很多规矩。”\r
\r
![](/assets/img/p7/43.jpg)\r
左滩陶瓷艺术家阿嘚\r
\r
![](/assets/img/p7/44.jpg)\r
去到国画工作室里与胡老师聊天，他说：\r
\r
![](/assets/img/p7/45.gif)\r
“左滩有两个最主要的吸引点：一个是吃（河鲜餐厅），一个是甘竹滩电站”\r
\r
![](/assets/img/p7/46.jpg)\r
“没有特别大的风景，但有一些小的风景”\r
\r
![](/assets/img/p7/47.jpg)\r
“这里也有一些历史故事，如果在来的时候能有人讲一下的话，那就可能会更加好。”\r
\r
![](/assets/img/p7/48.jpg)\r
左滩书画艺术家胡老师\r
\r
![](/assets/img/p7/49.jpg)\r
左滩风景区建设的进程给居民的日常生活带来了很多的变化，大家对这些变化或多或少有一些自己的看法。\r
\r
02.工作坊过程\r
\r
a.谈谈风景（区）\r
\r
大家围坐在一起，观看左滩居民对家乡开始规划发展旅游业之后发生的变化进行讨论的影像，分享着一个地方变成风景区的过程。\r
\r
我们在一起讨论风景观看行为与风景区建设的方案，聊聊日常生活空间向被强调的观看空间转化的过程。\r
\r
看一看，聊一聊\r
\r
b.游荡与选址\r
\r
走到户外去！我们一同行走在正在建设中的风景区内外，留意着什么处于变化之中，什么又将要发生改变。大家一起想象在风景区规划过程中的可以发生的行为空间。\r
\r
游荡在路上\r
\r
谈谈什么是不同于暴力统一规划的建设？\r
\r
在实地观察后你会对一个地方改动些什么？\r
\r
发展旅游业、打造风景区的目的又为行走中的观看带来了怎样的新视角？\r
\r
c.蚊子般观看\r
\r
我们从蚊子的视角出发，在考虑环境问题时关注它们的生态必要项，以及更多的生存非必需项⸺想像其他物种可能存在的“审美行为”，什么对蚊子来说是极具诱惑力的地域/生物体部位？\r
\r
大家一起做一些身体训练，真正将自己的身份调换至蚊子。\r
\r
大家先是在人蚊关系中分别体会主动和被动的视角，分享上一次看到蚊子的情景：空间讯息、蚊子状态、其运动轨迹分别如何。\r
\r
一个不断切换“人蚊视角”的肢体游戏\r
\r
我们进行了声音练习（文末附视频彩蛋）。\r
\r
再是蚊子的感知训练。\r
\r
叮出了彩色的包\r
\r
d.做一顶蚊帐\r
\r
大家完成了身份转换，拿到咩都有颁发的蚊子护照，开始为蚊子个体定制“蚊子的风景区”。\r
\r
滑动查看蚊子护照\r
\r
玩点综合材料，做顶蚊帐。\r
\r
滑动查看做蚊帐现场\r
\r
03.回到对蚊帐本身\r
\r
从头发，到蚕丝，最后是尼龙。\r
\r
我们从神话开始，在蚊帐材料本身的时代变迁中窥见身体与材料、生活与生产间暧昧的界限。\r
\r
在一个下午的时间里，我们暂且抛开对风景的成见，试图回到和风景间最直白的观看关系上。尝试着从最基础的重审个体感知方式开始，以蚊子的视角去隔着一段距离看待诱人的自然片段。\r
\r
滑滑看！\r
\r
在这次工作坊中，我们延续了此前在“摸一条鱼”工作坊中确认下来的问题意识以及协作方法——暂且搁置一种决断的价值判断，而是先尝试把叙事中的虚构作为一种对地方具体问题进行模拟的手法，用一种更为隐匿的方式邀约大家更为轻松地交换想法。\r
\r
这一次，我们引入“非人的视角”去尝试更为彻底地去除叙事人称带来的立场问题。\r
\r
当大家成为蚊子，一切的问题似乎就可以暂时变得不再那样沉重与复杂。\r
\r
我们在蚊子的身份下肆无忌惮地发言、互动，试着给出答案。在我们经历了从第三者的视角重审周遭的问题、更为直接地意识到自身观念背后的视角后重新回归问题本身，更多可能性的空间也于其中显现。\r
\r
沿着这条小组协作进行驻地工作的新方法，我们愈发重视一个地方中“材料”以及“物”本身在时代变迁中暗含的叙事可能，这条思路在后期进一步延申至小组接续的工作以及策展思路之中。\r
\r
工作坊合照\r
\r
彩蛋：点开感受一群蚊子在耳边飞💥\r
\r
本次工作坊概念及延伸来自“左滩计划Creative LAB 2024”\r
\r
感谢“二高表演·南方舞馆·和地在创”对小组的驻地提供的支持。\r
\r
工作坊发起 | 咩都有小组（Omni-here Art Group)\r
`,u0=`---\r
title: "Workshop Vol.03 | Clatter-Clatter, We Made a Mosaic Sign Together!"\r
date: "2025-08-19"\r
categories: "Workshop"\r
tags: ""\r
thumb: "/assets/img/p6/01.gif"\r
lang: en\r
slug: "workshop-03-mosaic"\r
order: 6\r
excerpt: "A mosaic sign-making workshop in Shatou Community, Jun'an."\r
---\r
\r
Omni-here Art Group was formed in Guangzhou in December 2023 as a residency working group; current members are Liu Tingxin, He Yiting, Li Runjian and Wei Lan. The group seeks, in the concrete life of a place, to attend to textual perspectives, conceptual triggers and the bodily behaviour of everyday play and labour, exploring how community takes shape amid changing times and the ways relationships between individuals are formed.\r
\r
![](/assets/img/p6/01.gif)\r
On 9 August 2025, Omni-here initiated the "Clatter-Clatter" mosaic sign collage workshop in Shatou Community.\r
\r
![](/assets/img/p6/02.jpg)\r
Workshop poster\r
\r
![](/assets/img/p6/03.jpg)\r
Since first visiting Jun'an Shatou in early 2024, as Omni-here Art Group strolled through the village day after day, our eyes were always drawn to the lush plants each household grew and the carefully tended courtyards.\r
\r
![](/assets/img/p6/04.jpg)\r
Flowers and plants growing quietly in the yards, vines climbing the walls with buds about to bloom, potted plants lining the streets in neat arrangement — look closely and you might even spot a little "Beautiful Courtyard" sign (awarded by the town's Women's Federation).\r
\r
![](/assets/img/p6/05.jpg)\r
Shatou resident Uncle Yunwu shows us the sign at his doorway and the plants he grows himself\r
\r
![](/assets/img/p6/06.jpg)\r
When we stopped to admire the plants, their owners would often appear before us, pointing proudly at the little sign and introducing the features of their courtyard plants — and so an idea came to us: we too could gather interested friends to make some little signs together, putting the elements of Shatou we remember most onto our own signs!\r
\r
![](/assets/img/p6/07.jpg)\r
Small animals made from mosaic tiles\r
\r
![](/assets/img/p6/08.jpg)\r
Some time earlier, Omni-here had done a lot of experiments with mosaic tiles (Workshop Vol.01 | Touching a Fish with Omni-here — jump to the "Touching a Fish" post to read more mosaic observations).\r
\r
![](/assets/img/p6/09.jpg)\r
This time we wanted to continue our attention to mosaic, using this medium full of southern regional character once more, opening up its playfulness like building blocks. We decided to launch this workshop, leading everyone to collage the Shatou elements and memory fragments in their eyes into unique signs and doorplates, left here in Shatou.\r
\r
![](/assets/img/p6/10.jpg)\r
01. Preparation\r
\r
![](/assets/img/p6/11.jpg)\r
[Buying mosaic at the factory]\r
\r
![](/assets/img/p6/12.jpg)\r
Omni-here Art Group went to a tile factory in Foshan to buy the mosaic materials needed for the workshop.\r
\r
![](/assets/img/p6/13.gif)\r
Swipe to see the mosaic factory\r
\r
![](/assets/img/p6/14.jpg)\r
Touring the factory, observing the collage craft.\r
\r
![](/assets/img/p6/15.jpg)\r
Mosaic tiles of different shapes, materials, colours and sizes were a dazzling array, making one itch to get to work at once and make something.\r
\r
![](/assets/img/p6/16.jpg)\r
Factory workers collaging a mosaic wall pattern on site\r
\r
![](/assets/img/p6/17.png)\r
As we cooperated to divide up the materials, the crisp "clatter-clatter" of tiles knocking against one another filled our ears and gave us inspiration — we named this workshop "Clatter-Clatter"!\r
\r
![](/assets/img/p6/18.jpg)\r
Omni-here picking mosaic tiles of suitable size and colour at the factory\r
\r
![](/assets/img/p6/19.jpg)\r
[Preparation]\r
\r
![](/assets/img/p6/20.jpg)\r
On the day of the workshop, Omni-here Art Group specially invited two warm-hearted young community helpers — Zejin and Yongtong — who carefully assisted the members in preparing for the workshop ahead.\r
\r
![](/assets/img/p6/21.jpg)\r
Spraying the backing boards with primer\r
\r
![](/assets/img/p6/22.jpg)\r
Setting up the workshop site\r
\r
![](/assets/img/p6/23.jpg)\r
02. The event\r
\r
![](/assets/img/p6/24.jpg)\r
At three in the afternoon, the "Clatter-Clatter" workshop officially began.\r
\r
![](/assets/img/p6/25.jpg)\r
The workshop scene\r
\r
![](/assets/img/p6/26.jpg)\r
Seated at the long table, guided by Omni-here members, the participants shared the things they often noticed in Shatou and the elements they found interesting in daily life.\r
\r
![](/assets/img/p6/27.jpg)\r
The Jun'an fish cakes that everyone kept mentioning\r
\r
![](/assets/img/p6/28.jpg)\r
Young community volunteers helping hand out inspiration sheets\r
\r
![](/assets/img/p6/29.jpg)\r
Based on these recollections, the participants filled in the inspiration sheets the group had prepared in advance, each following their own train of thought.\r
\r
![](/assets/img/p6/30.jpg)\r
Recalling, recalling\r
\r
![](/assets/img/p6/31.jpg)\r
Participants discussing ideas with Omni-here members\r
\r
![](/assets/img/p6/32.jpg)\r
Sketch reveal!\r
\r
![](/assets/img/p6/33.jpg)\r
Once everyone had their own sketch, the much-anticipated mosaic session finally arrived!\r
\r
![](/assets/img/p6/34.jpg)\r
We first introduced the collage technique to the participants, and then everyone set to work, picking the mosaics they liked and beginning to create their own works.\r
\r
![](/assets/img/p6/35.png)\r
Omni-here members and volunteer teaching assistants explaining material techniques\r
\r
![](/assets/img/p6/36.jpg)\r
Swipe to see more of the mosaic session\r
\r
![](/assets/img/p6/37.jpg)\r
Some collaged the greenery common in Shatou courtyards; some made the "triangle insert" handicraft that Shunde's self-combing women (zishunü) were skilled at; some chose colour blocks to record the playful moments of Shatou's lanes.\r
\r
![](/assets/img/p6/38.jpg)\r
There were also Jun'an fish cakes, mosquitoes, oysters, chamomile and dandelion, lion dance, Cantonese-opera instruments, butterflies and portraits of friends!\r
\r
![](/assets/img/p6/39.jpg)\r
During the collage, fragments of different colours gradually combined into shape; everyone seemed to use the mosaic materials in hand to "plant" the blurred images in their hearts, bit by bit, onto the signs.\r
\r
![](/assets/img/p6/40.jpg)\r
Appreciating the works\r
\r
![](/assets/img/p6/41.jpg)\r
03. Closing\r
\r
![](/assets/img/p6/42.jpg)\r
Swipe to see photos of the creators with their works!\r
\r
![](/assets/img/p6/43.jpg)\r
Everyone admired and discussed each other's works.\r
\r
![](/assets/img/p6/44.jpg)\r
The workshop ended amid laughter; everyone gathered to take photos with their works as keepsakes. These pictures made of fragments meeting together are like a mirror of everyday Shatou life — a little detail, an individual, a meeting, slowly piecing together into a warm whole.\r
\r
![](/assets/img/p6/45.jpg)\r
Workshop group photo\r
\r
![](/assets/img/p6/46.png)\r
Two young volunteers said:\r
\r
![](/assets/img/p6/47.png)\r
03. Behind the scenes that day\r
\r
![](/assets/img/p6/48.png)\r
Since we came to Shatou on a Saturday, of course we couldn't miss the opening session of the Jun'an gold-medal Cantonese-opera private club (Shatou Huang Bangsheng Opera Club opens at 20:30 every Friday and Saturday)!\r
\r
![](/assets/img/p6/49.jpg)\r
As usual we went to Uncle Bangsheng's home, planning to play some instruments. We happened to find that Hongshen (a student of the gaohu major at the Cantonese Opera Academy, Uncle Bangsheng's grandson) was also there. After he played for everyone the famous Cantonese-music piece for gaohu, "Birds Returning to the Woods," Uncle Bangsheng began telling Hongshen to teach us to practise instruments.\r
\r
![](/assets/img/p6/50.jpg)\r
Hongshen playing a passage of "Birds Returning to the Woods"\r
\r
![](/assets/img/p6/51.jpg)\r
We each picked up the instrument we liked and warmed up with the beginner piece "Twinkle, Twinkle, Little Star."\r
\r
![](/assets/img/p6/52.jpg)\r
Teacher Hongshen giving live instruction\r
\r
![](/assets/img/p6/53.jpg)\r
At dinner, Uncle Bangsheng invited us to a hotpot together.\r
\r
![](/assets/img/p6/54.jpg)\r
A little after eight, the opera club opened on time; we sat to one side, idly listening to the music, ending a fulfilling day in Shatou.\r
\r
![](/assets/img/p6/55.jpg)\r
Zixi leading his companions in a Cantonese-opera gong-and-drum demonstration\r
\r
![](/assets/img/p6/56.jpg)\r
Illustration of the opening scene of Uncle Bangsheng's opera club ©️lolo\r
\r
![](/assets/img/p6/57.jpg)\r
Jobless wanderer &amp; warm-hearted passer-by &amp; ordinary passing bird-person, lolo\r
\r
![](/assets/img/p6/58.jpg)\r
Special thanks:\r
\r
![](/assets/img/p6/59.jpg)\r
Thanks to lolo for coming to Shatou to help Omni-here with photographic documentation and workshop execution!\r
\r
![](/assets/img/p6/60.jpg)\r
Thanks to Shatou youth volunteers Huang Zejin and Ouyang Yongtong for serving as teaching assistants for this workshop!\r
\r
![](/assets/img/p6/61.jpg)\r
Thanks to the rising star of gaohu, Huang Hongshen, for appearing to demonstrate gaohu playing!\r
\r
![](/assets/img/p6/62.jpg)\r
Thanks to the clapper master Huang Zixi and his companions for appearing to demonstrate the Cantonese-opera clapper!\r
\r
![](/assets/img/p6/63.jpg)\r
Thanks to Uncle Bangsheng for keeping us for a Shunde hotpot with delicious fish and beef slices!\r
\r
![](/assets/img/p6/64.jpg)\r
Thanks to the Shatou Community Residents' Committee for providing venue support for this event!\r
\r
![](/assets/img/p6/65.jpg)\r
Thanks to the Omni-here fan club (Shatou) for its great support of this event!\r
\r
![](/assets/img/p6/66.jpg)\r
Workshop initiated by | Omni-here Art Group\r
\r
![](/assets/img/p6/67.jpg)\r
Project support | Guangdong Desheng Community Charitable Foundation "Deyi Youth Public Welfare Action", Shatou Community Residents' Committee of Jun'an Town\r
\r
![](/assets/img/p6/68.png)\r
![](/assets/img/p6/69.jpg)\r
![](/assets/img/p6/70.png)\r
![](/assets/img/p6/71.jpg)\r
![](/assets/img/p6/72.jpg)\r
![](/assets/img/p6/73.jpg)\r
![](/assets/img/p6/74.jpg)\r
`,c0=`---\r
title: "Workshop Vol.03｜拼哩啪啦，一起做了马赛克招牌!"\r
date: "2025-08-19"\r
categories: "工作坊"\r
tags: ""\r
thumb: "/assets/img/p6/01.gif"\r
lang: zh\r
slug: "workshop-03-mosaic"\r
order: 6\r
excerpt: "咩都有小组（Omni-here Art Group）是2023年12月于广州组建起的驻地工作小组，目前成员有刘婷欣、何毅…"\r
---\r
\r
咩都有小组（Omni-here Art Group）是2023年12月于广州组建起的驻地工作小组，目前成员有刘婷欣、何毅婷、李润坚和魏蓝。小组试图于地方的具体生活中，关注文本的视角、观念的诱因以及日常玩乐和劳作中的身体行为，探索时代变迁中社区/共同体的生成方式以及个体间关系建立形式。\r
\r
![](/assets/img/p6/01.gif)\r
2025年8月9日，咩都有在沙头社区发起了“拼哩啪啦”马赛克招牌拼贴工作坊。\r
\r
![](/assets/img/p6/02.jpg)\r
工作坊海报\r
\r
![](/assets/img/p6/03.jpg)\r
从24年初第一次到访均安沙头开始，咩都有小组在往后漫步在村落的日子里总能被各户人家种植的茂盛植物和精心打理的庭院吸引目光。\r
\r
![](/assets/img/p6/04.jpg)\r
花草在院子里安静生长、墙角攀着的藤蔓结出待放花苞、街道两旁的盆景错落有致，细看时说不定还会发现一块“美丽庭院”的小招牌（由镇妇联颁发）。\r
\r
![](/assets/img/p6/05.jpg)\r
沙头居民云五叔给我们介绍自己家门口的招牌以及自种植物\r
\r
![](/assets/img/p6/06.jpg)\r
在我们驻足欣赏植物时，它们的主人时常会出现在我们面前指着小招牌自豪地向我们介绍自家院落植物的特色——于是我们萌生了一个想法：我们也可以召集有兴趣的朋友来一起做些小招牌，把自己对沙头印象最深刻的元素放在自家招牌上！\r
\r
![](/assets/img/p6/07.jpg)\r
用一些马赛克瓷砖拼出的小动物\r
\r
![](/assets/img/p6/08.jpg)\r
前段时间，咩都有对马赛克瓷砖材料进行了很多的实验，Workshop Vol.01 ｜和咩都有一起摸一条鱼（跳转“摸一条鱼”工作坊推文阅读更多马赛克观察）。\r
\r
![](/assets/img/p6/09.jpg)\r
这次我们想要延续对于马赛克的关注，再次使用这种充满南方地域气质的媒介，像积木般开拓它的可玩性。我们决定发起这次工作坊，带领大家借这种材料把自己眼中的沙头元素与记忆片段拼贴出来，制作成一个个独特的招牌门牌，留在沙头。\r
\r
![](/assets/img/p6/10.jpg)\r
01.前期准备\r
\r
![](/assets/img/p6/11.jpg)\r
【工厂采购马赛克】\r
\r
![](/assets/img/p6/12.jpg)\r
咩都有小组来到位于佛山的瓷砖工厂采购工作坊所需的马赛克材料。\r
\r
![](/assets/img/p6/13.gif)\r
滑动看看马赛克工厂\r
\r
![](/assets/img/p6/14.jpg)\r
参观工厂，观察拼贴工艺。\r
\r
![](/assets/img/p6/15.jpg)\r
不同形状、材质、色彩、尺寸的马赛克小砖片琳琅满目，让人忍不住想要立马动手开干，拼出些什么。\r
\r
![](/assets/img/p6/16.jpg)\r
工厂员工拼贴马赛克墙面图样现场\r
\r
![](/assets/img/p6/17.png)\r
合作分装材料的过程中，瓷砖撞击的清脆“噼里啪啦”声绵延在我们耳边，给了我们灵感——我们给这次工作坊命名为“拼哩啪啦”！\r
\r
![](/assets/img/p6/18.jpg)\r
咩都有正在工厂挑选适宜尺寸和色彩的马赛克瓷砖\r
\r
![](/assets/img/p6/19.jpg)\r
【前期准备】\r
\r
![](/assets/img/p6/20.jpg)\r
工作坊当天，咩都有小组特邀两位热心的社区青年小助手——泽锦和泳彤，他们一起细致地协助小组成员为接下来的工作坊做着前期准备。\r
\r
![](/assets/img/p6/21.jpg)\r
给招牌木板喷好底漆\r
\r
![](/assets/img/p6/22.jpg)\r
布置工作坊现场\r
\r
![](/assets/img/p6/23.jpg)\r
02.活动开展\r
\r
![](/assets/img/p6/24.jpg)\r
下午三点，“拼哩啪啦”工作坊正式开始。\r
\r
![](/assets/img/p6/25.jpg)\r
工作坊现场\r
\r
![](/assets/img/p6/26.jpg)\r
工作坊参与者们坐在长桌前，伴随着咩都有成员的引导，分享起自己在沙头时常留意到的事物以及日常生活中感兴趣的元素。\r
\r
![](/assets/img/p6/27.jpg)\r
经常被大家提到的均安鱼饼\r
\r
![](/assets/img/p6/28.jpg)\r
社区青年志愿者协助派发灵感单\r
\r
![](/assets/img/p6/29.jpg)\r
基于这些回想，参与者们纷纷沿着自己的思路填写了小组给大家提前准备的灵感单。\r
\r
![](/assets/img/p6/30.jpg)\r
回想着 回想着\r
\r
![](/assets/img/p6/31.jpg)\r
参与者和咩都有成员讨论思路\r
\r
![](/assets/img/p6/32.jpg)\r
手稿大揭秘！\r
\r
![](/assets/img/p6/33.jpg)\r
待大家都有了自己的草图后，终于到了万众期待的玩马赛克环节！\r
\r
![](/assets/img/p6/34.jpg)\r
我们先和参与者们介绍了拼贴技法，随后大家纷纷开始行动起来，挑选起自己心怡的马赛克，开始创作自己的作品。\r
\r
![](/assets/img/p6/35.png)\r
咩都有成员以及志愿者助教给大家讲解材料使用技法\r
\r
![](/assets/img/p6/36.jpg)\r
滑动看看更多玩马赛克现场\r
\r
![](/assets/img/p6/37.jpg)\r
有人拼出常见于沙头庭院的绿植、有人拼出顺德自梳女擅长制作的“三角插”手工、有人选择用色块记录沙头街巷里的趣味瞬间。\r
\r
![](/assets/img/p6/38.jpg)\r
还有均安鱼饼-蚊子-生蚝-甘菊蒲公英-醒狮-粤剧乐器-蝴蝶-朋友肖像！\r
\r
![](/assets/img/p6/39.jpg)\r
拼贴的过程中，不同颜色的碎片渐渐组合成形，大家像是在借助手中的马赛克材料把心里的模糊画面一点点“种”在门牌上。\r
\r
![](/assets/img/p6/40.jpg)\r
作品欣赏\r
\r
![](/assets/img/p6/41.jpg)\r
03.尾声\r
\r
![](/assets/img/p6/42.jpg)\r
滑滑看作者和作品的合影！\r
\r
![](/assets/img/p6/43.jpg)\r
大家相互欣赏讨论着其他参与者的作品。\r
\r
![](/assets/img/p6/44.jpg)\r
工作坊在一片笑声中结束，大家集合起来拿着自己的作品拍照留念。这些由碎片组成的画面相遇在一起，就像在与沙头生活的日常相对照——一点点细节、一个个个人、一次次相聚，慢慢拼合成一个有温度的整体。\r
\r
![](/assets/img/p6/45.jpg)\r
工作坊合照\r
\r
![](/assets/img/p6/46.png)\r
两位青年志愿者说：\r
\r
![](/assets/img/p6/47.png)\r
03.当日花絮\r
\r
![](/assets/img/p6/48.png)\r
既然在周六来到沙头，那当然不能错过均安金牌粤剧私伙局的开局现场（沙头黄邦胜曲艺社开局时间：每周五周六20:30）！\r
\r
![](/assets/img/p6/49.jpg)\r
我们按照惯例来到邦胜叔家，准备去玩一玩乐器。恰好发现鸿燊（粤剧学院高胡专业学生，邦胜叔的孙子）也在场。他为大家演奏一曲高胡广东音乐名曲《鸟投林》后，邦胜叔开始招呼鸿燊带我们练习乐器。\r
\r
![](/assets/img/p6/50.jpg)\r
鸿燊演奏《鸟投林》片段\r
\r
![](/assets/img/p6/51.jpg)\r
我们每人拿起自己心仪的乐器开始用入门曲目《小星星》热身。\r
\r
![](/assets/img/p6/52.jpg)\r
鸿燊师傅现场教学\r
\r
![](/assets/img/p6/53.jpg)\r
晚餐，邦胜叔邀请我们一起打了边炉。\r
\r
![](/assets/img/p6/54.jpg)\r
八点多一到，曲艺社准时开局，我们坐在一旁悠闲听曲，结束了充实的一日沙头行。\r
\r
![](/assets/img/p6/55.jpg)\r
梓熙带领伙伴展示粤剧锣鼓\r
\r
![](/assets/img/p6/56.jpg)\r
邦胜叔曲艺社开局现场插画©️lolo\r
\r
![](/assets/img/p6/57.jpg)\r
无业游民&amp;热心路人&amp;一般路过鸟人lolo\r
\r
![](/assets/img/p6/58.jpg)\r
特别鸣谢：\r
\r
![](/assets/img/p6/59.jpg)\r
感谢lolo前来沙头协助咩都有进行摄影记录和工作坊执行！\r
\r
![](/assets/img/p6/60.jpg)\r
感谢沙头青年志愿者黄泽锦、欧阳泳彤担任本次工作坊助教！\r
\r
![](/assets/img/p6/61.jpg)\r
感谢高胡未来之星黄鸿燊出镜展示高胡演奏！\r
\r
![](/assets/img/p6/62.jpg)\r
感谢掌板师傅黄梓熙及其伙伴出镜展示粤剧掌板！\r
\r
![](/assets/img/p6/63.jpg)\r
感谢邦胜叔留我们打顺德边炉吃美味鱼片和牛肉片！\r
\r
![](/assets/img/p6/64.jpg)\r
感谢沙头社区居民委员会为本次活动提供的场地支持！\r
\r
![](/assets/img/p6/65.jpg)\r
感谢咩都有后援会（沙头）对本次活动的大力支持！\r
\r
![](/assets/img/p6/66.jpg)\r
工作坊发起 | 咩都有小组（Omni-here Art Group)\r
\r
![](/assets/img/p6/67.jpg)\r
项目支持 | 广东省德胜社区慈善基金会“德益青年公益行动”、均安镇沙头社区居民委员会\r
\r
![](/assets/img/p6/68.png)\r
![](/assets/img/p6/69.jpg)\r
![](/assets/img/p6/70.png)\r
![](/assets/img/p6/71.jpg)\r
![](/assets/img/p6/72.jpg)\r
![](/assets/img/p6/73.jpg)\r
![](/assets/img/p6/74.jpg)\r
`;function $f(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ci=$f();function um(c){ci=c}var li={exec:()=>null};function ii(c){let f=[];return g=>{let d=Math.max(0,Math.min(3,g-1)),y=f[d];return y||(y=c(d),f[d]=y),y}}function We(c,f=""){let g=typeof c=="string"?c:c.source,d={replace:(y,x)=>{let j=typeof x=="string"?x:x.source;return j=j.replace(Ft.caret,"$1"),g=g.replace(y,j),d},getRegex:()=>new RegExp(g,f)};return d}var cm=((c="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+c)}catch{return!1}})(),Ft={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)([ \t]+)/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:c=>new RegExp(`^( {0,3}${c})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:ii(c=>new RegExp(`^ {0,${c}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:ii(c=>new RegExp(`^ {0,${c}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:ii(c=>new RegExp(`^ {0,${c}}(?:\`\`\`|~~~)`)),headingBeginRegex:ii(c=>new RegExp(`^ {0,${c}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:ii(c=>new RegExp(`^ {0,${c}}#`)),htmlBeginRegex:ii(c=>new RegExp(`^ {0,${c}}(?:</?(?:${hl})(?: +|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:ii(c=>new RegExp(`^ {0,${c}}>`))},f0=/^(?:[ \t]*(?:\n|$))+/,h0=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,p0=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*) *(?=\n|$)|$)/,fl=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,d0=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,eh=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,fm=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,hm=We(fm).replace(/bull/g,eh).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),g0=We(fm).replace(/bull/g,eh).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),th=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,m0=/^[^\n]+/,nh=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,y0=We(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",nh).replace("title",/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),b0=We(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,eh).getRegex(),hl="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",rh=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,v0=We("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",rh).replace("tag",hl).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),pm=c=>We(th).replace("hr",fl).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",c).replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",hl).getRegex(),w0=pm(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),S0=pm(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),E0=We(/^( {0,3}> ?(?:(?![ \t]*(?:\n|$))(paragraph)|[^\n]*)(?:\n|$))+/).replace("paragraph",S0).getRegex(),ah={blockquote:E0,code:h0,def:y0,fences:p0,heading:d0,hr:fl,html:v0,lheading:hm,list:b0,newline:f0,paragraph:w0,table:li,text:m0},Tg=We("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",fl).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",hl).getRegex(),k0={...ah,lheading:g0,table:Tg,paragraph:We(th).replace("hr",fl).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Tg).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html"," {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",hl).getRegex()},x0={...ah,html:We(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",rh).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:li,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:We(th).replace("hr",fl).replace("heading",` *#{1,6} *[^
]`).replace("lheading",hm).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},T0=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,A0=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,dm=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,C0=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,pr=/[\p{P}\p{S}]/u,as=/[\s\p{P}\p{S}]/u,pl=/[^\s\p{P}\p{S}]/u,_0=We(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,as).getRegex(),M0=/[\p{Pi}\p{Ps}"']/u,gm=/(?!~)[\p{P}\p{S}]/u,L0=/(?!~)[\s\p{P}\p{S}]/u,j0=/(?:[^\s\p{P}\p{S}]|~)/u,O0=We(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",cm?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),mm=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,R0=We(mm,"u").replace(/punct/g,pr).getRegex(),D0=We(mm,"u").replace(/punct/g,gm).getRegex(),N0=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,H0=We(N0,"u").replace(/openQuote/g,M0).replace(/punct/g,pr).getRegex(),ym="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",z0=We(ym,"gu").replace(/notPunctSpace/g,pl).replace(/punctSpace/g,as).replace(/punct/g,pr).getRegex(),B0=We(ym,"gu").replace(/notPunctSpace/g,j0).replace(/punctSpace/g,L0).replace(/punct/g,gm).getRegex(),U0="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",q0=We(U0,"gu").replace(/notPunctSpace/g,pl).replace(/punctSpace/g,as).replace(/punct/g,pr).getRegex(),G0=We("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,pl).replace(/punctSpace/g,as).replace(/punct/g,pr).getRegex(),V0="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",W0=We(V0,"gu").replace(/notPunctSpace/g,pl).replace(/punctSpace/g,as).replace(/punct/g,pr).getRegex(),Y0=We(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,pr).getRegex(),I0="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Z0=We(I0,"gu").replace(/notPunctSpace/g,pl).replace(/punctSpace/g,as).replace(/punct/g,pr).getRegex(),K0=We(/\\(punct)/,"gu").replace(/punct/g,pr).getRegex(),X0=We(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,pr).getRegex(),P0=We(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Q0=We(rh).replace("(?:-->|$)","-->").getRegex(),F0=We("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Q0).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),bm=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,ru=We(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",bm).getRegex(),J0=We(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",ru).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),$0=We(/^!?\[(label)\]\[(ref)\]/).replace("label",ru).replace("ref",nh).getRegex(),ew=We(/^!?\[(ref)\](?:\[\])?/).replace("ref",nh).getRegex(),Ag=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,tw=We(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",bm).getRegex(),nw=We("reflink|nolink(?!\\()","g").replace("reflink",We(/^!?\[(label)\]\[(ref)\]/).replace("label",tw).replace("ref",Ag).getRegex()).replace("nolink",We(/^!?\[(ref)\](?:\[\])?/).replace("ref",Ag).getRegex()).getRegex(),Cg=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,rw=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,aw=We(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,rw).getRegex(),ih={_backpedal:li,anyPunctuation:K0,anyPunctuationOutsideCode:X0,autolink:P0,blockSkip:O0,br:dm,code:A0,del:li,delLDelim:li,delRDelim:li,emStrongLDelim:R0,emStrongRDelimAst:z0,emStrongRDelimUnd:G0,escape:T0,link:J0,nolink:ew,punctuation:_0,reflink:$0,reflinkSearch:nw,tag:F0,text:C0,url:li},iw={...ih,emStrongLDelim:H0,emStrongRDelimAst:q0,emStrongRDelimUnd:W0,link:We(/^!?\[(label)\]\((.*?)\)/).replace("label",ru).getRegex(),reflink:We(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",ru).getRegex()},zf={...ih,emStrongRDelimAst:B0,emStrongLDelim:D0,delLDelim:Y0,delRDelim:Z0,url:We(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",aw).replace("protocol",Cg).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:We(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol",Cg).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",cm?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()},sw={...zf,br:We(dm).replace("{2,}","*").getRegex(),text:We(zf.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Qo={normal:ah,gfm:k0,pedantic:x0},ll={normal:ih,gfm:zf,breaks:sw,pedantic:iw},lw={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},_g=c=>lw[c];function zn(c,f){if(f){if(Ft.escapeTest.test(c))return c.replace(Ft.escapeReplace,_g)}else if(Ft.escapeTestNoEncode.test(c))return c.replace(Ft.escapeReplaceNoEncode,_g);return c}function ow(c){return Ft.numericCharacterReference.test(c)?c.replace(Ft.numericCharacterReferenceOrAmpersand,(f,g,d)=>{if(g===void 0&&d===void 0)return"&amp;";let y=g===void 0?Number.parseInt(d,16):Number.parseInt(g,10);return y===0||y>1114111||y>=55296&&y<=57343?"�":y===38?"&amp;":String.fromCodePoint(y)}):c}function Mg(c){try{c=encodeURI(c).replace(Ft.percentDecode,"%")}catch{return null}return c}function Lg(c,f){let g=c.replace(Ft.findPipe,(x,j,b)=>{let T=!1,O=j;for(;--O>=0&&b[O]==="\\";)T=!T;return T?"|":" |"}),d=g.split(Ft.splitPipe),y=0;if(d[0].trim()||d.shift(),d.length>0&&!d.at(-1)?.trim()&&d.pop(),f)if(d.length>f)d.splice(f);else for(;d.length<f;)d.push("");for(;y<d.length;y++)d[y]=d[y].trim().replace(Ft.slashPipe,"|");return d}function Gr(c,f,g){let d=c.length;if(d===0)return"";let y=0;for(;y<d&&c.charAt(d-y-1)===f;)y++;return c.slice(0,d-y)}function jg(c){let f=c.split(`
`),g=f.length-1;for(;g>=0&&Ft.blankLine.test(f[g]);)g--;return f.length-g<=2?c:f.slice(0,g+1).join(`
`)}function au(c){return c.trim().replace(Ft.multipleSpaceGlobal," ").toLowerCase().toUpperCase().toLowerCase()}function Og(c,f){if(c.indexOf(f[0])===-1&&c.indexOf(f[1])===-1)return-1;let g=0;for(let d=0;d<c.length;d++)if(c[d]==="\\")d++;else if(c[d]===f[0])g++;else if(c[d]===f[1]&&(g--,g<0))return d;return g>0?-2:-1}var $i=new WeakMap;function sh(c){let f={"*":-1,_:-1},g=-1,d=c.length;for(let y=0;y<d;y++){let x=c[y];if(x!=="*"&&x!=="_"&&x!=="~")continue;let j=y===0?`
`:c[y-1],b=y+1;for(;b<d&&c[b]===x;)b++;j!==" "&&j!=="	"&&j!==`
`&&j!=="\r"&&j!=="\f"&&(x==="~"?g=y:f[x]=y),y=b-1}return{maskedSrc:c,lastPossibleEmStrongCloserIndex:f,lastPossibleDelCloserIndex:g}}function uw(c,f){let g=sh(f),d=$i.get(c);d?d.push(g):$i.set(c,[g])}function cw(c){let f=$i.get(c);f&&(f.pop(),f.length===0&&$i.delete(c))}function fw(c,f,g){let d=$i.get(c)?.at(-1);return d&&d.maskedSrc===f?d.lastPossibleEmStrongCloserIndex[g]:sh(f).lastPossibleEmStrongCloserIndex[g]}function hw(c,f){let g=$i.get(c)?.at(-1);return g&&g.maskedSrc===f?g.lastPossibleDelCloserIndex:sh(f).lastPossibleDelCloserIndex}function Fo(c,f=0){let g=f,d="";for(let y of c)if(y==="	"){let x=4-g%4;d+=" ".repeat(x),g+=x}else d+=y,g++;return d}function Rg(c,f,g,d,y){let x=f.href,j=f.title||null,b=c[1].replace(y.other.outputLinkReplace,"$1"),T=c[0].charAt(0)==="!",O=d.state.inLink,N=d.state.linkEmitted,m=d.state.inRawBlock;d.state.inLink=!0,d.state.linkEmitted=!1;let S=d.inlineTokens(b),v=d.state.linkEmitted;if(d.state.linkEmitted=N,d.state.inLink=O,!T){if(v){d.state.inRawBlock=m;return}d.state.linkEmitted=!0}return{type:T?"image":"link",raw:g,href:x,title:j,text:b,tokens:S}}function pw(c,f,g){let d=c.match(g.other.indentCodeCompensation);if(d===null)return f;let y=d[1];return f.split(`
`).map(x=>{let j=x.match(g.other.beginningSpace);if(j===null)return x;let[b]=j;return x.slice(Math.min(b.length,y.length))}).join(`
`)}function Dg(c,f,g,d){if(!f.includes("<"))return!1;for(let y=0;y<f.length;y++){if(f[y]==="\\"){y++;continue}if(f[y]==="`"){let b=d.inline.code.exec(f.slice(y));if(b){y+=b[0].length-1;continue}}if(f[y]!=="<")continue;let x=c.slice(g+y),j=d.inline.tag.exec(x)||d.inline.autolink.exec(x);if(j){if(j[0].length>f.length-y)return!0;y+=j[0].length-1}}return!1}var Fi=class{options;rules;lexer;constructor(c){this.options=c||ci}space(c){let f=this.rules.block.newline.exec(c);if(f&&f[0].length>0)return{type:"space",raw:f[0]}}code(c){let f=this.rules.block.code.exec(c);if(f){let g=this.options.pedantic?f[0]:jg(f[0]),d=g.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:g,codeBlockStyle:"indented",text:d}}}fences(c){let f=this.rules.block.fences.exec(c);if(f){let g=f[0],d=pw(g,f[3]||"",this.rules);return{type:"code",raw:g,lang:f[2]?f[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):f[2],text:d}}}heading(c){let f=this.rules.block.heading.exec(c);if(f){let g=f[2].trim();if(this.rules.other.endingHash.test(g)){let d=Gr(g,"#");(this.options.pedantic||!d||this.rules.other.endingSpaceTabChar.test(d))&&(g=d.trim())}return{type:"heading",raw:Gr(f[0],`
`),depth:f[1].length,text:g,tokens:this.lexer.inline(g)}}}hr(c){let f=this.rules.block.hr.exec(c);if(f)return{type:"hr",raw:Gr(f[0],`
`)}}blockquote(c){let f=this.rules.block.blockquote.exec(c);if(f){let g=Gr(f[0],`
`).split(`
`),d="",y="",x=[];for(;g.length>0;){let j=!1,b=[],T;for(T=0;T<g.length;T++)if(this.rules.other.blockquoteStart.test(g[T]))b.push(g[T]),j=!0;else if(!j)b.push(g[T]);else break;g=g.slice(T);let O=b.join(`
`),N=O.replace(this.rules.other.blockquoteMarkerWhitespace,(v,M,_)=>M+Fo(_,M.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");d=d?`${d}
${O}`:O,y=y?`${y}
${N}`:N;let m=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(N,x,!0),this.lexer.state.top=m,g.length===0)break;let S=x.at(-1);if(S?.type==="code"||S?.type==="heading"||S?.type==="hr"||S?.type==="html"||S?.type==="table")break;if(S?.type==="blockquote"){let v=S,M=g.join(`
`),_=v.raw+`
`+M.replace(this.rules.other.blockquoteSetextReplace2,""),k=this.blockquote(_);x[x.length-1]=k;let R=_.substring(k.raw.length).replace(/^\n/,""),H=R?R.split(`
`).length:0,U=H?g.slice(0,-H):g;if(U.length>0&&(d=`${d}
${U.join(`
`)}`),y=y.substring(0,y.length-v.text.length)+k.text,g=g.slice(U.length),g.length>0&&this.rules.other.blockquoteStart.test(g[0]))continue;break}else if(S?.type==="list"){let v=S,M=v.raw+`
`+g.join(`
`),_=this.list(M);x[x.length-1]=_;let k=_.raw.length>v.raw.length?M.slice(v.raw.length+1,_.raw.length).split(`
`).length:0;if(k>0){let R=g.slice(0,k).join(`
`);d=`${d}
${R}`,y=`${y}
${R}`}g=g.slice(k);continue}}return{type:"blockquote",raw:d,tokens:x,text:y}}}list(c){let f=this.rules.block.list.exec(c);if(f){let g=c,d=()=>g.length-c.length,y=f[1].trim(),x=y.length>1,j={type:"list",raw:"",ordered:x,start:x?+y.slice(0,-1):"",loose:!1,items:[]};y=x?`\\d{1,9}\\${y.slice(-1)}`:`\\${y}`,this.options.pedantic&&(y=x?y:"[*+-]");let b=this.rules.other.listItemRegex(y),T=!1;for(;c;){let N=!1,m="";if(!(f=b.exec(c))||this.rules.block.hr.test(c))break;let S=d();c=c.substring(f[0].length);let v=f[2].split(`
`,1)[0],M=f[1].length,_=this.options.pedantic?Fo(v,M):v.replace(this.rules.other.leadingSpaceTab,L=>Fo(L,M)),k=c.split(`
`,1)[0],R=!_.trim(),H=0;if(this.options.pedantic?(H=2,m=_.trimStart()):R?H=M+1:(H=_.search(this.rules.other.nonSpaceChar),H=H>4?1:H,m=_.slice(H),H+=M),R&&this.rules.other.blankLine.test(k)&&(c=c.substring(k.length+1),N=!0),!N){let L=this.rules.other.nextBulletRegex(H),C=this.rules.other.hrRegex(H),A=this.rules.other.fencesBeginRegex(H),G=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(H):this.rules.other.headingBeginRegex(H),X=this.rules.other.htmlBeginRegex(H),I=this.rules.other.blockquoteBeginRegex(H);for(;c;){let $=c.split(`
`,1)[0],ue;if(k=$,this.options.pedantic?(k=k.replace(this.rules.other.listReplaceNesting,"  "),ue=k):ue=k.replace(this.rules.other.leadingSpaceTab,pe=>Fo(pe)),A.test(k)||G.test(k)||X.test(k)||I.test(k)||L.test(k)||C.test(k))break;if(ue.search(this.rules.other.nonSpaceChar)>=H||!k.trim())m+=`
`+ue.slice(H);else{if(R||_.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||A.test(_)||G.test(_)||X.test(_)||C.test(_))break;let pe=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(k)&&this.rules.block.lheading.test(`${_}
${k}`)?`    ${ue.replace(/^ {0,3}/,"")}`:k;m+=`
`+pe}R=!k.trim(),c=c.substring($.length+1),_=ue.slice(H)}}let U=g.slice(S,d());j.loose||(T?j.loose=!0:this.rules.other.doubleBlankLine.test(U)&&(T=!0)),j.items.push({type:"list_item",raw:U,task:!!this.options.gfm&&this.rules.other.listIsTask.test(m),loose:!1,text:m,tokens:[]})}let O=j.items.at(-1);if(O)O.raw=O.raw.trimEnd(),O.text=O.text.trimEnd();else return;j.raw=g.slice(0,d()).trimEnd();for(let N of j.items)if(this.lexer.state.top=!1,N.tokens=this.lexer.blockTokens(N.text,[]),!j.loose){let m=N.tokens.filter(v=>v.type==="space"),S=m.length>0&&m.some(v=>this.rules.other.anyLine.test(v.raw));j.loose=S}for(let N of j.items){let m=N.tokens[0];if(N.task&&(m?.type==="text"||m?.type==="paragraph")){N.text=N.text.replace(this.rules.other.listReplaceTask,""),m.raw=m.raw.replace(this.rules.other.listReplaceTask,""),m.text=m.text.replace(this.rules.other.listReplaceTask,"");for(let v=this.lexer.inlineQueue.length-1;v>=0;v--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[v].src)){this.lexer.inlineQueue[v].src=this.lexer.inlineQueue[v].src.replace(this.rules.other.listReplaceTask,"");break}let S=this.rules.other.listTaskCheckbox.exec(N.raw);if(S){let v={type:"checkbox",raw:S[0]+" ",checked:S[0]!=="[ ]"};N.checked=v.checked,j.loose?N.tokens[0]&&["paragraph","text"].includes(N.tokens[0].type)&&"tokens"in N.tokens[0]&&N.tokens[0].tokens?(N.tokens[0].raw=v.raw+N.tokens[0].raw,N.tokens[0].text=v.raw+N.tokens[0].text,N.tokens[0].tokens.unshift(v)):N.tokens.unshift({type:"paragraph",raw:v.raw,text:v.raw,tokens:[v]}):N.tokens.unshift(v)}}else N.task&&(N.task=!1)}if(j.loose)for(let N of j.items){N.loose=!0;for(let m of N.tokens)m.type==="text"&&(m.type="paragraph")}return j}}html(c){let f=this.rules.block.html.exec(c);if(f){let g=jg(f[0]);return{type:"html",block:!0,raw:g,pre:f[1]==="pre"||f[1]==="script"||f[1]==="style",text:g}}}def(c){let f=this.rules.block.def.exec(c);if(f){if(!this.rules.other.startAngleBracket.test(f[2])&&Og(f[2],"()")!==-1)return;let g=au(f[1]),d=f[2]?f[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",y=f[3]?f[3].substring(1,f[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):f[3];return{type:"def",tag:g,raw:Gr(f[0],`
`),href:d,title:y}}}table(c){let f=this.rules.block.table.exec(c);if(!f||!this.rules.other.tableDelimiter.test(f[2]))return;let g=Lg(f[1]),d=f[2].replace(this.rules.other.tableAlignChars,"").split("|"),y=f[3]?.trim()?f[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],x={type:"table",raw:Gr(f[0],`
`),header:[],align:[],rows:[]};if(g.length===d.length){for(let j of d)this.rules.other.tableAlignRight.test(j)?x.align.push("right"):this.rules.other.tableAlignCenter.test(j)?x.align.push("center"):this.rules.other.tableAlignLeft.test(j)?x.align.push("left"):x.align.push(null);for(let j=0;j<g.length;j++)x.header.push({text:g[j],tokens:this.lexer.inline(g[j]),header:!0,align:x.align[j]});for(let j of y)x.rows.push(Lg(j,x.header.length).map((b,T)=>({text:b,tokens:this.lexer.inline(b),header:!1,align:x.align[T]})));return x}}lheading(c){let f=this.rules.block.lheading.exec(c);if(f){let g=f[1].trim();return{type:"heading",raw:Gr(f[0],`
`),depth:f[2].charAt(0)==="="?1:2,text:g,tokens:this.lexer.inline(g)}}}paragraph(c){let f=this.rules.block.paragraph.exec(c);if(f){let g=f[1].charAt(f[1].length-1)===`
`?f[1].slice(0,-1):f[1];return{type:"paragraph",raw:f[0],text:g,tokens:this.lexer.inline(g)}}}text(c){let f=this.rules.block.text.exec(c);if(f)return{type:"text",raw:f[0],text:f[0],tokens:this.lexer.inline(f[0])}}escape(c){let f=this.rules.inline.escape.exec(c);if(f)return{type:"escape",raw:f[0],text:f[1]}}tag(c){let f=this.rules.inline.tag.exec(c);if(f)return!this.lexer.state.inLink&&this.rules.other.startATag.test(f[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(f[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(f[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(f[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:f[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:f[0]}}link(c){if(this.lexer.state.linkParenPossible===!1)return;let f=this.rules.inline.link.exec(c);if(f){let g=f[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Dg(c,f[1],g,this.rules))return;let d=f[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(d)){if(!this.rules.other.endAngleBracket.test(d))return;let b=Gr(d.slice(0,-1),"\\");if((d.length-b.length)%2===0)return}else{let b=Og(f[2],"()");if(b===-2)return;if(b>-1){let T=(f[0].indexOf("!")===0?5:4)+f[1].length+b;f[2]=f[2].substring(0,b),f[0]=f[0].substring(0,T).trim(),f[3]=""}}let y=Gr(f[0].slice(0,-1),"\\");if((f[0].length-y.length)%2===0)return;let x=f[2],j="";if(this.options.pedantic){let b=this.rules.other.pedanticHrefTitle.exec(x);b&&(x=b[1],j=b[3])}else j=f[3]?f[3].slice(1,-1):"";return x=x.trim(),this.rules.other.startAngleBracket.test(x)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(d)?x=x.slice(1):x=x.slice(1,-1)),Rg(f,{href:x&&x.replace(this.rules.inline.anyPunctuation,"$1"),title:j&&j.replace(this.rules.inline.anyPunctuation,"$1")},f[0],this.lexer,this.rules)}}reflink(c,f){let g;if((g=this.rules.inline.reflink.exec(c))||(g=this.rules.inline.nolink.exec(c))){let d=g[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Dg(c,g[1],d,this.rules))return;let y=f[au(g[2]||g[1])];if(!y){let x=g[0].charAt(0);return{type:"text",raw:x,text:x}}return Rg(g,y,g[0],this.lexer,this.rules)}}emStrong(c,f,g=""){let d=this.rules.inline.emStrongLDelim.exec(c);if(!d||!d[1]&&!d[2]&&!d[3]&&!d[4])return;let y=d[0][0],x=g===y,j=f.length-c.length,b=j;for(;!this.options.pedantic&&b>0&&f[b-1]===y;)b--;let T=[...f.slice(Math.max(0,b-2),b)].at(-1)??"",O=T==="*"||T==="_"||!!this.rules.inline.punctuation.exec(T);b<j&&(g=T);let N=b<j?O:!!this.rules.inline.punctuation.exec(g);if(d[4]&&g.match(this.rules.other.unicodeAlphaNumeric))return;let m=d[1]||d[3]||"";if(!m||!g||N){let S=[...d[0]].length-1,v,M,_=S,k=0,R=j-b+S,H=!this.options.pedantic&&!!T.trim()&&(!!m||y==="*"&&!O);if(y!=="*"&&y!=="_")return;let U=y==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,L=fw(this,f,y),C=f.length-c.length+S;if(L<C)return;f=f.slice(-1*c.length+S);let A=L-C;for(U.lastIndex=0;(d=U.exec(f))!==null&&!(d.index>A);){if(v=d[1]||d[2]||d[3]||d[4]||d[5]||d[6],!v)continue;if(M=[...v].length,d[3]||d[4]){_+=M;continue}else if(d[5]||d[6]||H){if(x&&(d[5]||d[6]))break;if(R%3&&!((R+M)%3)){k+=M;continue}}if(_-=M,_>0)continue;M=Math.min(M,M+_+k);let G=[...d[0]][0].length,X=c.slice(0,S+d.index+G+M);if(Math.min(S,M)%2){let $=X.slice(1,-1);return{type:"em",raw:X,text:$,tokens:this.lexer.inlineTokens($)}}let I=X.slice(2,-2);return{type:"strong",raw:X,text:I,tokens:this.lexer.inlineTokens(I)}}}}codespan(c){let f=this.rules.inline.code.exec(c);if(f){let g=f[2].replace(this.rules.other.newLineCharGlobal," "),d=this.rules.other.nonSpaceChar.test(g),y=this.rules.other.startingSpaceChar.test(g)&&this.rules.other.endingSpaceChar.test(g);return d&&y&&(g=g.substring(1,g.length-1)),{type:"codespan",raw:f[0],text:g}}}br(c){let f=this.rules.inline.br.exec(c);if(f)return{type:"br",raw:f[0]}}del(c,f,g=""){let d=this.rules.inline.delLDelim.exec(c);if(d&&(!d[1]||!g||this.rules.inline.punctuation.exec(g))){let y=[...d[0]].length-1,x,j,b=y,T=this.rules.inline.delRDelim,O=hw(this,f),N=f.length-c.length+y;if(O<N)return;f=f.slice(-1*c.length+y);let m=O-N;for(T.lastIndex=0;(d=T.exec(f))!==null&&!(d.index>m);){if(x=d[1]||d[2]||d[3]||d[4]||d[5]||d[6],!x||(j=[...x].length,j!==y))continue;if(d[3]||d[4]){b+=j;continue}if(b-=j,b>0)continue;j=Math.min(j,j+b);let S=[...d[0]][0].length,v=c.slice(0,y+d.index+S+j),M=v.slice(y,-y);return{type:"del",raw:v,text:M,tokens:this.lexer.inlineTokens(M)}}}}autolink(c){let f=this.rules.inline.autolink.exec(c);if(f){let g,d;return f[2]==="@"?(g=f[1],d="mailto:"+g):(g=f[1],d=g),{type:"link",raw:f[0],text:g,href:d,autolink:!0,tokens:[{type:"text",raw:g,text:g}]}}}url(c){let f;if(f=this.rules.inline.url.exec(c)){let g,d;if(f[2]==="@")g=f[0],d="mailto:"+g;else{let y;do y=f[0],f[0]=this.rules.inline._backpedal.exec(f[0])?.[0]??"";while(y!==f[0]);g=f[0],f[1]==="www."?d="http://"+f[0]:d=f[0]}return{type:"link",raw:f[0],text:g,href:d,autolink:!0,tokens:[{type:"text",raw:g,text:g}]}}}inlineText(c){let f=this.rules.inline.text.exec(c);if(f){let g=this.lexer.state.inRawBlock;return{type:"text",raw:f[0],text:g?f[0]:ow(f[0]),escaped:g}}}},Jn=class Bf{tokens;options;state;inlineQueue;tokenizer;constructor(f){this.tokens=[],this.tokens.links=Object.create(null),this.options=f||ci,this.options.tokenizer=this.options.tokenizer||new Fi,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0};let g={other:Ft,block:Qo.normal,inline:ll.normal};this.options.pedantic?(g.block=Qo.pedantic,g.inline=ll.pedantic):this.options.gfm&&(g.block=Qo.gfm,this.options.breaks?g.inline=ll.breaks:g.inline=ll.gfm),this.tokenizer.rules=g}static get rules(){return{block:Qo,inline:ll}}static lex(f,g){return new Bf(g).lex(f)}static lexInline(f,g){return new Bf(g).inlineTokens(f)}lex(f){f=f.replace(Ft.carriageReturn,`
`),this.blockTokens(f,this.tokens);for(let g=0;g<this.inlineQueue.length;g++){let d=this.inlineQueue[g];this.state.inRawBlock=!1,this.inlineTokens(d.src,d.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(f,g=[],d=!1){this.tokenizer.lexer=this,this.options.pedantic&&(f=f.replace(Ft.tabCharGlobal,"    ").replace(Ft.spaceLine,""));let y=1/0;for(;f;){if(f.length<y)y=f.length;else{this.infiniteLoopError(f.charCodeAt(0));break}let x;if(this.options.extensions?.block?.some(b=>(x=b.call({lexer:this},f,g))?(f=f.substring(x.raw.length),g.push(x),!0):!1))continue;if(x=this.tokenizer.space(f)){f=f.substring(x.raw.length);let b=g.at(-1);x.raw.length===1&&b!==void 0?b.raw+=`
`:g.push(x);continue}if(x=this.tokenizer.code(f)){f=f.substring(x.raw.length);let b=g.at(-1);b?.type==="paragraph"||b?.type==="text"?(b.raw+=(b.raw.endsWith(`
`)?"":`
`)+x.raw,b.text+=`
`+x.text,this.inlineQueue.at(-1).src=b.text):g.push(x);continue}if(x=this.tokenizer.fences(f)){f=f.substring(x.raw.length),g.push(x);continue}if(x=this.tokenizer.heading(f)){f=f.substring(x.raw.length),g.push(x);continue}if(x=this.tokenizer.hr(f)){f=f.substring(x.raw.length),g.push(x);continue}if(x=this.tokenizer.blockquote(f)){f=f.substring(x.raw.length),g.push(x);continue}if(x=this.tokenizer.list(f)){f=f.substring(x.raw.length),g.push(x);continue}if(x=this.tokenizer.html(f)){f=f.substring(x.raw.length),g.push(x);continue}if(x=this.tokenizer.def(f)){f=f.substring(x.raw.length);let b=g.at(-1);b?.type==="paragraph"||b?.type==="text"?(b.raw+=(b.raw.endsWith(`
`)?"":`
`)+x.raw,b.text+=`
`+x.raw,this.inlineQueue.at(-1).src=b.text):(this.tokens.links[x.tag]||(this.tokens.links[x.tag]={href:x.href,title:x.title}),g.push(x));continue}if(x=this.tokenizer.table(f)){f=f.substring(x.raw.length),g.push(x);continue}if(x=this.tokenizer.lheading(f)){f=f.substring(x.raw.length),g.push(x);continue}let j=f;if(this.options.extensions?.startBlock){let b=1/0,T=f.slice(1),O;this.options.extensions.startBlock.forEach(N=>{O=N.call({lexer:this},T),typeof O=="number"&&O>=0&&(b=Math.min(b,O))}),b<1/0&&b>=0&&(j=f.substring(0,b+1))}if(this.state.top&&(x=this.tokenizer.paragraph(j))){let b=g.at(-1);d&&b?.type==="paragraph"?(b.raw+=(b.raw.endsWith(`
`)?"":`
`)+x.raw,b.text+=`
`+x.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=b.text):g.push(x),d=j.length!==f.length,f=f.substring(x.raw.length);continue}if(x=this.tokenizer.text(f)){f=f.substring(x.raw.length);let b=g.at(-1);b?.type==="text"?(b.raw+=(b.raw.endsWith(`
`)?"":`
`)+x.raw,b.text+=`
`+x.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=b.text):g.push(x);continue}if(f){this.infiniteLoopError(f.charCodeAt(0));break}}return this.state.top=!0,g}inline(f,g=[]){return this.inlineQueue.push({src:f,tokens:g}),g}linkInText(f){if(!f.includes("["))return!1;let g=this.tokenizer.rules.inline.link;for(let d of f.matchAll(this.tokenizer.rules.inline.blockSkip))if(g.test(d[0])&&f.charAt(d.index-1)!=="!")return!0;for(let d of f.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let y=d[0],x=y.lastIndexOf("[");if(!(y.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,au(y.slice(x+1,-1))))&&!(x>1&&this.linkInText(y.slice(1,x-1))))return!0}return!1}inlineTokens(f,g=[]){this.tokenizer.lexer=this;let d=this.state.linkParenPossible;this.state.linkParenPossible=d&&f.includes(")");try{return this.#e(f,g)}finally{this.state.linkParenPossible=d}}#e(f,g){let d=f.includes("*")||f.includes("_")||f.includes("~")||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==Fi.prototype.emStrong||this.tokenizer.del!==Fi.prototype.del?this.#n(f):f;uw(this.tokenizer,d);try{return this.#t(f,d,g)}finally{cw(this.tokenizer)}}#t(f,g,d){let y=!1,x="",j=1/0;for(;f;){if(f.length<j)j=f.length;else{this.infiniteLoopError(f.charCodeAt(0));break}y||(x=""),y=!1;let b;if(this.options.extensions?.inline?.some(O=>(b=O.call({lexer:this},f,d))?(f=f.substring(b.raw.length),d.push(b),!0):!1))continue;if(b=this.tokenizer.escape(f)){f=f.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.tag(f)){f=f.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.link(f)){f=f.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.reflink(f,this.tokens.links)){f=f.substring(b.raw.length);let O=d.at(-1);b.type==="text"&&O?.type==="text"?(O.raw+=b.raw,O.text+=b.text):d.push(b);continue}if(b=this.tokenizer.emStrong(f,g,x)){f=f.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.codespan(f)){f=f.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.br(f)){f=f.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.del(f,g,x)){f=f.substring(b.raw.length),d.push(b);continue}if(b=this.tokenizer.autolink(f)){f=f.substring(b.raw.length),d.push(b);continue}if(!this.state.inLink&&(b=this.tokenizer.url(f))){f=f.substring(b.raw.length),d.push(b);continue}let T=f;if(this.options.extensions?.startInline){let O=1/0,N=f.slice(1),m;this.options.extensions.startInline.forEach(S=>{m=S.call({lexer:this},N),typeof m=="number"&&m>=0&&(O=Math.min(O,m))}),O<1/0&&O>=0&&(T=f.substring(0,O+1))}if(b=this.tokenizer.inlineText(T)){f=f.substring(b.raw.length),b.raw.slice(-1)!=="_"&&(x=b.raw.slice(-1)),y=!0;let O=d.at(-1);O?.type==="text"?(O.raw+=b.raw,O.text+=b.text):d.push(b);continue}if(f){this.infiniteLoopError(f.charCodeAt(0));break}}return d}#n(f){let g=f;if(this.tokens.links&&f.includes("[")){let d=this.tokenizer.rules.inline.reflinkSearch,y=x=>{let j=x.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,au(x.slice(j+1,-1))))return x;if(j>1&&x.charAt(0)!=="!"){let b=x.slice(1,j-1);if(this.linkInText(b))return"["+b.replace(d,y)+"]["+"a".repeat(x.length-j-2)+"]"}return"["+"a".repeat(x.length-2)+"]"};g=g.replace(d,y)}return g=g.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(d,y,x)=>x?"+".repeat(d.length):y?y+d.slice(y.length,-y.length).replace(/`/g,"+")+y:d),g=g.replace(this.tokenizer.rules.inline.blockSkip,(d,y,x)=>{let j=x?x.length:0;return d.slice(0,j)+"["+"a".repeat(d.length-j-2)+"]"}),g=this.options.hooks?.emStrongMask?.call({lexer:this},g)??g,g}infiniteLoopError(f){let g="Infinite loop on byte: "+f;if(this.options.silent)console.error(g);else throw new Error(g)}},iu=class{options;parser;constructor(c){this.options=c||ci}space(c){return""}code({text:c,lang:f,escaped:g}){let d=(f||"").match(Ft.notSpaceStart)?.[0],y=c?c.replace(Ft.endingNewline,"")+`
`:"";return d?'<pre><code class="language-'+zn(d)+'">'+(g?y:zn(y,!0))+`</code></pre>
`:"<pre><code>"+(g?y:zn(y,!0))+`</code></pre>
`}blockquote({tokens:c}){return`<blockquote>
${this.parser.parse(c)}</blockquote>
`}html({text:c}){return c}def(c){return""}heading({tokens:c,depth:f}){return`<h${f}>${this.parser.parseInline(c)}</h${f}>
`}hr(c){return`<hr>
`}list(c){let f=c.ordered,g=c.start,d="";for(let j=0;j<c.items.length;j++){let b=c.items[j];d+=this.listitem(b)}let y=f?"ol":"ul",x=f&&g!==1?' start="'+g+'"':"";return"<"+y+x+`>
`+d+"</"+y+`>
`}listitem(c){return`<li>${this.parser.parse(c.tokens)}</li>
`}checkbox({checked:c}){return"<input "+(c?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:c}){return`<p>${this.parser.parseInline(c)}</p>
`}table(c){let f="",g="";for(let y=0;y<c.header.length;y++)g+=this.tablecell(c.header[y]);f+=this.tablerow({text:g});let d="";for(let y=0;y<c.rows.length;y++){let x=c.rows[y];g="";for(let j=0;j<x.length;j++)g+=this.tablecell(x[j]);d+=this.tablerow({text:g})}return d&&(d=`<tbody>${d}</tbody>`),`<table>
<thead>
`+f+`</thead>
`+d+`</table>
`}tablerow({text:c}){return`<tr>
${c}</tr>
`}tablecell(c){let f=this.parser.parseInline(c.tokens),g=c.header?"th":"td";return(c.align?`<${g} align="${c.align}">`:`<${g}>`)+f+`</${g}>
`}strong({tokens:c}){return`<strong>${this.parser.parseInline(c)}</strong>`}em({tokens:c}){return`<em>${this.parser.parseInline(c)}</em>`}codespan({text:c}){return`<code>${zn(c,!0)}</code>`}br(c){return"<br>"}del({tokens:c}){return`<del>${this.parser.parseInline(c)}</del>`}link({href:c,title:f,text:g,tokens:d,autolink:y}){let x=y?zn(g,!0):this.parser.parseInline(d),j=Mg(c);if(j===null)return x;c=zn(j,y);let b='<a href="'+c+'"';return f&&(b+=' title="'+zn(f)+'"'),b+=">"+x+"</a>",b}image({href:c,title:f,text:g,tokens:d}){d&&(g=this.parser.parseInline(d,this.parser.textRenderer));let y=Mg(c);if(y===null)return zn(g);c=y;let x=`<img src="${zn(c)}" alt="${zn(g)}"`;return f&&(x+=` title="${zn(f)}"`),x+=">",x}text(c){return"tokens"in c&&c.tokens?this.parser.parseInline(c.tokens):"escaped"in c&&c.escaped?c.text:zn(c.text)}},lh=class{parser;strong({text:c,tokens:f}){return f?this.parser.parseInline(f,this):c}em({text:c,tokens:f}){return f?this.parser.parseInline(f,this):c}codespan({text:c}){return c}del({text:c,tokens:f}){return f?this.parser.parseInline(f,this):c}html({text:c}){return c}text({text:c}){return c}link({text:c,tokens:f}){return f?this.parser.parseInline(f,this):c}image({text:c,tokens:f}){return f?this.parser.parseInline(f,this):c}br(){return""}checkbox({raw:c}){return c}},$n=class Uf{options;renderer;textRenderer;constructor(f){this.options=f||ci,this.options.renderer=this.options.renderer||new iu,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new lh,this.textRenderer.parser=this}static parse(f,g){return new Uf(g).parse(f)}static parseInline(f,g){return new Uf(g).parseInline(f)}parse(f){this.renderer.parser=this;let g="";for(let d=0;d<f.length;d++){let y=f[d];if(this.options.extensions?.renderers?.[y.type]){let j=y,b=this.options.extensions.renderers[j.type].call({parser:this},j);if(b!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(j.type)){g+=b||"";continue}}let x=y;switch(x.type){case"space":{g+=this.renderer.space(x);break}case"hr":{g+=this.renderer.hr(x);break}case"heading":{g+=this.renderer.heading(x);break}case"code":{g+=this.renderer.code(x);break}case"table":{g+=this.renderer.table(x);break}case"blockquote":{g+=this.renderer.blockquote(x);break}case"list":{g+=this.renderer.list(x);break}case"checkbox":{g+=this.renderer.checkbox(x);break}case"html":{g+=this.renderer.html(x);break}case"def":{g+=this.renderer.def(x);break}case"paragraph":{g+=this.renderer.paragraph(x);break}case"text":{g+=this.renderer.text(x);break}default:{let j='Token with "'+x.type+'" type was not found.';if(this.options.silent)return console.error(j),"";throw new Error(j)}}}return g}parseInline(f,g=this.renderer){this.renderer.parser=this;let d="";for(let y=0;y<f.length;y++){let x=f[y];if(this.options.extensions?.renderers?.[x.type]){let b=this.options.extensions.renderers[x.type].call({parser:this},x);if(b!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(x.type)){d+=b||"";continue}}let j=x;switch(j.type){case"escape":{d+=g.text(j);break}case"html":{d+=g.html(j);break}case"link":{d+=g.link(j);break}case"image":{d+=g.image(j);break}case"checkbox":{d+=g.checkbox(j);break}case"strong":{d+=g.strong(j);break}case"em":{d+=g.em(j);break}case"codespan":{d+=g.codespan(j);break}case"br":{d+=g.br(j);break}case"del":{d+=g.del(j);break}case"text":{d+=g.text(j);break}default:{let b='Token with "'+j.type+'" type was not found.';if(this.options.silent)return console.error(b),"";throw new Error(b)}}}return d}},ol=class{options;block;constructor(c){this.options=c||ci}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(c){return c}postprocess(c){return c}processAllTokens(c){return c}emStrongMask(c){return c}provideLexer(c=this.block){return c?Jn.lex:Jn.lexInline}provideParser(c=this.block){return c?$n.parse:$n.parseInline}};function ka(c,f){if(Array.isArray(f))for(let g=0;g<f.length;g++)c.push(f[g]);else c.push(f)}var dw=class{defaults=$f();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=$n;Renderer=iu;TextRenderer=lh;Lexer=Jn;Tokenizer=Fi;Hooks=ol;constructor(...c){this.use(...c)}walkTokens(c,f){let g=[];for(let d of c)switch(ka(g,f.call(this,d)),d.type){case"table":{let y=d;for(let x of y.header)ka(g,this.walkTokens(x.tokens,f));for(let x of y.rows)for(let j of x)ka(g,this.walkTokens(j.tokens,f));break}case"list":{let y=d;ka(g,this.walkTokens(y.items,f));break}default:{let y=d;this.defaults.extensions?.childTokens?.[y.type]?this.defaults.extensions.childTokens[y.type].forEach(x=>{let j=y[x].flat(1/0);ka(g,this.walkTokens(j,f))}):y.tokens&&ka(g,this.walkTokens(y.tokens,f))}}return g}use(...c){let f=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return c.forEach(g=>{let d={...g};if(d.async=this.defaults.async||d.async||!1,g.extensions&&(g.extensions.forEach(y=>{if(!y.name)throw new Error("extension name required");if("renderer"in y){let x=f.renderers[y.name];x?f.renderers[y.name]=function(...j){let b=y.renderer.apply(this,j);return b===!1&&(b=x.apply(this,j)),b}:f.renderers[y.name]=y.renderer}if("tokenizer"in y){if(!y.level||y.level!=="block"&&y.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let x=f[y.level];x?x.unshift(y.tokenizer):f[y.level]=[y.tokenizer],y.start&&(y.level==="block"?f.startBlock?f.startBlock.push(y.start):f.startBlock=[y.start]:y.level==="inline"&&(f.startInline?f.startInline.push(y.start):f.startInline=[y.start]))}"childTokens"in y&&y.childTokens&&(f.childTokens[y.name]=y.childTokens)}),d.extensions=f),g.renderer){let y=this.defaults.renderer||new iu(this.defaults);for(let x in g.renderer){if(!(x in y))throw new Error(`renderer '${x}' does not exist`);if(["options","parser"].includes(x))continue;let j=x,b=g.renderer[j],T=y[j];y[j]=(...O)=>{let N=b.apply(y,O);return N===!1&&(N=T.apply(y,O)),N===!1?"":N??""}}d.renderer=y}if(g.tokenizer){let y=this.defaults.tokenizer||new Fi(this.defaults);for(let x in g.tokenizer){if(!(x in y))throw new Error(`tokenizer '${x}' does not exist`);if(["options","rules","lexer"].includes(x))continue;let j=x,b=g.tokenizer[j],T=y[j];y[j]=(...O)=>{let N=b.apply(y,O);return N===!1&&(N=T.apply(y,O)),N}}d.tokenizer=y}if(g.hooks){let y=this.defaults.hooks||new ol;for(let x in g.hooks){if(!(x in y))throw new Error(`hook '${x}' does not exist`);if(["options","block"].includes(x))continue;let j=x,b=g.hooks[j],T=y[j];ol.passThroughHooks.has(x)?y[j]=O=>{if(y.options.async&&ol.passThroughHooksRespectAsync.has(x))return(async()=>{let m=await b.call(y,O);return T.call(y,m)})();let N=b.call(y,O);return T.call(y,N)}:y[j]=(...O)=>{if(y.options.async)return(async()=>{let m=await b.apply(y,O);return m===!1&&(m=await T.apply(y,O)),m})();let N=b.apply(y,O);return N===!1&&(N=T.apply(y,O)),N}}d.hooks=y}if(g.walkTokens){let y=this.defaults.walkTokens,x=g.walkTokens;d.walkTokens=function(j){let b=[];return ka(b,x.call(this,j)),y&&ka(b,y.call(this,j)),b}}this.defaults={...this.defaults,...d}}),this}setOptions(c){return this.defaults={...this.defaults,...c},this}lexer(c,f){return Jn.lex(c,f??this.defaults)}parser(c,f){return $n.parse(c,f??this.defaults)}parseMarkdown(c){return(f,g)=>{let d={...g},y={...this.defaults,...d},x=this.onError(!!y.silent,!!y.async);if(this.defaults.async===!0&&d.async===!1)return x(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof f>"u"||f===null)return x(new Error("marked(): input parameter is undefined or null"));if(typeof f!="string")return x(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(f)+", string expected"));if(y.hooks&&(y.hooks.options=y,y.hooks.block=c),y.async)return(async()=>{let j=y.hooks?await y.hooks.preprocess(f):f,b=await(y.hooks?await y.hooks.provideLexer(c):c?Jn.lex:Jn.lexInline)(j,y),T=y.hooks?await y.hooks.processAllTokens(b):b;y.walkTokens&&await Promise.all(this.walkTokens(T,y.walkTokens));let O=await(y.hooks?await y.hooks.provideParser(c):c?$n.parse:$n.parseInline)(T,y);return y.hooks?await y.hooks.postprocess(O):O})().catch(x);try{y.hooks&&(f=y.hooks.preprocess(f));let j=(y.hooks?y.hooks.provideLexer(c):c?Jn.lex:Jn.lexInline)(f,y);y.hooks&&(j=y.hooks.processAllTokens(j)),y.walkTokens&&this.walkTokens(j,y.walkTokens);let b=(y.hooks?y.hooks.provideParser(c):c?$n.parse:$n.parseInline)(j,y);return y.hooks&&(b=y.hooks.postprocess(b)),b}catch(j){return x(j)}}}onError(c,f){return g=>{if(g.message+=`
Please report this to https://github.com/markedjs/marked.`,c){let d="<p>An error occurred:</p><pre>"+zn(g.message+"",!0)+"</pre>";return f?Promise.resolve(d):d}if(f)return Promise.reject(g);throw g}}},ui=new dw;function ot(c,f){return ui.parse(c,f)}ot.options=ot.setOptions=function(c){return ui.setOptions(c),ot.defaults=ui.defaults,um(ot.defaults),ot};ot.getDefaults=$f;ot.defaults=ci;function gw(...c){return ui.use(...c),ot.defaults=ui.defaults,um(ot.defaults),ot}ot.use=gw;ot.walkTokens=function(c,f){return ui.walkTokens(c,f)};ot.parseInline=ui.parseInline;ot.Parser=$n;ot.parser=$n.parse;ot.Renderer=iu;ot.TextRenderer=lh;ot.Lexer=Jn;ot.lexer=Jn.lex;ot.Tokenizer=Fi;ot.Hooks=ol;ot.parse=ot;ot.options;ot.setOptions;ot.walkTokens;ot.parseInline;$n.parse;Jn.lex;ot.setOptions({gfm:!0,breaks:!1});function vm(c){const f=c.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);if(!f)return{meta:{},body:c};const g={};for(const d of f[1].split(`
`)){const y=d.match(/^(\w+):\s*(.*)$/);if(!y||y[1].startsWith("#"))continue;let x=y[2].trim();if(x.startsWith('"')&&x.endsWith('"'))try{x=JSON.parse(x)}catch{}g[y[1]]=x}return{meta:g,body:f[2]}}function mw(c,f){return`---
`+["title","date","categories","tags","thumb","lang","slug","order","excerpt"].map(y=>y+": "+JSON.stringify(String(c[y]??""))).join(`
`)+`
---

`+f.replace(/^\n+/,"")}function Ng(c){return c?c.split(",").map(f=>f.trim()).filter(Boolean).map(f=>({name:f,slug:f.toLowerCase().replace(/\s+/g,"-")})):[]}function yw(c,f){if(!c)return"";const g=new Date(c+"T00:00:00");return Number.isNaN(g.getTime())?c:f==="zh"?`${g.getFullYear()} 年 ${g.getMonth()+1} 月 ${g.getDate()} 日`:g.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})}function bw(c){return ot.parse(c,{async:!1}).replace(/<p>(<img[^>]*\/?>)<\/p>/g,(g,d)=>{const y=(d.match(/\salt="([^"]*)"/)||[])[1]||"",x=(d.match(/\stitle="([^"]*)"/)||[])[1]||"",j=(d.match(/\ssrc="([^"]*)"/)||[])[1]||"";let b="",T="";for(const m of x.split(/[\s,]+/).filter(Boolean))/^\d+(\.\d+)?%$/.test(m)?b=m:/^(left|center|right)$/.test(m)&&(T=m);const O=b?` style="width:${b}"`:"";return`<figure${T?` data-align="${T}"`:""}${O}><img src="${j}" alt="${y}">${y?`<figcaption>${y}</figcaption>`:""}</figure>`})}function vw(){const c=Object.assign({"/content/posts/butterfly-sign.en.md":Iv,"/content/posts/butterfly-sign.md":Zv,"/content/posts/drum-circle.en.md":Kv,"/content/posts/drum-circle.md":Xv,"/content/posts/fermenting.en.md":Pv,"/content/posts/fermenting.md":Qv,"/content/posts/grand-opening.en.md":Fv,"/content/posts/grand-opening.md":Jv,"/content/posts/paperboard-puppet.en.md":$v,"/content/posts/paperboard-puppet.md":e0,"/content/posts/shatou-spring.en.md":t0,"/content/posts/shatou-spring.md":n0,"/content/posts/start-to-sour.en.md":r0,"/content/posts/start-to-sour.md":a0,"/content/posts/workshop-01-fish.en.md":i0,"/content/posts/workshop-01-fish.md":s0,"/content/posts/workshop-02-mosquito.en.md":l0,"/content/posts/workshop-02-mosquito.md":o0,"/content/posts/workshop-03-mosaic.en.md":u0,"/content/posts/workshop-03-mosaic.md":c0}),f=[];for(const[g,d]of Object.entries(c)){const y=g.split("/").pop()??"";if(y.startsWith("_"))continue;const x=y.replace(/\.md$/,""),{meta:j,body:b}=vm(d);if(!j.title||!j.date)continue;const T=j.lang==="en"?"en":"zh",O=j.slug||x.replace(/\.en$/,"");let N=j.thumb||"";N&&!N.startsWith("/")&&!/^https?:\/\//.test(N)&&(N="/assets/img/"+N),f.push({url:`/blog/${x}`,slug:x,baseSlug:O,lang:T,order:parseInt(j.order||"999",10),title:j.title,excerpt:j.excerpt||"",date:j.date,date_display:yw(j.date,T),author:null,categories:Ng(j.categories),tags:Ng(j.tags),thumb:N||null,body_html:bw(b)})}return f}const wm=vw().sort((c,f)=>c.order-f.order||(f.date??"").localeCompare(c.date??"")),cr=Bv,Hg=Gv,ww=c=>ot.parse(c==="en"?Hg.about_md_en:Hg.about_md,{async:!1}),zg=Yv,Sw=c=>ot.parse(c==="en"?zg.body_md_en:zg.body_md,{async:!1});function Sm(c){return wm.filter(f=>f.lang===c)}function Df(c,f){return wm.find(g=>g.lang===f&&(g.slug===c||g.baseSlug===c))}function Ew(c,f){const g=Sm(f),d=g.findIndex(y=>y.slug===c.slug);return{prev:d>0?g[d-1]:null,next:d>=0&&d<g.length-1?g[d+1]:null}}const kw=J.createContext({lang:"zh",setLang:()=>{}});function dl(){return J.useContext(kw)}function Ta(c,f){return c[f]||c.zh||""}function xw({children:c}){const{lang:f,setLang:g}=dl(),d=[{to:"/",label:Ta(cr.nav.index,f),end:!0},{to:"/about",label:Ta(cr.nav.about,f)},{to:"/contact",label:Ta(cr.nav.contact,f)}];return P.jsxs("div",{className:"min-h-screen bg-[#f2efe8] text-[#161513]",children:[P.jsxs("header",{className:"sticky top-0 z-50 flex items-center justify-between gap-5 border-b border-[#d9d4c8] bg-[#f2efe8]/95 px-[clamp(14px,3vw,44px)] py-3.5 backdrop-blur",children:[P.jsxs(fr,{to:"/",className:"flex items-center gap-3 min-w-0",children:[P.jsx("span",{className:"grid h-9 w-9 shrink-0 place-items-center bg-[#161513] font-serif text-lg text-[#f2efe8]",children:"咩"}),P.jsxs("span",{className:"min-w-0",children:[P.jsx("strong",{className:"block truncate text-[15px] font-bold tracking-wide",children:Ta(cr.name,f)}),P.jsx("small",{className:"block truncate text-[10.5px] text-[#7b766d]",children:Ta(cr.tagline,f)})]})]}),P.jsxs("div",{className:"flex shrink-0 items-center gap-6",children:[P.jsx("nav",{className:"flex gap-6 text-[13px] font-medium",children:d.map(y=>P.jsx(lm,{to:y.to,end:y.end,className:({isActive:x})=>`border-b-[1.5px] pb-0.5 transition-colors ${x?"border-[#c6472c] text-[#161513]":"border-transparent text-[#7b766d] hover:text-[#161513]"}`,children:y.label},y.to))}),P.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-semibold",children:[P.jsx("button",{type:"button",onClick:()=>g("zh"),className:f==="zh"?"border-b-[1.5px] border-[#161513] text-[#161513]":"text-[#7b766d]",children:"中"}),P.jsx("span",{className:"text-[#d9d4c8]",children:"/"}),P.jsx("button",{type:"button",onClick:()=>g("en"),className:f==="en"?"border-b-[1.5px] border-[#161513] text-[#161513]":"text-[#7b766d]",children:"EN"})]})]})]}),P.jsx("main",{className:"mx-auto w-full max-w-[1480px] flex-1 px-[clamp(14px,3vw,44px)] pb-28",children:c}),P.jsxs("footer",{className:"flex items-center justify-between gap-4 border-t border-[#d9d4c8] px-[clamp(14px,3vw,44px)] py-5 text-[11px] tracking-wide text-[#7b766d]",children:[P.jsx("span",{children:Ta(cr.footer,f)}),P.jsx(fr,{to:"/admin",className:"border-b border-dashed border-[#d9d4c8] hover:text-[#c6472c] hover:border-[#c6472c]",children:f==="en"?"Edit":"编辑"}),P.jsx("span",{children:"omnihere.art"})]})]})}function Tw(){const{pathname:c}=rr();return J.useEffect(()=>{window.scrollTo(0,0)},[c]),null}function oh({html:c,className:f=""}){const g=J.useRef(null),[d,y]=J.useState(null),x=J.useMemo(()=>{const j=[],b=/<img[^>]*?(?:data-src|src)="(\/assets\/img\/[^"]+)"/g;let T;for(;T=b.exec(c);)j.includes(T[1])||j.push(T[1]);return j},[c]);return J.useEffect(()=>{const j=g.current;if(!j)return;j.querySelectorAll(".sqs-video-wrapper[data-html]").forEach(T=>{if(T.querySelector("iframe"))return;const O=T.getAttribute("data-html");O&&(T.innerHTML=O)}),j.querySelectorAll(".sqs-gallery-block-slideshow").forEach(T=>{const O=T.querySelector(".sqs-gallery");if(!O||T.querySelector(".gal-btn"))return;const N=document.createElement("button");N.className="gal-btn gal-prev",N.textContent="‹",N.setAttribute("aria-label","Previous");const m=document.createElement("button");m.className="gal-btn gal-next",m.textContent="›",m.setAttribute("aria-label","Next"),N.onclick=_=>{_.stopPropagation(),O.scrollLeft<=5?O.scrollTo({left:O.scrollWidth,behavior:"smooth"}):O.scrollBy({left:-O.clientWidth*.9,behavior:"smooth"})},m.onclick=_=>{_.stopPropagation(),O.scrollLeft+O.clientWidth>=O.scrollWidth-5?O.scrollTo({left:0,behavior:"smooth"}):O.scrollBy({left:O.clientWidth*.9,behavior:"smooth"})},T.append(N,m);const v=[...(T.closest(".sqs-block-content")??T.parentElement)?.querySelectorAll(".sqs-gallery-thumbnails img")??[]],M=[...O.querySelectorAll(".slide")];if(v.forEach((_,k)=>{_.addEventListener("click",R=>{R.stopPropagation();const H=M[k];H&&O.scrollTo({left:H.offsetLeft-O.clientWidth/2+H.clientWidth/2,behavior:"smooth"})})}),v.length){const _=()=>{const k=O.scrollLeft+O.clientWidth/2;let R=0,H=1/0;M.forEach((U,L)=>{const C=U.offsetLeft+U.clientWidth/2,A=Math.abs(C-k);A<H&&(H=A,R=L)}),v.forEach((U,L)=>U.classList.toggle("thumb-active",L===R))};_(),O.addEventListener("scroll",_,{passive:!0})}});const b=T=>{const N=T.target.closest("img");if(!N||!j.contains(N)||N.closest(".sqs-gallery-thumbnails"))return;const m=N.getAttribute("src")||N.getAttribute("data-src");if(!m||!m.startsWith("/assets/img/"))return;T.preventDefault(),T.stopPropagation();const S=x.indexOf(m);y(S>=0?S:0)};return j.addEventListener("click",b,!0),()=>j.removeEventListener("click",b,!0)},[c,x]),J.useEffect(()=>{if(d===null)return;const j=b=>{b.key==="Escape"&&y(null),b.key==="ArrowRight"&&y(T=>T===null?T:(T+1)%x.length),b.key==="ArrowLeft"&&y(T=>T===null?T:(T-1+x.length)%x.length)};return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[d,x.length]),P.jsxs(P.Fragment,{children:[P.jsx("div",{ref:g,className:`sqs-content ${f}`,dangerouslySetInnerHTML:{__html:c}}),d!==null&&x[d]&&P.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6",onClick:()=>y(null),children:[P.jsx("button",{className:"absolute left-2 top-1/2 -translate-y-1/2 px-3 text-4xl text-white/70 hover:text-white md:left-4 md:px-4",onClick:j=>{j.stopPropagation(),y((d-1+x.length)%x.length)},"aria-label":"Previous",children:"‹"}),P.jsx("img",{src:x[d],alt:"",className:"max-h-[88vh] w-auto max-w-full object-contain",onClick:j=>j.stopPropagation()}),P.jsx("button",{className:"absolute right-2 top-1/2 -translate-y-1/2 px-3 text-4xl text-white/70 hover:text-white md:right-4 md:px-4",onClick:j=>{j.stopPropagation(),y((d+1)%x.length)},"aria-label":"Next",children:"›"}),P.jsx("button",{className:"absolute right-4 top-4 text-2xl text-white/70 hover:text-white",onClick:()=>y(null),"aria-label":"Close",children:"×"}),P.jsxs("span",{className:"absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/60",children:[d+1," / ",x.length]})]})]})}function Aw(){const{lang:c}=dl();return P.jsxs("div",{className:"mx-auto max-w-[860px]",children:[P.jsx("h1",{className:"border-b border-[#161513] py-[clamp(36px,6vw,70px)] pb-7 text-[clamp(36px,6vw,72px)] font-extrabold leading-[1.1] tracking-[-0.03em]",children:c==="en"?"About":"关于"}),P.jsx("div",{className:"mt-10",children:P.jsx(oh,{html:ww(c),className:"omni-body"})})]})}var tu={exports:{}};var Cw=tu.exports,Bg;function _w(){return Bg||(Bg=1,(function(c,f){(function(d,y){c.exports=y()})(Cw,function(){return(()=>{var g={132:(j=>{var b=function(){this.Diff_Timeout=1,this.Diff_EditCost=4,this.Match_Threshold=.5,this.Match_Distance=1e3,this.Patch_DeleteThreshold=.5,this.Patch_Margin=4,this.Match_MaxBits=32},T=-1,O=1,N=0;b.Diff=function(m,S){return[m,S]},b.prototype.diff_main=function(m,S,v,M){typeof M>"u"&&(this.Diff_Timeout<=0?M=Number.MAX_VALUE:M=new Date().getTime()+this.Diff_Timeout*1e3);var _=M;if(m==null||S==null)throw new Error("Null input. (diff_main)");if(m==S)return m?[new b.Diff(N,m)]:[];typeof v>"u"&&(v=!0);var k=v,R=this.diff_commonPrefix(m,S),H=m.substring(0,R);m=m.substring(R),S=S.substring(R),R=this.diff_commonSuffix(m,S);var U=m.substring(m.length-R);m=m.substring(0,m.length-R),S=S.substring(0,S.length-R);var L=this.diff_compute_(m,S,k,_);return H&&L.unshift(new b.Diff(N,H)),U&&L.push(new b.Diff(N,U)),this.diff_cleanupMerge(L),L},b.prototype.diff_compute_=function(m,S,v,M){var _;if(!m)return[new b.Diff(O,S)];if(!S)return[new b.Diff(T,m)];var k=m.length>S.length?m:S,R=m.length>S.length?S:m,H=k.indexOf(R);if(H!=-1)return _=[new b.Diff(O,k.substring(0,H)),new b.Diff(N,R),new b.Diff(O,k.substring(H+R.length))],m.length>S.length&&(_[0][0]=_[2][0]=T),_;if(R.length==1)return[new b.Diff(T,m),new b.Diff(O,S)];var U=this.diff_halfMatch_(m,S);if(U){var L=U[0],C=U[1],A=U[2],G=U[3],X=U[4],I=this.diff_main(L,A,v,M),$=this.diff_main(C,G,v,M);return I.concat([new b.Diff(N,X)],$)}return v&&m.length>100&&S.length>100?this.diff_lineMode_(m,S,M):this.diff_bisect_(m,S,M)},b.prototype.diff_lineMode_=function(m,S,v){var M=this.diff_linesToChars_(m,S);m=M.chars1,S=M.chars2;var _=M.lineArray,k=this.diff_main(m,S,!1,v);this.diff_charsToLines_(k,_),this.diff_cleanupSemantic(k),k.push(new b.Diff(N,""));for(var R=0,H=0,U=0,L="",C="";R<k.length;){switch(k[R][0]){case O:U++,C+=k[R][1];break;case T:H++,L+=k[R][1];break;case N:if(H>=1&&U>=1){k.splice(R-H-U,H+U),R=R-H-U;for(var A=this.diff_main(L,C,!1,v),G=A.length-1;G>=0;G--)k.splice(R,0,A[G]);R=R+A.length}U=0,H=0,L="",C="";break}R++}return k.pop(),k},b.prototype.diff_bisect_=function(m,S,v){for(var M=m.length,_=S.length,k=Math.ceil((M+_)/2),R=k,H=2*k,U=new Array(H),L=new Array(H),C=0;C<H;C++)U[C]=-1,L[C]=-1;U[R+1]=0,L[R+1]=0;for(var A=M-_,G=A%2!=0,X=0,I=0,$=0,ue=0,pe=0;pe<k&&!(new Date().getTime()>v);pe++){for(var ze=-pe+X;ze<=pe-I;ze+=2){var Ke=R+ze,Oe;ze==-pe||ze!=pe&&U[Ke-1]<U[Ke+1]?Oe=U[Ke+1]:Oe=U[Ke-1]+1;for(var re=Oe-ze;Oe<M&&re<_&&m.charAt(Oe)==S.charAt(re);)Oe++,re++;if(U[Ke]=Oe,Oe>M)I+=2;else if(re>_)X+=2;else if(G){var he=R+A-ze;if(he>=0&&he<H&&L[he]!=-1){var Ee=M-L[he];if(Oe>=Ee)return this.diff_bisectSplit_(m,S,Oe,re,v)}}}for(var He=-pe+$;He<=pe-ue;He+=2){var he=R+He,Ee;He==-pe||He!=pe&&L[he-1]<L[he+1]?Ee=L[he+1]:Ee=L[he-1]+1;for(var Ye=Ee-He;Ee<M&&Ye<_&&m.charAt(M-Ee-1)==S.charAt(_-Ye-1);)Ee++,Ye++;if(L[he]=Ee,Ee>M)ue+=2;else if(Ye>_)$+=2;else if(!G){var Ke=R+A-He;if(Ke>=0&&Ke<H&&U[Ke]!=-1){var Oe=U[Ke],re=R+Oe-Ke;if(Ee=M-Ee,Oe>=Ee)return this.diff_bisectSplit_(m,S,Oe,re,v)}}}}return[new b.Diff(T,m),new b.Diff(O,S)]},b.prototype.diff_bisectSplit_=function(m,S,v,M,_){var k=m.substring(0,v),R=S.substring(0,M),H=m.substring(v),U=S.substring(M),L=this.diff_main(k,R,!1,_),C=this.diff_main(H,U,!1,_);return L.concat(C)},b.prototype.diff_linesToChars_=function(m,S){var v=[],M={};v[0]="";function _(U){for(var L="",C=0,A=-1,G=v.length;A<U.length-1;){A=U.indexOf(`
`,C),A==-1&&(A=U.length-1);var X=U.substring(C,A+1);(M.hasOwnProperty?M.hasOwnProperty(X):M[X]!==void 0)?L+=String.fromCharCode(M[X]):(G==k&&(X=U.substring(C),A=U.length),L+=String.fromCharCode(G),M[X]=G,v[G++]=X),C=A+1}return L}var k=4e4,R=_(m);k=65535;var H=_(S);return{chars1:R,chars2:H,lineArray:v}},b.prototype.diff_charsToLines_=function(m,S){for(var v=0;v<m.length;v++){for(var M=m[v][1],_=[],k=0;k<M.length;k++)_[k]=S[M.charCodeAt(k)];m[v][1]=_.join("")}},b.prototype.diff_commonPrefix=function(m,S){if(!m||!S||m.charAt(0)!=S.charAt(0))return 0;for(var v=0,M=Math.min(m.length,S.length),_=M,k=0;v<_;)m.substring(k,_)==S.substring(k,_)?(v=_,k=v):M=_,_=Math.floor((M-v)/2+v);return _},b.prototype.diff_commonSuffix=function(m,S){if(!m||!S||m.charAt(m.length-1)!=S.charAt(S.length-1))return 0;for(var v=0,M=Math.min(m.length,S.length),_=M,k=0;v<_;)m.substring(m.length-_,m.length-k)==S.substring(S.length-_,S.length-k)?(v=_,k=v):M=_,_=Math.floor((M-v)/2+v);return _},b.prototype.diff_commonOverlap_=function(m,S){var v=m.length,M=S.length;if(v==0||M==0)return 0;v>M?m=m.substring(v-M):v<M&&(S=S.substring(0,v));var _=Math.min(v,M);if(m==S)return _;for(var k=0,R=1;;){var H=m.substring(_-R),U=S.indexOf(H);if(U==-1)return k;R+=U,(U==0||m.substring(_-R)==S.substring(0,R))&&(k=R,R++)}},b.prototype.diff_halfMatch_=function(m,S){if(this.Diff_Timeout<=0)return null;var v=m.length>S.length?m:S,M=m.length>S.length?S:m;if(v.length<4||M.length*2<v.length)return null;var _=this;function k(I,$,ue){for(var pe=I.substring(ue,ue+Math.floor(I.length/4)),ze=-1,Ke="",Oe,re,he,Ee;(ze=$.indexOf(pe,ze+1))!=-1;){var He=_.diff_commonPrefix(I.substring(ue),$.substring(ze)),Ye=_.diff_commonSuffix(I.substring(0,ue),$.substring(0,ze));Ke.length<Ye+He&&(Ke=$.substring(ze-Ye,ze)+$.substring(ze,ze+He),Oe=I.substring(0,ue-Ye),re=I.substring(ue+He),he=$.substring(0,ze-Ye),Ee=$.substring(ze+He))}return Ke.length*2>=I.length?[Oe,re,he,Ee,Ke]:null}var R=k(v,M,Math.ceil(v.length/4)),H=k(v,M,Math.ceil(v.length/2)),U;if(!R&&!H)return null;H?R?U=R[4].length>H[4].length?R:H:U=H:U=R;var L,C,A,G;m.length>S.length?(L=U[0],C=U[1],A=U[2],G=U[3]):(A=U[0],G=U[1],L=U[2],C=U[3]);var X=U[4];return[L,C,A,G,X]},b.prototype.diff_cleanupSemantic=function(m){for(var S=!1,v=[],M=0,_=null,k=0,R=0,H=0,U=0,L=0;k<m.length;)m[k][0]==N?(v[M++]=k,R=U,H=L,U=0,L=0,_=m[k][1]):(m[k][0]==O?U+=m[k][1].length:L+=m[k][1].length,_&&_.length<=Math.max(R,H)&&_.length<=Math.max(U,L)&&(m.splice(v[M-1],0,new b.Diff(T,_)),m[v[M-1]+1][0]=O,M--,M--,k=M>0?v[M-1]:-1,R=0,H=0,U=0,L=0,_=null,S=!0)),k++;for(S&&this.diff_cleanupMerge(m),this.diff_cleanupSemanticLossless(m),k=1;k<m.length;){if(m[k-1][0]==T&&m[k][0]==O){var C=m[k-1][1],A=m[k][1],G=this.diff_commonOverlap_(C,A),X=this.diff_commonOverlap_(A,C);G>=X?(G>=C.length/2||G>=A.length/2)&&(m.splice(k,0,new b.Diff(N,A.substring(0,G))),m[k-1][1]=C.substring(0,C.length-G),m[k+1][1]=A.substring(G),k++):(X>=C.length/2||X>=A.length/2)&&(m.splice(k,0,new b.Diff(N,C.substring(0,X))),m[k-1][0]=O,m[k-1][1]=A.substring(0,A.length-X),m[k+1][0]=T,m[k+1][1]=C.substring(X),k++),k++}k++}},b.prototype.diff_cleanupSemanticLossless=function(m){function S(X,I){if(!X||!I)return 6;var $=X.charAt(X.length-1),ue=I.charAt(0),pe=$.match(b.nonAlphaNumericRegex_),ze=ue.match(b.nonAlphaNumericRegex_),Ke=pe&&$.match(b.whitespaceRegex_),Oe=ze&&ue.match(b.whitespaceRegex_),re=Ke&&$.match(b.linebreakRegex_),he=Oe&&ue.match(b.linebreakRegex_),Ee=re&&X.match(b.blanklineEndRegex_),He=he&&I.match(b.blanklineStartRegex_);return Ee||He?5:re||he?4:pe&&!Ke&&Oe?3:Ke||Oe?2:pe||ze?1:0}for(var v=1;v<m.length-1;){if(m[v-1][0]==N&&m[v+1][0]==N){var M=m[v-1][1],_=m[v][1],k=m[v+1][1],R=this.diff_commonSuffix(M,_);if(R){var H=_.substring(_.length-R);M=M.substring(0,M.length-R),_=H+_.substring(0,_.length-R),k=H+k}for(var U=M,L=_,C=k,A=S(M,_)+S(_,k);_.charAt(0)===k.charAt(0);){M+=_.charAt(0),_=_.substring(1)+k.charAt(0),k=k.substring(1);var G=S(M,_)+S(_,k);G>=A&&(A=G,U=M,L=_,C=k)}m[v-1][1]!=U&&(U?m[v-1][1]=U:(m.splice(v-1,1),v--),m[v][1]=L,C?m[v+1][1]=C:(m.splice(v+1,1),v--))}v++}},b.nonAlphaNumericRegex_=/[^a-zA-Z0-9]/,b.whitespaceRegex_=/\s/,b.linebreakRegex_=/[\r\n]/,b.blanklineEndRegex_=/\n\r?\n$/,b.blanklineStartRegex_=/^\r?\n\r?\n/,b.prototype.diff_cleanupEfficiency=function(m){for(var S=!1,v=[],M=0,_=null,k=0,R=!1,H=!1,U=!1,L=!1;k<m.length;)m[k][0]==N?(m[k][1].length<this.Diff_EditCost&&(U||L)?(v[M++]=k,R=U,H=L,_=m[k][1]):(M=0,_=null),U=L=!1):(m[k][0]==T?L=!0:U=!0,_&&(R&&H&&U&&L||_.length<this.Diff_EditCost/2&&R+H+U+L==3)&&(m.splice(v[M-1],0,new b.Diff(T,_)),m[v[M-1]+1][0]=O,M--,_=null,R&&H?(U=L=!0,M=0):(M--,k=M>0?v[M-1]:-1,U=L=!1),S=!0)),k++;S&&this.diff_cleanupMerge(m)},b.prototype.diff_cleanupMerge=function(m){m.push(new b.Diff(N,""));for(var S=0,v=0,M=0,_="",k="",R;S<m.length;)switch(m[S][0]){case O:M++,k+=m[S][1],S++;break;case T:v++,_+=m[S][1],S++;break;case N:v+M>1?(v!==0&&M!==0&&(R=this.diff_commonPrefix(k,_),R!==0&&(S-v-M>0&&m[S-v-M-1][0]==N?m[S-v-M-1][1]+=k.substring(0,R):(m.splice(0,0,new b.Diff(N,k.substring(0,R))),S++),k=k.substring(R),_=_.substring(R)),R=this.diff_commonSuffix(k,_),R!==0&&(m[S][1]=k.substring(k.length-R)+m[S][1],k=k.substring(0,k.length-R),_=_.substring(0,_.length-R))),S-=v+M,m.splice(S,v+M),_.length&&(m.splice(S,0,new b.Diff(T,_)),S++),k.length&&(m.splice(S,0,new b.Diff(O,k)),S++),S++):S!==0&&m[S-1][0]==N?(m[S-1][1]+=m[S][1],m.splice(S,1)):S++,M=0,v=0,_="",k="";break}m[m.length-1][1]===""&&m.pop();var H=!1;for(S=1;S<m.length-1;)m[S-1][0]==N&&m[S+1][0]==N&&(m[S][1].substring(m[S][1].length-m[S-1][1].length)==m[S-1][1]?(m[S][1]=m[S-1][1]+m[S][1].substring(0,m[S][1].length-m[S-1][1].length),m[S+1][1]=m[S-1][1]+m[S+1][1],m.splice(S-1,1),H=!0):m[S][1].substring(0,m[S+1][1].length)==m[S+1][1]&&(m[S-1][1]+=m[S+1][1],m[S][1]=m[S][1].substring(m[S+1][1].length)+m[S+1][1],m.splice(S+1,1),H=!0)),S++;H&&this.diff_cleanupMerge(m)},b.prototype.diff_xIndex=function(m,S){var v=0,M=0,_=0,k=0,R;for(R=0;R<m.length&&(m[R][0]!==O&&(v+=m[R][1].length),m[R][0]!==T&&(M+=m[R][1].length),!(v>S));R++)_=v,k=M;return m.length!=R&&m[R][0]===T?k:k+(S-_)},b.prototype.diff_prettyHtml=function(m){for(var S=[],v=/&/g,M=/</g,_=/>/g,k=/\n/g,R=0;R<m.length;R++){var H=m[R][0],U=m[R][1],L=U.replace(v,"&amp;").replace(M,"&lt;").replace(_,"&gt;").replace(k,"&para;<br>");switch(H){case O:S[R]='<ins style="background:#e6ffe6;">'+L+"</ins>";break;case T:S[R]='<del style="background:#ffe6e6;">'+L+"</del>";break;case N:S[R]="<span>"+L+"</span>";break}}return S.join("")},b.prototype.diff_text1=function(m){for(var S=[],v=0;v<m.length;v++)m[v][0]!==O&&(S[v]=m[v][1]);return S.join("")},b.prototype.diff_text2=function(m){for(var S=[],v=0;v<m.length;v++)m[v][0]!==T&&(S[v]=m[v][1]);return S.join("")},b.prototype.diff_levenshtein=function(m){for(var S=0,v=0,M=0,_=0;_<m.length;_++){var k=m[_][0],R=m[_][1];switch(k){case O:v+=R.length;break;case T:M+=R.length;break;case N:S+=Math.max(v,M),v=0,M=0;break}}return S+=Math.max(v,M),S},b.prototype.diff_toDelta=function(m){for(var S=[],v=0;v<m.length;v++)switch(m[v][0]){case O:S[v]="+"+encodeURI(m[v][1]);break;case T:S[v]="-"+m[v][1].length;break;case N:S[v]="="+m[v][1].length;break}return S.join("	").replace(/%20/g," ")},b.prototype.diff_fromDelta=function(m,S){for(var v=[],M=0,_=0,k=S.split(/\t/g),R=0;R<k.length;R++){var H=k[R].substring(1);switch(k[R].charAt(0)){case"+":try{v[M++]=new b.Diff(O,decodeURI(H))}catch{throw new Error("Illegal escape in diff_fromDelta: "+H)}break;case"-":case"=":var U=parseInt(H,10);if(isNaN(U)||U<0)throw new Error("Invalid number in diff_fromDelta: "+H);var L=m.substring(_,_+=U);k[R].charAt(0)=="="?v[M++]=new b.Diff(N,L):v[M++]=new b.Diff(T,L);break;default:if(k[R])throw new Error("Invalid diff operation in diff_fromDelta: "+k[R])}}if(_!=m.length)throw new Error("Delta length ("+_+") does not equal source text length ("+m.length+").");return v},b.prototype.match_main=function(m,S,v){if(m==null||S==null||v==null)throw new Error("Null input. (match_main)");return v=Math.max(0,Math.min(v,m.length)),m==S?0:m.length?m.substring(v,v+S.length)==S?v:this.match_bitap_(m,S,v):-1},b.prototype.match_bitap_=function(m,S,v){if(S.length>this.Match_MaxBits)throw new Error("Pattern too long for this browser.");var M=this.match_alphabet_(S),_=this;function k(Oe,re){var he=Oe/S.length,Ee=Math.abs(v-re);return _.Match_Distance?he+Ee/_.Match_Distance:Ee?1:he}var R=this.Match_Threshold,H=m.indexOf(S,v);H!=-1&&(R=Math.min(k(0,H),R),H=m.lastIndexOf(S,v+S.length),H!=-1&&(R=Math.min(k(0,H),R)));var U=1<<S.length-1;H=-1;for(var L,C,A=S.length+m.length,G,X=0;X<S.length;X++){for(L=0,C=A;L<C;)k(X,v+C)<=R?L=C:A=C,C=Math.floor((A-L)/2+L);A=C;var I=Math.max(1,v-C+1),$=Math.min(v+C,m.length)+S.length,ue=Array($+2);ue[$+1]=(1<<X)-1;for(var pe=$;pe>=I;pe--){var ze=M[m.charAt(pe-1)];if(X===0?ue[pe]=(ue[pe+1]<<1|1)&ze:ue[pe]=(ue[pe+1]<<1|1)&ze|((G[pe+1]|G[pe])<<1|1)|G[pe+1],ue[pe]&U){var Ke=k(X,pe-1);if(Ke<=R)if(R=Ke,H=pe-1,H>v)I=Math.max(1,2*v-H);else break}}if(k(X+1,v)>R)break;G=ue}return H},b.prototype.match_alphabet_=function(m){for(var S={},v=0;v<m.length;v++)S[m.charAt(v)]=0;for(var v=0;v<m.length;v++)S[m.charAt(v)]|=1<<m.length-v-1;return S},b.prototype.patch_addContext_=function(m,S){if(S.length!=0){if(m.start2===null)throw Error("patch not initialized");for(var v=S.substring(m.start2,m.start2+m.length1),M=0;S.indexOf(v)!=S.lastIndexOf(v)&&v.length<this.Match_MaxBits-this.Patch_Margin-this.Patch_Margin;)M+=this.Patch_Margin,v=S.substring(m.start2-M,m.start2+m.length1+M);M+=this.Patch_Margin;var _=S.substring(m.start2-M,m.start2);_&&m.diffs.unshift(new b.Diff(N,_));var k=S.substring(m.start2+m.length1,m.start2+m.length1+M);k&&m.diffs.push(new b.Diff(N,k)),m.start1-=_.length,m.start2-=_.length,m.length1+=_.length+k.length,m.length2+=_.length+k.length}},b.prototype.patch_make=function(m,S,v){var M,_;if(typeof m=="string"&&typeof S=="string"&&typeof v>"u")M=m,_=this.diff_main(M,S,!0),_.length>2&&(this.diff_cleanupSemantic(_),this.diff_cleanupEfficiency(_));else if(m&&typeof m=="object"&&typeof S>"u"&&typeof v>"u")_=m,M=this.diff_text1(_);else if(typeof m=="string"&&S&&typeof S=="object"&&typeof v>"u")M=m,_=S;else if(typeof m=="string"&&typeof S=="string"&&v&&typeof v=="object")M=m,_=v;else throw new Error("Unknown call format to patch_make.");if(_.length===0)return[];for(var k=[],R=new b.patch_obj,H=0,U=0,L=0,C=M,A=M,G=0;G<_.length;G++){var X=_[G][0],I=_[G][1];switch(!H&&X!==N&&(R.start1=U,R.start2=L),X){case O:R.diffs[H++]=_[G],R.length2+=I.length,A=A.substring(0,L)+I+A.substring(L);break;case T:R.length1+=I.length,R.diffs[H++]=_[G],A=A.substring(0,L)+A.substring(L+I.length);break;case N:I.length<=2*this.Patch_Margin&&H&&_.length!=G+1?(R.diffs[H++]=_[G],R.length1+=I.length,R.length2+=I.length):I.length>=2*this.Patch_Margin&&H&&(this.patch_addContext_(R,C),k.push(R),R=new b.patch_obj,H=0,C=A,U=L);break}X!==O&&(U+=I.length),X!==T&&(L+=I.length)}return H&&(this.patch_addContext_(R,C),k.push(R)),k},b.prototype.patch_deepCopy=function(m){for(var S=[],v=0;v<m.length;v++){var M=m[v],_=new b.patch_obj;_.diffs=[];for(var k=0;k<M.diffs.length;k++)_.diffs[k]=new b.Diff(M.diffs[k][0],M.diffs[k][1]);_.start1=M.start1,_.start2=M.start2,_.length1=M.length1,_.length2=M.length2,S[v]=_}return S},b.prototype.patch_apply=function(m,S){if(m.length==0)return[S,[]];m=this.patch_deepCopy(m);var v=this.patch_addPadding(m);S=v+S+v,this.patch_splitMax(m);for(var M=0,_=[],k=0;k<m.length;k++){var R=m[k].start2+M,H=this.diff_text1(m[k].diffs),U,L=-1;if(H.length>this.Match_MaxBits?(U=this.match_main(S,H.substring(0,this.Match_MaxBits),R),U!=-1&&(L=this.match_main(S,H.substring(H.length-this.Match_MaxBits),R+H.length-this.Match_MaxBits),(L==-1||U>=L)&&(U=-1))):U=this.match_main(S,H,R),U==-1)_[k]=!1,M-=m[k].length2-m[k].length1;else{_[k]=!0,M=U-R;var C;if(L==-1?C=S.substring(U,U+H.length):C=S.substring(U,L+this.Match_MaxBits),H==C)S=S.substring(0,U)+this.diff_text2(m[k].diffs)+S.substring(U+H.length);else{var A=this.diff_main(H,C,!1);if(H.length>this.Match_MaxBits&&this.diff_levenshtein(A)/H.length>this.Patch_DeleteThreshold)_[k]=!1;else{this.diff_cleanupSemanticLossless(A);for(var G=0,X,I=0;I<m[k].diffs.length;I++){var $=m[k].diffs[I];$[0]!==N&&(X=this.diff_xIndex(A,G)),$[0]===O?S=S.substring(0,U+X)+$[1]+S.substring(U+X):$[0]===T&&(S=S.substring(0,U+X)+S.substring(U+this.diff_xIndex(A,G+$[1].length))),$[0]!==T&&(G+=$[1].length)}}}}}return S=S.substring(v.length,S.length-v.length),[S,_]},b.prototype.patch_addPadding=function(m){for(var S=this.Patch_Margin,v="",M=1;M<=S;M++)v+=String.fromCharCode(M);for(var M=0;M<m.length;M++)m[M].start1+=S,m[M].start2+=S;var _=m[0],k=_.diffs;if(k.length==0||k[0][0]!=N)k.unshift(new b.Diff(N,v)),_.start1-=S,_.start2-=S,_.length1+=S,_.length2+=S;else if(S>k[0][1].length){var R=S-k[0][1].length;k[0][1]=v.substring(k[0][1].length)+k[0][1],_.start1-=R,_.start2-=R,_.length1+=R,_.length2+=R}if(_=m[m.length-1],k=_.diffs,k.length==0||k[k.length-1][0]!=N)k.push(new b.Diff(N,v)),_.length1+=S,_.length2+=S;else if(S>k[k.length-1][1].length){var R=S-k[k.length-1][1].length;k[k.length-1][1]+=v.substring(0,R),_.length1+=R,_.length2+=R}return v},b.prototype.patch_splitMax=function(m){for(var S=this.Match_MaxBits,v=0;v<m.length;v++)if(!(m[v].length1<=S)){var M=m[v];m.splice(v--,1);for(var _=M.start1,k=M.start2,R="";M.diffs.length!==0;){var H=new b.patch_obj,U=!0;for(H.start1=_-R.length,H.start2=k-R.length,R!==""&&(H.length1=H.length2=R.length,H.diffs.push(new b.Diff(N,R)));M.diffs.length!==0&&H.length1<S-this.Patch_Margin;){var L=M.diffs[0][0],C=M.diffs[0][1];L===O?(H.length2+=C.length,k+=C.length,H.diffs.push(M.diffs.shift()),U=!1):L===T&&H.diffs.length==1&&H.diffs[0][0]==N&&C.length>2*S?(H.length1+=C.length,_+=C.length,U=!1,H.diffs.push(new b.Diff(L,C)),M.diffs.shift()):(C=C.substring(0,S-H.length1-this.Patch_Margin),H.length1+=C.length,_+=C.length,L===N?(H.length2+=C.length,k+=C.length):U=!1,H.diffs.push(new b.Diff(L,C)),C==M.diffs[0][1]?M.diffs.shift():M.diffs[0][1]=M.diffs[0][1].substring(C.length))}R=this.diff_text2(H.diffs),R=R.substring(R.length-this.Patch_Margin);var A=this.diff_text1(M.diffs).substring(0,this.Patch_Margin);A!==""&&(H.length1+=A.length,H.length2+=A.length,H.diffs.length!==0&&H.diffs[H.diffs.length-1][0]===N?H.diffs[H.diffs.length-1][1]+=A:H.diffs.push(new b.Diff(N,A))),U||m.splice(++v,0,H)}}},b.prototype.patch_toText=function(m){for(var S=[],v=0;v<m.length;v++)S[v]=m[v];return S.join("")},b.prototype.patch_fromText=function(m){var S=[];if(!m)return S;for(var v=m.split(`
`),M=0,_=/^@@ -(\d+),?(\d*) \+(\d+),?(\d*) @@$/;M<v.length;){var k=v[M].match(_);if(!k)throw new Error("Invalid patch string: "+v[M]);var R=new b.patch_obj;for(S.push(R),R.start1=parseInt(k[1],10),k[2]===""?(R.start1--,R.length1=1):k[2]=="0"?R.length1=0:(R.start1--,R.length1=parseInt(k[2],10)),R.start2=parseInt(k[3],10),k[4]===""?(R.start2--,R.length2=1):k[4]=="0"?R.length2=0:(R.start2--,R.length2=parseInt(k[4],10)),M++;M<v.length;){var H=v[M].charAt(0);try{var U=decodeURI(v[M].substring(1))}catch{throw new Error("Illegal escape in patch_fromText: "+U)}if(H=="-")R.diffs.push(new b.Diff(T,U));else if(H=="+")R.diffs.push(new b.Diff(O,U));else if(H==" ")R.diffs.push(new b.Diff(N,U));else{if(H=="@")break;if(H!=="")throw new Error('Invalid patch mode "'+H+'" in: '+U)}M++}}return S},b.patch_obj=function(){this.diffs=[],this.start1=null,this.start2=null,this.length1=0,this.length2=0},b.patch_obj.prototype.toString=function(){var m,S;this.length1===0?m=this.start1+",0":this.length1==1?m=this.start1+1:m=this.start1+1+","+this.length1,this.length2===0?S=this.start2+",0":this.length2==1?S=this.start2+1:S=this.start2+1+","+this.length2;for(var v=["@@ -"+m+" +"+S+` @@
`],M,_=0;_<this.diffs.length;_++){switch(this.diffs[_][0]){case O:M="+";break;case T:M="-";break;case N:M=" ";break}v[_+1]=M+encodeURI(this.diffs[_][1])+`
`}return v.join("").replace(/%20/g," ")},j.exports=b,j.exports.diff_match_patch=b,j.exports.DIFF_DELETE=T,j.exports.DIFF_INSERT=O,j.exports.DIFF_EQUAL=N}),408:((j,b,T)=>{T.d(b,{default:()=>At});var O=T(135),N=T(840),m=T(775),S=T(428),v=T(325),M=T(483),_=T(999),k=function(de){de===void 0&&(de=document);var Be=function(ge){var ve=document.createElement("img");ve.src=ge.getAttribute("data-src"),ve.addEventListener("load",function(){!ge.getAttribute("style")&&!ge.getAttribute("class")&&!ge.getAttribute("width")&&!ge.getAttribute("height")&&ve.naturalHeight>ve.naturalWidth&&ve.naturalWidth/ve.naturalHeight<document.querySelector(".vditor-reset").clientWidth/(window.innerHeight-40)&&ve.naturalHeight>window.innerHeight-40&&(ge.style.height=window.innerHeight-40+"px"),ge.src=ve.src}),ge.removeAttribute("data-src")};if(!("IntersectionObserver"in window))return de.querySelectorAll("img").forEach(function(ge){ge.getAttribute("data-src")&&Be(ge)}),!1;window.vditorImageIntersectionObserver?(window.vditorImageIntersectionObserver.disconnect(),de.querySelectorAll("img").forEach(function(ge){window.vditorImageIntersectionObserver.observe(ge)})):(window.vditorImageIntersectionObserver=new IntersectionObserver(function(ge){ge.forEach(function(ve){(typeof ve.isIntersecting>"u"?ve.intersectionRatio!==0:ve.isIntersecting)&&ve.target.getAttribute("data-src")&&Be(ve.target)})}),de.querySelectorAll("img").forEach(function(ge){window.vditorImageIntersectionObserver.observe(ge)}))},R=T(472),H=T(280),U=T(637),L=T(825),C=T(11),A=T(194),G=T(436),X=T(229),I=T(497),$=T(145),ue=T(538),pe=T(413),ze=T(106),Ke=T(673),Oe=function(de){document.querySelectorAll(".vditor-anchor").forEach(function(Be){de===1&&Be.classList.add("vditor-anchor--left"),Be.onclick=function(){var ge=Be.getAttribute("href").substr(1),ve=document.getElementById("vditorAnchor-"+ge).offsetTop;document.querySelector("html").scrollTop=ve}}),window.onhashchange=function(){var Be=document.getElementById("vditorAnchor-"+decodeURIComponent(window.location.hash.substr(1)));Be&&(document.querySelector("html").scrollTop=Be.offsetTop)}},re=T(161),he=T(214),Ee=T(810),He=function(de,Be){if(Be===void 0&&(Be="zh_CN"),!(typeof speechSynthesis>"u"||typeof SpeechSynthesisUtterance>"u")){var ge=function(){var Yt=speechSynthesis.getVoices(),Ne,yt;return Yt.forEach(function(nn){nn.lang===Be.replace("_","-")&&(Ne=nn),nn.default&&(yt=nn)}),Ne||(Ne=yt),Ne},ve='<svg><use xlink:href="#vditor-icon-play"></use></svg>',wt='<svg><use xlink:href="#vditor-icon-pause"></use></svg>';document.getElementById("vditorIconScript")||(ve='<svg viewBox="0 0 32 32"><path d="M3.436 0l25.128 16-25.128 16v-32z"></path></svg>',wt='<svg viewBox="0 0 32 32"><path d="M20.617 0h9.128v32h-9.128v-32zM2.255 32v-32h9.128v32h-9.128z"></path></svg>');var xe=document.querySelector(".vditor-speech");xe||(xe=document.createElement("button"),xe.className="vditor-speech",de.insertAdjacentElement("beforeend",xe),speechSynthesis.onvoiceschanged!==void 0&&(speechSynthesis.onvoiceschanged=ge));var Mt=ge(),St=new SpeechSynthesisUtterance;St.voice=Mt,St.onend=St.onerror=function(){xe.style.display="none",speechSynthesis.cancel(),xe.classList.remove("vditor-speech--current"),xe.innerHTML=ve},de.addEventListener(window.ontouchstart!==void 0?"touchend":"click",function(Yt){var Ne=Yt.target;if(Ne.classList.contains("vditor-speech")||Ne.parentElement.classList.contains("vditor-speech")){xe.classList.contains("vditor-speech--current")?speechSynthesis.speaking&&(speechSynthesis.paused?(speechSynthesis.resume(),xe.innerHTML=wt):(speechSynthesis.pause(),xe.innerHTML=ve)):(St.text=xe.getAttribute("data-text"),speechSynthesis.speak(St),xe.classList.add("vditor-speech--current"),xe.innerHTML=wt),(0,Ee.Hc)(window.vditorSpeechRange),de.focus();return}if(xe.style.display="none",speechSynthesis.cancel(),xe.classList.remove("vditor-speech--current"),xe.innerHTML=ve,getSelection().rangeCount!==0){var yt=getSelection().getRangeAt(0),nn=yt.toString().trim();if(nn){window.vditorSpeechRange=yt.cloneRange();var ar=yt.getBoundingClientRect();xe.innerHTML=ve,xe.style.display="block",xe.style.top=ar.top+ar.height+document.querySelector("html").scrollTop-20+"px",window.ontouchstart!==void 0?xe.style.left=Yt.changedTouches[Yt.changedTouches.length-1].pageX+2+"px":xe.style.left=Yt.clientX+2+"px",xe.setAttribute("data-text",nn)}}})}},Ye=function(de,Be,ge,ve){function wt(xe){return xe instanceof ge?xe:new ge(function(Mt){Mt(xe)})}return new(ge||(ge=Promise))(function(xe,Mt){function St(yt){try{Ne(ve.next(yt))}catch(nn){Mt(nn)}}function Yt(yt){try{Ne(ve.throw(yt))}catch(nn){Mt(nn)}}function Ne(yt){yt.done?xe(yt.value):wt(yt.value).then(St,Yt)}Ne((ve=ve.apply(de,Be||[])).next())})},K=function(de,Be){var ge={label:0,sent:function(){if(xe[0]&1)throw xe[1];return xe[1]},trys:[],ops:[]},ve,wt,xe,Mt;return Mt={next:St(0),throw:St(1),return:St(2)},typeof Symbol=="function"&&(Mt[Symbol.iterator]=function(){return this}),Mt;function St(Ne){return function(yt){return Yt([Ne,yt])}}function Yt(Ne){if(ve)throw new TypeError("Generator is already executing.");for(;Mt&&(Mt=0,Ne[0]&&(ge=0)),ge;)try{if(ve=1,wt&&(xe=Ne[0]&2?wt.return:Ne[0]?wt.throw||((xe=wt.return)&&xe.call(wt),0):wt.next)&&!(xe=xe.call(wt,Ne[1])).done)return xe;switch(wt=0,xe&&(Ne=[Ne[0]&2,xe.value]),Ne[0]){case 0:case 1:xe=Ne;break;case 4:return ge.label++,{value:Ne[1],done:!1};case 5:ge.label++,wt=Ne[1],Ne=[0];continue;case 7:Ne=ge.ops.pop(),ge.trys.pop();continue;default:if(xe=ge.trys,!(xe=xe.length>0&&xe[xe.length-1])&&(Ne[0]===6||Ne[0]===2)){ge=0;continue}if(Ne[0]===3&&(!xe||Ne[1]>xe[0]&&Ne[1]<xe[3])){ge.label=Ne[1];break}if(Ne[0]===6&&ge.label<xe[1]){ge.label=xe[1],xe=Ne;break}if(xe&&ge.label<xe[2]){ge.label=xe[2],ge.ops.push(Ne);break}xe[2]&&ge.ops.pop(),ge.trys.pop();continue}Ne=Be.call(de,ge)}catch(yt){Ne=[6,yt],wt=0}finally{ve=xe=0}if(Ne[0]&5)throw Ne[1];return{value:Ne[0]?Ne[1]:void 0,done:!0}}},le=function(de){var Be,ge={anchor:0,cdn:$.g.CDN,customEmoji:{},emojiPath:"".concat($.g.CDN,"/dist/images/emoji"),hljs:$.g.HLJS_OPTIONS,icon:"ant",lang:"zh_CN",markdown:$.g.MARKDOWN_OPTIONS,math:$.g.MATH_OPTIONS,mode:"light",speech:{enable:!1},render:{media:{enable:!0}},theme:$.g.THEME_OPTIONS};return de.cdn&&(!((Be=de.theme)===null||Be===void 0)&&Be.path||(ge.theme.path="".concat(de.cdn,"/dist/css/content-theme")),de.emojiPath||(ge.emojiPath="".concat(de.cdn,"/dist/images/emoji"))),(0,Ke.T)(ge,de)},me=function(de,Be){var ge=le(Be);return(0,pe.G)("".concat(ge.cdn,"/dist/js/lute/lute.min.js"),"vditorLuteScript").then(function(){var ve=(0,he.X)({autoSpace:ge.markdown.autoSpace,callout:ge.markdown.callout,inlineMath:ge.markdown.inlineMath,gfmAutoLink:ge.markdown.gfmAutoLink,codeBlockPreview:ge.markdown.codeBlockPreview,emojiSite:ge.emojiPath,emojis:ge.customEmoji,fixTermTypo:ge.markdown.fixTermTypo,footnotes:ge.markdown.footnotes,headingAnchor:ge.anchor!==0,inlineMathDigit:ge.math.inlineDigit,lazyLoadImage:ge.lazyLoadImage,linkBase:ge.markdown.linkBase,linkPrefix:ge.markdown.linkPrefix,listStyle:ge.markdown.listStyle,mark:ge.markdown.mark,mathBlockPreview:ge.markdown.mathBlockPreview,paragraphBeginningSpace:ge.markdown.paragraphBeginningSpace,sanitize:ge.markdown.sanitize,sub:ge.markdown.sub,sup:ge.markdown.sup,toc:ge.markdown.toc});return Be?.renderers&&ve.SetJSRenderers({renderers:{Md2HTML:Be.renderers}}),ve.SetHeadingID(!0),(0,re.V)(ve.Md2HTML(de),ge.markdown.imageCaption)})},W=function(de,Be,ge){return Ye(void 0,void 0,void 0,function(){var ve,wt,xe,Mt;return K(this,function(St){switch(St.label){case 0:return ve=le(ge),[4,me(Be,ve)];case 1:if(wt=St.sent(),ve.transform&&(wt=ve.transform(wt)),de.innerHTML=wt,de.classList.add("vditor-reset"),ve.i18n)return[3,5];if(["de_DE","en_US","es_ES","fr_FR","ja_JP","ko_KR","pt_BR","ru_RU","sv_SE","vi_VN","zh_CN","zh_TW"].includes(ve.lang))return[3,2];throw new Error("options.lang error, see https://ld246.com/article/1549638745630#options");case 2:return xe="vditorI18nScript",Mt=xe+ve.lang,document.querySelectorAll('head script[id^="'.concat(xe,'"]')).forEach(function(Yt){Yt.id!==Mt&&document.head.removeChild(Yt)}),[4,(0,pe.G)("".concat(ve.cdn,"/dist/js/i18n/").concat(ve.lang,".js"),Mt)];case 3:St.sent(),St.label=4;case 4:return[3,6];case 5:window.VditorI18n=ve.i18n,St.label=6;case 6:return ve.icon?[4,(0,pe.G)("".concat(ve.cdn,"/dist/js/icons/").concat(ve.icon,".js"),"vditorIconScript")]:[3,8];case 7:St.sent(),St.label=8;case 8:return(0,ue.Z)(ve.theme.current,ve.theme.path),ve.anchor===1&&de.classList.add("vditor-reset--anchor"),(0,S.O)(de,ve.hljs),(0,_.s)(ve.hljs,de,ve.cdn),(0,R.H)(de,{cdn:ve.cdn,math:ve.math}),(0,U.i)(de,ve.cdn,ve.mode),(0,L.J)(de,ve.cdn,ve.mode),(0,C.K)(de,ve.cdn),(0,v.P)(de,ve.cdn),(0,M.v)(de,ve.cdn),(0,I.F)(de,ve.cdn),(0,m.p)(de,ve.cdn,ve.mode),(0,A.P)(de,ve.cdn,ve.mode),(0,X.B)(de,ve.cdn),(0,O.Q)(de,ve.cdn),ve.render.media.enable&&(0,H.Y)(de),ve.speech.enable&&He(de),ve.anchor!==0&&Oe(ve.anchor),ve.after&&ve.after(),ve.lazyLoadImage&&k(de),de.addEventListener("click",function(Yt){var Ne=(0,ze.lG)(Yt.target,"SPAN");if(Ne&&(0,ze.fb)(Ne,"vditor-toc")){var yt=de.querySelector("#"+Ne.getAttribute("data-target-id"));yt&&window.scrollTo(window.scrollX,yt.offsetTop);return}}),[2]}})})},Le=T(190),Ie=T(580),tt=(function(){function de(){}return de.adapterRender=N,de.previewImage=Le.E,de.codeRender=S.O,de.graphvizRender=M.v,de.wavedromRender=I.F,de.highlightRender=_.s,de.mathRender=R.H,de.mermaidRender=U.i,de.SMILESRender=L.J,de.markmapRender=C.K,de.flowchartRender=v.P,de.chartRender=m.p,de.abcRender=O.Q,de.mindmapRender=A.P,de.plantumlRender=X.B,de.outlineRender=G.k,de.mediaRender=H.Y,de.speechRender=He,de.lazyLoadImageRender=k,de.md2html=me,de.preview=W,de.setCodeTheme=Ie.Y,de.setContentTheme=ue.Z,de})();const At=tt}),145:((j,b,T)=>{T.d(b,{H:()=>O,g:()=>N});var O="4.0.1",N=(function(){function m(){}return m.ZWSP="​",m.DROP_EDITOR="application/editor",m.MOBILE_WIDTH=520,m.CLASS_MENU_DISABLED="vditor-menu--disabled",m.EDIT_TOOLBARS=["emoji","headings","bold","italic","strike","link","list","ordered-list","outdent","indent","check","line","quote","code","inline-code","insert-after","insert-before","upload","record","table"],m.CODE_THEME=["a11y-dark","agate","an-old-hope","androidstudio","arta","atom-one-dark","atom-one-dark-reasonable","base16/3024","base16/apathy","base16/apprentice","base16/ashes","base16/atelier-cave","base16/atelier-dune","base16/atelier-estuary","base16/atelier-forest","base16/atelier-heath","base16/atelier-lakeside","base16/atelier-plateau","base16/atelier-savanna","base16/atelier-seaside","base16/atelier-sulphurpool","base16/atlas","base16/bespin","base16/black-metal","base16/black-metal-bathory","base16/black-metal-burzum","base16/black-metal-dark-funeral","base16/black-metal-gorgoroth","base16/black-metal-immortal","base16/black-metal-khold","base16/black-metal-marduk","base16/black-metal-mayhem","base16/black-metal-nile","base16/black-metal-venom","base16/brewer","base16/bright","base16/brogrammer","base16/brush-trees-dark","base16/chalk","base16/circus","base16/classic-dark","base16/codeschool","base16/colors","base16/danqing","base16/darcula","base16/dark-violet","base16/darkmoss","base16/darktooth","base16/decaf","base16/default-dark","base16/dracula","base16/edge-dark","base16/eighties","base16/embers","base16/equilibrium-dark","base16/equilibrium-gray-dark","base16/espresso","base16/eva","base16/eva-dim","base16/flat","base16/framer","base16/gigavolt","base16/google-dark","base16/grayscale-dark","base16/green-screen","base16/gruvbox-dark-hard","base16/gruvbox-dark-medium","base16/gruvbox-dark-pale","base16/gruvbox-dark-soft","base16/hardcore","base16/harmonic16-dark","base16/heetch-dark","base16/helios","base16/hopscotch","base16/horizon-dark","base16/humanoid-dark","base16/ia-dark","base16/icy-dark","base16/ir-black","base16/isotope","base16/kimber","base16/london-tube","base16/macintosh","base16/marrakesh","base16/materia","base16/material","base16/material-darker","base16/material-palenight","base16/material-vivid","base16/mellow-purple","base16/mocha","base16/monokai","base16/nebula","base16/nord","base16/nova","base16/ocean","base16/oceanicnext","base16/onedark","base16/outrun-dark","base16/papercolor-dark","base16/paraiso","base16/pasque","base16/phd","base16/pico","base16/pop","base16/porple","base16/qualia","base16/railscasts","base16/rebecca","base16/ros-pine","base16/ros-pine-moon","base16/sandcastle","base16/seti-ui","base16/silk-dark","base16/snazzy","base16/solar-flare","base16/solarized-dark","base16/spacemacs","base16/summercamp","base16/summerfruit-dark","base16/synth-midnight-terminal-dark","base16/tango","base16/tender","base16/tomorrow-night","base16/twilight","base16/unikitty-dark","base16/vulcan","base16/windows-10","base16/windows-95","base16/windows-high-contrast","base16/windows-nt","base16/woodland","base16/xcode-dusk","base16/zenburn","codepen-embed","dark","devibeans","far","felipec","github-dark","github-dark-dimmed","gml","gradient-dark","hybrid","ir-black","isbl-editor-dark","kimbie-dark","lioshi","monokai","monokai-sublime","night-owl","nnfx-dark","nord","obsidian","panda-syntax-dark","paraiso-dark","pojoaque","qtcreator-dark","rainbow","shades-of-purple","srcery","stackoverflow-dark","sunburst","tomorrow-night-blue","tomorrow-night-bright","tokyo-night-dark","vs2015","xt256","ant-design","a11y-light","arduino-light","ascetic","atom-one-light","base16/atelier-cave-light","base16/atelier-dune-light","base16/atelier-estuary-light","base16/atelier-forest-light","base16/atelier-heath-light","base16/atelier-lakeside-light","base16/atelier-plateau-light","base16/atelier-savanna-light","base16/atelier-seaside-light","base16/atelier-sulphurpool-light","base16/brush-trees","base16/classic-light","base16/cupcake","base16/cupertino","base16/default-light","base16/dirtysea","base16/edge-light","base16/equilibrium-gray-light","base16/equilibrium-light","base16/fruit-soda","base16/github","base16/google-light","base16/grayscale-light","base16/gruvbox-light-hard","base16/gruvbox-light-medium","base16/gruvbox-light-soft","base16/harmonic16-light","base16/heetch-light","base16/humanoid-light","base16/horizon-light","base16/ia-light","base16/material-lighter","base16/mexico-light","base16/one-light","base16/papercolor-light","base16/ros-pine-dawn","base16/sagelight","base16/shapeshifter","base16/silk-light","base16/solar-flare-light","base16/solarized-light","base16/summerfruit-light","base16/synth-midnight-terminal-light","base16/tomorrow","base16/unikitty-light","base16/windows-10-light","base16/windows-95-light","base16/windows-high-contrast-light","brown-paper","base16/windows-nt-light","color-brewer","docco","foundation","github","googlecode","gradient-light","grayscale","idea","intellij-light","isbl-editor-light","kimbie-light","lightfair","magula","mono-blue","nnfx-light","panda-syntax-light","paraiso-light","purebasic","qtcreator-light","routeros","school-book","stackoverflow-light","tokyo-night-light","vs","xcode","default"],m.ALIAS_CODE_LANGUAGES=["abc","plantuml","mermaid","flowchart","echarts","mindmap","graphviz","wavedrom","math","markmap","smiles","js","ts","html","toml","c#","bat"],m.CDN="https://unpkg.com/vditor@".concat("4.0.1"),m.MARKDOWN_OPTIONS={autoSpace:!1,callout:!0,inlineMath:!0,gfmAutoLink:!0,codeBlockPreview:!0,fixTermTypo:!1,footnotes:!0,imageCaption:!1,linkBase:"",linkPrefix:"",listStyle:!1,mark:!1,mathBlockPreview:!0,paragraphBeginningSpace:!1,sanitize:!0,sub:!1,sup:!1,toc:!1},m.HLJS_OPTIONS={enable:!0,lineNumber:!1,defaultLang:"",style:"github"},m.MATH_OPTIONS={engine:"KaTeX",inlineDigit:!1,macros:{}},m.THEME_OPTIONS={current:"light",list:{"ant-design":"Ant Design",dark:"Dark",light:"Light",wechat:"WeChat"},path:"".concat(m.CDN,"/dist/css/content-theme")},m})()}),825:((j,b,T)=>{T.d(b,{J:()=>v});var O=T(145),N=T(413),m=T(840),S=T(494),v=function(M,_,k){M===void 0&&(M=document),_===void 0&&(_=O.g.CDN);var R=m.SMILESRenderAdapter.getElements(M);R.length>0&&(0,N.G)("".concat(_,"/dist/js/smiles-drawer/smiles-drawer.min.js?v=2.1.7"),"vditorAbcjsScript").then(function(){var H=new SmiDrawer({},{});R.forEach(function(U){var L=m.SMILESRenderAdapter.getCode(U).trim();if(!(U.getAttribute("data-processed")==="true"||L.trim()==="")){var C="smiles"+(0,S.Wb)();U.innerHTML='<svg id="'.concat(C,'"></svg>'),H.draw(L,"#"+C,k==="dark"?"dark":void 0),U.setAttribute("data-processed","true")}})})}}),135:((j,b,T)=>{T.d(b,{Q:()=>S});var O=T(145),N=T(413),m=T(840),S=function(v,M){v===void 0&&(v=document),M===void 0&&(M=O.g.CDN);var _=m.abcRenderAdapter.getElements(v);_.length>0&&(0,N.G)("".concat(M,"/dist/js/abcjs/abcjs_basic.min.js"),"vditorAbcjsScript").then(function(){_.forEach(function(k){k.parentElement.classList.contains("vditor-wysiwyg__pre")||k.parentElement.classList.contains("vditor-ir__marker--pre")||k.getAttribute("data-processed")!=="true"&&(ABCJS.renderAbc(k,m.abcRenderAdapter.getCode(k).trim()),k.style.overflowX="auto",k.setAttribute("data-processed","true"))})})}}),840:((j,b,T)=>{T.r(b),T.d(b,{mathRenderAdapter:()=>O,SMILESRenderAdapter:()=>N,mermaidRenderAdapter:()=>m,markmapRenderAdapter:()=>S,mindmapRenderAdapter:()=>v,chartRenderAdapter:()=>M,abcRenderAdapter:()=>_,graphvizRenderAdapter:()=>k,wavedromRenderAdapter:()=>R,flowchartRenderAdapter:()=>H,plantumlRenderAdapter:()=>U});var O={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-math")}},N={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-smiles")}},m={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-mermaid")}},S={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-markmap")}},v={getCode:function(L){return L.getAttribute("data-code")},getElements:function(L){return L.querySelectorAll(".language-mindmap")}},M={getCode:function(L){return L.innerText},getElements:function(L){return L.querySelectorAll(".language-echarts")}},_={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-abc")}},k={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-graphviz")}},R={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-wavedrom")}},H={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-flowchart")}},U={getCode:function(L){return L.textContent},getElements:function(L){return L.querySelectorAll(".language-plantuml")}}}),775:((j,b,T)=>{T.d(b,{p:()=>_});var O=T(145),N=T(413),m=T(840),S=T(494),v=function(k,R,H,U){function L(C){return C instanceof H?C:new H(function(A){A(C)})}return new(H||(H=Promise))(function(C,A){function G($){try{I(U.next($))}catch(ue){A(ue)}}function X($){try{I(U.throw($))}catch(ue){A(ue)}}function I($){$.done?C($.value):L($.value).then(G,X)}I((U=U.apply(k,R||[])).next())})},M=function(k,R){var H={label:0,sent:function(){if(C[0]&1)throw C[1];return C[1]},trys:[],ops:[]},U,L,C,A;return A={next:G(0),throw:G(1),return:G(2)},typeof Symbol=="function"&&(A[Symbol.iterator]=function(){return this}),A;function G(I){return function($){return X([I,$])}}function X(I){if(U)throw new TypeError("Generator is already executing.");for(;A&&(A=0,I[0]&&(H=0)),H;)try{if(U=1,L&&(C=I[0]&2?L.return:I[0]?L.throw||((C=L.return)&&C.call(L),0):L.next)&&!(C=C.call(L,I[1])).done)return C;switch(L=0,C&&(I=[I[0]&2,C.value]),I[0]){case 0:case 1:C=I;break;case 4:return H.label++,{value:I[1],done:!1};case 5:H.label++,L=I[1],I=[0];continue;case 7:I=H.ops.pop(),H.trys.pop();continue;default:if(C=H.trys,!(C=C.length>0&&C[C.length-1])&&(I[0]===6||I[0]===2)){H=0;continue}if(I[0]===3&&(!C||I[1]>C[0]&&I[1]<C[3])){H.label=I[1];break}if(I[0]===6&&H.label<C[1]){H.label=C[1],C=I;break}if(C&&H.label<C[2]){H.label=C[2],H.ops.push(I);break}C[2]&&H.ops.pop(),H.trys.pop();continue}I=R.call(k,H)}catch($){I=[6,$],L=0}finally{U=C=0}if(I[0]&5)throw I[1];return{value:I[0]?I[1]:void 0,done:!0}}},_=function(k,R,H){k===void 0&&(k=document),R===void 0&&(R=O.g.CDN);var U=m.chartRenderAdapter.getElements(k);U.length>0&&(0,N.G)("".concat(R,"/dist/js/echarts/echarts.min.js?v=5.5.1"),"vditorEchartsScript").then(function(){U.forEach(function(L){return v(void 0,void 0,void 0,function(){var C,A,G;return M(this,function(X){switch(X.label){case 0:if(L.parentElement.classList.contains("vditor-wysiwyg__pre")||L.parentElement.classList.contains("vditor-ir__marker--pre"))return[2];if(C=m.chartRenderAdapter.getCode(L).trim(),!C)return[2];X.label=1;case 1:return X.trys.push([1,3,,4]),L.getAttribute("data-processed")==="true"?[2]:[4,(0,S.Qf)(C)];case 2:return A=X.sent(),echarts.init(L,H==="dark"?"dark":void 0).setOption(A),L.setAttribute("data-processed","true"),[3,4];case 3:return G=X.sent(),L.className="vditor-reset--error",L.innerHTML="echarts render error: <br>".concat(G),[3,4];case 4:return[2]}})})})})}}),428:((j,b,T)=>{T.d(b,{O:()=>m});var O=T(105),N=T(145),m=function(S,v){Array.from(S.querySelectorAll("pre > code")).filter(function(M,_){return!(M.parentElement.classList.contains("vditor-wysiwyg__pre")||M.parentElement.classList.contains("vditor-ir__marker--pre")||M.classList.contains("language-mermaid")||M.classList.contains("language-flowchart")||M.classList.contains("language-echarts")||M.classList.contains("language-mindmap")||M.classList.contains("language-plantuml")||M.classList.contains("language-markmap")||M.classList.contains("language-abc")||M.classList.contains("language-graphviz")||M.classList.contains("language-math")||M.classList.contains("language-smiles")||M.style.maxHeight.indexOf("px")>-1||S.classList.contains("vditor-preview")&&_>5)}).forEach(function(M){var _,k,R,H=M.innerText;if(M.classList.contains("highlight-chroma")){var U=M.cloneNode(!0);U.querySelectorAll(".highlight-ln").forEach(function(G){G.remove()}),H=U.innerText}else H.endsWith(`
`)&&(H=H.substr(0,H.length-1));var L='<svg><use xlink:href="#vditor-icon-copy"></use></svg>';document.getElementById("vditorIconScript")||(L='<svg viewBox="0 0 32 32"><path d="M22.545-0h-17.455c-1.6 0-2.909 1.309-2.909 2.909v20.364h2.909v-20.364h17.455v-2.909zM26.909 5.818h-16c-1.6 0-2.909 1.309-2.909 2.909v20.364c0 1.6 1.309 2.909 2.909 2.909h16c1.6 0 2.909-1.309 2.909-2.909v-20.364c0-1.6-1.309-2.909-2.909-2.909zM26.909 29.091h-16v-20.364h16v20.364z"></path></svg>');var C=document.createElement("div");C.className="vditor-copy",C.innerHTML='<span aria-label="'.concat(((_=window.VditorI18n)===null||_===void 0?void 0:_.copy)||"复制",`"
onmouseover="this.setAttribute('aria-label', '`).concat(((k=window.VditorI18n)===null||k===void 0?void 0:k.copy)||"复制",`')"
class="vditor-tooltipped vditor-tooltipped__w"
onclick="event.stopPropagation();this.previousElementSibling.select();document.execCommand('copy');this.setAttribute('aria-label', '`).concat(((R=window.VditorI18n)===null||R===void 0?void 0:R.copied)||"已复制",`');this.previousElementSibling.blur()">`).concat(L,"</span>");var A=document.createElement("textarea");A.value=(0,O.X)(H),C.insertAdjacentElement("afterbegin",A),v&&v.renderMenu&&v.renderMenu(M,C),M.before(C),M.style.maxHeight=window.outerHeight-40+"px",M.insertAdjacentHTML("afterend",'<span style="position: absolute">'.concat(N.g.ZWSP,"</span>"))})}}),325:((j,b,T)=>{T.d(b,{P:()=>S});var O=T(145),N=T(413),m=T(840),S=function(v,M){M===void 0&&(M=O.g.CDN);var _=m.flowchartRenderAdapter.getElements(v);_.length!==0&&(0,N.G)("".concat(M,"/dist/js/flowchart.js/flowchart.min.js"),"vditorFlowchartScript").then(function(){_.forEach(function(k){if(k.getAttribute("data-processed")!=="true"){var R=flowchart.parse(m.flowchartRenderAdapter.getCode(k));k.innerHTML="",R.drawSVG(k),k.setAttribute("data-processed","true")}})})}}),483:((j,b,T)=>{T.d(b,{v:()=>S});var O=T(145),N=T(413),m=T(840),S=function(v,M){M===void 0&&(M=O.g.CDN);var _=m.graphvizRenderAdapter.getElements(v);_.length!==0&&(0,N.G)("".concat(M,"/dist/js/graphviz/viz.js"),"vditorGraphVizScript").then(function(){_.forEach(function(k){var R=m.graphvizRenderAdapter.getCode(k);if(!(k.parentElement.classList.contains("vditor-wysiwyg__pre")||k.parentElement.classList.contains("vditor-ir__marker--pre"))&&!(k.getAttribute("data-processed")==="true"||R.trim()==="")){try{var H=new Blob(["importScripts('".concat(document.getElementById("vditorGraphVizScript").src.replace("viz.js","full.render.js"),"');")],{type:"application/javascript"}),U=window.URL||window.webkitURL,L=U.createObjectURL(H),C=new Worker(L);new Viz({worker:C}).renderSVGElement(R).then(function(A){k.innerHTML=A.outerHTML}).catch(function(A){k.innerHTML="graphviz render error: <br>".concat(A),k.className="vditor-reset--error"})}catch(A){console.error("graphviz error",A)}k.setAttribute("data-processed","true")}})})}}),999:((j,b,T)=>{T.d(b,{s:()=>S});var O=T(145),N=T(413),m=T(290),S=function(v,M,_){M===void 0&&(M=document),_===void 0&&(_=O.g.CDN);var k=v.style;O.g.CODE_THEME.includes(k)||(k="github");var R=document.getElementById("vditorHljsStyle"),H="".concat(_,"/dist/js/highlight.js/styles/").concat(k,".min.css");if(R&&R.getAttribute("href")!==H&&R.remove(),(0,m.c)("".concat(_,"/dist/js/highlight.js/styles/").concat(k,".min.css"),"vditorHljsStyle"),v.enable!==!1){var U=M.querySelectorAll("pre > code");U.length!==0&&(0,N.G)("".concat(_,"/dist/js/highlight.js/highlight.min.js?v=11.7.0"),"vditorHljsScript").then(function(){(0,N.G)("".concat(_,"/dist/js/highlight.js/third-languages.js?v=1.0.1"),"vditorHljsThirdScript").then(function(){M.querySelectorAll("pre > code").forEach(function(L){if(!(L.parentElement.classList.contains("vditor-ir__marker--pre")||L.parentElement.classList.contains("vditor-wysiwyg__pre"))&&!(L.classList.contains("language-mermaid")||L.classList.contains("language-flowchart")||L.classList.contains("language-echarts")||L.classList.contains("language-mindmap")||L.classList.contains("language-plantuml")||L.classList.contains("language-smiles")||L.classList.contains("language-abc")||L.classList.contains("language-graphviz")||L.classList.contains("language-math"))){v.defaultLang!==""&&L.className.indexOf("language-")===-1&&L.classList.add("language-"+v.defaultLang);var C=L.className.replace("language-","");if(window.hljs.getLanguage(C)||(C="plaintext"),L.innerHTML=window.hljs.highlight(L.textContent,{language:C,ignoreIllegals:!0}).value,L.classList.add("hljs"),!!v.lineNumber){L.classList.add("vditor-linenumber");var A=L.querySelector(".vditor-linenumber__temp");A||(A=document.createElement("div"),A.className="vditor-linenumber__temp",L.insertAdjacentElement("beforeend",A));var G=getComputedStyle(L).whiteSpace,X=!1;(G==="pre-wrap"||G==="pre-line")&&(X=!0);var I="",$=L.textContent.split(/\r\n|\r|\n/g);$.pop(),$.map(function(ue){var pe="";X&&(A.textContent=ue||`
`,pe=' style="height:'.concat(A.getBoundingClientRect().height,'px"')),I+="<span".concat(pe,"></span>")}),A.style.display="none",I='<span class="vditor-linenumber__rows">'.concat(I,"</span>"),L.insertAdjacentHTML("beforeend",I)}}})})})}}}),161:((j,b,T)=>{T.d(b,{W:()=>R,V:()=>H});var O=function(U,L){return L===void 0&&(L=!1),Array.from(U.childNodes).filter(function(C){return C.nodeType===Node.COMMENT_NODE?!1:C.nodeType===Node.TEXT_NODE?C.textContent.replace(/\u200b/g,"").trim()!=="":C instanceof HTMLElement?C.tagName==="WBR"?!1:!L||!C.classList.contains("vditor-ir__marker"):!0})},N=function(U){var L=O(U);if(!(L.length!==1||!(L[0]instanceof HTMLElement))){var C=L[0];if(C instanceof HTMLImageElement)return{container:C,image:C};if(C instanceof HTMLAnchorElement){var A=O(C);if(A.length===1&&A[0]instanceof HTMLImageElement)return{container:C,image:A[0]}}}},m=function(U){var L=O(U);if(!(L.length!==1||!(L[0]instanceof HTMLElement))){var C=L[0];if(C.getAttribute("data-type")==="a"){var A=O(C,!0);if(A.length!==1||!(A[0]instanceof HTMLElement))return;C=A[0]}if(C.getAttribute("data-type")==="img"){var G=C.querySelector(":scope > img"),X=C.querySelector(":scope > .vditor-ir__marker--title");if(!(!(G instanceof HTMLImageElement)||!X)){var I=X.textContent.trim(),$=I[0]==="("?")":I[0];if(!(I.length<2||!['"',"'","("].includes(I[0])||I[I.length-1]!==$))return{caption:I.slice(1,-1).trim(),container:C,image:G}}}}},S=function(U){U.querySelectorAll("span.vditor-image[data-image-caption]").forEach(function(L){for(;L.firstChild;)L.parentNode.insertBefore(L.firstChild,L);L.remove()})},v=function(U){U.querySelectorAll(".vditor-image[data-image-caption]").forEach(function(L){L.classList.remove("vditor-image"),L.removeAttribute("data-image-caption")})},M=function(U){U.querySelectorAll("p").forEach(function(L){var C,A=N(L),G=(C=A?.image.getAttribute("title"))===null||C===void 0?void 0:C.trim();if(!(!A||!G)){var X=document.createElement("figure");Array.from(L.attributes).forEach(function($){X.setAttribute($.name,$.value)}),X.classList.add("vditor-image");var I=document.createElement("figcaption");I.textContent=G,X.append(A.container,I),L.replaceWith(X)}})},_=function(U){U.querySelectorAll("p").forEach(function(L){var C,A=N(L),G=(C=A?.image.getAttribute("title"))===null||C===void 0?void 0:C.trim();if(!(!A||!G)){var X=document.createElement("span");X.className="vditor-image",X.setAttribute("data-image-caption",G),A.container.replaceWith(X),X.append(A.container)}})},k=function(U){U.querySelectorAll("p").forEach(function(L){var C=m(L);C?.caption&&(C.container.classList.add("vditor-image"),C.container.setAttribute("data-image-caption",C.caption))})},R=function(U,L,C){L==="wysiwyg"?S(U):L==="ir"&&v(U),C&&(L==="preview"?M(U):L==="wysiwyg"?_(U):k(U))},H=function(U,L){if(!L)return U;var C=document.createElement("div");return C.innerHTML=U,R(C,"preview",!0),C.innerHTML}}),11:((j,b,T)=>{T.d(b,{K:()=>_});var O=T(145),N=T(413),m=T(840),S={},v=function(k,R){var H=k.transform(R),U=Object.keys(H.features).filter(function(X){return!S[X]});U.forEach(function(X){S[X]=!0});var L=k.getAssets(U),C=L.styles,A=L.scripts,G=window.markmap;return C&&G.loadCSS(C),A&&G.loadJS(A),H},M=function(k,R){var H=window.markmap,U=H.Transformer,L=H.Markmap,C=H.deriveOptions;H.globalCSS;var A=new U;k.innerHTML='<svg style="width:100%"></svg>';var G=k.firstChild,X=L.create(G,null),I=v(A,R),$=I.root,ue=I.frontmatter,pe=ue?.markmap,ze=C(pe);X.setData($,ze),X.fit()},_=function(k,R){k===void 0&&(k=document),R===void 0&&(R=O.g.CDN);var H=m.markmapRenderAdapter.getElements(k);H.length!==0&&(0,N.G)("".concat(R,"/dist/js/markmap/markmap.min.js"),"vditorMarkerScript").then(function(){H.forEach(function(U){var L=m.markmapRenderAdapter.getCode(U);if(!(U.getAttribute("data-processed")==="true"||L.trim()==="")){var C=document.createElement("div");C.className="language-markmap",U.parentNode.appendChild(C),M(C,L),U.parentNode.childNodes[0].nodeName=="CODE"&&U.parentNode.removeChild(U.parentNode.childNodes[0])}})})}}),472:((j,b,T)=>{T.d(b,{H:()=>M});var O=T(145),N=T(413),m=T(290),S=T(105),v=T(840),M=function(_,k){_===void 0&&(_=document);var R=v.mathRenderAdapter.getElements(_);if(R.length!==0){var H={cdn:O.g.CDN,math:{engine:"KaTeX",inlineDigit:!1,macros:{}}};if(k&&k.math&&(k.math=Object.assign({},H.math,k.math)),k=Object.assign({},H,k),k.math.engine==="KaTeX")(0,m.c)("".concat(k.cdn,"/dist/js/katex/katex.min.css?v=0.16.9"),"vditorKatexStyle"),(0,N.G)("".concat(k.cdn,"/dist/js/katex/katex.min.js?v=0.16.9"),"vditorKatexScript").then(function(){(0,N.G)("".concat(k.cdn,"/dist/js/katex/mhchem.min.js?v=0.16.9"),"vditorKatexChemScript").then(function(){R.forEach(function(C){if(!(C.parentElement.classList.contains("vditor-wysiwyg__pre")||C.parentElement.classList.contains("vditor-ir__marker--pre"))&&!C.getAttribute("data-math")){var A=(0,S.X)(v.mathRenderAdapter.getCode(C));C.setAttribute("data-math",A);try{C.innerHTML=katex.renderToString(A,{displayMode:C.tagName==="DIV",output:"html",macros:k.math.macros})}catch(G){C.innerHTML=G.message,C.className="language-math vditor-reset--error"}C.addEventListener("copy",function(G){G.stopPropagation(),G.preventDefault();var X=G.currentTarget.closest(".language-math");G.clipboardData.setData("text/html",X.innerHTML),G.clipboardData.setData("text/plain",X.getAttribute("data-math"))})}})})});else if(k.math.engine==="MathJax"){var U=function(C){if(C.length!==0){var A=0,G=C[C.length-1],X=function(){var I=C[A++];I===G?I():I(X)};X()}};window.MathJax||(window.MathJax={loader:{paths:{mathjax:"".concat(k.cdn,"/dist/js/mathjax")}},startup:{typeset:!1},tex:{macros:k.math.macros}},Object.assign(window.MathJax,k.math.mathJaxOptions)),(0,N.J)("".concat(k.cdn,"/dist/js/mathjax/tex-svg-full.js"),"protyleMathJaxScript");var L=function(C,A){var G=(0,S.X)(C.textContent).trim(),X=window.MathJax.getMetricsFor(C);X.display=C.tagName==="DIV",window.MathJax.tex2svgPromise(G,X).then(function(I){C.innerHTML="",C.setAttribute("data-math",G),C.append(I),window.MathJax.startup.document.clear(),window.MathJax.startup.document.updateDocument();var $=I.querySelector('[data-mml-node="merror"]');$&&$.textContent.trim()!==""&&(C.innerHTML=$.textContent.trim(),C.className="vditor-reset--error"),A&&A()})};window.MathJax.startup.promise.then(function(){for(var C=[],A=function(X){var I=R[X];!I.parentElement.classList.contains("vditor-wysiwyg__pre")&&!I.parentElement.classList.contains("vditor-ir__marker--pre")&&!I.getAttribute("data-math")&&(0,S.X)(I.textContent).trim()&&C.push(function($){X===R.length-1?L(I):L(I,$)})},G=0;G<R.length;G++)A(G);U(C)})}}}}),280:((j,b,T)=>{T.d(b,{Y:()=>S});var O=T(494),N=function(v,M,_){var k=v.ownerDocument.createElement(M);M==="iframe"?k.className="iframe__video":k.setAttribute("controls","controls"),k.setAttribute("src",_),v.replaceWith(k)},m=function(v,M){var _=M.match(/\/\/(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w|-]{11})(?:(?:[\?&]t=)(\S+))?/),k=M.match(/\/\/v\.youku\.com\/v_show\/id_(\w+)=*\.html/),R=M.match(/\/\/v\.qq\.com\/x\/cover\/.*\/([^\/]+)\.html\??.*/),H=M.match(/(?:www\.|\/\/)coub\.com\/view\/(\w+)/),U=M.match(/(?:www\.|\/\/)facebook\.com\/([^\/]+)\/videos\/([0-9]+)/),L=M.match(/.+dailymotion.com\/(video|hub)\/(\w+)\?/),C=M.match(/(?:www\.|\/\/)bilibili\.com\/video\/(\w+)/),A=M.match(/(?:www\.|\/\/)ted\.com\/talks\/(\w+)/);if(_&&_[1].length===11)N(v,"iframe","//www.youtube.com/embed/".concat(_[1]+(_[2]?"?start="+_[2]:"")));else if(k&&k[1])N(v,"iframe","//player.youku.com/embed/".concat(k[1]));else if(R&&R[1])N(v,"iframe","https://v.qq.com/txp/iframe/player.html?vid=".concat(R[1]));else if(H&&H[1])N(v,"iframe","//coub.com/embed/".concat(H[1],"?muted=false&autostart=false&originalSize=true&startWithHD=true"));else if(U&&U[0])N(v,"iframe","https://www.facebook.com/plugins/video.php?href=".concat(encodeURIComponent(U[0])));else if(L&&L[2])N(v,"iframe","https://www.dailymotion.com/embed/video/".concat(L[2]));else if(M.indexOf("bilibili.com")>-1&&(M.indexOf("bvid=")>-1||C&&C[1])){var G={bvid:(0,O.on)("bvid",M)||C&&C[1],page:"1",high_quality:"1",as_wide:"1",allowfullscreen:"true",autoplay:"0"};new URL(M.startsWith("http")?M:"https:"+M).search.split("&").forEach(function($,ue){if($){ue===0&&($=$.substr(1));var pe=$.split("=");G[pe[0]]=pe[1]}});var X="https://player.bilibili.com/player.html?",I=Object.keys(G);I.forEach(function($,ue){X+="".concat($,"=").concat(G[$]),ue<I.length-1&&(X+="&")}),N(v,"iframe",X)}else A&&A[1]&&N(v,"iframe","//embed.ted.com/talks/".concat(A[1]))},S=function(v){v&&v.querySelectorAll("a").forEach(function(M){var _=M.getAttribute("href");_&&(_.match(/^.+.(mp4|m4v|ogg|ogv|webm)$/)?N(M,"video",_):_.match(/^.+.(mp3|wav|flac)$/)?N(M,"audio",_):m(M,_))})}}),637:((j,b,T)=>{T.d(b,{i:()=>_});var O=T(145),N=T(413),m=T(840),S=T(494),v=function(k,R,H,U){function L(C){return C instanceof H?C:new H(function(A){A(C)})}return new(H||(H=Promise))(function(C,A){function G($){try{I(U.next($))}catch(ue){A(ue)}}function X($){try{I(U.throw($))}catch(ue){A(ue)}}function I($){$.done?C($.value):L($.value).then(G,X)}I((U=U.apply(k,R||[])).next())})},M=function(k,R){var H={label:0,sent:function(){if(C[0]&1)throw C[1];return C[1]},trys:[],ops:[]},U,L,C,A;return A={next:G(0),throw:G(1),return:G(2)},typeof Symbol=="function"&&(A[Symbol.iterator]=function(){return this}),A;function G(I){return function($){return X([I,$])}}function X(I){if(U)throw new TypeError("Generator is already executing.");for(;A&&(A=0,I[0]&&(H=0)),H;)try{if(U=1,L&&(C=I[0]&2?L.return:I[0]?L.throw||((C=L.return)&&C.call(L),0):L.next)&&!(C=C.call(L,I[1])).done)return C;switch(L=0,C&&(I=[I[0]&2,C.value]),I[0]){case 0:case 1:C=I;break;case 4:return H.label++,{value:I[1],done:!1};case 5:H.label++,L=I[1],I=[0];continue;case 7:I=H.ops.pop(),H.trys.pop();continue;default:if(C=H.trys,!(C=C.length>0&&C[C.length-1])&&(I[0]===6||I[0]===2)){H=0;continue}if(I[0]===3&&(!C||I[1]>C[0]&&I[1]<C[3])){H.label=I[1];break}if(I[0]===6&&H.label<C[1]){H.label=C[1],C=I;break}if(C&&H.label<C[2]){H.label=C[2],H.ops.push(I);break}C[2]&&H.ops.pop(),H.trys.pop();continue}I=R.call(k,H)}catch($){I=[6,$],L=0}finally{U=C=0}if(I[0]&5)throw I[1];return{value:I[0]?I[1]:void 0,done:!0}}},_=function(k,R,H){k===void 0&&(k=document),R===void 0&&(R=O.g.CDN);var U=m.mermaidRenderAdapter.getElements(k);U.length!==0&&(0,N.G)("".concat(R,"/dist/js/mermaid/mermaid.min.js?v=11.17.2"),"vditorMermaidScript").then(function(){var L={securityLevel:"loose",altFontFamily:"sans-serif",fontFamily:"sans-serif",startOnLoad:!1,flowchart:{htmlLabels:!0,useMaxWidth:!0},sequence:{useMaxWidth:!0,diagramMarginX:8,diagramMarginY:8,boxMargin:8,showSequenceNumbers:!0},gantt:{leftPadding:75,rightPadding:20}};H==="dark"&&(L.theme="dark"),mermaid.initialize(L),U.forEach(function(C){return v(void 0,void 0,void 0,function(){var A,G,X,I,$;return M(this,function(ue){switch(ue.label){case 0:if(A=m.mermaidRenderAdapter.getCode(C),C.getAttribute("data-processed")==="true"||A.trim()==="")return[2];G="mermaid"+(0,S.Wb)(),ue.label=1;case 1:return ue.trys.push([1,3,,4]),[4,mermaid.render(G,C.textContent)];case 2:return X=ue.sent(),C.innerHTML=X.svg,[3,4];case 3:return I=ue.sent(),$=document.querySelector("#"+G),C.innerHTML="".concat($.outerHTML,`<br>
<div style="text-align: left"><small>`).concat(I.message.replace(/\n/,"<br>"),"</small></div>"),$.parentElement.remove(),[3,4];case 4:return C.setAttribute("data-processed","true"),[2]}})})})})}}),194:((j,b,T)=>{T.d(b,{P:()=>S});var O=T(145),N=T(413),m=T(840),S=function(v,M,_){v===void 0&&(v=document),M===void 0&&(M=O.g.CDN);var k=m.mindmapRenderAdapter.getElements(v);k.length>0&&(0,N.G)("".concat(M,"/dist/js/echarts/echarts.min.js?v=5.5.1"),"vditorEchartsScript").then(function(){k.forEach(function(R){if(!(R.parentElement.classList.contains("vditor-wysiwyg__pre")||R.parentElement.classList.contains("vditor-ir__marker--pre"))){var H=m.mindmapRenderAdapter.getCode(R);if(H)try{if(R.getAttribute("data-processed")==="true")return;echarts.init(R,_==="dark"?"dark":void 0).setOption({series:[{data:[JSON.parse(decodeURIComponent(H))],initialTreeDepth:-1,itemStyle:{borderWidth:0,color:"#4285f4"},label:{backgroundColor:"#f6f8fa",borderColor:"#d1d5da",borderRadius:5,borderWidth:.5,color:"#586069",lineHeight:20,offset:[-5,0],padding:[0,5],position:"insideRight"},lineStyle:{color:"#d1d5da",width:1},roam:!0,symbol:function(U,L){var C;return!((C=L?.data)===null||C===void 0)&&C.children?"circle":"path://"},type:"tree"}],tooltip:{trigger:"item",triggerOn:"mousemove"}}),R.setAttribute("data-processed","true")}catch(U){R.className="vditor-reset--error",R.innerHTML="mindmap render error: <br>".concat(U)}}})})}}),436:((j,b,T)=>{T.d(b,{k:()=>m});var O=T(771),N=T(472),m=function(S,v,M){var _="",k=[];if(Array.from(S.children).forEach(function(L,C){if((0,O.W)(L)){if(M){var A=L.id.lastIndexOf("_");L.id=L.id.substring(0,A===-1?void 0:A)+"_"+C}k.push(L.id),_+=L.outerHTML.replace("<wbr>","")}}),_==="")return v.innerHTML="","";var R=document.createElement("div");if(M)M.lute.SetToC(!0),M.currentMode==="wysiwyg"&&!M.preview.element.contains(S)?R.innerHTML=M.lute.SpinVditorDOM("<p>[ToC]</p>"+_):M.currentMode==="ir"&&!M.preview.element.contains(S)?R.innerHTML=M.lute.SpinVditorIRDOM("<p>[ToC]</p>"+_):R.innerHTML=M.lute.HTML2VditorDOM("<p>[ToC]</p>"+_),M.lute.SetToC(M.options.preview.markdown.toc);else{v.classList.add("vditor-outline");var H=Lute.New();H.SetToC(!0),R.innerHTML=H.HTML2VditorDOM("<p>[ToC]</p>"+_)}var U=R.firstElementChild.querySelectorAll("li > span[data-target-id]");return U.forEach(function(L,C){if(L.nextElementSibling&&L.nextElementSibling.tagName==="UL"){var A="<svg class='vditor-outline__action'><use xlink:href='#vditor-icon-down'></use></svg>";document.getElementById("vditorIconScript")||(A='<svg class="vditor-outline__action" viewBox="0 0 32 32"><path d="M3.76 6.12l12.24 12.213 12.24-12.213 3.76 3.76-16 16-16-16 3.76-3.76z"></path></svg>'),L.innerHTML="".concat(A,"<span>").concat(L.innerHTML,"</span>")}else L.innerHTML="<svg></svg><span>".concat(L.innerHTML,"</span>");L.setAttribute("data-target-id",k[C])}),_=R.firstElementChild.innerHTML,U.length===0?(v.innerHTML="",_):(v.innerHTML=_,M&&(0,N.H)(v,{cdn:M.options.cdn,math:M.options.preview.math}),v.firstElementChild.addEventListener("click",function(L){for(var C=L.target;C&&!C.isEqualNode(v);){if(C.classList.contains("vditor-outline__action")){C.classList.contains("vditor-outline__action--close")?(C.classList.remove("vditor-outline__action--close"),C.parentElement.nextElementSibling.setAttribute("style","display:block")):(C.classList.add("vditor-outline__action--close"),C.parentElement.nextElementSibling.setAttribute("style","display:none")),L.preventDefault(),L.stopPropagation();break}else if(C.getAttribute("data-target-id")){L.preventDefault(),L.stopPropagation();var A=document.getElementById(C.getAttribute("data-target-id"));if(!A)return;if(M)if(M.options.height==="auto"){var G=A.offsetTop+M.element.offsetTop;M.options.toolbarConfig.pin||(G+=M.toolbar.element.offsetHeight),window.scrollTo(window.scrollX,G)}else M.element.offsetTop<window.scrollY&&window.scrollTo(window.scrollX,M.element.offsetTop),M.preview.element.contains(S)?S.parentElement.scrollTop=A.offsetTop:S.scrollTop=A.offsetTop;else window.scrollTo(window.scrollX,A.offsetTop);break}C=C.parentElement}}),_)}}),229:((j,b,T)=>{T.d(b,{B:()=>S});var O=T(145),N=T(413),m=T(840),S=function(v,M){v===void 0&&(v=document),M===void 0&&(M=O.g.CDN);var _=m.plantumlRenderAdapter.getElements(v);_.length!==0&&(0,N.G)("".concat(M,"/dist/js/plantuml/plantuml-encoder.min.js"),"vditorPlantumlScript").then(function(){_.forEach(function(k){if(!(k.parentElement.classList.contains("vditor-wysiwyg__pre")||k.parentElement.classList.contains("vditor-ir__marker--pre"))){var R=m.plantumlRenderAdapter.getCode(k).trim();if(R)try{k.innerHTML='<object type="image/svg+xml" data="https://www.plantuml.com/plantuml/svg/~1'.concat(plantumlEncoder.encode(R),'"/>')}catch(H){k.className="vditor-reset--error",k.innerHTML="plantuml render error: <br>".concat(H)}}})})}}),214:((j,b,T)=>{T.d(b,{X:()=>O});var O=function(N){var m=Lute.New();return m.PutEmojis(N.emojis),m.SetEmojiSite(N.emojiSite),m.SetHeadingAnchor(N.headingAnchor),m.SetInlineMathAllowDigitAfterOpenMarker(N.inlineMathDigit),m.SetAutoSpace(N.autoSpace),m.SetCallout(N.callout),m.SetInlineMath(N.inlineMath),m.SetToC(N.toc),m.SetFootnotes(N.footnotes),m.SetFixTermTypo(N.fixTermTypo),m.SetVditorCodeBlockPreview(N.codeBlockPreview),m.SetVditorMathBlockPreview(N.mathBlockPreview),m.SetSanitize(N.sanitize),m.SetChineseParagraphBeginningSpace(N.paragraphBeginningSpace),m.SetRenderListStyle(N.listStyle),m.SetLinkBase(N.linkBase),m.SetLinkPrefix(N.linkPrefix),m.SetMark(N.mark),m.SetGFMAutoLink(N.gfmAutoLink),N.lazyLoadImage&&m.SetImageLazyLoading(N.lazyLoadImage),m.SetSup(N.sup),m.SetSub(N.sub),m}}),497:((j,b,T)=>{T.d(b,{F:()=>k});var O=T(145),N=T(413),m=T(494),S=T(840),v=function(R,H,U,L){function C(A){return A instanceof U?A:new U(function(G){G(A)})}return new(U||(U=Promise))(function(A,G){function X(ue){try{$(L.next(ue))}catch(pe){G(pe)}}function I(ue){try{$(L.throw(ue))}catch(pe){G(pe)}}function $(ue){ue.done?A(ue.value):C(ue.value).then(X,I)}$((L=L.apply(R,H||[])).next())})},M=function(R,H){var U={label:0,sent:function(){if(A[0]&1)throw A[1];return A[1]},trys:[],ops:[]},L,C,A,G;return G={next:X(0),throw:X(1),return:X(2)},typeof Symbol=="function"&&(G[Symbol.iterator]=function(){return this}),G;function X($){return function(ue){return I([$,ue])}}function I($){if(L)throw new TypeError("Generator is already executing.");for(;G&&(G=0,$[0]&&(U=0)),U;)try{if(L=1,C&&(A=$[0]&2?C.return:$[0]?C.throw||((A=C.return)&&A.call(C),0):C.next)&&!(A=A.call(C,$[1])).done)return A;switch(C=0,A&&($=[$[0]&2,A.value]),$[0]){case 0:case 1:A=$;break;case 4:return U.label++,{value:$[1],done:!1};case 5:U.label++,C=$[1],$=[0];continue;case 7:$=U.ops.pop(),U.trys.pop();continue;default:if(A=U.trys,!(A=A.length>0&&A[A.length-1])&&($[0]===6||$[0]===2)){U=0;continue}if($[0]===3&&(!A||$[1]>A[0]&&$[1]<A[3])){U.label=$[1];break}if($[0]===6&&U.label<A[1]){U.label=A[1],A=$;break}if(A&&U.label<A[2]){U.label=A[2],U.ops.push($);break}A[2]&&U.ops.pop(),U.trys.pop();continue}$=H.call(R,U)}catch(ue){$=[6,ue],C=0}finally{L=A=0}if($[0]&5)throw $[1];return{value:$[0]?$[1]:void 0,done:!0}}},_=0,k=function(R,H){R===void 0&&(R=document),H===void 0&&(H=O.g.CDN);var U=S.wavedromRenderAdapter.getElements(R);U.length!==0&&(0,N.G)("".concat(H,"/dist/js/wavedrom/wavedrom.min.js?v=3.6.2"),"vditorWavedromScript").then(function(){U.forEach(function(L){return v(void 0,void 0,void 0,function(){var C,A,G,X,I,$;return M(this,function(ue){switch(ue.label){case 0:if(L.parentElement.classList.contains("vditor-wysiwyg__pre")||L.parentElement.classList.contains("vditor-ir__marker--pre"))return[2];if(C=S.wavedromRenderAdapter.getCode(L),L.getAttribute("data-processed")==="true"||C.trim()==="")return[2];A=L,L.tagName==="CODE"&&(A=document.createElement("div"),Array.from(L.attributes).forEach(function(pe){A.setAttribute(pe.name,pe.value)}),L.replaceWith(A)),ue.label=1;case 1:return ue.trys.push([1,3,,4]),[4,(0,m.Qf)(C)];case 2:return G=ue.sent(),wavedrom.renderWaveElement(_,G,A,wavedrom.waveSkin,!1),_++,[3,4];case 3:return X=ue.sent(),I=X instanceof Error?X.message:String(X),$=document.createElement("br"),A.replaceChildren(document.createTextNode("wavedrom render error:"),$,document.createTextNode(I)),A.classList.add("vditor-reset--error"),[3,4];case 4:return A.setAttribute("data-processed","true"),[2]}})})})})}}),190:((j,b,T)=>{T.d(b,{E:()=>O});var O=function(N,m,S){S===void 0&&(S="classic");var v=N.getBoundingClientRect(),M=36;document.body.insertAdjacentHTML("beforeend",'<div class="vditor vditor-img'.concat(S==="dark"?" vditor--dark":"",`">
    <div class="vditor-img__bar">
      <span class="vditor-img__btn" data-deg="0">
        <svg><use xlink:href="#vditor-icon-redo"></use></svg>
        `).concat(window.VditorI18n.spin,`
      </span>
      <span class="vditor-img__btn"  onclick="this.parentElement.parentElement.outerHTML = '';document.body.style.overflow = ''">
        X &nbsp;`).concat(window.VditorI18n.close,`
      </span>
    </div>
    <div class="vditor-img__img" onclick="this.parentElement.outerHTML = '';document.body.style.overflow = ''">
      <img style="width: `).concat(N.width,"px;height:").concat(N.height,"px;transform: translate3d(").concat(v.left,"px, ").concat(v.top-M,'px, 0)" src="').concat(N.getAttribute("src"),`">
    </div>
</div>`)),document.body.style.overflow="hidden";var _=document.querySelector(".vditor-img img"),k="translate3d(".concat(Math.max(0,window.innerWidth-N.naturalWidth)/2,"px, ").concat(Math.max(0,window.innerHeight-M-N.naturalHeight)/2,"px, 0)");setTimeout(function(){_.setAttribute("style","transition: transform .3s ease-in-out;transform: ".concat(k)),setTimeout(function(){_.parentElement.scrollTo((_.parentElement.scrollWidth-_.parentElement.clientWidth)/2,(_.parentElement.scrollHeight-_.parentElement.clientHeight)/2)},400)});var R=document.querySelector(".vditor-img__btn");R.addEventListener("click",function(){var H=parseInt(R.getAttribute("data-deg"),10)+90;H/90%2===1&&N.naturalWidth>_.parentElement.clientHeight?_.style.transform="translate3d(".concat(Math.max(0,window.innerWidth-N.naturalWidth)/2,"px, ").concat(N.naturalWidth/2-N.naturalHeight/2,"px, 0) rotateZ(").concat(H,"deg)"):_.style.transform="".concat(k," rotateZ(").concat(H,"deg)"),R.setAttribute("data-deg",H.toString()),setTimeout(function(){_.parentElement.scrollTo((_.parentElement.scrollWidth-_.parentElement.clientWidth)/2,(_.parentElement.scrollHeight-_.parentElement.clientHeight)/2)},400)})}}),580:((j,b,T)=>{T.d(b,{Y:()=>m});var O=T(145),N=T(290),m=function(S,v){v===void 0&&(v=O.g.CDN),O.g.CODE_THEME.includes(S)||(S="github");var M=document.getElementById("vditorHljsStyle"),_="".concat(v,"/dist/js/highlight.js/styles/").concat(S,".min.css");M?M.getAttribute("href")!==_&&(M.remove(),(0,N.c)(_,"vditorHljsStyle")):(0,N.c)(_,"vditorHljsStyle")}}),538:((j,b,T)=>{T.d(b,{Z:()=>N});var O=T(290),N=function(m,S){if(!(!m||!S)){var v=document.getElementById("vditorContentTheme"),M="".concat(S,"/").concat(m,".css");v?v.getAttribute("href")!==M&&(v.remove(),(0,O.c)(M,"vditorContentTheme")):(0,O.c)(M,"vditorContentTheme")}}}),413:((j,b,T)=>{T.d(b,{J:()=>O,G:()=>N});var O=function(m,S){if(document.getElementById(S))return!1;var v=new XMLHttpRequest;v.open("GET",m,!1),v.setRequestHeader("Accept","text/javascript, application/javascript, application/ecmascript, application/x-ecmascript, */*; q=0.01"),v.send("");var M=document.createElement("script");M.type="text/javascript",M.text=v.responseText,M.id=S,document.head.appendChild(M)},N=function(m,S){return new Promise(function(v,M){if(document.getElementById(S))return v(!0),!1;var _=document.createElement("script");_.src=m,_.async=!0,document.head.appendChild(_),_.onerror=function(k){M(k)},_.onload=function(){if(document.getElementById(S))return _.remove(),v(!0),!1;_.id=S,v(!0)}})}}),290:((j,b,T)=>{T.d(b,{c:()=>O});var O=function(N,m){if(!document.getElementById(m)){var S=document.createElement("link");S.id=m,S.rel="stylesheet",S.type="text/css",S.href=N,document.getElementsByTagName("head")[0].appendChild(S)}}}),105:((j,b,T)=>{T.d(b,{X:()=>O});var O=function(N){return N.replace(/\u00a0/g," ")}}),410:((j,b,T)=>{T.d(b,{G6:()=>O,vU:()=>N,pK:()=>m,Le:()=>S,yl:()=>v,ns:()=>M,i7:()=>_});var O=function(){return navigator.userAgent.indexOf("Safari")>-1&&navigator.userAgent.indexOf("Chrome")===-1},N=function(){return navigator.userAgent.toLowerCase().indexOf("firefox")>-1},m=function(){try{return typeof localStorage<"u"}catch{return!1}},S=function(){return navigator.userAgent.indexOf("iPhone")>-1?"touchstart":"click"},v=function(k){return navigator.platform.toUpperCase().indexOf("MAC")>=0?!!(k.metaKey&&!k.ctrlKey):!!(!k.metaKey&&k.ctrlKey)},M=function(k){return/Mac/.test(navigator.platform)||navigator.platform==="iPhone"?k.indexOf("⇧")>-1&&N()&&(k=k.replace(";",":").replace("=","+").replace("-","_")):(k.startsWith("⌘")?k=k.replace("⌘","⌘+"):k.startsWith("⌥")&&k.substr(1,1)!=="⌘"?k=k.replace("⌥","⌥+"):k=k.replace("⇧⌘","⌘+⇧+").replace("⌥⌘","⌥+⌘+"),k=k.replace("⌘","Ctrl").replace("⇧","Shift").replace("⌥","Alt"),k.indexOf("Shift")>-1&&(k=k.replace(";",":").replace("=","+").replace("-","_"))),k},_=function(){return/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor)}}),494:((j,b,T)=>{T.d(b,{Wb:()=>O,on:()=>N,Qf:()=>m});var O=function(){return([1e7].toString()+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g,function(S){return(parseInt(S,10)^window.crypto.getRandomValues(new Uint32Array(1))[0]&15>>parseInt(S,10)/4).toString(16)})},N=function(S,v){v===void 0&&(v=window.location.search);var M=v.substring(v.indexOf("?")),_=M.indexOf("#"),k=new URLSearchParams(M.substring(0,_>=0?_:void 0));return k.get(S)},m=function(S){return Function('"use strict";return ('.concat(S,")"))()}}),106:((j,b,T)=>{T.d(b,{JQ:()=>N,E2:()=>m,O9:()=>S,a1:()=>v,F9:()=>M,lG:()=>_,fb:()=>k,DX:()=>R});var O=T(771),N=function(H,U){for(var L=k(H,U),C=!1,A=!1;L&&!L.classList.contains("vditor-reset")&&!A;)C=k(L.parentElement,U),C?L=C:A=!0;return L||!1},m=function(H,U){for(var L=(0,O.S)(H,U),C=!1,A=!1;L&&!L.classList.contains("vditor-reset")&&!A;)C=(0,O.S)(L.parentElement,U),C?L=C:A=!0;return L||!1},S=function(H){var U=m(H,"UL"),L=m(H,"OL"),C=U;return L&&(!U||U&&L.contains(U))&&(C=L),C},v=function(H,U,L){if(!H)return!1;H.nodeType===3&&(H=H.parentElement);for(var C=H,A=!1;C&&!A&&!C.classList.contains("vditor-reset");)C.getAttribute(U)===L?A=!0:C=C.parentElement;return A&&C},M=function(H){if(!H)return!1;H.nodeType===3&&(H=H.parentElement);var U=H,L=!1,C=v(H,"data-block","0");if(C)return C;for(;U&&!L&&!U.classList.contains("vditor-reset");)U.tagName==="H1"||U.tagName==="H2"||U.tagName==="H3"||U.tagName==="H4"||U.tagName==="H5"||U.tagName==="H6"||U.tagName==="P"||U.tagName==="BLOCKQUOTE"||U.tagName==="OL"||U.tagName==="UL"?L=!0:U=U.parentElement;return L&&U},_=function(H,U){if(!H)return!1;H.nodeType===3&&(H=H.parentElement);for(var L=H,C=!1;L&&!C&&!L.classList.contains("vditor-reset");)L.nodeName===U?C=!0:L=L.parentElement;return C&&L},k=function(H,U){if(!H)return!1;H.nodeType===3&&(H=H.parentElement);for(var L=H,C=!1;L&&!C&&!L.classList.contains("vditor-reset");)L.classList.contains(U)?C=!0:L=L.parentElement;return C&&L},R=function(H){for(;H&&H.lastChild;)H=H.lastChild;return H}}),771:((j,b,T)=>{T.d(b,{S:()=>O,W:()=>N});var O=function(m,S){if(!m)return!1;m.nodeType===3&&(m=m.parentElement);for(var v=m,M=!1;v&&!M&&!v.classList.contains("vditor-reset");)v.nodeName.indexOf(S)===0?M=!0:v=v.parentElement;return M&&v},N=function(m){var S=O(m,"H");return S&&S.tagName.length===2&&S.tagName!=="HR"?S:!1}}),673:((j,b,T)=>{T.d(b,{T:()=>O});var O=function(){for(var N=[],m=0;m<arguments.length;m++)N[m]=arguments[m];for(var S={},v=function(_){for(var k in _)_.hasOwnProperty(k)&&(Object.prototype.toString.call(_[k])==="[object Object]"?S[k]=O(S[k],_[k]):S[k]=_[k])},M=0;M<N.length;M++)v(N[M]);return S}}),810:((j,b,T)=>{T.d(b,{zh:()=>S,Ny:()=>v,Gb:()=>M,Hc:()=>_,im:()=>k,$j:()=>R,ib:()=>H,oC:()=>U});var O=T(145),N=T(410),m=T(106),S=function(L){if(L.currentMode==="sv")throw new Error("SV mode uses textarea selection");var C,A=L[L.currentMode].element;if(getSelection().rangeCount>0&&(C=getSelection().getRangeAt(0),A.isEqualNode(C.startContainer)||A.contains(C.startContainer)))return C;var G=L.currentMode==="ir"?L.ir.range:L.wysiwyg.range;return G||(A.focus(),C=A.ownerDocument.createRange(),C.setStart(A,0),C.collapse(!0),C)},v=function(L){var C=window.getSelection().getRangeAt(0);if(!L.contains(C.startContainer)&&!(0,m.fb)(C.startContainer,"vditor-panel--none"))return{left:0,top:0};var A=L.parentElement.getBoundingClientRect(),G;if(C.getClientRects().length===0)if(C.startContainer.nodeType===3){var X=C.startContainer.parentElement;if(X&&X.getClientRects().length>0)G=X.getClientRects()[0];else return{left:0,top:0}}else{var I=C.startContainer.children;if(I[C.startOffset]&&I[C.startOffset].getClientRects().length>0)G=I[C.startOffset].getClientRects()[0];else if(C.startContainer.childNodes.length>0){var $=C.cloneRange();C.selectNode(C.startContainer.childNodes[Math.max(0,C.startOffset-1)]),G=C.getClientRects()[0],C.setEnd($.endContainer,$.endOffset),C.setStart($.startContainer,$.startOffset)}else G=C.startContainer.getClientRects()[0];if(!G){for(var ue=C.startContainer.childNodes[C.startOffset];!ue.getClientRects||ue.getClientRects&&ue.getClientRects().length===0;)ue=ue.parentElement;G=ue.getClientRects()[0]}}else G=C.getClientRects()[0];return{left:G.left-A.left,top:G.top-A.top}},M=function(L,C){if(!C){if(getSelection().rangeCount===0)return!1;C=getSelection().getRangeAt(0)}var A=C.commonAncestorContainer;return L.isEqualNode(A)||L.contains(A)},_=function(L){var C=window.getSelection();C.removeAllRanges(),C.addRange(L)},k=function(L,C,A){var G={end:0,start:0};if(!A){if(getSelection().rangeCount===0)return G;A=window.getSelection().getRangeAt(0)}if(M(C,A)){var X=A.cloneRange();L.childNodes[0]&&L.childNodes[0].childNodes[0]?X.setStart(L.childNodes[0].childNodes[0],0):X.selectNodeContents(L),X.setEnd(A.startContainer,A.startOffset),G.start=X.toString().length,G.end=G.start+A.toString().length}return G},R=function(L,C,A){var G=0,X=0,I=A.childNodes[X],$=!1,ue=!1;L=Math.max(0,L),C=Math.max(0,C);var pe=A.ownerDocument.createRange();for(pe.setStart(I||A,0),pe.collapse(!0);!ue&&I;){var ze=G+I.textContent.length;if(!$&&L>=G&&L<=ze&&(L===0?pe.setStart(I,0):I.childNodes[0].nodeType===3?pe.setStart(I.childNodes[0],L-G):I.nextSibling?pe.setStartBefore(I.nextSibling):pe.setStartAfter(I),$=!0,L===C)){ue=!0;break}$&&C>=G&&C<=ze&&(C===0?pe.setEnd(I,0):I.childNodes[0].nodeType===3?pe.setEnd(I.childNodes[0],C-G):I.nextSibling?pe.setEndBefore(I.nextSibling):pe.setEndAfter(I),ue=!0),G=ze,I=A.childNodes[++X]}return!ue&&A.childNodes[X-1]&&pe.setStartBefore(A.childNodes[X-1]),_(pe),pe},H=function(L,C){var A=L.querySelector("wbr");if(A){if(!A.previousElementSibling)A.previousSibling?C.setStart(A.previousSibling,A.previousSibling.textContent.length):A.nextSibling?A.nextSibling.nodeType===3?C.setStart(A.nextSibling,0):C.setStartBefore(A.nextSibling):C.setStart(A.parentElement,0);else if(A.previousElementSibling.isSameNode(A.previousSibling))if(A.previousElementSibling.lastChild){C.setStartBefore(A),C.collapse(!0),_(C),(0,N.i7)()&&(A.previousElementSibling.tagName==="EM"||A.previousElementSibling.tagName==="STRONG"||A.previousElementSibling.tagName==="S")&&(C.insertNode(document.createTextNode(O.g.ZWSP)),C.collapse(!1)),A.remove();return}else C.setStartAfter(A.previousElementSibling);else C.setStart(A.previousSibling,A.previousSibling.textContent.length);C.collapse(!0),A.remove(),_(C)}},U=function(L,C){var A=document.createElement("div");A.innerHTML=L;var G=A.querySelectorAll("p");G.length===1&&!G[0].previousSibling&&!G[0].nextSibling&&C[C.currentMode].element.children.length>0&&A.firstElementChild.tagName==="P"&&(L=G[0].innerHTML.trim());var X=document.createElement("div");X.innerHTML=L;var I=S(C);if(I.toString()!==""&&(C.currentMode==="ir"?C.ir.preventInput=!0:C.currentMode==="wysiwyg"&&(C.wysiwyg.preventInput=!0),document.execCommand("delete",!1,"")),X.firstElementChild&&X.firstElementChild.getAttribute("data-block")==="0"){X.lastElementChild.insertAdjacentHTML("beforeend","<wbr>");var $=(0,m.F9)(I.startContainer);if(!$)C[C.currentMode].element.insertAdjacentHTML("beforeend",X.innerHTML);else{var ue=(0,m.lG)(I.startContainer,"LI");ue&&X.firstElementChild.tagName==="UL"?ue.insertAdjacentHTML("afterend",X.firstElementChild.innerHTML):$.insertAdjacentHTML("afterend",X.innerHTML)}H(C[C.currentMode].element,I)}else{var pe=document.createElement("template");pe.innerHTML=L,I.insertNode(pe.content.cloneNode(!0)),I.collapse(!1),_(I)}}})},d={};function y(j){var b=d[j];if(b!==void 0)return b.exports;var T=d[j]={exports:{}};return g[j](T,T.exports,y),T.exports}y.d=(j,b)=>{for(var T in b)y.o(b,T)&&!y.o(j,T)&&Object.defineProperty(j,T,{enumerable:!0,get:b[T]})},y.o=(j,b)=>Object.prototype.hasOwnProperty.call(j,b),y.r=j=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(j,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(j,"__esModule",{value:!0})};var x={};return(()=>{y.d(x,{default:()=>Fl});var j=y(408),b=y(145),T=y(105),O=function(r){return r.currentMode==="sv"?(0,T.X)("".concat(r.sv.element.value,`
`).replace(/\n\n$/,`
`)):r.currentMode==="wysiwyg"?(0,T.X)(r.lute.VditorDOM2Md(r.wysiwyg.element.innerHTML)):r.currentMode==="ir"?(0,T.X)(r.lute.VditorIRDOM2Md(r.ir.element.innerHTML)):""},N=y(413),m=(function(){function r(){this.element=document.createElement("div"),this.element.className="vditor-devtools",this.element.innerHTML='<div class="vditor-reset--error"></div><div style="height: 100%;"></div>'}return r.prototype.renderEchart=function(a){var i=this;a.devtools.element.style.display==="block"&&(0,N.G)("".concat(a.options.cdn,"/dist/js/echarts/echarts.min.js?v=5.5.1"),"vditorEchartsScript").then(function(){i.ASTChart||(i.ASTChart=echarts.init(a.devtools.element.lastElementChild));try{i.element.lastElementChild.style.display="block",i.element.firstElementChild.innerHTML="",i.ASTChart.setOption({series:[{data:JSON.parse(a.lute.RenderEChartsJSON(O(a))),initialTreeDepth:-1,label:{align:"left",backgroundColor:"rgba(68, 77, 86, .68)",borderRadius:3,color:"#d1d5da",fontSize:12,lineHeight:12,offset:[9,12],padding:[2,4,2,4],position:"top",verticalAlign:"middle"},lineStyle:{color:"#4285f4",type:"curve",width:1},orient:"vertical",roam:!0,type:"tree"}],toolbox:{bottom:25,emphasis:{iconStyle:{color:"#4285f4"}},feature:{restore:{show:!0},saveAsImage:{show:!0}},right:15,show:!0}}),i.ASTChart.resize()}catch(o){i.element.lastElementChild.style.display="none",i.element.firstElementChild.innerHTML=o}})},r})(),S=y(161),v=y(410),M=function(r,a){a.forEach(function(i){if(r[i]){var o=r[i].children[0];o&&o.classList.contains("vditor-menu--current")&&o.classList.remove("vditor-menu--current")}})},_=function(r,a){a.forEach(function(i){if(r[i]){var o=r[i].children[0];o&&!o.classList.contains("vditor-menu--current")&&o.classList.add("vditor-menu--current")}})},k=function(r,a){a.forEach(function(i){if(r[i]){var o=r[i].children[0];o&&o.classList.contains(b.g.CLASS_MENU_DISABLED)&&o.classList.remove(b.g.CLASS_MENU_DISABLED)}})},R=function(r,a){a.forEach(function(i){if(r[i]){var o=r[i].children[0];o&&!o.classList.contains(b.g.CLASS_MENU_DISABLED)&&o.classList.add(b.g.CLASS_MENU_DISABLED)}})},H=function(r,a){a.forEach(function(i){r[i]&&r[i]&&(r[i].style.display="none")})},U=function(r,a){a.forEach(function(i){r[i]&&r[i]&&(r[i].style.display="block")})},L=function(r,a,i){a.includes("subToolbar")&&(r.toolbar.element.querySelectorAll(".vditor-hint").forEach(function(o){i&&o.isEqualNode(i)||(o.style.display="none")}),r.toolbar.elements.emoji&&(r.toolbar.elements.emoji.lastElementChild.style.display="none")),a.includes("hint")&&(r.hint.element.style.display="none"),r.wysiwyg.popover&&a.includes("popover")&&(r.wysiwyg.popover.style.display="none")},C=function(r,a,i,o){i.addEventListener((0,v.Le)(),function(l){l.preventDefault(),l.stopPropagation(),!i.classList.contains(b.g.CLASS_MENU_DISABLED)&&(r.toolbar.element.querySelectorAll(".vditor-hint--current").forEach(function(p){p.classList.remove("vditor-hint--current")}),a.style.display==="block"?a.style.display="none":(L(r,["subToolbar","hint","popover"],i.parentElement.parentElement),i.classList.contains("vditor-tooltipped")||i.classList.add("vditor-hint--current"),a.style.display="block",r.toolbar.element.getBoundingClientRect().right-i.getBoundingClientRect().right<250?a.classList.add("vditor-panel--left"):a.classList.remove("vditor-panel--left")))})},A=y(106),G=y(771),X=function(r,a,i,o){o&&console.log("".concat(r," - ").concat(i,": ").concat(a))},I=y(135),$=y(775),ue=y(428),pe=y(325),ze=y(483),Ke=y(999),Oe=y(472),re=y(637),he=y(11),Ee=y(194),He=y(229),Ye=y(825),K=y(497),le=function(r,a,i){i===void 0&&(i="sv");var o=document.createElement("div");o.innerHTML=r;var l=!1;o.childElementCount===1&&o.lastElementChild.style.fontFamily.indexOf("monospace")>-1&&(l=!0);var p=o.querySelectorAll("pre");if(o.childElementCount===1&&p.length===1&&p[0].className!=="vditor-wysiwyg"&&p[0].className!=="vditor-sv"&&(l=!0),r.indexOf(`
<p class="p1">`)===0&&(l=!0),o.childElementCount===1&&o.firstElementChild.tagName==="TABLE"&&o.querySelector(".line-number")&&o.querySelector(".line-content")&&(l=!0),l){var w=a||r;return/\n/.test(w)||p.length===1?i==="wysiwyg"?'<div class="vditor-wysiwyg__block" data-block="0" data-type="code-block"><pre><code>'.concat(w.replace(/&/g,"&amp;").replace(/</g,"&lt;"),"<wbr></code></pre></div>"):"\n```\n"+w.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"\n```":i==="wysiwyg"?"<code>".concat(w.replace(/&/g,"&amp;").replace(/</g,"&lt;"),"</code><wbr>"):"`".concat(w,"`")}return!1},me=function(r,a){if(r){if(r.parentElement.getAttribute("data-type")==="html-block"){r.setAttribute("data-render","1");return}var i=r.firstElementChild.className.replace("language-","");if(i==="abc")(0,I.Q)(r,a.options.cdn);else if(i==="mermaid")(0,re.i)(r,a.options.cdn,a.options.theme);else if(i==="smiles")(0,Ye.J)(r,a.options.cdn,a.options.theme);else if(i==="markmap")(0,he.K)(r,a.options.cdn);else if(i==="flowchart")(0,pe.P)(r,a.options.cdn);else if(i==="echarts")(0,$.p)(r,a.options.cdn,a.options.theme);else if(i==="mindmap")(0,Ee.P)(r,a.options.cdn,a.options.theme);else if(i==="plantuml")(0,He.B)(r,a.options.cdn);else if(i==="graphviz")(0,ze.v)(r,a.options.cdn);else if(i==="wavedrom")(0,K.F)(r,a.options.cdn);else if(i==="math")(0,Oe.H)(r,{cdn:a.options.cdn,math:a.options.preview.math});else{var o=a.options.customRenders.find(function(l){if(l.language===i)return l.render(r,a),!0});o||((0,Ke.s)(Object.assign({},a.options.preview.hljs),r,a.options.cdn),(0,ue.O)(r,a.options.preview.hljs))}r.setAttribute("data-render","1")}},W=y(810),Le=function(r){if(r.currentMode!=="sv"){var a=r[r.currentMode].element,i=r.outline.render(r);i===""&&(i="[ToC]"),a.querySelectorAll('[data-type="toc-block"]').forEach(function(o){o.innerHTML=i,(0,Oe.H)(o,{cdn:r.options.cdn,math:r.options.preview.math})})}},Ie=function(r,a){var i=(0,A.lG)(r.target,"SPAN");if(i&&(0,A.fb)(i,"vditor-toc")){var o=a[a.currentMode].element.querySelector("#"+i.getAttribute("data-target-id"));if(o)if(a.options.height==="auto"){var l=o.offsetTop+a.element.offsetTop;a.options.toolbarConfig.pin||(l+=a.toolbar.element.offsetHeight),window.scrollTo(window.scrollX,l)}else a.element.offsetTop<window.scrollY&&window.scrollTo(window.scrollX,a.element.offsetTop),a[a.currentMode].element.scrollTop=o.offsetTop;return}},tt=function(r,a,i,o){if(r.previousElementSibling&&r.previousElementSibling.classList.contains("vditor-toc")){if(i.key==="Backspace"&&(0,W.im)(r,a[a.currentMode].element,o).start===0)return r.previousElementSibling.remove(),qe(a),!0;if(br(a,i,o,r,r.previousElementSibling))return!0}if(r.nextElementSibling&&r.nextElementSibling.classList.contains("vditor-toc")){if(i.key==="Delete"&&(0,W.im)(r,a[a.currentMode].element,o).start>=r.textContent.trimRight().length)return r.nextElementSibling.remove(),qe(a),!0;if(za(a,i,o,r,r.nextElementSibling))return!0}if(i.key==="Backspace"||i.key==="Delete"){var l=(0,A.fb)(o.startContainer,"vditor-toc");if(l)return l.remove(),qe(a),!0}},At=function(r,a,i,o){i===void 0&&(i=!1);var l=(0,A.F9)(a.startContainer);if(l&&!i&&l.getAttribute("data-type")!=="code-block"){if(Pr(l.innerHTML)&&l.previousElementSibling||_n(l.innerHTML))return;for(var p=(0,W.im)(l,r.ir.element,a).start,w=!0,z=p-1;z>l.textContent.substr(0,p).lastIndexOf(`
`);z--)if(l.textContent.charAt(z)!==" "&&l.textContent.charAt(z)!=="	"){w=!1;break}p===0&&(w=!1);for(var q=!0,z=p-1;z<l.textContent.length;z++)if(l.textContent.charAt(z)!==" "&&l.textContent.charAt(z)!==`
`){q=!1;break}if(w){typeof r.options.input=="function"&&r.options.input(O(r));return}if(q&&/^#{1,6} $/.test(l.textContent)&&(q=!1),q){var D=(0,A.fb)(a.startContainer,"vditor-ir__marker");if(!D){var V=a.startContainer.previousSibling;V&&V.nodeType!==3&&V.classList.contains("vditor-ir__node--expand")&&V.classList.remove("vditor-ir__node--expand"),typeof r.options.input=="function"&&r.options.input(O(r));return}}}if(r.ir.element.querySelectorAll(".vditor-ir__node--expand").forEach(function(Ge){Ge.classList.remove("vditor-ir__node--expand")}),l||(l=r.ir.element),!l.querySelector("wbr")){var Q=(0,A.fb)(a.startContainer,"vditor-ir__preview");Q?Q.previousElementSibling.insertAdjacentHTML("beforeend","<wbr>"):a.insertNode(document.createElement("wbr"))}l.querySelectorAll("[style]").forEach(function(Ge){Ge.removeAttribute("style")}),l.getAttribute("data-type")==="link-ref-defs-block"&&(l=r.ir.element);var ce=l.isEqualNode(r.ir.element),ye=(0,A.a1)(l,"data-type","footnotes-block"),fe="";if(ce)fe=l.innerHTML;else{var be=(0,G.S)(a.startContainer,"BLOCKQUOTE"),we=(0,A.O9)(a.startContainer);if(we&&(l=we),be&&(!we||we&&!be.contains(we))&&(l=be),ye&&(l=ye),fe=l.outerHTML,l.tagName==="UL"||l.tagName==="OL"){var Te=l.previousElementSibling,Ce=l.nextElementSibling;Te&&(Te.tagName==="UL"||Te.tagName==="OL")&&(fe=Te.outerHTML+fe,Te.remove()),Ce&&(Ce.tagName==="UL"||Ce.tagName==="OL")&&(fe=fe+Ce.outerHTML,Ce.remove()),fe=fe.replace("<div><wbr><br></div>","<li><p><wbr><br></p></li>")}else l.previousElementSibling&&l.previousElementSibling.textContent.replace(b.g.ZWSP,"")!==""&&o&&o.inputType==="insertParagraph"&&(fe=l.previousElementSibling.outerHTML+fe,l.previousElementSibling.remove());l.innerText.startsWith("```")||(r.ir.element.querySelectorAll("[data-type='link-ref-defs-block']").forEach(function(Ge){Ge&&!l.isEqualNode(Ge)&&(fe+=Ge.outerHTML,Ge.remove())}),r.ir.element.querySelectorAll("[data-type='footnotes-block']").forEach(function(Ge){Ge&&!l.isEqualNode(Ge)&&(fe+=Ge.outerHTML,Ge.remove())}))}if(X("SpinVditorIRDOM",fe,"argument",r.options.debugger),fe=r.lute.SpinVditorIRDOM(fe),X("SpinVditorIRDOM",fe,"result",r.options.debugger),ce)l.innerHTML=fe;else if(l.outerHTML=fe,ye){var je=(0,A.a1)(r.ir.element.querySelector("wbr"),"data-type","footnotes-def");if(je){var ke=je.textContent,Re=ke.substring(1,ke.indexOf("]:")),Pe=r.ir.element.querySelector('sup[data-type="footnotes-ref"][data-footnotes-label="'.concat(Re,'"]'));Pe&&Pe.setAttribute("aria-label",ke.substr(Re.length+3).trim().substr(0,24))}}var nt,Jt=r.ir.element.querySelectorAll("[data-type='link-ref-defs-block']");Jt.forEach(function(Ge,rt){rt===0?nt=Ge:(nt.insertAdjacentHTML("beforeend",Ge.innerHTML),Ge.remove())}),Jt.length>0&&r.ir.element.insertAdjacentElement("beforeend",Jt[0]);var kt,pt=r.ir.element.querySelectorAll("[data-type='footnotes-block']");pt.forEach(function(Ge,rt){rt===0?kt=Ge:(kt.insertAdjacentHTML("beforeend",Ge.innerHTML),Ge.remove())}),pt.length>0&&r.ir.element.insertAdjacentElement("beforeend",pt[0]),(0,W.ib)(r.ir.element,a),r.ir.element.querySelectorAll(".vditor-ir__preview[data-render='2']").forEach(function(Ge){me(Ge,r)}),Le(r),Mn(r,{enableAddUndoStack:!0,enableHint:!0,enableInput:!0})},de=function(r,a,i){i===void 0&&(i="end");var o=r.sv.element;o.setRangeText(a,o.selectionStart,o.selectionEnd,i),o.focus()},Be=function(r,a){de(r,a)},ge=function(r,a){a===void 0&&(a={enableAddUndoStack:!0,enableHint:!1,enableInput:!0}),r.preview.render(r);var i=O(r);typeof r.options.input=="function"&&a.enableInput&&r.options.input(i),r.options.counter.enable&&r.counter.render(r,i),r.options.cache.enable&&(0,v.pK)()&&(localStorage.setItem(r.options.cache.id,i),r.options.cache.after&&r.options.cache.after(i)),r.devtools&&r.devtools.renderEchart(r),clearTimeout(r.sv.processTimeoutId),r.sv.processTimeoutId=window.setTimeout(function(){a.enableAddUndoStack&&!r.sv.composingLock&&r.undo.addToUndoStack(r)},r.options.undoDelay)},ve=function(r,a){var i=r.sv.element,o=i.value.lastIndexOf(`
`,i.selectionStart-1)+1,l=i.value.indexOf(`
`,i.selectionEnd),p=l===-1?i.value.length:l,w=i.value.substring(o,p),z=a?a+w.replace(/^#{1,6}\s+/,""):w.replace(/^#{1,6}\s+/,"");i.setRangeText(z,o,p,"select"),i.focus(),ge(r)},wt=function(r,a,i,o){var l=r.sv.element,p=a.getAttribute("data-type"),w=l.selectionStart,z=l.selectionEnd,q=l.value.substring(w,z),D="",V=w+i.length,Q=V+q.length;if(p==="check"||p==="list"||p==="ordered-list"||p==="quote"){var ce=l.value.lastIndexOf(`
`,w-1)+1,ye=l.value.indexOf(`
`,z),fe=ye===-1?l.value.length:ye,be=l.value.substring(ce,fe);D=be.split(`
`).map(function(we){return i+we}).join(`
`),l.setRangeText(D,ce,fe,"select")}else p==="line"?(D="".concat(w===0?"":`

`).concat(i,`
`),l.setRangeText(D,w,z,"end")):p==="code"?(D="".concat(i,`
`).concat(q).concat(o),l.setRangeText(D,w,z,"end"),V=w+i.length+1,Q=V+q.length,l.setSelectionRange(V,Q)):p==="table"?(D="".concat(w===0?"":`

`).concat(i).concat(o),l.setRangeText(D,w,z,"end")):(D="".concat(i).concat(q).concat(o),l.setRangeText(D,w,z,"end"),l.setSelectionRange(V,Q));l.focus(),ge(r)},xe=function(r){switch(r.currentMode){case"ir":return r.ir.element;case"wysiwyg":return r.wysiwyg.element;case"sv":return r.sv.element}},Mt=function(r,a){r.options.upload.setHeaders&&(r.options.upload.headers=r.options.upload.setHeaders()),r.options.upload.headers&&Object.keys(r.options.upload.headers).forEach(function(i){a.setRequestHeader(i,r.options.upload.headers[i])})},St=function(r,a,i,o){function l(p){return p instanceof i?p:new i(function(w){w(p)})}return new(i||(i=Promise))(function(p,w){function z(V){try{D(o.next(V))}catch(Q){w(Q)}}function q(V){try{D(o.throw(V))}catch(Q){w(Q)}}function D(V){V.done?p(V.value):l(V.value).then(z,q)}D((o=o.apply(r,a||[])).next())})},Yt=function(r,a){var i={label:0,sent:function(){if(p[0]&1)throw p[1];return p[1]},trys:[],ops:[]},o,l,p,w;return w={next:z(0),throw:z(1),return:z(2)},typeof Symbol=="function"&&(w[Symbol.iterator]=function(){return this}),w;function z(D){return function(V){return q([D,V])}}function q(D){if(o)throw new TypeError("Generator is already executing.");for(;w&&(w=0,D[0]&&(i=0)),i;)try{if(o=1,l&&(p=D[0]&2?l.return:D[0]?l.throw||((p=l.return)&&p.call(l),0):l.next)&&!(p=p.call(l,D[1])).done)return p;switch(l=0,p&&(D=[D[0]&2,p.value]),D[0]){case 0:case 1:p=D;break;case 4:return i.label++,{value:D[1],done:!1};case 5:i.label++,l=D[1],D=[0];continue;case 7:D=i.ops.pop(),i.trys.pop();continue;default:if(p=i.trys,!(p=p.length>0&&p[p.length-1])&&(D[0]===6||D[0]===2)){i=0;continue}if(D[0]===3&&(!p||D[1]>p[0]&&D[1]<p[3])){i.label=D[1];break}if(D[0]===6&&i.label<p[1]){i.label=p[1],p=D;break}if(p&&i.label<p[2]){i.label=p[2],i.ops.push(D);break}p[2]&&i.ops.pop(),i.trys.pop();continue}D=a.call(r,i)}catch(V){D=[6,V],l=0}finally{o=p=0}if(D[0]&5)throw D[1];return{value:D[0]?D[1]:void 0,done:!0}}},Ne=(function(){function r(){this.isUploading=!1,this.element=document.createElement("div"),this.element.className="vditor-upload"}return r})(),yt=function(r,a){r.tip.hide();var i=[],o="",l="";r.options.lang,r.options;for(var p=function(D,V){var Q=a[V],ce=!0;Q.name||(o+="<li>".concat(window.VditorI18n.nameEmpty,"</li>"),ce=!1),Q.size>r.options.upload.max&&(o+="<li>".concat(Q.name," ").concat(window.VditorI18n.over," ").concat(r.options.upload.max/1024/1024,"M</li>"),ce=!1);var ye=Q.name.lastIndexOf("."),fe=Q.name.substr(ye),be=r.options.upload.filename(Q.name.substr(0,ye))+fe;if(r.options.upload.accept){var we=r.options.upload.accept.split(",").some(function(Te){var Ce=Te.trim();if(Ce.indexOf(".")===0){if(fe.toLowerCase()===Ce.toLowerCase())return!0}else if(Q.type.split("/")[0]===Ce.split("/")[0])return!0;return!1});we||(o+="<li>".concat(Q.name," ").concat(window.VditorI18n.fileTypeError,"</li>"),ce=!1)}ce&&(i.push(Q),l+="<li>".concat(be," ").concat(window.VditorI18n.uploading,' <a class="vditorCancelUpload" href="javascript:void(0)">').concat(window.VditorI18n.cancelUpload,"</a></li>"))},w=a.length,z=0;z<w;z++)p(w,z);if(r.tip.show("<ul>".concat(o).concat(l,"</ul>")),r.options.upload.cancel){var q=r.tip.element.querySelector(".vditorCancelUpload");q&&q.addEventListener("click",function(){r.options.upload.cancel(i),r.tip.hide(),r.upload.isUploading=!1})}return i},nn=function(r,a){var i=xe(a);i.focus();var o=JSON.parse(r),l="";o.code===1&&(l="".concat(o.msg)),o.data.errFiles&&o.data.errFiles.length>0&&(l="<ul><li>".concat(l,"</li>"),o.data.errFiles.forEach(function(w){var z=w.lastIndexOf("."),q=a.options.upload.filename(w.substr(0,z))+w.substr(z);l+="<li>".concat(q," ").concat(window.VditorI18n.uploadError,"</li>")}),l+="</ul>"),l?a.tip.show(l):a.tip.hide();var p="";if(Object.keys(o.data.succMap).forEach(function(w){var z=o.data.succMap[w],q=w.lastIndexOf("."),D=w.substr(q),V=a.options.upload.filename(w.substr(0,q))+D;D=D.toLowerCase(),D.indexOf(".wav")===0||D.indexOf(".mp3")===0||D.indexOf(".ogg")===0?a.currentMode==="wysiwyg"?p+=`<div class="vditor-wysiwyg__block" data-type="html-block"
 data-block="0"><pre><code>&lt;audio controls="controls" src="`.concat(z,'"&gt;&lt;/audio&gt;</code></pre><pre class="vditor-wysiwyg__preview" data-render="1"><audio controls="controls" src="').concat(z,`"></audio></pre></div>
`):a.currentMode==="ir"?p+='<audio controls="controls" src="'.concat(z,`"></audio>
`):p+="[".concat(V,"](").concat(z,`)
`):D.indexOf(".apng")===0||D.indexOf(".bmp")===0||D.indexOf(".gif")===0||D.indexOf(".ico")===0||D.indexOf(".cur")===0||D.indexOf(".jpg")===0||D.indexOf(".jpeg")===0||D.indexOf(".jfif")===0||D.indexOf(".pjp")===0||D.indexOf(".pjpeg")===0||D.indexOf(".png")===0||D.indexOf(".svg")===0||D.indexOf(".webp")===0?a.currentMode==="wysiwyg"?p+='<img alt="'.concat(V,'" src="').concat(z,`">
`):p+="![".concat(V,"](").concat(z,`)
`):a.currentMode==="wysiwyg"?p+='<a href="'.concat(z,'">').concat(V,`</a>
`):p+="[".concat(V,"](").concat(z,`)
`)}),!p){a.currentMode==="sv"?a.sv.element.setSelectionRange(a.upload.selectionStart,a.upload.selectionEnd):(0,W.Hc)(a.upload.range);return}a.currentMode==="sv"?(a.sv.element.setSelectionRange(a.upload.selectionStart,a.upload.selectionEnd),Be(a,p),ge(a),a.upload.selectionStart=a.sv.element.selectionStart,a.upload.selectionEnd=a.sv.element.selectionEnd):((0,W.Hc)(a.upload.range),document.execCommand("insertHTML",!1,p),a.upload.range=getSelection().getRangeAt(0).cloneRange())},ar=function(r,a,i){return St(void 0,void 0,void 0,function(){var o,l,fe,p,w,w,z,q,D,V,Q,ce,ye,fe,be,we;return Yt(this,function(Te){switch(Te.label){case 0:for(o=[],l=r.options.upload.multiple===!0?a.length:1,fe=0;fe<l;fe++)p=a[fe],p instanceof DataTransferItem&&(p=p.getAsFile()),o.push(p);return r.options.upload.handler?[4,r.options.upload.handler(o)]:[3,2];case 1:return w=Te.sent(),i&&(i.value=""),typeof w=="string"?(r.tip.show(w),[2]):[2];case 2:return!r.options.upload.url||!r.upload?(i&&(i.value=""),r.tip.show("please config: options.upload.url"),[2]):r.options.upload.file?[4,r.options.upload.file(o)]:[3,4];case 3:o=Te.sent(),Te.label=4;case 4:if(r.options.upload.validate&&(w=r.options.upload.validate(o),typeof w=="string"))return r.tip.show(w),[2];if(z=xe(r),r.currentMode==="sv"?(r.upload.selectionStart=r.sv.element.selectionStart,r.upload.selectionEnd=r.sv.element.selectionEnd):r.upload.range=(0,W.zh)(r),q=yt(r,o),q.length===0)return i&&(i.value=""),[2];for(D=new FormData,V=r.options.upload.extraData,Q=0,ce=Object.keys(V);Q<ce.length;Q++)ye=ce[Q],D.append(ye,V[ye]);for(fe=0,be=q.length;fe<be;fe++)D.append(r.options.upload.fieldName,q[fe]);return we=new XMLHttpRequest,r.upload.xhr=we,we.open("POST",r.options.upload.url),r.options.upload.token&&we.setRequestHeader("X-Upload-Token",r.options.upload.token),r.options.upload.withCredentials&&(we.withCredentials=!0),Mt(r,we),r.upload.isUploading=!0,r.currentMode==="sv"?r.sv.element.disabled=!0:z.setAttribute("contenteditable","false"),we.onreadystatechange=function(){if(we.readyState===XMLHttpRequest.DONE){if(r.upload.isUploading=!1,r.currentMode==="sv"?r.sv.element.disabled=!1:z.setAttribute("contenteditable","true"),we.status>=200&&we.status<300)if(r.options.upload.success)r.options.upload.success(z,we.responseText);else{var Ce=we.responseText;r.options.upload.format&&(Ce=r.options.upload.format(a,we.responseText)),nn(Ce,r)}else r.options.upload.error?r.options.upload.error(we.responseText):r.tip.show(we.responseText);i&&(i.value=""),r.upload.element.style.display="none",r.upload.xhr=void 0}},we.upload.onprogress=function(Ce){if(Ce.lengthComputable){var je=Ce.loaded/Ce.total*100;r.upload.element.style.display="block";var ke=r.upload.element;ke.style.width=je+"%"}},we.send(D),[2]}})})},ht=function(r,a){a===void 0&&(a={enableAddUndoStack:!0,enableHint:!1,enableInput:!0}),(0,S.W)(r.wysiwyg.element,"wysiwyg",r.options.preview.markdown.imageCaption),a.enableHint&&r.hint.render(r),clearTimeout(r.wysiwyg.afterRenderTimeoutId),r.wysiwyg.afterRenderTimeoutId=window.setTimeout(function(){if(!r.wysiwyg.composingLock){var i=O(r);typeof r.options.input=="function"&&a.enableInput&&r.options.input(i),r.options.counter.enable&&r.counter.render(r,i),r.options.cache.enable&&(0,v.pK)()&&(localStorage.setItem(r.options.cache.id,i),r.options.cache.after&&r.options.cache.after(i)),r.devtools&&r.devtools.renderEchart(r),a.enableAddUndoStack&&r.undo.addToUndoStack(r)}},r.options.undoDelay)},cu=function(r){for(var a=r.previousSibling;a;){if(a.nodeType!==3&&a.tagName==="A"&&!a.previousSibling&&a.innerHTML.replace(b.g.ZWSP,"")===""&&a.nextSibling)return a;a=a.previousSibling}return!1},hn=function(r){for(var a=r.startContainer.nextSibling;a&&a.textContent==="";)a=a.nextSibling;return!!(a&&a.nodeType!==3&&(a.tagName==="CODE"||a.getAttribute("data-type")==="math-inline"||a.getAttribute("data-type")==="html-entity"||a.getAttribute("data-type")==="html-inline"))},gl=function(r){for(var a="",i=r.nextSibling;i;)i.nodeType===3?a+=i.textContent:a+=i.outerHTML,i=i.nextSibling;return a},is=function(r){for(var a="",i=r.previousSibling;i;)i.nodeType===3?a=i.textContent+a:a=i.outerHTML+a,i=i.previousSibling;return a},ml=function(r){for(var a=r;a&&!a.nextSibling;)a=a.parentElement;return a.nextSibling},fi=function(r){var a=is(r.startContainer),i=gl(r.startContainer),o=r.startContainer.textContent,l=r.startOffset,p="",w="";return(o.substr(0,l)!==""&&o.substr(0,l)!==b.g.ZWSP||a)&&(p="".concat(a).concat(o.substr(0,l))),(o.substr(l)!==""&&o.substr(l)!==b.g.ZWSP||i)&&(w="".concat(o.substr(l)).concat(i)),{afterHTML:w,beforeHTML:p}},ss=function(r,a){Array.from(r.wysiwyg.element.childNodes).find(function(i){if(i.nodeType===3){var o=document.createElement("p");o.setAttribute("data-block","0"),o.textContent=i.textContent;var l=a.startContainer.nodeType===3?a.startOffset:i.textContent.length;return i.parentNode.insertBefore(o,i),i.remove(),a.setStart(o.firstChild,Math.min(o.firstChild.textContent.length,l)),a.collapse(!0),(0,W.Hc)(a),!0}else if(!i.getAttribute("data-block"))return i.tagName==="P"?i.remove():(i.tagName==="DIV"?(a.insertNode(document.createElement("wbr")),i.outerHTML='<p data-block="0">'.concat(i.innerHTML,"</p>")):i.tagName==="BR"?i.outerHTML='<p data-block="0">'.concat(i.outerHTML,"<wbr></p>"):(a.insertNode(document.createElement("wbr")),i.outerHTML='<p data-block="0">'.concat(i.outerHTML,"</p>")),(0,W.ib)(r.wysiwyg.element,a),a=getSelection().getRangeAt(0)),!0})},Aa=function(r,a,i){var o,l=(0,A.F9)(a.startContainer);if(l||(l=r.wysiwyg.element),i&&i.inputType!=="formatItalic"&&i.inputType!=="deleteByDrag"&&i.inputType!=="insertFromDrop"&&i.inputType!=="formatBold"&&i.inputType!=="formatRemove"&&i.inputType!=="formatStrikeThrough"&&i.inputType!=="insertUnorderedList"&&i.inputType!=="insertOrderedList"&&i.inputType!=="formatOutdent"&&i.inputType!=="formatIndent"&&i.inputType!==""||!i){var p=cu(a.startContainer);p&&p.remove(),r.wysiwyg.element.querySelectorAll("wbr").forEach(function(ke){ke.remove()}),a.insertNode(document.createElement("wbr")),l.querySelectorAll("[style]").forEach(function(ke){ke.removeAttribute("style")}),l.querySelectorAll(".vditor-comment").forEach(function(ke){ke.textContent.trim()===""&&(ke.classList.remove("vditor-comment","vditor-comment--focus"),ke.removeAttribute("data-cmtids"))}),(o=l.previousElementSibling)===null||o===void 0||o.querySelectorAll(".vditor-comment").forEach(function(ke){ke.textContent.trim()===""&&(ke.classList.remove("vditor-comment","vditor-comment--focus"),ke.removeAttribute("data-cmtids"))});var w="";l.getAttribute("data-type")==="link-ref-defs-block"&&(l=r.wysiwyg.element);var z=l.isEqualNode(r.wysiwyg.element),q=(0,A.a1)(l,"data-type","footnotes-block"),D=(0,A.a1)(a.startContainer,"data-type","callout");if(z)w=l.innerHTML;else{var V=(0,A.O9)(a.startContainer);if(V&&!q){var Q=(0,G.S)(a.startContainer,"BLOCKQUOTE");Q?l=(0,A.F9)(a.startContainer)||l:l=V}if(q&&(l=q),D&&(l=D),w=l.outerHTML,l.tagName==="UL"||l.tagName==="OL"){var ce=l.previousElementSibling,ye=l.nextElementSibling;ce&&(ce.tagName==="UL"||ce.tagName==="OL")&&(w=ce.outerHTML+w,ce.remove()),ye&&(ye.tagName==="UL"||ye.tagName==="OL")&&(w=w+ye.outerHTML,ye.remove()),w=w.replace("<div><wbr><br></div>","<li><p><wbr><br></p></li>")}l.innerText.startsWith("```")||(r.wysiwyg.element.querySelectorAll("[data-type='link-ref-defs-block']").forEach(function(ke){ke&&!l.isEqualNode(ke)&&(w+=ke.outerHTML,ke.remove())}),r.wysiwyg.element.querySelectorAll("[data-type='footnotes-block']").forEach(function(ke){ke&&!l.isEqualNode(ke)&&(w+=ke.outerHTML,ke.remove())}))}if(w=w.replace(/<\/(strong|b)><strong data-marker="\W{2}">/g,"").replace(/<\/(em|i)><em data-marker="\W{1}">/g,"").replace(/<\/(s|strike)><s data-marker="~{1,2}">/g,""),w==='<p data-block="0">```<wbr></p>'&&r.hint.recentLanguage&&(w='<p data-block="0">```<wbr></p>'.replace("```","```"+r.hint.recentLanguage)),X("SpinVditorDOM",w,"argument",r.options.debugger),w=r.lute.SpinVditorDOM(w),X("SpinVditorDOM",w,"result",r.options.debugger),z)l.innerHTML=w;else if(l.outerHTML=w,q){var fe=(0,A.E2)(r.wysiwyg.element.querySelector("wbr"),"LI");if(fe){var be=r.wysiwyg.element.querySelector('sup[data-type="footnotes-ref"][data-footnotes-label="'.concat(fe.getAttribute("data-marker"),'"]'));be&&be.setAttribute("aria-label",fe.textContent.trim().substr(0,24))}}var we,Te=r.wysiwyg.element.querySelectorAll("[data-type='link-ref-defs-block']");Te.forEach(function(ke,Re){Re===0?we=ke:(we.insertAdjacentHTML("beforeend",ke.innerHTML),ke.remove())}),Te.length>0&&r.wysiwyg.element.insertAdjacentElement("beforeend",Te[0]);var Ce,je=r.wysiwyg.element.querySelectorAll("[data-type='footnotes-block']");je.forEach(function(ke,Re){Re===0?Ce=ke:(Ce.insertAdjacentHTML("beforeend",ke.innerHTML),ke.remove())}),je.length>0&&r.wysiwyg.element.insertAdjacentElement("beforeend",je[0]),(0,W.ib)(r.wysiwyg.element,a),r.wysiwyg.element.querySelectorAll(".vditor-wysiwyg__preview[data-render='2']").forEach(function(ke){me(ke,r)}),i&&(i.inputType==="deleteContentBackward"||i.inputType==="deleteContentForward")&&r.options.comment.enable&&(r.wysiwyg.triggerRemoveComment(r),r.options.comment.adjustTop(r.wysiwyg.getComments(r,!0)))}Le(r),ht(r,{enableAddUndoStack:!0,enableHint:!0,enableInput:!0})},bt=function(r,a){if(r==="")return!1;if(r.indexOf("⇧")===-1&&r.indexOf("⌘")===-1&&r.indexOf("⌥")===-1)return!(0,v.yl)(a)&&!a.altKey&&!a.shiftKey&&a.code===r;if(r==="⇧Tab")return!!(!(0,v.yl)(a)&&!a.altKey&&a.shiftKey&&a.code==="Tab");var i=r.split("");if(r.startsWith("⌥")){var o=i.length===3?i[2]:i[1];return!!((i.length===3?(0,v.yl)(a):!(0,v.yl)(a))&&a.altKey&&!a.shiftKey&&a.code===(/^[0-9]$/.test(o)?"Digit":"Key")+o)}r==="⌘Enter"&&(i=["⌘","Enter"]);var l=i.length>2&&i[0]==="⇧",p=l?i[2]:i[1];return l&&((0,v.vU)()||!/Mac/.test(navigator.platform))&&(p==="-"?p="_":p==="="&&(p="+")),!!((0,v.yl)(a)&&a.key.toLowerCase()===p.toLowerCase()&&!a.altKey&&(!l&&!a.shiftKey||l&&a.shiftKey))},fu=function(r){var a=r.startContainer;if(a.nodeType===3&&a.nodeValue.length!==r.startOffset)return!1;for(var i=a.nextSibling;i&&i.textContent==="";)i=i.nextSibling;if(i){if(i&&i.nodeType!==3&&i.classList.contains("vditor-ir__node")&&!i.getAttribute("data-block"))return i}else{var o=(0,A.fb)(a,"vditor-ir__marker");if(o&&!o.nextSibling){var l=a.parentElement.parentElement.nextSibling;if(l&&l.nodeType!==3&&l.classList.contains("vditor-ir__node"))return l}return!1}return!1},Ca=function(r){var a=r.startContainer,i=a.previousSibling;return a.nodeType===3&&r.startOffset===0&&i&&i.nodeType!==3&&i.classList.contains("vditor-ir__node")&&!i.getAttribute("data-block")?i:!1},Bt=function(r,a){a.ir.element.querySelectorAll(".vditor-ir__node--expand").forEach(function(w){w.classList.remove("vditor-ir__node--expand")});var i=(0,A.JQ)(r.startContainer,"vditor-ir__node"),o=!r.collapsed&&(0,A.JQ)(r.endContainer,"vditor-ir__node");if(!(!r.collapsed&&(!i||i!==o))){i&&(i.classList.add("vditor-ir__node--expand"),i.classList.remove("vditor-ir__node--hidden"),(0,W.Hc)(r));var l=fu(r);if(l){l.classList.add("vditor-ir__node--expand"),l.classList.remove("vditor-ir__node--hidden");return}var p=Ca(r);if(p){p.classList.add("vditor-ir__node--expand"),p.classList.remove("vditor-ir__node--hidden");return}}},ir=function(r,a){if(r.ir.composingLock=a.isComposing,a.isComposing)return!1;a.key.indexOf("Arrow")===-1&&a.key!=="Meta"&&a.key!=="Control"&&a.key!=="Alt"&&a.key!=="Shift"&&a.key!=="CapsLock"&&a.key!=="Escape"&&!/^F\d{1,2}$/.test(a.key)&&r.undo.recordFirstPosition(r,a);var i=(0,W.zh)(r),o=i.startContainer;if(!bi(a,r,o)||(fs(i,r,a),Ga(i),a.key!=="Enter"&&a.key!=="Tab"&&a.key!=="Backspace"&&a.key.indexOf("Arrow")===-1&&!(0,v.yl)(a)&&a.key!=="Escape"&&a.key!=="Delete"))return!1;var l=(0,A.a1)(o,"data-newline","1");if(!(0,v.yl)(a)&&!a.altKey&&!a.shiftKey&&a.key==="Enter"&&l&&i.startOffset<l.textContent.length){var p=l.previousElementSibling;p&&(i.insertNode(document.createTextNode(p.textContent)),i.collapse(!1));var w=l.nextSibling;w&&(i.insertNode(document.createTextNode(w.textContent)),i.collapse(!0))}var z=(0,A.lG)(o,"P");if(Ei(a,r,z,i)||wr(i,r,z,a)||Ua(r,i,a,z))return!0;var q=(0,A.fb)(o,"vditor-ir__marker--pre");if(q&&q.tagName==="PRE"){var D=q.firstChild;if(xi(r,a,q,i)||(D.getAttribute("data-type")==="math-block"||D.getAttribute("data-type")==="html-block")&&br(r,a,i,D,q.parentElement)||za(r,a,i,D,q.parentElement))return!0}var V=(0,A.a1)(o,"data-type","code-block-info");if(V){if(a.key==="Enter"||a.key==="Tab")return i.selectNodeContents(V.nextElementSibling.firstChild),i.collapse(!0),a.preventDefault(),L(r,["hint"]),!0;if(a.key==="Backspace"){var Q=(0,W.im)(V,r.ir.element).start;Q===1&&i.setStart(o,0),Q===2&&(r.hint.recentLanguage="")}if(br(r,a,i,V,V.parentElement))return L(r,["hint"]),!0}var ce=(0,A.lG)(o,"TD")||(0,A.lG)(o,"TH");if(a.key.indexOf("Arrow")>-1&&ce){var ye=Al(ce);if(ye&&br(r,a,i,ce,ye))return!0;var fe=Cl(ce);if(fe&&za(r,a,i,ce,fe))return!0}if(Kn(r,a,i)||ms(r,i,a)||ds(r,i,a))return!0;var be=(0,G.W)(o);if(be){if(bt("⌘=",a)){var we=be.querySelector(".vditor-ir__marker--heading");return we&&we.textContent.trim().length>1&&Er(r,we.textContent.substr(1)),a.preventDefault(),!0}if(bt("⌘-",a)){var we=be.querySelector(".vditor-ir__marker--heading");return we&&we.textContent.trim().length<6&&Er(r,we.textContent.trim()+"# "),a.preventDefault(),!0}}var Te=(0,A.F9)(o);if(a.key==="Backspace"&&!(0,v.yl)(a)&&!a.shiftKey&&!a.altKey&&i.toString()===""){if(qa(r,i,a,z))return!0;if(Te&&Te.previousElementSibling&&Te.tagName!=="UL"&&Te.tagName!=="OL"&&(Te.previousElementSibling.getAttribute("data-type")==="code-block"||Te.previousElementSibling.getAttribute("data-type")==="math-block")){var Ce=(0,W.im)(Te,r.ir.element,i).start;if(Ce===0||Ce===1&&Te.innerText.startsWith(b.g.ZWSP))return i.selectNodeContents(Te.previousElementSibling.querySelector(".vditor-ir__marker--pre code")),i.collapse(!1),Bt(i,r),Te.textContent.trim().replace(b.g.ZWSP,"")===""&&(Te.remove(),Mn(r)),a.preventDefault(),!0}if(be){var je=be.firstElementChild.textContent.length;(0,W.im)(be,r.ir.element).start===je&&je!==0&&(i.setStart(be.firstElementChild.firstChild,je-1),i.collapse(!0),(0,W.Hc)(i))}}return(a.key==="ArrowUp"||a.key==="ArrowDown")&&Te&&(Te.querySelectorAll(".vditor-ir__node").forEach(function(ke){ke.contains(o)||ke.classList.add("vditor-ir__node--hidden")}),ys(a,Te,i))?!0:(vi(i,a.key),Te&&tt(Te,r,a,i)?(a.preventDefault(),!0):!1)},un=y(190),hu=function(r,a){if(r.sv.composingLock=a.isComposing,a.isComposing||(a.key.indexOf("Arrow")===-1&&a.key!=="Meta"&&a.key!=="Control"&&a.key!=="Alt"&&a.key!=="Shift"&&a.key!=="CapsLock"&&a.key!=="Escape"&&!/^F\d{1,2}$/.test(a.key)&&r.undo.recordFirstPosition(r,a),a.key!=="Tab"||(0,v.yl)(a)||a.altKey))return!1;var i=r.sv.element,o=i.selectionStart,l=i.selectionEnd;if(a.shiftKey){var p=i.value.lastIndexOf(`
`,o-1)+1,w=i.value.substring(p,o).match(/^(\t| {1,4})/);w&&(i.setRangeText("",p,p+w[0].length,"end"),i.setSelectionRange(o-w[0].length,l-w[0].length))}else i.setRangeText(r.options.tab,o,l,"end");return ge(r),a.preventDefault(),!0},ls=y(538),yl=function(r){r.options.theme==="dark"?r.element.classList.add("vditor--dark"):r.element.classList.remove("vditor--dark")},hi=function(r){r.element.innerHTML="",r.element.classList.add("vditor"),r.options.rtl&&r.element.setAttribute("dir","rtl"),yl(r),(0,ls.Z)(r.options.preview.theme.current,r.options.preview.theme.path),typeof r.options.height=="number"?r.element.style.height=r.options.height+"px":r.element.style.height=r.options.height,typeof r.options.minHeight=="number"&&(r.element.style.minHeight=r.options.minHeight+"px"),typeof r.options.width=="number"?r.element.style.width=r.options.width+"px":r.element.style.width=r.options.width,r.element.appendChild(r.toolbar.element);var a=document.createElement("div");if(a.className="vditor-content",r.options.outline.position==="left"&&a.appendChild(r.outline.element),a.appendChild(r.wysiwyg.element.parentElement),a.appendChild(r.sv.element),a.appendChild(r.ir.element.parentElement),a.appendChild(r.preview.element),r.toolbar.elements.devtools&&a.appendChild(r.devtools.element),r.options.outline.position==="right"&&(r.outline.element.classList.add("vditor-outline--right"),a.appendChild(r.outline.element)),r.upload&&a.appendChild(r.upload.element),r.options.resize.enable&&a.appendChild(r.resize.element),a.appendChild(r.hint.element),a.appendChild(r.tip.element),r.element.appendChild(a),a.addEventListener("click",function(){L(r,["subToolbar"])}),r.toolbar.elements.export&&r.element.insertAdjacentHTML("beforeend",'<iframe id="vditorExportIframe" style="width: 100%;height: 0;border: 0"></iframe>'),mr(r,r.options.mode,Ma(r)),document.execCommand("DefaultParagraphSeparator",!1,"p"),navigator.userAgent.indexOf("iPhone")>-1&&typeof window.visualViewport<"u"){var i=!1,o=function(l){i||(i=!0,requestAnimationFrame(function(){i=!1;var p=r.toolbar.element;p.style.transform="none",p.getBoundingClientRect().top<0&&(p.style.transform="translate(0, ".concat(-p.getBoundingClientRect().top,"px)"))}))};window.visualViewport.addEventListener("scroll",o),window.visualViewport.addEventListener("resize",o)}},vn=function(r){var a=window.innerWidth<=b.g.MOBILE_WIDTH?10:35;if(r.wysiwyg.element.parentElement.style.display!=="none"){var i=(r.wysiwyg.element.parentElement.clientWidth-r.options.preview.maxWidth)/2;r.wysiwyg.element.style.padding="10px ".concat(Math.max(a,i),"px")}if(r.ir.element.parentElement.style.display!=="none"){var i=(r.ir.element.parentElement.clientWidth-r.options.preview.maxWidth)/2;r.ir.element.style.padding="10px ".concat(Math.max(a,i),"px")}r.preview.element.style.display!=="block"?r.toolbar.element.style.paddingLeft=Math.max(5,parseInt(r[r.currentMode].element.style.paddingLeft||"0",10)+(r.options.outline.position==="left"?r.outline.element.offsetWidth:0))+"px":r.toolbar.element.style.paddingLeft=5+(r.options.outline.position==="left"?r.outline.element.offsetWidth:0)+"px"},dr=function(r){if(r.options.typewriterMode){var a=window.innerHeight;typeof r.options.height=="number"?(a=r.options.height,typeof r.options.minHeight=="number"&&(a=Math.max(a,r.options.minHeight)),a=Math.min(window.innerHeight,a)):a=r.element.clientHeight,r.element.classList.contains("vditor--fullscreen")&&(a=window.innerHeight);var i=(a-r.toolbar.element.offsetHeight)/2+"px";r.currentMode==="sv"?r.sv.element.style.paddingBottom=i:r[r.currentMode].element.style.setProperty("--editor-bottom",i)}},sr;function _a(){window.removeEventListener("resize",sr)}var Ma=function(r){dr(r),_a(),window.addEventListener("resize",sr=function(){vn(r),dr(r)});var a=(0,v.pK)()&&localStorage.getItem(r.options.cache.id);return(!r.options.cache.enable||!a)&&(r.options.value?a=r.options.value:r.originalInnerHTML?a=r.lute.HTML2Md(r.originalInnerHTML):r.options.cache.enable||(a="")),a||""},La=function(r){clearTimeout(r.ir.hlToolbarTimeoutId),r.ir.hlToolbarTimeoutId=window.setTimeout(function(){if(r.ir.element.getAttribute("contenteditable")!=="false"&&(0,W.Gb)(r.ir.element)){M(r.toolbar.elements,b.g.EDIT_TOOLBARS),k(r.toolbar.elements,b.g.EDIT_TOOLBARS);var a=(0,W.zh)(r),i=a.startContainer;a.startContainer.nodeType===3&&(i=a.startContainer.parentElement),i.classList.contains("vditor-reset")&&(i=i.childNodes[a.startOffset]);var o=r.currentMode==="sv"?(0,A.a1)(i,"data-type","heading"):(0,G.W)(i);o&&_(r.toolbar.elements,["headings"]);var l=r.currentMode==="sv"?(0,A.a1)(i,"data-type","blockquote"):(0,A.lG)(i,"BLOCKQUOTE");l&&_(r.toolbar.elements,["quote"]);var p=(0,A.a1)(i,"data-type","strong");p&&_(r.toolbar.elements,["bold"]);var w=(0,A.a1)(i,"data-type","em");w&&_(r.toolbar.elements,["italic"]);var z=(0,A.a1)(i,"data-type","s");z&&_(r.toolbar.elements,["strike"]);var q=(0,A.a1)(i,"data-type","a");q&&_(r.toolbar.elements,["link"]);var D=(0,A.lG)(i,"LI");D?(D.classList.contains("vditor-task")?_(r.toolbar.elements,["check"]):D.parentElement.tagName==="OL"?_(r.toolbar.elements,["ordered-list"]):D.parentElement.tagName==="UL"&&_(r.toolbar.elements,["list"]),k(r.toolbar.elements,["outdent","indent"])):R(r.toolbar.elements,["outdent","indent"]);var V=(0,A.a1)(i,"data-type","code-block");V&&(R(r.toolbar.elements,["headings","bold","italic","strike","line","quote","list","ordered-list","check","code","inline-code","upload","link","table","record"]),_(r.toolbar.elements,["code"]));var Q=(0,A.a1)(i,"data-type","code");Q&&(R(r.toolbar.elements,["headings","bold","italic","strike","line","quote","list","ordered-list","check","code","upload","link","table","record"]),_(r.toolbar.elements,["inline-code"]));var ce=(0,A.a1)(i,"data-type","table");ce&&R(r.toolbar.elements,["headings","list","ordered-list","check","line","quote","code","table"])}},200)},pi=function(r,a){var i=r.ownerDocument.createElement(a);return i.setAttribute("data-block","0"),i},di=function(r,a){for(var i=pi(r,a);r.firstChild;)i.appendChild(r.firstChild);return r.replaceWith(i),i},Yr=function(r){if(r.nodeType!==1)return!1;var a=r;return a.getAttribute("data-block")==="0"||a.tagName==="INPUT"},pu=function(r,a){for(var i,o,l=a;l.parentNode&&!l.parentNode.isSameNode(r);)l=l.parentNode;if(!(!((i=l.parentNode)===null||i===void 0)&&i.isSameNode(r)))return[];for(var p=l,w=l;p.previousSibling&&!Yr(p.previousSibling);)p=p.previousSibling;for(;w.nextSibling&&!Yr(w.nextSibling);)w=w.nextSibling;if(p.previousSibling instanceof HTMLInputElement&&p.nodeType===3){var z=(o=p.textContent.match(/^\s+/))===null||o===void 0?void 0:o[0];z&&(p.textContent=p.textContent.substring(z.length),r.insertBefore(r.ownerDocument.createTextNode(z),p))}for(var q=[],D=p;D&&(q.push(D),!D.isSameNode(w));)D=D.nextSibling;return q},bl=function(r,a,i){var o=pu(r,a);if(o.length===0)return!1;var l=pi(r,i);return r.insertBefore(l,o[0]),o.forEach(function(p){l.appendChild(p)}),l.innerHTML.trim()==="<wbr>"&&l.appendChild(r.ownerDocument.createElement("br")),!0},vl=function(r){for(var a=r.ownerDocument.createDocumentFragment();r.firstChild;)a.appendChild(r.firstChild);r.replaceWith(a)},ja=function(r,a){var i=(0,W.zh)(r),o=(0,A.F9)(i.startContainer);if(o||(o=i.startContainer.childNodes[i.startOffset]),!o&&r.wysiwyg.element.children.length===0&&(o=r.wysiwyg.element),o&&!o.classList.contains("vditor-wysiwyg__block")){var l=document.createElement("wbr");i.insertNode(l),o.innerHTML.trim()==="<wbr>"&&(o.innerHTML="<wbr><br>");var p=(0,A.lG)(l,"LI");if(p&&o.isSameNode(p.parentElement)){if(!bl(p,l,a)){l.remove();return}}else if(o.tagName==="BLOCKQUOTE"||o.classList.contains("vditor-reset")){for(var w=pi(o,a);o.firstChild;)w.appendChild(o.firstChild);o.appendChild(w)}else di(o,a);(0,W.ib)(r.wysiwyg.element,i),Le(r)}},Oa=function(r){var a,i,o=getSelection().getRangeAt(0),l=(0,A.F9)(o.startContainer);l||(l=o.startContainer.childNodes[o.startOffset]),l&&(o.insertNode(document.createElement("wbr")),((a=l.parentElement)===null||a===void 0?void 0:a.tagName)==="LI"&&((i=l.parentElement.parentElement)===null||i===void 0?void 0:i.getAttribute("data-tight"))==="true"?vl(l):di(l,"p"),(0,W.ib)(r.wysiwyg.element,o),Le(r)),r.wysiwyg.popover.style.display="none"},gr=function(r,a,i){i===void 0&&(i=!0);var o=r.previousElementSibling,l=o.ownerDocument.createRange();o.tagName==="CODE"?(o.style.display="inline-block",i?l.setStart(o.firstChild,1):l.selectNodeContents(o)):(o.style.display="block",o.firstChild.firstChild||o.firstChild.appendChild(document.createTextNode("")),l.selectNodeContents(o.firstChild)),i?l.collapse(!0):l.collapse(!1),(0,W.Hc)(l),!r.firstElementChild.classList.contains("language-mindmap")&&Kt(a)},wl=function(r,a,i){if(navigator.userAgent.indexOf("Android")===-1||i.ctrlKey||i.metaKey||i.altKey)return!1;var o=(0,A.lG)(a.startContainer,"P"),l=a.startContainer.nodeType===3?a.startContainer.parentElement:a.startContainer;if(!o||!o.isSameNode(l)||!o.parentElement.isSameNode(r.wysiwyg.element))return!1;var p,w;if(i.key==="ArrowLeft")p="backward",w="character";else if(i.key==="ArrowRight")p="forward",w="character";else if(i.key==="ArrowUp")p="backward",w="line";else if(i.key==="ArrowDown")p="forward",w="line";else if(i.key==="End")p="forward",w="documentboundary";else return!1;var z=window.getSelection();return typeof z.modify!="function"?!1:(z.modify(i.shiftKey?"extend":"move",p,w),i.preventDefault(),!0)},Sl=function(r,a){if(r.wysiwyg.composingLock=a.isComposing,a.isComposing)return!1;a.key.indexOf("Arrow")===-1&&a.key!=="Meta"&&a.key!=="Control"&&a.key!=="Alt"&&a.key!=="Shift"&&a.key!=="CapsLock"&&a.key!=="Escape"&&!/^F\d{1,2}$/.test(a.key)&&r.undo.recordFirstPosition(r,a);var i=(0,W.zh)(r),o=i.startContainer;if(wl(r,i,a))return!0;if(!bi(a,r,o)||(fs(i,r,a),Ga(i),a.key!=="Enter"&&a.key!=="Tab"&&a.key!=="Backspace"&&a.key.indexOf("Arrow")===-1&&!(0,v.yl)(a)&&a.key!=="Escape"&&a.key!=="Delete"))return!1;var l=(0,A.F9)(o),p=(0,A.lG)(o,"P");if(Ei(a,r,p,i)||wr(i,r,p,a)||Kn(r,a,i))return!0;var w=(0,A.fb)(o,"vditor-wysiwyg__block");if(w){if(a.key==="Escape"&&w.children.length===2)return r.wysiwyg.popover.style.display="none",w.firstElementChild.style.display="none",r.wysiwyg.element.blur(),a.preventDefault(),!0;if(!(0,v.yl)(a)&&!a.shiftKey&&a.altKey&&a.key==="Enter"&&w.getAttribute("data-type")==="code-block"){var z=r.wysiwyg.popover.querySelector(".vditor-input");return z.focus(),z.select(),a.preventDefault(),!0}if(w.getAttribute("data-block")==="0"&&(xi(r,a,w.firstElementChild,i)||za(r,a,i,w.firstElementChild,w)||w.getAttribute("data-type")!=="yaml-front-matter"&&br(r,a,i,w.firstElementChild,w)))return!0}if(Ua(r,i,a,p))return!0;var q=(0,A.E2)(o,"BLOCKQUOTE");if(q&&!a.shiftKey&&a.altKey&&a.key==="Enter"){(0,v.yl)(a)?i.setStartBefore(q):i.setStartAfter(q),(0,W.Hc)(i);var D=document.createElement("p");return D.setAttribute("data-block","0"),D.innerHTML=`
`,i.insertNode(D),i.collapse(!0),(0,W.Hc)(i),ht(r),Kt(r),a.preventDefault(),!0}var V=(0,G.W)(o);if(V){if(V.tagName==="H6"&&o.textContent.length===i.startOffset&&!(0,v.yl)(a)&&!a.shiftKey&&!a.altKey&&a.key==="Enter"){var Q=document.createElement("p");return Q.textContent=`
`,Q.setAttribute("data-block","0"),o.parentElement.insertAdjacentElement("afterend",Q),i.setStart(Q,0),(0,W.Hc)(i),ht(r),Kt(r),a.preventDefault(),!0}if(bt("⌘=",a)){var ce=parseInt(V.tagName.substr(1),10)-1;return ce>0&&(ja(r,"h".concat(ce)),ht(r)),a.preventDefault(),!0}if(bt("⌘-",a)){var ce=parseInt(V.tagName.substr(1),10)+1;return ce<7&&(ja(r,"h".concat(ce)),ht(r)),a.preventDefault(),!0}a.key==="Backspace"&&!(0,v.yl)(a)&&!a.shiftKey&&!a.altKey&&V.textContent.length===1&&Oa(r)}if(ms(r,i,a))return!0;if(a.altKey&&a.key==="Enter"&&!(0,v.yl)(a)&&!a.shiftKey){var ye=(0,A.lG)(o,"A"),fe=(0,A.a1)(o,"data-type","link-ref"),be=(0,A.a1)(o,"data-type","footnotes-ref");if(ye||fe||be||V&&V.tagName.length===2){var we=r.wysiwyg.popover.querySelector("input");we.focus(),we.select()}}if(Lt(r,a))return!0;if(bt("⇧⌘U",a)){var Te=r.wysiwyg.popover.querySelector('[data-type="up"]');if(Te)return Te.click(),a.preventDefault(),!0}if(bt("⇧⌘D",a)){var Te=r.wysiwyg.popover.querySelector('[data-type="down"]');if(Te)return Te.click(),a.preventDefault(),!0}if(ds(r,i,a))return!0;if(!(0,v.yl)(a)&&a.shiftKey&&!a.altKey&&a.key==="Enter"&&o.parentElement.tagName!=="LI"&&o.parentElement.tagName!=="P")return["STRONG","STRIKE","S","I","EM","B"].includes(o.parentElement.tagName)?i.insertNode(document.createTextNode(`
`+b.g.ZWSP)):i.insertNode(document.createTextNode(`
`)),i.collapse(!1),(0,W.Hc)(i),ht(r),Kt(r),a.preventDefault(),!0;if(a.key==="Backspace"&&!(0,v.yl)(a)&&!a.shiftKey&&!a.altKey&&i.toString()===""){if(qa(r,i,a,p))return!0;if(l){if(l.previousElementSibling&&l.previousElementSibling.classList.contains("vditor-wysiwyg__block")&&l.previousElementSibling.getAttribute("data-block")==="0"&&l.tagName!=="UL"&&l.tagName!=="OL"){var Ce=(0,W.im)(l,r.wysiwyg.element,i).start;if(Ce===0&&i.startOffset===0||Ce===1&&l.innerText.startsWith(b.g.ZWSP))return gr(l.previousElementSibling.lastElementChild,r,!1),l.innerHTML.trim().replace(b.g.ZWSP,"")===""&&(l.remove(),ht(r)),a.preventDefault(),!0}var je=i.startOffset;if(i.toString()===""&&o.nodeType===3&&o.textContent.charAt(je-2)===`
`&&o.textContent.charAt(je-1)!==b.g.ZWSP&&["STRONG","STRIKE","S","I","EM","B"].includes(o.parentElement.tagName))return o.textContent=o.textContent.substring(0,je-1)+b.g.ZWSP,i.setStart(o,je),i.collapse(!0),ht(r),a.preventDefault(),!0;o.textContent===b.g.ZWSP&&i.startOffset===1&&!o.previousSibling&&hn(i)&&(o.textContent=""),l.querySelectorAll("span.vditor-wysiwyg__block[data-type='math-inline']").forEach(function(Re){Re.firstElementChild.style.display="inline",Re.lastElementChild.style.display="none"}),l.querySelectorAll("span.vditor-wysiwyg__block[data-type='html-entity']").forEach(function(Re){Re.firstElementChild.style.display="inline",Re.lastElementChild.style.display="none"})}}if((0,v.vU)()&&i.startOffset===1&&o.textContent.indexOf(b.g.ZWSP)>-1&&o.previousSibling&&o.previousSibling.nodeType!==3&&o.previousSibling.tagName==="CODE"&&(a.key==="Backspace"||a.key==="ArrowLeft"))return i.selectNodeContents(o.previousSibling),i.collapse(!1),a.preventDefault(),!0;if(ys(a,l,i))return a.preventDefault(),!0;if(vi(i,a.key),a.key==="ArrowDown"){var ke=o.nextSibling;ke&&ke.nodeType!==3&&ke.getAttribute("data-type")==="math-inline"&&i.setStartAfter(ke)}return l&&tt(l,r,a,i)?(a.preventDefault(),!0):!1},Lt=function(r,a){if(bt("⇧⌘X",a)){var i=r.wysiwyg.popover.querySelector('[data-type="remove"]');return i&&i.click(),a.preventDefault(),!0}},Et=function(r){clearTimeout(r.wysiwyg.hlToolbarTimeoutId),r.wysiwyg.hlToolbarTimeoutId=window.setTimeout(function(){if(r.wysiwyg.element.getAttribute("contenteditable")!=="false"&&(0,W.Gb)(r.wysiwyg.element)){M(r.toolbar.elements,b.g.EDIT_TOOLBARS),k(r.toolbar.elements,b.g.EDIT_TOOLBARS);var a=getSelection().getRangeAt(0),i=a.startContainer;a.startContainer.nodeType===3?i=a.startContainer.parentElement:i=i.childNodes[a.startOffset>=i.childNodes.length?i.childNodes.length-1:a.startOffset];var o=(0,A.a1)(i,"data-type","footnotes-block");if(o){r.wysiwyg.popover.innerHTML="",pn(o,r),Zt(r,"footnotes-block"),It(r,o);return}var l=(0,A.lG)(i,"LI");l?(l.classList.contains("vditor-task")?_(r.toolbar.elements,["check"]):l.parentElement.tagName==="OL"?_(r.toolbar.elements,["ordered-list"]):l.parentElement.tagName==="UL"&&_(r.toolbar.elements,["list"]),k(r.toolbar.elements,["outdent","indent"])):R(r.toolbar.elements,["outdent","indent"]),(0,A.lG)(i,"BLOCKQUOTE")&&_(r.toolbar.elements,["quote"]),((0,A.lG)(i,"B")||(0,A.lG)(i,"STRONG"))&&_(r.toolbar.elements,["bold"]),((0,A.lG)(i,"I")||(0,A.lG)(i,"EM"))&&_(r.toolbar.elements,["italic"]),((0,A.lG)(i,"STRIKE")||(0,A.lG)(i,"S"))&&_(r.toolbar.elements,["strike"]),r.wysiwyg.element.querySelectorAll(".vditor-comment--focus").forEach(function(Se){Se.classList.remove("vditor-comment--focus")});var p=(0,A.fb)(i,"vditor-comment");if(p){var w=p.getAttribute("data-cmtids").split(" ");if(w.length>1&&p.nextSibling.isSameNode(p.nextElementSibling)){var z=p.nextElementSibling.getAttribute("data-cmtids").split(" ");w.find(function(Se){if(z.includes(Se))return w=[Se],!0})}r.wysiwyg.element.querySelectorAll(".vditor-comment").forEach(function(Se){Se.getAttribute("data-cmtids").indexOf(w[0])>-1&&Se.classList.add("vditor-comment--focus")})}var q=(0,A.lG)(i,"A");q&&_(r.toolbar.elements,["link"]);var D=(0,A.lG)(i,"TABLE"),V=(0,G.W)(i);(0,A.lG)(i,"CODE")?(0,A.lG)(i,"PRE")?(R(r.toolbar.elements,["headings","bold","italic","strike","line","quote","list","ordered-list","check","code","inline-code","upload","link","table","record"]),_(r.toolbar.elements,["code"])):(R(r.toolbar.elements,["headings","bold","italic","strike","line","quote","list","ordered-list","check","code","upload","link","table","record"]),_(r.toolbar.elements,["inline-code"])):V?(R(r.toolbar.elements,["bold"]),_(r.toolbar.elements,["headings"])):D&&R(r.toolbar.elements,["table"]);var Q=(0,A.fb)(i,"vditor-toc");if(Q){r.wysiwyg.popover.innerHTML="",pn(Q,r),Zt(r,"vditor-toc"),It(r,Q);return}var ce=(0,G.S)(i,"BLOCKQUOTE");if(ce&&(r.wysiwyg.popover.innerHTML="",Ir(a,ce,r),Zr(a,ce,r),pn(ce,r),Zt(r,"blockquote"),It(r,ce)),l&&(r.wysiwyg.popover.innerHTML="",Ir(a,l,r),Zr(a,l,r),pn(l,r),Zt(r,"li"),It(r,l)),D){r.options.lang,r.options,r.wysiwyg.popover.innerHTML="";var ye=function(){var Se=D.rows.length,Ue=D.rows[0].cells.length,Pn=parseInt(rt.value,10)||Se,Gn=parseInt($t.value,10)||Ue;if(!(Pn===Se&&Ue===Gn)){if(Ue!==Gn)for(var Cr=Gn-Ue,jn=0;jn<D.rows.length;jn++)if(Cr>0)for(var Ut=0;Ut<Cr;Ut++)jn===0?D.rows[jn].lastElementChild.insertAdjacentHTML("afterend","<th> </th>"):D.rows[jn].lastElementChild.insertAdjacentHTML("afterend","<td> </td>");else for(var ut=Ue-1;ut>=Gn;ut--)D.rows[jn].cells[ut].remove();if(Se!==Pn){var Qe=Pn-Se;if(Qe>0){for(var Vn="<tr>",Pt=0;Pt<Gn;Pt++)Vn+="<td> </td>";for(var _i=0;_i<Qe;_i++)D.querySelector("tbody")?D.querySelector("tbody").insertAdjacentHTML("beforeend",Vn):D.querySelector("thead").insertAdjacentHTML("afterend",Vn+"</tr>")}else for(var Pt=Se-1;Pt>=Pn;Pt--)D.rows[Pt].remove(),D.rows.length===1&&D.querySelector("tbody").remove()}typeof r.options.input=="function"&&r.options.input(O(r))}},fe=function(Se){Si(D,Se),Se==="right"?(Ce.classList.remove("vditor-icon--current"),je.classList.remove("vditor-icon--current"),ke.classList.add("vditor-icon--current")):Se==="center"?(Ce.classList.remove("vditor-icon--current"),ke.classList.remove("vditor-icon--current"),je.classList.add("vditor-icon--current")):(je.classList.remove("vditor-icon--current"),ke.classList.remove("vditor-icon--current"),Ce.classList.add("vditor-icon--current")),(0,W.Hc)(a),ht(r)},be=(0,A.lG)(i,"TD"),we=(0,A.lG)(i,"TH"),Te="left";be?Te=be.getAttribute("align")||"left":we&&(Te=we.getAttribute("align")||"center");var Ce=document.createElement("button");Ce.setAttribute("type","button"),Ce.setAttribute("aria-label",window.VditorI18n.alignLeft+"<"+(0,v.ns)("⇧⌘L")+">"),Ce.setAttribute("data-type","left"),Ce.innerHTML='<svg><use xlink:href="#vditor-icon-align-left"></use></svg>',Ce.className="vditor-icon vditor-tooltipped vditor-tooltipped__n"+(Te==="left"?" vditor-icon--current":""),Ce.onclick=function(){fe("left")};var je=document.createElement("button");je.setAttribute("type","button"),je.setAttribute("aria-label",window.VditorI18n.alignCenter+"<"+(0,v.ns)("⇧⌘C")+">"),je.setAttribute("data-type","center"),je.innerHTML='<svg><use xlink:href="#vditor-icon-align-center"></use></svg>',je.className="vditor-icon vditor-tooltipped vditor-tooltipped__n"+(Te==="center"?" vditor-icon--current":""),je.onclick=function(){fe("center")};var ke=document.createElement("button");ke.setAttribute("type","button"),ke.setAttribute("aria-label",window.VditorI18n.alignRight+"<"+(0,v.ns)("⇧⌘R")+">"),ke.setAttribute("data-type","right"),ke.innerHTML='<svg><use xlink:href="#vditor-icon-align-right"></use></svg>',ke.className="vditor-icon vditor-tooltipped vditor-tooltipped__n"+(Te==="right"?" vditor-icon--current":""),ke.onclick=function(){fe("right")};var Re=document.createElement("button");Re.setAttribute("type","button"),Re.setAttribute("aria-label",window.VditorI18n.insertRowBelow+"<"+(0,v.ns)("⌘=")+">"),Re.setAttribute("data-type","insertRow"),Re.innerHTML='<svg><use xlink:href="#vditor-icon-insert-row"></use></svg>',Re.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",Re.onclick=function(){var Se=getSelection().getRangeAt(0).startContainer,Ue=(0,A.lG)(Se,"TD")||(0,A.lG)(Se,"TH");Ue&&gs(r,a,Ue)};var Pe=document.createElement("button");Pe.setAttribute("type","button"),Pe.setAttribute("aria-label",window.VditorI18n.insertRowAbove+"<"+(0,v.ns)("⇧⌘F")+">"),Pe.setAttribute("data-type","insertRow"),Pe.innerHTML='<svg><use xlink:href="#vditor-icon-insert-rowb"></use></svg>',Pe.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",Pe.onclick=function(){var Se=getSelection().getRangeAt(0).startContainer,Ue=(0,A.lG)(Se,"TD")||(0,A.lG)(Se,"TH");Ue&&Qr(r,a,Ue)};var nt=document.createElement("button");nt.setAttribute("type","button"),nt.setAttribute("aria-label",window.VditorI18n.insertColumnRight+"<"+(0,v.ns)("⇧⌘=")+">"),nt.setAttribute("data-type","insertColumn"),nt.innerHTML='<svg><use xlink:href="#vditor-icon-insert-column"></use></svg>',nt.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",nt.onclick=function(){var Se=getSelection().getRangeAt(0).startContainer,Ue=(0,A.lG)(Se,"TD")||(0,A.lG)(Se,"TH");Ue&&wn(r,D,Ue)};var Jt=document.createElement("button");Jt.setAttribute("type","button"),Jt.setAttribute("aria-label",window.VditorI18n.insertColumnLeft+"<"+(0,v.ns)("⇧⌘G")+">"),Jt.setAttribute("data-type","insertColumn"),Jt.innerHTML='<svg><use xlink:href="#vditor-icon-insert-columnb"></use></svg>',Jt.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",Jt.onclick=function(){var Se=getSelection().getRangeAt(0).startContainer,Ue=(0,A.lG)(Se,"TD")||(0,A.lG)(Se,"TH");Ue&&wn(r,D,Ue,"beforebegin")};var kt=document.createElement("button");kt.setAttribute("type","button"),kt.setAttribute("aria-label",window.VditorI18n["delete-row"]+"<"+(0,v.ns)("⌘-")+">"),kt.setAttribute("data-type","deleteRow"),kt.innerHTML='<svg><use xlink:href="#vditor-icon-delete-row"></use></svg>',kt.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",kt.onclick=function(){var Se=getSelection().getRangeAt(0).startContainer,Ue=(0,A.lG)(Se,"TD")||(0,A.lG)(Se,"TH");Ue&&ki(r,a,Ue)};var pt=document.createElement("button");pt.setAttribute("type","button"),pt.setAttribute("aria-label",window.VditorI18n["delete-column"]+"<"+(0,v.ns)("⇧⌘-")+">"),pt.setAttribute("data-type","deleteColumn"),pt.innerHTML='<svg><use xlink:href="#vditor-icon-delete-column"></use></svg>',pt.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",pt.onclick=function(){var Se=getSelection().getRangeAt(0).startContainer,Ue=(0,A.lG)(Se,"TD")||(0,A.lG)(Se,"TH");Ue&&Fr(r,a,D,Ue)};var Ge=document.createElement("span");Ge.setAttribute("aria-label",window.VditorI18n.row),Ge.className="vditor-tooltipped vditor-tooltipped__n";var rt=document.createElement("input");Ge.appendChild(rt),rt.type="number",rt.min="1",rt.className="vditor-input",rt.style.width="42px",rt.style.textAlign="center",rt.setAttribute("placeholder",window.VditorI18n.row),rt.value=D.rows.length.toString(),rt.oninput=function(){ye()},rt.onkeydown=function(Se){if(!Se.isComposing){if(Se.key==="Tab"){$t.focus(),$t.select(),Se.preventDefault();return}Lt(r,Se)||rn(Se,a)}};var Xn=document.createElement("span");Xn.setAttribute("aria-label",window.VditorI18n.column),Xn.className="vditor-tooltipped vditor-tooltipped__n";var $t=document.createElement("input");Xn.appendChild($t),$t.type="number",$t.min="1",$t.className="vditor-input",$t.style.width="42px",$t.style.textAlign="center",$t.setAttribute("placeholder",window.VditorI18n.column),$t.value=D.rows[0].cells.length.toString(),$t.oninput=function(){ye()},$t.onkeydown=function(Se){if(!Se.isComposing){if(Se.key==="Tab"){rt.focus(),rt.select(),Se.preventDefault();return}Lt(r,Se)||rn(Se,a)}},Ir(a,D,r),Zr(a,D,r),pn(D,r),r.wysiwyg.popover.insertAdjacentElement("beforeend",Ce),r.wysiwyg.popover.insertAdjacentElement("beforeend",je),r.wysiwyg.popover.insertAdjacentElement("beforeend",ke),r.wysiwyg.popover.insertAdjacentElement("beforeend",Pe),r.wysiwyg.popover.insertAdjacentElement("beforeend",Re),r.wysiwyg.popover.insertAdjacentElement("beforeend",Jt),r.wysiwyg.popover.insertAdjacentElement("beforeend",nt),r.wysiwyg.popover.insertAdjacentElement("beforeend",kt),r.wysiwyg.popover.insertAdjacentElement("beforeend",pt),r.wysiwyg.popover.insertAdjacentElement("beforeend",Ge),r.wysiwyg.popover.insertAdjacentHTML("beforeend"," x "),r.wysiwyg.popover.insertAdjacentElement("beforeend",Xn),Zt(r,"table"),It(r,D)}var xr=(0,A.a1)(i,"data-type","link-ref");xr&&gi(r,xr,a);var qn=(0,A.a1)(i,"data-type","footnotes-ref");if(qn){r.options.lang,r.options,r.wysiwyg.popover.innerHTML="";var Ge=document.createElement("span");Ge.setAttribute("aria-label",window.VditorI18n.footnoteRef+"<"+(0,v.ns)("⌥Enter")+">"),Ge.className="vditor-tooltipped vditor-tooltipped__n";var jt=document.createElement("input");Ge.appendChild(jt),jt.className="vditor-input",jt.setAttribute("placeholder",window.VditorI18n.footnoteRef+"<"+(0,v.ns)("⌥Enter")+">"),jt.style.width="120px",jt.value=qn.getAttribute("data-footnotes-label"),jt.oninput=function(){jt.value.trim()!==""&&qn.setAttribute("data-footnotes-label",jt.value),typeof r.options.input=="function"&&r.options.input(O(r))},jt.onkeydown=function(Ue){Ue.isComposing||Lt(r,Ue)||rn(Ue,a)},pn(qn,r),r.wysiwyg.popover.insertAdjacentElement("beforeend",Ge),Zt(r,"footnotes-ref"),It(r,qn)}var xt=(0,A.fb)(i,"vditor-wysiwyg__block"),Tr=xt?xt.getAttribute("data-type").indexOf("block")>-1:!1;if(r.wysiwyg.element.querySelectorAll(".vditor-wysiwyg__preview").forEach(function(Se){if(!xt||xt&&Tr&&!xt.contains(Se)){var Ue=Se.previousElementSibling;Ue.style.display="none"}}),xt&&Tr){if(r.wysiwyg.popover.innerHTML="",Ir(a,xt,r),Zr(a,xt,r),pn(xt,r),xt.getAttribute("data-type")==="code-block"){var Ar=document.createElement("span");Ar.setAttribute("aria-label",window.VditorI18n.language+"<"+(0,v.ns)("⌥Enter")+">"),Ar.className="vditor-tooltipped vditor-tooltipped__n";var an=document.createElement("input");Ar.appendChild(an);var en=xt.firstElementChild.firstElementChild;an.className="vditor-input",an.setAttribute("placeholder",window.VditorI18n.language+"<"+(0,v.ns)("⌥Enter")+">"),an.value=en.className.indexOf("language-")>-1?en.className.split("-")[1].split(" ")[0]:"",an.oninput=function(Se){an.value.trim()!==""?en.className="language-".concat(an.value):(en.className="",r.hint.recentLanguage=""),xt.lastElementChild.classList.contains("vditor-wysiwyg__preview")&&(xt.lastElementChild.innerHTML=xt.firstElementChild.innerHTML,me(xt.lastElementChild,r)),ht(r),Se.detail===1&&(a.setStart(en.firstChild,0),a.collapse(!0),(0,W.Hc)(a))},an.onkeydown=function(Se){if(!Se.isComposing&&!Lt(r,Se)){if(Se.key==="Escape"&&r.hint.element.style.display==="block"){r.hint.element.style.display="none",Se.preventDefault();return}r.hint.select(Se,r),rn(Se,a)}},an.onkeyup=function(Se){var Ue,Pn;if(!(Se.isComposing||Se.key==="Enter"||Se.key==="ArrowUp"||Se.key==="Escape"||Se.key==="ArrowDown")){var Gn=[],Cr=an.value.substring(0,an.selectionStart);(r.options.preview.hljs.langs||b.g.ALIAS_CODE_LANGUAGES.concat(((Pn=(Ue=window.hljs)===null||Ue===void 0?void 0:Ue.listLanguages())!==null&&Pn!==void 0?Pn:[]).sort())).forEach(function(jn){jn.indexOf(Cr.toLowerCase())>-1&&Gn.push({html:jn,value:jn})}),r.hint.genHTML(Gn,Cr,r),Se.preventDefault()}},r.wysiwyg.popover.insertAdjacentElement("beforeend",Ar),Zt(r,"code-block")}else Zt(r,"block");It(r,xt)}else xt=void 0;if(V){r.wysiwyg.popover.innerHTML="";var Ge=document.createElement("span");Ge.setAttribute("aria-label","ID<"+(0,v.ns)("⌥Enter")+">"),Ge.className="vditor-tooltipped vditor-tooltipped__n";var Nt=document.createElement("input");Ge.appendChild(Nt),Nt.className="vditor-input",Nt.setAttribute("placeholder","ID<"+(0,v.ns)("⌥Enter")+">"),Nt.style.width="120px",Nt.value=V.getAttribute("data-id")||"",Nt.oninput=function(){V.setAttribute("data-id",Nt.value),typeof r.options.input=="function"&&r.options.input(O(r))},Nt.onkeydown=function(Ue){Ue.isComposing||Lt(r,Ue)||rn(Ue,a)},Ir(a,V,r),Zr(a,V,r),pn(V,r),r.wysiwyg.popover.insertAdjacentElement("beforeend",Ge),Zt(r,"heading"),It(r,V)}if(q&&Ra(r,q,a),!ce&&!l&&!D&&!xt&&!q&&!xr&&!qn&&!V&&!Q){var yn=(0,A.a1)(i,"data-block","0");yn&&yn.parentElement.isEqualNode(r.wysiwyg.element)?(r.wysiwyg.popover.innerHTML="",Ir(a,yn,r),Zr(a,yn,r),pn(yn,r),Zt(r,"block"),It(r,yn)):r.wysiwyg.popover.style.display="none"}r.wysiwyg.element.querySelectorAll('span[data-type="backslash"] > span').forEach(function(Se){Se.style.display="none"});var Ln=(0,A.a1)(a.startContainer,"data-type","backslash");Ln&&(Ln.querySelector("span").style.display="inline")}},200)},cn=function(r,a){var i=a.options.customWysiwygMobileToolbar;if(!(!i||window.innerWidth>520)){var o=document.createElement("div");o.className="vditor-wysiwyg__mobile-toolbar";var l=document.createElement("button");l.type="button",l.className="vditor-icon",l.setAttribute("data-type","mobile-menu"),l.setAttribute("aria-label",window.VditorI18n.more),l.textContent="+";var p=document.createElement("div");p.className="vditor-panel vditor-wysiwyg__mobile-actions";var w=(0,W.zh)(a).cloneRange();if(i(r,p),!!p.hasChildNodes()){var z=function(){if(a.wysiwyg.element.contains(w.commonAncestorContainer)){var q=w.cloneRange();a.wysiwyg.range=q,(0,W.Hc)(q),p.classList.remove("vditor-wysiwyg__mobile-actions--open")}};p.addEventListener("touchstart",z,!0),p.addEventListener("click",z,!0),l.addEventListener((0,v.Le)(),function(q){q.preventDefault(),q.stopPropagation(),p.classList.toggle("vditor-wysiwyg__mobile-actions--open"),p.classList.remove("vditor-panel--left"),p.getBoundingClientRect().right>window.innerWidth&&p.classList.add("vditor-panel--left")}),o.appendChild(l),o.appendChild(p),a.wysiwyg.popover.insertAdjacentElement("afterbegin",o)}}},It=function(r,a){var i=a,o=(0,A.lG)(a,"TABLE");o&&(i=o),r.wysiwyg.popover.style.left="0",r.wysiwyg.popover.style.display="block",r.wysiwyg.popover.style.top=Math.max(-8,i.offsetTop-21-r.wysiwyg.element.scrollTop)+"px",r.wysiwyg.popover.style.left=Math.min(i.offsetLeft,r.wysiwyg.element.clientWidth-r.wysiwyg.popover.clientWidth)+"px",r.wysiwyg.popover.setAttribute("data-top",(i.offsetTop-21).toString())},gi=function(r,a,i){i===void 0&&(i=getSelection().getRangeAt(0)),r.wysiwyg.popover.innerHTML="";var o=function(){p.value.trim()!==""&&(a.tagName==="IMG"?a.setAttribute("alt",p.value):a.textContent=p.value),z.value.trim()!==""&&a.setAttribute("data-link-label",z.value),typeof r.options.input=="function"&&r.options.input(O(r))},l=document.createElement("span");l.setAttribute("aria-label",window.VditorI18n.textIsNotEmpty),l.className="vditor-tooltipped vditor-tooltipped__n";var p=document.createElement("input");l.appendChild(p),p.className="vditor-input",p.setAttribute("placeholder",window.VditorI18n.textIsNotEmpty),p.style.width="120px",p.value=a.getAttribute("alt")||a.textContent,p.oninput=function(){o()},p.onkeydown=function(q){Lt(r,q)||rn(q,i)||Zn(r,a,q,z)};var w=document.createElement("span");w.setAttribute("aria-label",window.VditorI18n.linkRef),w.className="vditor-tooltipped vditor-tooltipped__n";var z=document.createElement("input");w.appendChild(z),z.className="vditor-input",z.setAttribute("placeholder",window.VditorI18n.linkRef),z.value=a.getAttribute("data-link-label"),z.oninput=function(){o()},z.onkeydown=function(q){Lt(r,q)||rn(q,i)||Zn(r,a,q,p)},pn(a,r),r.wysiwyg.popover.insertAdjacentElement("beforeend",l),r.wysiwyg.popover.insertAdjacentElement("beforeend",w),Zt(r,"link-ref"),It(r,a)},Ir=function(r,a,i){var o=a.previousElementSibling;if(!(!o||!a.parentElement.isEqualNode(i.wysiwyg.element)&&a.tagName!=="LI")){var l=document.createElement("button");l.setAttribute("type","button"),l.setAttribute("data-type","up"),l.setAttribute("aria-label",window.VditorI18n.up+"<"+(0,v.ns)("⇧⌘U")+">"),l.innerHTML='<svg><use xlink:href="#vditor-icon-up"></use></svg>',l.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",l.onclick=function(){r.insertNode(document.createElement("wbr")),o.insertAdjacentElement("beforebegin",a),(0,W.ib)(i.wysiwyg.element,r),ht(i),Et(i),Kt(i)},i.wysiwyg.popover.insertAdjacentElement("beforeend",l)}},Zr=function(r,a,i){var o=a.nextElementSibling;if(!(!o||!a.parentElement.isEqualNode(i.wysiwyg.element)&&a.tagName!=="LI")){var l=document.createElement("button");l.setAttribute("type","button"),l.setAttribute("data-type","down"),l.setAttribute("aria-label",window.VditorI18n.down+"<"+(0,v.ns)("⇧⌘D")+">"),l.innerHTML='<svg><use xlink:href="#vditor-icon-down"></use></svg>',l.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",l.onclick=function(){r.insertNode(document.createElement("wbr")),o.insertAdjacentElement("afterend",a),(0,W.ib)(i.wysiwyg.element,r),ht(i),Et(i),Kt(i)},i.wysiwyg.popover.insertAdjacentElement("beforeend",l)}},pn=function(r,a){var i=document.createElement("button");i.setAttribute("type","button"),i.setAttribute("data-type","remove"),i.setAttribute("aria-label",window.VditorI18n.remove+"<"+(0,v.ns)("⇧⌘X")+">"),i.innerHTML='<svg><use xlink:href="#vditor-icon-trashcan"></use></svg>',i.className="vditor-icon vditor-tooltipped vditor-tooltipped__n",i.onclick=function(){var o=(0,W.zh)(a);o.setStartAfter(r),(0,W.Hc)(o),r.remove(),ht(a),Et(a),["H1","H2","H3","H4","H5","H6"].includes(r.tagName)&&Le(a)},a.wysiwyg.popover.insertAdjacentElement("beforeend",i)},Zn=function(r,a,i,o){if(!i.isComposing){if(i.key==="Tab"){o.focus(),o.select(),i.preventDefault();return}if(!(0,v.yl)(i)&&!i.shiftKey&&i.altKey&&i.key==="Enter"){var l=(0,W.zh)(r);a.insertAdjacentHTML("afterend",b.g.ZWSP),l.setStartAfter(a.nextSibling),l.collapse(!0),(0,W.Hc)(l),i.preventDefault()}}},Ra=function(r,a,i){r.wysiwyg.popover.innerHTML="";var o=function(){p.value.trim()!==""&&(a.innerHTML=p.value),a.setAttribute("href",z.value),a.setAttribute("title",D.value),ht(r)};a.querySelectorAll("[data-marker]").forEach(function(V){V.removeAttribute("data-marker")});var l=document.createElement("span");l.setAttribute("aria-label",window.VditorI18n.textIsNotEmpty),l.className="vditor-tooltipped vditor-tooltipped__n";var p=document.createElement("input");l.appendChild(p),p.className="vditor-input",p.setAttribute("placeholder",window.VditorI18n.textIsNotEmpty),p.style.width="120px",p.value=a.innerHTML||"",p.oninput=function(){o()},p.onkeydown=function(V){Lt(r,V)||rn(V,i)||Zn(r,a,V,z)};var w=document.createElement("span");w.setAttribute("aria-label",window.VditorI18n.link),w.className="vditor-tooltipped vditor-tooltipped__n";var z=document.createElement("input");w.appendChild(z),z.className="vditor-input",z.setAttribute("placeholder",window.VditorI18n.link),z.value=a.getAttribute("href")||"",z.oninput=function(){o()},z.onkeydown=function(V){Lt(r,V)||rn(V,i)||Zn(r,a,V,D)};var q=document.createElement("span");q.setAttribute("aria-label",window.VditorI18n.tooltipText),q.className="vditor-tooltipped vditor-tooltipped__n";var D=document.createElement("input");q.appendChild(D),D.className="vditor-input",D.setAttribute("placeholder",window.VditorI18n.tooltipText),D.style.width="60px",D.value=a.getAttribute("title")||"",D.oninput=function(){o()},D.onkeydown=function(V){Lt(r,V)||rn(V,i)||Zn(r,a,V,p)},pn(a,r),r.wysiwyg.popover.insertAdjacentElement("beforeend",l),r.wysiwyg.popover.insertAdjacentElement("beforeend",w),r.wysiwyg.popover.insertAdjacentElement("beforeend",q),Zt(r,"a"),It(r,a)},Kr=function(r,a){var i=r.target;a.wysiwyg.popover.innerHTML="";var o=function(){i.setAttribute("src",p.value),i.setAttribute("alt",z.value),i.setAttribute("title",D.value),(0,S.W)(a.wysiwyg.element,"wysiwyg",a.options.preview.markdown.imageCaption),typeof a.options.input=="function"&&a.options.input(O(a))},l=document.createElement("span");l.setAttribute("aria-label",window.VditorI18n.imageURL),l.className="vditor-tooltipped vditor-tooltipped__n";var p=document.createElement("input");l.appendChild(p),p.className="vditor-input",p.setAttribute("placeholder",window.VditorI18n.imageURL),p.value=i.getAttribute("src")||"",p.oninput=function(){o()},p.onkeydown=function(V){Lt(a,V)};var w=document.createElement("span");w.setAttribute("aria-label",window.VditorI18n.alternateText),w.className="vditor-tooltipped vditor-tooltipped__n";var z=document.createElement("input");w.appendChild(z),z.className="vditor-input",z.setAttribute("placeholder",window.VditorI18n.alternateText),z.style.width="52px",z.value=i.getAttribute("alt")||"",z.oninput=function(){o()},z.onkeydown=function(V){Lt(a,V)};var q=document.createElement("span");q.setAttribute("aria-label",window.VditorI18n.title),q.className="vditor-tooltipped vditor-tooltipped__n";var D=document.createElement("input");q.appendChild(D),D.className="vditor-input",D.setAttribute("placeholder",window.VditorI18n.title),D.value=i.getAttribute("title")||"",D.oninput=function(){o()},D.onkeydown=function(V){Lt(a,V)},pn(i,a),a.wysiwyg.popover.insertAdjacentElement("beforeend",l),a.wysiwyg.popover.insertAdjacentElement("beforeend",w),a.wysiwyg.popover.insertAdjacentElement("beforeend",q),Zt(a,"image"),It(a,i)},rn=function(r,a){if(!(0,v.yl)(r)&&!r.shiftKey&&r.key==="Enter"||r.key==="Escape")return a&&(0,W.Hc)(a),r.preventDefault(),r.stopPropagation(),!0},Zt=function(r,a){cn(a,r),r.options.customWysiwygToolbar&&r.options.customWysiwygToolbar(a,r.wysiwyg.popover)},An=function(r){r.currentMode==="wysiwyg"?Et(r):r.currentMode==="ir"&&La(r)},Dt=function(r,a,i){i===void 0&&(i={enableAddUndoStack:!0,enableHint:!1,enableInput:!0});var o=r.wysiwyg.element;o.innerHTML=r.lute.Md2VditorDOM(a),o.querySelectorAll(".vditor-wysiwyg__preview[data-render='2']").forEach(function(l){me(l,r),l.previousElementSibling.setAttribute("style","display:none")}),ht(r,i)},El=function(r,a,i){for(var o=r.startContainer.parentElement,l=!1,p="",w="",z=fi(r),q=z.beforeHTML,D=z.afterHTML;o&&!l;){var V=o.tagName;if(V==="STRIKE"&&(V="S"),V==="I"&&(V="EM"),V==="B"&&(V="STRONG"),V==="S"||V==="STRONG"||V==="EM"){var Q="",ce="",ye="";o.parentElement.getAttribute("data-block")!=="0"&&(ce=is(o),ye=gl(o)),(q||ce)&&(Q="".concat(ce,"<").concat(V,">").concat(q,"</").concat(V,">"),q=Q),(i==="bold"&&V==="STRONG"||i==="italic"&&V==="EM"||i==="strikeThrough"&&V==="S")&&(Q+="".concat(p).concat(b.g.ZWSP,"<wbr>").concat(w),l=!0),(D||ye)&&(D="<".concat(V,">").concat(D,"</").concat(V,">").concat(ye),Q+=D),o.parentElement.getAttribute("data-block")!=="0"?(o=o.parentElement,o.innerHTML=Q):(o.outerHTML=Q,o=o.parentElement),p="<".concat(V,">")+p,w="</".concat(V,">")+w}else l=!0}(0,W.ib)(a.wysiwyg.element,r)},kl=function(r,a,i){if(!(r.wysiwyg.composingLock&&i instanceof CustomEvent)){var o=!0,l=!0;r.wysiwyg.element.querySelector("wbr")&&r.wysiwyg.element.querySelector("wbr").remove();var p=(0,W.zh)(r),w=a.getAttribute("data-type");if(a.classList.contains("vditor-menu--current"))if(w==="strike"&&(w="strikeThrough"),w==="quote"){var z=(0,A.lG)(p.startContainer,"BLOCKQUOTE");z||(z=p.startContainer.childNodes[p.startOffset]),z&&(o=!1,a.classList.remove("vditor-menu--current"),p.insertNode(document.createElement("wbr")),z.outerHTML=z.innerHTML.trim()===""?'<p data-block="0">'.concat(z.innerHTML,"</p>"):z.innerHTML,(0,W.ib)(r.wysiwyg.element,p))}else if(w==="inline-code"){var q=(0,A.lG)(p.startContainer,"CODE");q||(q=p.startContainer.childNodes[p.startOffset]),q&&(q.outerHTML=q.innerHTML.replace(b.g.ZWSP,"")+"<wbr>",(0,W.ib)(r.wysiwyg.element,p))}else w==="link"?(p.collapsed&&p.selectNode(p.startContainer.parentElement),document.execCommand("unlink",!1,"")):w==="check"||w==="list"||w==="ordered-list"?(Ba(r,p,w),(0,W.ib)(r.wysiwyg.element,p),o=!1,a.classList.remove("vditor-menu--current")):(o=!1,a.classList.remove("vditor-menu--current"),p.toString()===""?El(p,r,w):document.execCommand(w,!1,""));else{r.wysiwyg.element.childNodes.length===0&&(r.wysiwyg.element.innerHTML='<p data-block="0"><wbr></p>',(0,W.ib)(r.wysiwyg.element,p));var D=(0,A.F9)(p.startContainer);if(w==="quote"){if(D||(D=p.startContainer.childNodes[p.startOffset]),D){o=!1,a.classList.add("vditor-menu--current"),p.insertNode(document.createElement("wbr"));var V=(0,A.lG)(p.startContainer,"LI");V&&D.contains(V)?V.innerHTML='<blockquote data-block="0">'.concat(V.innerHTML,"</blockquote>"):D.outerHTML='<blockquote data-block="0">'.concat(D.outerHTML,"</blockquote>"),(0,W.ib)(r.wysiwyg.element,p)}}else if(w==="check"||w==="list"||w==="ordered-list")Ba(r,p,w,!1),(0,W.ib)(r.wysiwyg.element,p),o=!1,M(r.toolbar.elements,["check","list","ordered-list"]),a.classList.add("vditor-menu--current");else if(w==="inline-code"){if(p.toString()===""){var Q=document.createElement("code");Q.textContent=b.g.ZWSP,p.insertNode(Q),p.setStart(Q.firstChild,1),p.collapse(!0),(0,W.Hc)(p)}else if(p.startContainer.nodeType===3){var Q=document.createElement("code");p.surroundContents(Q),p.insertNode(Q),(0,W.Hc)(p)}a.classList.add("vditor-menu--current")}else if(w==="code"){var Q=document.createElement("div");Q.className="vditor-wysiwyg__block",Q.setAttribute("data-type","code-block"),Q.setAttribute("data-block","0"),Q.setAttribute("data-marker","```"),p.toString()===""?Q.innerHTML=`<pre><code><wbr>
</code></pre>`:(Q.innerHTML="<pre><code>".concat(p.toString(),"<wbr></code></pre>"),p.deleteContents()),p.insertNode(Q),D&&(D.outerHTML=r.lute.SpinVditorDOM(D.outerHTML)),(0,W.ib)(r.wysiwyg.element,p),r.wysiwyg.element.querySelectorAll(".vditor-wysiwyg__preview[data-render='2']").forEach(function(Re){me(Re,r)}),a.classList.add("vditor-menu--disabled")}else if(w==="link"){if(p.toString()===""){var ce=document.createElement("a");ce.innerText=b.g.ZWSP,p.insertNode(ce),p.setStart(ce.firstChild,1),p.collapse(!0),Ra(r,ce,p);var ye=r.wysiwyg.popover.querySelector("input");ye.value="",ye.focus(),l=!1}else{var Q=document.createElement("a");Q.setAttribute("href",""),Q.innerHTML=p.toString(),p.surroundContents(Q),p.insertNode(Q),(0,W.Hc)(p),Ra(r,Q,p);var fe=r.wysiwyg.popover.querySelectorAll("input");fe[0].value=Q.innerText,fe[1].focus()}o=!1,a.classList.add("vditor-menu--current")}else if(w==="table"){var be='<table data-block="0"><thead><tr><th>col1<wbr></th><th>col2</th><th>col3</th></tr></thead><tbody><tr><td> </td><td> </td><td> </td></tr><tr><td> </td><td> </td><td> </td></tr></tbody></table>';if(p.toString().trim()==="")D&&D.innerHTML.trim().replace(b.g.ZWSP,"")===""?D.outerHTML=be:document.execCommand("insertHTML",!1,be),p.selectNode(r.wysiwyg.element.querySelector("wbr").previousSibling),r.wysiwyg.element.querySelector("wbr").remove(),(0,W.Hc)(p);else{be='<table data-block="0"><thead><tr>';var we=p.toString().split(`
`),Te=we[0].split(",").length>we[0].split("	").length?",":"	";we.forEach(function(ke,Re){Re===0?(ke.split(Te).forEach(function(Pe,nt){nt===0?be+="<th>".concat(Pe,"<wbr></th>"):be+="<th>".concat(Pe,"</th>")}),be+="</tr></thead>"):(Re===1?be+="<tbody><tr>":be+="<tr>",ke.split(Te).forEach(function(Pe){be+="<td>".concat(Pe,"</td>")}),be+="</tr>")}),be+="</tbody></table>",document.execCommand("insertHTML",!1,be),(0,W.ib)(r.wysiwyg.element,p)}o=!1,a.classList.add("vditor-menu--disabled")}else if(w==="line"){if(D){var Ce=`<hr data-block="0"><p data-block="0"><wbr>
</p>`;D.innerHTML.trim()===""?D.outerHTML=Ce:D.insertAdjacentHTML("afterend",Ce),(0,W.ib)(r.wysiwyg.element,p)}}else if(o=!1,a.classList.add("vditor-menu--current"),w==="strike"&&(w="strikeThrough"),p.toString()===""&&(w==="bold"||w==="italic"||w==="strikeThrough")){var je="strong";w==="italic"?je="em":w==="strikeThrough"&&(je="s");var Q=document.createElement(je);Q.textContent=b.g.ZWSP,p.insertNode(Q),Q.previousSibling&&Q.previousSibling.textContent===b.g.ZWSP&&(Q.previousSibling.textContent=""),p.setStart(Q.firstChild,1),p.collapse(!0),(0,W.Hc)(p)}else document.execCommand(w,!1,"")}o&&Et(r),l&&ht(r)}},st=(function(){function r(a,i){var o,l=this;this.element=document.createElement("div"),i.className&&(o=this.element.classList).add.apply(o,i.className.split(" "));var p=i.hotkey?" <".concat((0,v.ns)(i.hotkey),">"):"";i.level===2&&(p=i.hotkey?" &lt;".concat((0,v.ns)(i.hotkey),"&gt;"):"");var w=i.tip?i.tip+p:"".concat(window.VditorI18n[i.name]).concat(p),z=i.name==="upload"?"div":"button";if(i.level===2)this.element.innerHTML="<".concat(z,' data-type="').concat(i.name,'">').concat(w,"</").concat(z,">");else{this.element.classList.add("vditor-toolbar__item");var q=document.createElement(z);q.setAttribute("data-type",i.name),q.className="vditor-tooltipped vditor-tooltipped__".concat(i.tipPosition),q.setAttribute("aria-label",w),q.innerHTML=i.icon,this.element.appendChild(q)}i.prefix&&this.element.children[0].addEventListener((0,v.Le)(),function(D){D.preventDefault(),!l.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)&&(a.currentMode==="wysiwyg"?kl(a,l.element.children[0],D):a.currentMode==="ir"?Ti(a,l.element.children[0],i.prefix||"",i.suffix||""):wt(a,l.element.children[0],i.prefix||"",i.suffix||""))})}return r})(),Xr=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),mr=function(r,a,i){var o;typeof i!="string"?(L(r,["subToolbar","hint"]),i.preventDefault(),o=O(r)):o=i,!(r.currentMode===a&&typeof i!="string")&&(r.devtools&&r.devtools.renderEchart(r),r.options.preview.mode==="both"&&a==="sv"?r.preview.element.style.display="block":r.preview.element.style.display="none",k(r.toolbar.elements,b.g.EDIT_TOOLBARS),M(r.toolbar.elements,b.g.EDIT_TOOLBARS),R(r.toolbar.elements,["outdent","indent"]),a==="ir"?(H(r.toolbar.elements,["both"]),U(r.toolbar.elements,["outdent","indent","outline","insert-before","insert-after"]),r.sv.element.style.display="none",r.wysiwyg.element.parentElement.style.display="none",r.ir.element.parentElement.style.display="block",r.lute.SetVditorIR(!0),r.lute.SetVditorWYSIWYG(!1),r.lute.SetVditorSV(!1),r.currentMode="ir",r.ir.element.innerHTML=r.lute.Md2VditorIRDOM(o),Mn(r,{enableAddUndoStack:!0,enableHint:!1,enableInput:!1}),vn(r),r.ir.element.querySelectorAll(".vditor-ir__preview[data-render='2']").forEach(function(l){me(l,r)}),r.ir.element.querySelectorAll(".vditor-toc").forEach(function(l){(0,Oe.H)(l,{cdn:r.options.cdn,math:r.options.preview.math})})):a==="wysiwyg"?(H(r.toolbar.elements,["both"]),U(r.toolbar.elements,["outdent","indent","outline","insert-before","insert-after"]),r.sv.element.style.display="none",r.wysiwyg.element.parentElement.style.display="block",r.ir.element.parentElement.style.display="none",r.lute.SetVditorIR(!1),r.lute.SetVditorWYSIWYG(!0),r.lute.SetVditorSV(!1),r.currentMode="wysiwyg",vn(r),Dt(r,o,{enableAddUndoStack:!0,enableHint:!1,enableInput:!1}),r.wysiwyg.element.querySelectorAll(".vditor-toc").forEach(function(l){(0,Oe.H)(l,{cdn:r.options.cdn,math:r.options.preview.math})}),r.wysiwyg.popover.style.display="none"):a==="sv"&&(U(r.toolbar.elements,["both"]),H(r.toolbar.elements,["outdent","indent","outline","insert-before","insert-after"]),r.wysiwyg.element.parentElement.style.display="none",r.ir.element.parentElement.style.display="none",(r.options.preview.mode==="both"||r.options.preview.mode==="editor")&&(r.sv.element.style.display="block"),r.lute.SetVditorIR(!1),r.lute.SetVditorWYSIWYG(!1),r.lute.SetVditorSV(!1),r.currentMode="sv",r.sv.element.value=o,ge(r,{enableAddUndoStack:!0,enableInput:!1}),vn(r)),r.undo.resetIcon(r),typeof i!="string"&&(r[r.currentMode].element.focus(),An(r)),Le(r),dr(r),r.toolbar.elements["edit-mode"]&&(r.toolbar.elements["edit-mode"].querySelectorAll("button").forEach(function(l){l.classList.remove("vditor-menu--current")}),r.toolbar.elements["edit-mode"].querySelector('button[data-mode="'.concat(r.currentMode,'"]')).classList.add("vditor-menu--current")),r.outline.toggle(r,r.currentMode!=="sv"&&r.options.outline.enable,typeof i!="string"))},xl=(function(r){Xr(a,r);function a(i,o){var l=r.call(this,i,o)||this,p=document.createElement("div");return p.className="vditor-hint".concat(o.level===2?"":" vditor-panel--arrow"),p.innerHTML='<button data-mode="wysiwyg">'.concat(window.VditorI18n.wysiwyg," &lt;").concat((0,v.ns)("⌥⌘7"),`></button>
<button data-mode="ir">`).concat(window.VditorI18n.instantRendering," &lt;").concat((0,v.ns)("⌥⌘8"),`></button>
<button data-mode="sv">`).concat(window.VditorI18n.splitView," &lt;").concat((0,v.ns)("⌥⌘9"),"></button>"),l.element.appendChild(p),l._bindEvent(i,p,o),l}return a.prototype._bindEvent=function(i,o,l){var p=this.element.children[0];C(i,o,p,l.level),o.children.item(0).addEventListener((0,v.Le)(),function(w){mr(i,"wysiwyg",w),w.preventDefault(),w.stopPropagation()}),o.children.item(1).addEventListener((0,v.Le)(),function(w){mr(i,"ir",w),w.preventDefault(),w.stopPropagation()}),o.children.item(2).addEventListener((0,v.Le)(),function(w){mr(i,"sv",w),w.preventDefault(),w.stopPropagation()})},a})(st),mi=function(r,a){return(0,W.Gb)(r,a)?getSelection().toString():""},os=function(r,a){a.addEventListener("focus",function(){r.options.focus&&r.options.focus(O(r)),L(r,["subToolbar","hint"])})},Da=function(r,a){a.addEventListener("dblclick",function(i){i.target.tagName==="IMG"&&(r.options.image.preview?r.options.image.preview(i.target):r.options.image.isPreview&&(0,un.E)(i.target,r.options.lang,r.options.theme))})},Na=function(r,a){a.addEventListener("blur",function(i){if(r.currentMode==="ir"){var o=r.ir.element.querySelector(".vditor-ir__node--expand");o&&o.classList.remove("vditor-ir__node--expand"),r.ir.range=(0,W.zh)(r)}else r.currentMode==="wysiwyg"&&(r.wysiwyg.selectPopover.contains(i.relatedTarget)||r.wysiwyg.hideComment(),r.wysiwyg.range=(0,W.zh)(r));r.options.blur&&r.options.blur(O(r))})},Cn=function(r,a,i){i===void 0&&(i=function(o){document.execCommand("insertHTML",!1,o)}),a.addEventListener("dragstart",function(o){o.dataTransfer.setData(b.g.DROP_EDITOR,b.g.DROP_EDITOR)}),a.addEventListener("drop",function(o){o.dataTransfer.getData(b.g.DROP_EDITOR)?qe(r):(o.dataTransfer.types.includes("Files")||o.dataTransfer.types.includes("text/html"))&&Xt(r,o,{pasteCode:i})})},dn=function(r,a,i){a.addEventListener("copy",function(o){return i(o,r)})},us=function(r,a,i){a.addEventListener("cut",function(o){i(o,r),r.options.comment.enable&&r.currentMode==="wysiwyg"&&r.wysiwyg.getComments(r),document.execCommand("delete")})},Kt=function(r){if(r.currentMode==="wysiwyg"&&r.options.comment.enable&&r.options.comment.adjustTop(r.wysiwyg.getComments(r,!0)),!!r.options.typewriterMode){var a=r[r.currentMode].element,i;if(r.currentMode==="sv"){var o=parseInt(getComputedStyle(r.sv.element).lineHeight,10)||22;i=(r.sv.element.value.substring(0,r.sv.element.selectionStart).split(`
`).length-1)*o}else i=(0,W.Ny)(a).top;r.options.height==="auto"&&!r.element.classList.contains("vditor--fullscreen")&&window.scrollTo(window.scrollX,i+r.element.offsetTop+r.toolbar.element.offsetHeight-window.innerHeight/2+10),(r.options.height!=="auto"||r.element.classList.contains("vditor--fullscreen"))&&(a.scrollTop=i+a.scrollTop-a.clientHeight/2+10)}},Ha=function(r,a){a.addEventListener("keydown",function(i){if(!i.isComposing&&r.options.keydown&&r.options.keydown(i),!((r.options.hint.extend.length>1||r.toolbar.elements.emoji)&&r.hint.select(i,r))){if(r.options.comment.enable&&r.currentMode==="wysiwyg"&&(i.key==="Backspace"||bt("⌘X",i))&&r.wysiwyg.getComments(r),r.currentMode==="sv"){if(hu(r,i))return}else if(r.currentMode==="wysiwyg"){if(Sl(r,i))return}else if(r.currentMode==="ir"&&ir(r,i))return;if(r.options.ctrlEnter&&bt("⌘Enter",i)){r.options.ctrlEnter(O(r)),i.preventDefault();return}if(bt("⌘Z",i)&&!r.toolbar.elements.undo){r.undo.undo(r),i.preventDefault();return}if(bt("⌘Y",i)&&!r.toolbar.elements.redo){r.undo.redo(r),i.preventDefault();return}if(i.key==="Escape"){r.hint.element.style.display==="block"?r.hint.element.style.display="none":r.options.esc&&!i.isComposing&&r.options.esc(O(r)),i.preventDefault();return}if((0,v.yl)(i)&&i.altKey&&!i.shiftKey&&/^Digit[1-6]$/.test(i.code)){if(r.currentMode==="wysiwyg"){var o=i.code.replace("Digit","H");(0,A.lG)(getSelection().getRangeAt(0).startContainer,o)?Oa(r):ja(r,o),ht(r)}else r.currentMode==="sv"?ve(r,"#".repeat(parseInt(i.code.replace("Digit",""),10))+" "):r.currentMode==="ir"&&Er(r,"#".repeat(parseInt(i.code.replace("Digit",""),10))+" ");return i.preventDefault(),!0}if((0,v.yl)(i)&&i.altKey&&!i.shiftKey&&/^Digit[7-9]$/.test(i.code))return i.code==="Digit7"?mr(r,"wysiwyg",i):i.code==="Digit8"?mr(r,"ir",i):i.code==="Digit9"&&mr(r,"sv",i),!0;r.options.toolbar.find(function(l){if(!l.hotkey||l.toolbar){if(l.toolbar){var p=l.toolbar.find(function(w){if(!w.hotkey)return!1;if(bt(w.hotkey,i))return r.toolbar.elements[w.name].children[0].dispatchEvent(new CustomEvent((0,v.Le)())),i.preventDefault(),!0});return!!p}return!1}if(bt(l.hotkey,i))return r.toolbar.elements[l.name].children[0].dispatchEvent(new CustomEvent((0,v.Le)())),i.preventDefault(),!0})}})},cs=function(r,a){a.addEventListener("selectstart",function(i){a.onmouseup=function(){setTimeout(function(){var o=mi(r[r.currentMode].element);o.trim()?(r.currentMode==="wysiwyg"&&r.options.comment.enable&&(!(0,A.a1)(i.target,"data-type","footnotes-block")&&!(0,A.a1)(i.target,"data-type","link-ref-defs-block")?r.wysiwyg.showComment():r.wysiwyg.hideComment()),r.options.select&&r.options.select(o)):(r.currentMode==="wysiwyg"&&r.options.comment.enable&&r.wysiwyg.hideComment(),typeof r.options.unSelect=="function"&&r.options.unSelect())})}})},yi=function(r,a){return Object.defineProperty?Object.defineProperty(r,"raw",{value:a}):r.raw=a,r},Tl=function(r,a,i,o){function l(p){return p instanceof i?p:new i(function(w){w(p)})}return new(i||(i=Promise))(function(p,w){function z(V){try{D(o.next(V))}catch(Q){w(Q)}}function q(V){try{D(o.throw(V))}catch(Q){w(Q)}}function D(V){V.done?p(V.value):l(V.value).then(z,q)}D((o=o.apply(r,a||[])).next())})},gn=function(r,a){var i={label:0,sent:function(){if(p[0]&1)throw p[1];return p[1]},trys:[],ops:[]},o,l,p,w;return w={next:z(0),throw:z(1),return:z(2)},typeof Symbol=="function"&&(w[Symbol.iterator]=function(){return this}),w;function z(D){return function(V){return q([D,V])}}function q(D){if(o)throw new TypeError("Generator is already executing.");for(;w&&(w=0,D[0]&&(i=0)),i;)try{if(o=1,l&&(p=D[0]&2?l.return:D[0]?l.throw||((p=l.return)&&p.call(l),0):l.next)&&!(p=p.call(l,D[1])).done)return p;switch(l=0,p&&(D=[D[0]&2,p.value]),D[0]){case 0:case 1:p=D;break;case 4:return i.label++,{value:D[1],done:!1};case 5:i.label++,l=D[1],D=[0];continue;case 7:D=i.ops.pop(),i.trys.pop();continue;default:if(p=i.trys,!(p=p.length>0&&p[p.length-1])&&(D[0]===6||D[0]===2)){i=0;continue}if(D[0]===3&&(!p||D[1]>p[0]&&D[1]<p[3])){i.label=D[1];break}if(D[0]===6&&i.label<p[1]){i.label=p[1],p=D;break}if(p&&i.label<p[2]){i.label=p[2],i.ops.push(D);break}p[2]&&i.ops.pop(),i.trys.pop();continue}D=a.call(r,i)}catch(V){D=[6,V],l=0}finally{o=p=0}if(D[0]&5)throw D[1];return{value:D[0]?D[1]:void 0,done:!0}}},bi=function(r,a,i){if(r.keyCode===229&&r.code===""&&r.key==="Unidentified"&&a.currentMode!=="sv"){var o=(0,A.F9)(i);if(o&&o.textContent.trim()==="")return a[a.currentMode].composingLock=!0,!1}return!0},fs=function(r,a,i){if(!(i.key==="Enter"||i.key==="Tab"||i.key==="Backspace"||i.key.indexOf("Arrow")>-1||(0,v.yl)(i)||i.key==="Escape"||i.shiftKey||i.altKey)){var o=(0,A.lG)(r.startContainer,"P")||(0,A.lG)(r.startContainer,"LI");if(o&&(0,W.im)(o,a[a.currentMode].element,r).start===0){o.nodeValue&&(o.nodeValue=o.nodeValue.replace(/\u2006/g,""));var l=document.createTextNode(b.g.ZWSP);r.insertNode(l),r.setStartAfter(l)}}},vi=function(r,a){if(a==="ArrowDown"||a==="ArrowUp"){var i=(0,A.a1)(r.startContainer,"data-type","math-inline")||(0,A.a1)(r.startContainer,"data-type","html-entity")||(0,A.a1)(r.startContainer,"data-type","html-inline");i&&(a==="ArrowDown"&&r.setStartAfter(i.parentElement),a==="ArrowUp"&&r.setStartBefore(i.parentElement))}},Un=function(r,a){if(r.currentMode==="sv"){var i=r.sv.element;if(a==="beforebegin"){var o=i.value.lastIndexOf(`
`,i.selectionStart-1)+1;i.setRangeText(`
`,o,o,"end"),i.setSelectionRange(o,o)}else{var l=i.value.indexOf(`
`,i.selectionEnd),p=l===-1?i.value.length:l;i.setRangeText(`
`,p,p,"end")}i.focus(),ge(r);return}var w=(0,W.zh)(r),z=(0,A.F9)(w.startContainer);z&&(z.insertAdjacentHTML(a,'<p data-block="0">'.concat(b.g.ZWSP,`<wbr>
</p>`)),(0,W.ib)(r[r.currentMode].element,w),An(r),qe(r))},Al=function(r){var a=(0,A.lG)(r,"TABLE");return a&&a.rows[0].cells[0].isSameNode(r)?a:!1},Cl=function(r){var a=(0,A.lG)(r,"TABLE");return a&&a.lastElementChild.lastElementChild.lastElementChild.isSameNode(r)?a:!1},yr=function(r,a,i){i===void 0&&(i=!0);var o=r.previousElementSibling;return o||(r.parentElement.previousElementSibling?o=r.parentElement.previousElementSibling.lastElementChild:r.parentElement.parentElement.tagName==="TBODY"&&r.parentElement.parentElement.previousElementSibling?o=r.parentElement.parentElement.previousElementSibling.lastElementChild.lastElementChild:o=null),o&&(a.selectNodeContents(o),i||a.collapse(!1),(0,W.Hc)(a)),o},za=function(r,a,i,o,l){var p=(0,W.im)(o,r[r.currentMode].element,i);if(a.key==="ArrowDown"&&o.textContent.trimRight().substr(p.start).indexOf(`
`)===-1||a.key==="ArrowRight"&&p.start>=o.textContent.trimRight().length){var w=l.nextElementSibling;return!w||w&&(w.tagName==="TABLE"||w.getAttribute("data-type"))?(l.insertAdjacentHTML("afterend",'<p data-block="0">'.concat(b.g.ZWSP,"<wbr></p>")),(0,W.ib)(r[r.currentMode].element,i)):(i.selectNodeContents(w),i.collapse(!0),(0,W.Hc)(i)),a.preventDefault(),!0}return!1},br=function(r,a,i,o,l){var p=(0,W.im)(o,r[r.currentMode].element,i);if(a.key==="ArrowUp"&&o.textContent.substr(0,p.start).indexOf(`
`)===-1||(a.key==="ArrowLeft"||a.key==="Backspace"&&i.toString()==="")&&p.start===0){var w=l.previousElementSibling;return!w||w&&(w.tagName==="TABLE"||w.getAttribute("data-type"))?(l.insertAdjacentHTML("beforebegin",'<p data-block="0">'.concat(b.g.ZWSP,"<wbr></p>")),(0,W.ib)(r[r.currentMode].element,i)):(i.selectNodeContents(w),i.collapse(!1),(0,W.Hc)(i)),a.preventDefault(),!0}return!1},Ba=function(r,a,i,o){o===void 0&&(o=!0);var l=(0,A.lG)(a.startContainer,"LI"),p=[],w=(0,A.a1)(a.startContainer,"data-block","0"),z=(0,A.a1)(a.endContainer,"data-block","0");if(w&&z&&w.parentElement.isSameNode(z.parentElement))for(var q=w;q&&(p.push(q),!q.isSameNode(z));)q=q.nextElementSibling;r[r.currentMode].element.querySelectorAll("wbr").forEach(function(Re){Re.remove()});var D=!a.collapsed;if(D){var V=a.cloneRange();V.collapse(!1);var Q=document.createElement("wbr");Q.setAttribute("data-type","list-selection-end"),V.insertNode(Q);var ce=a.cloneRange();ce.collapse(!0);var ye=document.createElement("wbr");ye.setAttribute("data-type","list-selection-start"),ce.insertNode(ye)}else a.insertNode(document.createElement("wbr"));if(o&&l){for(var fe="",be=0;be<l.parentElement.childElementCount;be++){var we=l.parentElement.children[be].querySelector("input");we&&we.remove(),fe+='<p data-block="0">'.concat(l.parentElement.children[be].innerHTML.trimLeft(),"</p>")}l.parentElement.insertAdjacentHTML("beforebegin",fe),l.parentElement.remove()}else if(l)if(i==="check")l.parentElement.querySelectorAll("li").forEach(function(Re){Re.insertAdjacentHTML("afterbegin",'<input type="checkbox" />'.concat(Re.textContent.indexOf(" ")===0?"":" ")),Re.classList.add("vditor-task")});else{l.querySelector("input")&&l.parentElement.querySelectorAll("li").forEach(function(Re){var Pe=Re.querySelector("input");if(Pe){var nt=Pe.nextSibling;Pe.remove(),nt&&nt.nodeType===3&&nt.textContent.startsWith(" ")&&(nt.textContent=nt.textContent.substring(1))}Re.classList.remove("vditor-task")});var je=void 0;i==="list"?(je=document.createElement("ul"),je.setAttribute("data-marker","*")):(je=document.createElement("ol"),je.setAttribute("data-marker","1.")),je.setAttribute("data-block","0"),je.setAttribute("data-tight",l.parentElement.getAttribute("data-tight")),je.innerHTML=l.parentElement.innerHTML,l.parentElement.parentNode.replaceChild(je,l.parentElement)}else{if(p.length===0){r[r.currentMode].element.querySelector("wbr").remove();var q=r[r.currentMode].element.querySelector("p");q.innerHTML="<wbr>",p.push(q)}var Te="";p.forEach(function(Re){i==="check"?Te+='<li class="vditor-task"><input type="checkbox" /> '.concat(Re.innerHTML,"</li>"):Te+="<li>".concat(Re.innerHTML,"</li>")});var Ce=i==="ordered-list"?"ol":"ul";p[0].insertAdjacentHTML("beforebegin","<".concat(Ce,' data-block="0">').concat(Te,"</").concat(Ce,">")),p.forEach(function(Re){return Re.remove()})}if(D){var ke=r[r.currentMode].element,ye=ke.querySelector('[data-type="list-selection-start"]'),Q=ke.querySelector('[data-type="list-selection-end"]');ye&&Q&&(a.setStartAfter(ye),a.setEndBefore(Q),ye.remove(),Q.remove(),(0,W.Hc)(a))}},wi=function(r,a,i){var o=a.previousElementSibling;if(a&&o){var l=[a];Array.from(i.cloneContents().children).forEach(function(q,D){q.nodeType!==3&&a&&q.textContent.trim()!==""&&a.getAttribute("data-node-id")===q.getAttribute("data-node-id")&&(D!==0&&l.push(a),a=a.nextElementSibling)}),r[r.currentMode].element.querySelectorAll("wbr").forEach(function(q){q.remove()}),i.insertNode(document.createElement("wbr"));var p=o.parentElement,w="";l.forEach(function(q){var D=q.getAttribute("data-marker");D.length!==1&&(D="1".concat(D.slice(-1))),w+='<li data-node-id="'.concat(q.getAttribute("data-node-id"),'" data-marker="').concat(D,'">').concat(q.innerHTML,"</li>"),q.remove()}),o.insertAdjacentHTML("beforeend","<".concat(p.tagName,' data-block="0">').concat(w,"</").concat(p.tagName,">")),r.currentMode==="wysiwyg"?p.outerHTML=r.lute.SpinVditorDOM(p.outerHTML):p.outerHTML=r.lute.SpinVditorIRDOM(p.outerHTML),(0,W.ib)(r[r.currentMode].element,i);var z=(0,A.O9)(i.startContainer);z&&z.querySelectorAll(".vditor-".concat(r.currentMode,"__preview[data-render='2']")).forEach(function(q){me(q,r),r.currentMode==="wysiwyg"&&q.previousElementSibling.setAttribute("style","display:none")}),qe(r),An(r)}else r[r.currentMode].element.focus()},hs=function(r,a,i,o){var l=(0,A.lG)(a.parentElement,"LI");if(l){r[r.currentMode].element.querySelectorAll("wbr").forEach(function(Q){Q.remove()}),i.insertNode(document.createElement("wbr"));var p=a.parentElement,w=p.cloneNode(),z=[a];Array.from(i.cloneContents().children).forEach(function(Q,ce){Q.nodeType!==3&&a&&Q.textContent.trim()!==""&&a.getAttribute("data-node-id")===Q.getAttribute("data-node-id")&&(ce!==0&&z.push(a),a=a.nextElementSibling)});var q=!1,D="";p.querySelectorAll("li").forEach(function(Q){q&&(D+=Q.outerHTML,!Q.nextElementSibling&&!Q.previousElementSibling?Q.parentElement.remove():Q.remove()),Q.isSameNode(z[z.length-1])&&(q=!0)}),z.reverse().forEach(function(Q){l.insertAdjacentElement("afterend",Q)}),D&&(w.innerHTML=D,z[0].insertAdjacentElement("beforeend",w)),r.currentMode==="wysiwyg"?o.outerHTML=r.lute.SpinVditorDOM(o.outerHTML):o.outerHTML=r.lute.SpinVditorIRDOM(o.outerHTML),(0,W.ib)(r[r.currentMode].element,i);var V=(0,A.O9)(i.startContainer);V&&V.querySelectorAll(".vditor-".concat(r.currentMode,"__preview[data-render='2']")).forEach(function(Q){me(Q,r),r.currentMode==="wysiwyg"&&Q.previousElementSibling.setAttribute("style","display:none")}),qe(r),An(r)}else r[r.currentMode].element.focus()},Si=function(r,a){for(var i=getSelection().getRangeAt(0).startContainer.parentElement,o=r.rows[0].cells.length,l=r.rows.length,p=0,w=0;w<l;w++)for(var z=0;z<o;z++)if(r.rows[w].cells[z].isSameNode(i)){p=z;break}for(var q=0;q<l;q++)r.rows[q].cells[p].setAttribute("align",a)},Pr=function(r){var a=r.trimRight().split(`
`).pop();return a===""?!1:(a.replace(/ |-/g,"")===""||a.replace(/ |_/g,"")===""||a.replace(/ |\*/g,"")==="")&&a.replace(/ /g,"").length>2?!(a.indexOf("-")>-1&&a.trimLeft().indexOf(" ")===-1&&r.trimRight().split(`
`).length>1||a.indexOf("    ")===0||a.indexOf("	")===0):!1},_n=function(r){var a=r.trimRight().split(`
`);return r=a.pop(),r.indexOf("    ")===0||r.indexOf("	")===0||(r=r.trimLeft(),r===""||a.length===0)?!1:r.replace(/-/g,"")===""||r.replace(/=/g,"")===""},qe=function(r,a){a===void 0&&(a={enableAddUndoStack:!0,enableHint:!1,enableInput:!0}),r.currentMode==="wysiwyg"?ht(r,a):r.currentMode==="ir"?Mn(r,a):r.currentMode==="sv"&&ge(r,a)},ps=function(r){return r.textContent.split(b.g.ZWSP).join("").trim()!==""?!1:!r.querySelector(["audio","canvas","embed","hr","iframe","img","object","ol","pre","svg","table","ul","video","input:not([type='checkbox'])"].join(", "))},vr=function(r){var a=r.parentElement,i=a.parentElement,o=document.createElement("p");o.setAttribute("data-block","0"),o.innerHTML="<wbr>";var l;if(r.nextElementSibling){for(l=a.cloneNode(!1);r.nextElementSibling;)l.appendChild(r.nextElementSibling);i.insertBefore(l,a.nextSibling)}return r.remove(),a.childElementCount===0?i.replaceChild(o,a):i.insertBefore(o,l||a.nextSibling),o},wr=function(r,a,i,o){var l=r.startContainer,p=(0,A.lG)(l,"LI");if(p){if(!(0,v.yl)(o)&&!o.altKey&&o.key==="Enter"&&!o.shiftKey&&i&&p.contains(i)&&i.nextElementSibling)return p&&!p.textContent.endsWith(`
`)&&p.insertAdjacentText("beforeend",`
`),r.insertNode(document.createTextNode(`

`)),r.collapse(!1),qe(a),o.preventDefault(),!0;if(!(0,v.yl)(o)&&!o.shiftKey&&!o.altKey&&o.key==="Enter"&&r.collapsed&&!p.nextElementSibling&&p.parentElement.parentElement.tagName==="LI"&&ps(p)){var w=vr(p);return(0,W.ib)(w,r),qe(a),o.preventDefault(),!0}if(!(0,v.yl)(o)&&!o.shiftKey&&!o.altKey&&o.key==="Backspace"&&p.textContent.trim().replace(b.g.ZWSP,"")===""&&r.toString()===""){var w=vr(p);return(0,W.ib)(w,r),qe(a),o.preventDefault(),!0}if(!(0,v.yl)(o)&&!o.shiftKey&&!o.altKey&&o.key==="Backspace"&&!p.previousElementSibling&&r.toString()===""&&(0,W.im)(p,a[a.currentMode].element,r).start===0)return p.nextElementSibling?(p.parentElement.insertAdjacentHTML("beforebegin",'<p data-block="0"><wbr>'.concat(p.innerHTML,"</p>")),p.remove()):p.parentElement.outerHTML='<p data-block="0"><wbr>'.concat(p.innerHTML,"</p>"),(0,W.ib)(a[a.currentMode].element,r),qe(a),o.preventDefault(),!0;if(!(0,v.yl)(o)&&!o.altKey&&o.key==="Tab"){var z=!1;if((r.startOffset===0&&(l.nodeType===3&&!l.previousSibling||l.nodeType!==3&&l.nodeName==="LI")||p.classList.contains("vditor-task")&&r.startOffset===1&&l.previousSibling.nodeType!==3&&l.previousSibling.tagName==="INPUT")&&(z=!0),z||r.toString()!=="")return o.shiftKey?hs(a,p,r,p.parentElement):wi(a,p,r),o.preventDefault(),!0}}return!1},ds=function(r,a,i){if(r.options.tab&&i.key==="Tab")return i.shiftKey||(a.toString()===""?(a.insertNode(document.createTextNode(r.options.tab)),a.collapse(!1)):(a.extractContents(),a.insertNode(document.createTextNode(r.options.tab)),a.collapse(!1))),(0,W.Hc)(a),qe(r),i.preventDefault(),!0},Ei=function(r,a,i,o){if(i){if(!(0,v.yl)(r)&&!r.altKey&&r.key==="Enter"){var l=String.raw($r||($r=yi(["",""],["",""])),i.textContent).replace(/\\\|/g,"").trim(),p=l.split("|");if(l.startsWith("|")&&l.endsWith("|")&&p.length>3){var w=p.map(function(){return"---"}).join("|");return w=i.textContent+`
`+w.substring(3,w.length-3)+`
|<wbr>`,i.outerHTML=a.lute.SpinVditorDOM(w),(0,W.ib)(a[a.currentMode].element,o),qe(a),Kt(a),r.preventDefault(),!0}if(Pr(i.innerHTML)&&i.previousElementSibling){var z="",q=i.innerHTML.trimRight().split(`
`);return q.length>1&&(q.pop(),z='<p data-block="0">'.concat(q.join(`
`),"</p>")),i.insertAdjacentHTML("afterend","".concat(z,`<hr data-block="0"><p data-block="0"><wbr>
</p>`)),i.remove(),(0,W.ib)(a[a.currentMode].element,o),qe(a),Kt(a),r.preventDefault(),!0}if(_n(i.innerHTML))return a.currentMode==="wysiwyg"?i.outerHTML=a.lute.SpinVditorDOM(i.innerHTML+`<p data-block="0"><wbr>
</p>`):i.outerHTML=a.lute.SpinVditorIRDOM(i.innerHTML+`<p data-block="0"><wbr>
</p>`),(0,W.ib)(a[a.currentMode].element,o),qe(a),Kt(a),r.preventDefault(),!0}if(o.collapsed&&i.previousElementSibling&&r.key==="Backspace"&&!(0,v.yl)(r)&&!r.altKey&&!r.shiftKey&&i.textContent.trimRight().split(`
`).length>1&&(0,W.im)(i,a[a.currentMode].element,o).start===0){var D=(0,A.DX)(i.previousElementSibling);return D.textContent.endsWith(`
`)||(D.textContent=D.textContent+`
`),D.parentElement.insertAdjacentHTML("beforeend","<wbr>".concat(i.innerHTML)),i.remove(),(0,W.ib)(a[a.currentMode].element,o),!1}return!1}},gs=function(r,a,i){for(var o="",l=0;l<i.parentElement.childElementCount;l++)o+='<td align="'.concat(i.parentElement.children[l].getAttribute("align"),'"> </td>');i.tagName==="TH"?i.parentElement.parentElement.insertAdjacentHTML("afterend","<tbody><tr>".concat(o,"</tr></tbody>")):i.parentElement.insertAdjacentHTML("afterend","<tr>".concat(o,"</tr>")),qe(r)},Qr=function(r,a,i){for(var o="",l=0;l<i.parentElement.childElementCount;l++)i.tagName==="TH"?o+='<th align="'.concat(i.parentElement.children[l].getAttribute("align"),'"> </th>'):o+='<td align="'.concat(i.parentElement.children[l].getAttribute("align"),'"> </td>');if(i.tagName==="TH"){i.parentElement.parentElement.insertAdjacentHTML("beforebegin","<thead><tr>".concat(o,"</tr></thead>")),a.insertNode(document.createElement("wbr"));var p=i.parentElement.innerHTML.replace(/<th>/g,"<td>").replace(/<\/th>/g,"</td>");i.parentElement.parentElement.nextElementSibling.insertAdjacentHTML("afterbegin",p),i.parentElement.parentElement.remove(),(0,W.ib)(r.ir.element,a)}else i.parentElement.insertAdjacentHTML("beforebegin","<tr>".concat(o,"</tr>"));qe(r)},wn=function(r,a,i,o){o===void 0&&(o="afterend");for(var l=0,p=i.previousElementSibling;p;)l++,p=p.previousElementSibling;for(var w=0;w<a.rows.length;w++)w===0?a.rows[w].cells[l].insertAdjacentHTML(o,"<th> </th>"):a.rows[w].cells[l].insertAdjacentHTML(o,"<td> </td>");qe(r)},ki=function(r,a,i){if(i.tagName==="TD"){var o=i.parentElement.parentElement;i.parentElement.previousElementSibling?a.selectNodeContents(i.parentElement.previousElementSibling.lastElementChild):a.selectNodeContents(o.previousElementSibling.lastElementChild.lastElementChild),o.childElementCount===1?o.remove():i.parentElement.remove(),a.collapse(!1),(0,W.Hc)(a),qe(r)}},Fr=function(r,a,i,o){for(var l=0,p=o.previousElementSibling;p;)l++,p=p.previousElementSibling;(o.previousElementSibling||o.nextElementSibling)&&(a.selectNodeContents(o.previousElementSibling||o.nextElementSibling),a.collapse(!0));for(var w=0;w<i.rows.length;w++){var z=i.rows[w].cells;if(z.length===1){i.remove(),An(r);break}z[l].remove()}(0,W.Hc)(a),qe(r)},Kn=function(r,a,i){var o=i.startContainer,l=(0,A.lG)(o,"TD")||(0,A.lG)(o,"TH");if(l){if(!(0,v.yl)(a)&&!a.altKey&&a.key==="Enter"){(!l.lastElementChild||l.lastElementChild&&(!l.lastElementChild.isSameNode(l.lastChild)||l.lastElementChild.tagName!=="BR"))&&l.insertAdjacentHTML("beforeend","<br>");var p=document.createElement("br");return i.insertNode(p),i.setStartAfter(p),qe(r),Kt(r),a.preventDefault(),!0}if(a.key==="Tab"){if(a.shiftKey)return yr(l,i),a.preventDefault(),!0;var w=l.nextElementSibling;return w||(l.parentElement.nextElementSibling?w=l.parentElement.nextElementSibling.firstElementChild:l.parentElement.parentElement.tagName==="THEAD"&&l.parentElement.parentElement.nextElementSibling?w=l.parentElement.parentElement.nextElementSibling.firstElementChild.firstElementChild:w=null),w&&(i.selectNodeContents(w),(0,W.Hc)(i)),a.preventDefault(),!0}var z=l.parentElement.parentElement.parentElement;if(a.key==="ArrowUp"){if(a.preventDefault(),l.tagName==="TH")return z.previousElementSibling?(i.selectNodeContents(z.previousElementSibling),i.collapse(!1),(0,W.Hc)(i)):Un(r,"beforebegin"),!0;for(var q=0,D=l.parentElement;q<D.cells.length&&!D.cells[q].isSameNode(l);q++);var V=D.previousElementSibling;return V||(V=D.parentElement.previousElementSibling.firstChild),i.selectNodeContents(V.cells[q]),i.collapse(!1),(0,W.Hc)(i),!0}if(a.key==="ArrowDown"){a.preventDefault();var D=l.parentElement;if(!D.nextElementSibling&&l.tagName==="TD")return z.nextElementSibling?(i.selectNodeContents(z.nextElementSibling),i.collapse(!0),(0,W.Hc)(i)):Un(r,"afterend"),!0;for(var q=0;q<D.cells.length&&!D.cells[q].isSameNode(l);q++);var w=D.nextElementSibling;return w||(w=D.parentElement.nextElementSibling.firstChild),i.selectNodeContents(w.cells[q]),i.collapse(!0),(0,W.Hc)(i),!0}if(r.currentMode==="wysiwyg"&&!(0,v.yl)(a)&&a.key==="Enter"&&!a.shiftKey&&a.altKey){var Q=r.wysiwyg.popover.querySelector(".vditor-input");return Q.focus(),Q.select(),a.preventDefault(),!0}if(!(0,v.yl)(a)&&!a.shiftKey&&!a.altKey&&a.key==="Backspace"&&i.startOffset===0&&i.toString()===""){var ce=yr(l,i,!1);return!ce&&z&&(z.textContent.trim()===""?(z.outerHTML=`<p data-block="0"><wbr>
</p>`,(0,W.ib)(r[r.currentMode].element,i)):(i.setStartBefore(z),i.collapse(!0)),qe(r)),a.preventDefault(),!0}if(bt("⇧⌘F",a))return Qr(r,i,l),a.preventDefault(),!0;if(bt("⌘=",a))return gs(r,i,l),a.preventDefault(),!0;if(bt("⇧⌘G",a))return wn(r,z,l,"beforebegin"),a.preventDefault(),!0;if(bt("⇧⌘=",a))return wn(r,z,l),a.preventDefault(),!0;if(bt("⌘-",a))return ki(r,i,l),a.preventDefault(),!0;if(bt("⇧⌘-",a))return Fr(r,i,z,l),a.preventDefault(),!0;if(bt("⇧⌘L",a)){if(r.currentMode==="ir")return Si(z,"left"),qe(r),a.preventDefault(),!0;var ye=r.wysiwyg.popover.querySelector('[data-type="left"]');if(ye)return ye.click(),a.preventDefault(),!0}if(bt("⇧⌘C",a)){if(r.currentMode==="ir")return Si(z,"center"),qe(r),a.preventDefault(),!0;var ye=r.wysiwyg.popover.querySelector('[data-type="center"]');if(ye)return ye.click(),a.preventDefault(),!0}if(bt("⇧⌘R",a)){if(r.currentMode==="ir")return Si(z,"right"),qe(r),a.preventDefault(),!0;var ye=r.wysiwyg.popover.querySelector('[data-type="right"]');if(ye)return ye.click(),a.preventDefault(),!0}}return!1},xi=function(r,a,i,o){if(i.tagName==="PRE"&&bt("⌘A",a))return o.selectNodeContents(i.firstElementChild),a.preventDefault(),!0;if(r.options.tab&&a.key==="Tab"&&!a.shiftKey&&o.toString()==="")return o.insertNode(document.createTextNode(r.options.tab)),o.collapse(!1),qe(r),a.preventDefault(),!0;if(a.key==="Backspace"&&!(0,v.yl)(a)&&!a.shiftKey&&!a.altKey){var l=(0,W.im)(i,r[r.currentMode].element,o);if((l.start===0||l.start===1&&i.innerText===`
`)&&o.toString()==="")return i.parentElement.outerHTML='<p data-block="0"><wbr>'.concat(i.firstElementChild.innerHTML,"</p>"),(0,W.ib)(r[r.currentMode].element,o),qe(r),a.preventDefault(),!0}return!(0,v.yl)(a)&&!a.altKey&&a.key==="Enter"?(i.firstElementChild.textContent.endsWith(`
`)||i.firstElementChild.insertAdjacentText("beforeend",`
`),o.extractContents(),o.insertNode(document.createTextNode(`
`)),o.collapse(!1),(0,W.Hc)(o),(0,v.vU)()||(r.currentMode==="wysiwyg"?Aa(r,o):At(r,o)),Kt(r),a.preventDefault(),!0):!1},Ua=function(r,a,i,o){var l,p=a.startContainer,w=(0,A.lG)(p,"BLOCKQUOTE");if(w&&a.toString()===""){if(o&&i.key==="Enter"&&!(0,v.yl)(i)&&!i.shiftKey&&!i.altKey&&o.parentElement.isSameNode(w)&&(0,A.lG)(w.parentElement,"LI")&&(a.collapsed||!a.cloneContents().firstElementChild)&&o.innerHTML.replace(b.g.ZWSP,"")!==`
`&&o.innerHTML.replace(b.g.ZWSP,"")!==""){var z=a.cloneRange();z.setEnd(o,o.childNodes.length);var q=document.createElement("p");return q.setAttribute("data-block","0"),q.appendChild(z.extractContents()),o.insertAdjacentElement("afterend",q),a.setStart(q,0),a.collapse(!0),(0,W.Hc)(a),qe(r),i.preventDefault(),!0}if(i.key==="Backspace"&&!(0,v.yl)(i)&&!i.shiftKey&&!i.altKey&&(0,W.im)(w,r[r.currentMode].element,a).start===0)return a.insertNode(document.createElement("wbr")),w.outerHTML=w.innerHTML,(0,W.ib)(r[r.currentMode].element,a),qe(r),i.preventDefault(),!0;if(o&&i.key==="Enter"&&!(0,v.yl)(i)&&!i.shiftKey&&!i.altKey&&o.parentElement.tagName==="BLOCKQUOTE"){var D=!1;if(o.innerHTML.replace(b.g.ZWSP,"")===`
`||o.innerHTML.replace(b.g.ZWSP,"")===""?(D=!0,o.remove()):o.innerHTML.endsWith(`

`)&&(0,W.im)(o,r[r.currentMode].element,a).start===o.textContent.length-1&&(o.innerHTML=o.innerHTML.substr(0,o.innerHTML.length-2),D=!0),D)return w.insertAdjacentHTML("afterend",'<p data-block="0">'.concat(b.g.ZWSP,`<wbr>
</p>`)),(0,W.ib)(r[r.currentMode].element,a),qe(r),i.preventDefault(),!0}var V=(0,A.F9)(p);if(r.currentMode==="wysiwyg"&&V&&bt("⇧⌘;",i))return a.insertNode(document.createElement("wbr")),V.outerHTML='<blockquote data-block="0">'.concat(V.outerHTML,"</blockquote>"),(0,W.ib)(r.wysiwyg.element,a),ht(r),i.preventDefault(),!0;var Q=w.parentElement.tagName==="LI"?w.parentElement:null,ce=!w.nextElementSibling&&((l=Q?.nextElementSibling)===null||l===void 0?void 0:l.tagName)==="LI"?Q:w;if(za(r,i,a,w,ce))return!0;if(i.key==="ArrowUp"&&Q&&!w.previousElementSibling)return!1;if(br(r,i,a,w,w))return!0}return!1},ms=function(r,a,i){var o=a.startContainer,l=(0,A.lG)(o,"LI");if(l&&l.classList.contains("vditor-task")){if(bt("⇧⌘J",i)){var p=l.firstElementChild;return p.checked?p.removeAttribute("checked"):p.setAttribute("checked","checked"),qe(r),i.preventDefault(),!0}if(i.key==="Backspace"&&!(0,v.yl)(i)&&!i.shiftKey&&!i.altKey&&a.toString()===""&&a.startOffset===1&&(o.nodeType===3&&o.previousSibling&&o.previousSibling.tagName==="INPUT"||o.nodeType!==3)){var w=l.previousElementSibling;if(l.querySelector("input").remove(),w){var z=(0,A.DX)(w);z.parentElement.insertAdjacentHTML("beforeend","<wbr>"+l.innerHTML.trim()),l.remove()}else l.parentElement.insertAdjacentHTML("beforebegin",'<p data-block="0"><wbr>'.concat(l.innerHTML.trim()||`
`,"</p>")),l.nextElementSibling?l.remove():l.parentElement.remove();return(0,W.ib)(r[r.currentMode].element,a),qe(r),i.preventDefault(),!0}if(i.key==="Enter"&&!(0,v.yl)(i)&&!i.shiftKey&&!i.altKey){if(l.textContent.trim()==="")if((0,A.fb)(l.parentElement,"vditor-task")){var q=(0,A.O9)(o);q&&hs(r,l,a,q)}else if(l.nextElementSibling){var D="",V="",Q=!1;Array.from(l.parentElement.children).forEach(function(be){l.isSameNode(be)?Q=!0:Q?D+=be.outerHTML:V+=be.outerHTML});var ce=l.parentElement.tagName,ye=l.parentElement.tagName==="OL"?"":' data-marker="'.concat(l.parentElement.getAttribute("data-marker"),'"'),fe="";V&&(fe=l.parentElement.tagName==="UL"?"":' start="1"',V="<".concat(ce,' data-tight="true"').concat(ye,' data-block="0">').concat(V,"</").concat(ce,">")),l.parentElement.outerHTML="".concat(V,`<p data-block="0"><wbr>
</p><`).concat(ce,`
 data-tight="true"`).concat(ye,' data-block="0"').concat(fe,">").concat(D,"</").concat(ce,">")}else l.parentElement.insertAdjacentHTML("afterend",`<p data-block="0"><wbr>
</p>`),l.parentElement.querySelectorAll("li").length===1?l.parentElement.remove():l.remove();else o.nodeType!==3&&a.startOffset===0&&o.firstChild.tagName==="INPUT"?a.setStart(o.childNodes[1],1):(a.setEndAfter(l.lastChild),l.insertAdjacentHTML("afterend",'<li class="vditor-task" data-marker="'.concat(l.getAttribute("data-marker"),'"><input type="checkbox"> <wbr></li>')),document.querySelector("wbr").after(a.extractContents()));return(0,W.ib)(r[r.currentMode].element,a),qe(r),Kt(r),i.preventDefault(),!0}}return!1},qa=function(r,a,i,o){if(a.startContainer.nodeType!==3){var l=a.startContainer.children[a.startOffset];if(l&&l.tagName==="HR")return a.selectNodeContents(l.previousElementSibling),a.collapse(!1),i.preventDefault(),!0}if(o){var p=o.previousElementSibling;if(p&&(0,W.im)(o,r[r.currentMode].element,a).start===0&&((0,v.vU)()&&p.tagName==="HR"||p.tagName==="TABLE")){if(p.tagName==="TABLE"){var w=p.lastElementChild.lastElementChild.lastElementChild;w.innerHTML=w.innerHTML.trimLeft()+"<wbr>"+o.textContent.trim(),o.remove()}else p.remove();return(0,W.ib)(r[r.currentMode].element,a),qe(r),i.preventDefault(),!0}}return!1},Ga=function(r){(0,v.vU)()&&r.startContainer.nodeType!==3&&r.startContainer.tagName==="HR"&&r.setStartBefore(r.startContainer)},ys=function(r,a,i){var o,l;if(!(0,v.vU)())return!1;if(r.key==="ArrowUp"&&a&&((o=a.previousElementSibling)===null||o===void 0?void 0:o.tagName)==="TABLE"){var p=a.previousElementSibling;return i.selectNodeContents(p.rows[p.rows.length-1].lastElementChild),i.collapse(!1),r.preventDefault(),!0}return r.key==="ArrowDown"&&a&&((l=a.nextElementSibling)===null||l===void 0?void 0:l.tagName)==="TABLE"?(i.selectNodeContents(a.nextElementSibling.rows[0].cells[0]),i.collapse(!0),r.preventDefault(),!0):!1},Xt=function(r,a,i){return Tl(void 0,void 0,void 0,function(){var o,l,p,w,z,q,D,V,Q,ce,ye,fe,be,we,Te,Ce,je,ke;return gn(this,function(Re){switch(Re.label){case 0:return(r.currentMode==="sv"?r.sv.element.disabled:r[r.currentMode].element.getAttribute("contenteditable")!=="true")?[2]:(a.stopPropagation(),a.preventDefault(),"clipboardData"in a?(o=a.clipboardData.getData("text/html"),l=a.clipboardData.getData("text/plain"),p=a.clipboardData.files):(o=a.dataTransfer.getData("text/html"),l=a.dataTransfer.getData("text/plain"),a.dataTransfer.types.includes("Files")&&(p=a.dataTransfer.items)),w={},z=function(Pe,nt){if(!nt)return["",Lute.WalkContinue];var Jt=Pe.__internal_object__.Parent;if(Jt.Type===33&&Jt.LinkType===3)return["",Lute.WalkContinue];if(r.options.upload.renderLinkDest)return r.options.upload.renderLinkDest(r,Pe,nt);var kt=Pe.TokensStr();if(Pe.__internal_object__.Parent.Type===34&&kt&&kt.indexOf("file://")===-1&&r.options.upload.linkToImgUrl){var pt=new XMLHttpRequest;pt.open("POST",r.options.upload.linkToImgUrl),r.options.upload.token&&pt.setRequestHeader("X-Upload-Token",r.options.upload.token),r.options.upload.withCredentials&&(pt.withCredentials=!0),Mt(r,pt),pt.setRequestHeader("Content-Type","application/json; charset=utf-8"),pt.onreadystatechange=function(){if(pt.readyState===XMLHttpRequest.DONE){if(pt.status===200){var Ge=pt.responseText;r.options.upload.linkToImgFormat&&(Ge=r.options.upload.linkToImgFormat(pt.responseText));var rt=JSON.parse(Ge);if(rt.code!==0){r.tip.show(rt.msg);return}var Xn=rt.data.originalURL;if(r.currentMode==="sv"){var $t=r.sv.element.selectionStart,xr=r.sv.element.selectionEnd;r.sv.element.value=r.sv.element.value.split(Xn).join(rt.data.url),r.sv.element.setSelectionRange($t,xr)}else{var qn=r[r.currentMode].element.querySelector('img[src="'.concat(Xn,'"]'));qn.src=rt.data.url,r.currentMode==="ir"&&(qn.previousElementSibling.previousElementSibling.innerHTML=rt.data.url)}qe(r)}else r.tip.show(pt.responseText);r.options.upload.linkToImgCallback&&r.options.upload.linkToImgCallback(pt.responseText)}},pt.send(JSON.stringify({url:kt}))}return r.currentMode==="ir"?['<span class="vditor-ir__marker vditor-ir__marker--link">'.concat(Lute.EscapeHTMLStr(kt),"</span>"),Lute.WalkContinue]:r.currentMode==="wysiwyg"?["",Lute.WalkContinue]:["",Lute.WalkContinue]},(o.replace(/&amp;/g,"&").replace(/<(|\/)(html|body|meta)[^>]*?>/ig,"").trim()==='<a href="'.concat(l,'">').concat(l,"</a>")||o.replace(/&amp;/g,"&").replace(/<(|\/)(html|body|meta)[^>]*?>/ig,"").trim()==='<!--StartFragment--><a href="'.concat(l,'">').concat(l,"</a><!--EndFragment-->"))&&(o=""),q=new DOMParser().parseFromString(o,"text/html"),q.body&&(o=q.body.innerHTML),o=Lute.Sanitize(o),r.wysiwyg.getComments(r),D=r[r.currentMode].element.scrollHeight,V=le(o,l,r.currentMode),Q=r.currentMode==="sv"?(0,A.a1)(a.target,"data-type","code-block"):(0,A.lG)(a.target,"CODE"),ce=r.currentMode==="wysiwyg"&&((0,A.lG)((0,W.zh)(r).startContainer,"TD")||(0,A.lG)((0,W.zh)(r).startContainer,"TH")),ce&&/[\r\n]/.test(l)?((0,W.oC)(Lute.EscapeHTMLStr(l).replace(/\r\n|\r|\n/g,"<br>"),r),[3,11]):[3,1]);case 1:return Q?(r.currentMode==="sv"?document.execCommand("insertHTML",!1,l.replace(/&/g,"&amp;").replace(/</g,"&lt;")):(ye=(0,W.im)(a.target,r[r.currentMode].element),Q.parentElement.tagName!=="PRE"&&(l+=b.g.ZWSP),Q.textContent=Q.textContent.substring(0,ye.start)+l+Q.textContent.substring(ye.end),(0,W.$j)(ye.start+l.length,ye.start+l.length,Q.parentElement),!((ke=Q.parentElement)===null||ke===void 0)&&ke.nextElementSibling.classList.contains("vditor-".concat(r.currentMode,"__preview"))&&(Q.parentElement.nextElementSibling.innerHTML=Q.outerHTML,me(Q.parentElement.nextElementSibling,r))),[3,11]):[3,2];case 2:return V?(i.pasteCode(V),[3,11]):[3,3];case 3:return o.trim()===""?[3,6]:(fe=document.createElement("div"),fe.innerHTML=o,r.options.upload.base64ToLink?[3,5]:[4,Sr(r,fe,("clipboardData"in a?a.clipboardData:a.dataTransfer).getData("text/rtf"))]);case 4:Re.sent(),Re.label=5;case 5:return fe.querySelectorAll("[style]").forEach(function(Pe){Pe.removeAttribute("style")}),fe.querySelectorAll(".vditor-copy").forEach(function(Pe){Pe.remove()}),r.currentMode==="ir"?(w.HTML2VditorIRDOM={renderLinkDest:z},r.lute.SetJSRenderers({renderers:w}),(0,W.oC)(r.lute.HTML2VditorIRDOM(fe.innerHTML),r)):r.currentMode==="wysiwyg"?(w.HTML2VditorDOM={renderLinkDest:z},r.lute.SetJSRenderers({renderers:w}),(0,W.oC)(r.lute.HTML2VditorDOM(fe.innerHTML),r)):Be(r,r.lute.HTML2Md(fe.innerHTML).trimRight()),r.outline.render(r),[3,11];case 6:return p.length>0?r.options.upload.url||r.options.upload.handler?[4,ar(r,p)]:[3,8]:[3,10];case 7:return Re.sent(),[3,9];case 8:be=new FileReader,"clipboardData"in a?(p=a.clipboardData.files,we=p[0]):a.dataTransfer.types.includes("Files")&&(p=a.dataTransfer.items,we=p[0].getAsFile()),we&&we.type.startsWith("image")&&(be.readAsDataURL(we),be.onload=function(){var Pe="";r.currentMode==="wysiwyg"?Pe+='<img alt="'.concat(we.name,'" src="').concat(be.result.toString(),`">
`):Pe+="![".concat(we.name,"](").concat(be.result.toString(),`)
`),r.currentMode==="sv"?(Be(r,Pe),qe(r)):document.execCommand("insertHTML",!1,Pe)}),Re.label=9;case 9:return[3,11];case 10:l.trim()!==""&&p.length===0&&(Te=r.currentMode==="sv"?r.sv.element.value.substring(r.sv.element.selectionStart,r.sv.element.selectionEnd):(0,W.zh)(r).toString(),Te!==""&&r.lute.IsValidLinkDest(l)&&(l="[".concat(Te,"](").concat(l,")")),r.currentMode==="ir"?(w.Md2VditorIRDOM={renderLinkDest:z},r.lute.SetJSRenderers({renderers:w}),(0,W.oC)(Lute.Sanitize(r.lute.Md2VditorIRDOM(l)),r)):r.currentMode==="wysiwyg"?(w.Md2VditorDOM={renderLinkDest:z},r.lute.SetJSRenderers({renderers:w}),(0,W.oC)(Lute.Sanitize(r.lute.Md2VditorDOM(l)),r)):Be(r,l),r.outline.render(r)),Re.label=11;case 11:return r.currentMode!=="sv"&&(Ce=(0,A.F9)((0,W.zh)(r).startContainer),Ce&&(je=(0,W.zh)(r),r[r.currentMode].element.querySelectorAll("wbr").forEach(function(Pe){Pe.remove()}),je.insertNode(document.createElement("wbr")),r.currentMode==="wysiwyg"?Ce.outerHTML=r.lute.SpinVditorDOM(Ce.outerHTML):Ce.outerHTML=r.lute.SpinVditorIRDOM(Ce.outerHTML),(0,W.ib)(r[r.currentMode].element,je)),r[r.currentMode].element.querySelectorAll(".vditor-".concat(r.currentMode,"__preview[data-render='2']")).forEach(function(Pe){me(Pe,r)})),r.wysiwyg.triggerRemoveComment(r),qe(r),r[r.currentMode].element.scrollHeight-D>Math.min(r[r.currentMode].element.clientHeight,window.innerHeight)/2&&Kt(r),[2]}})})},Sr=function(r,a,i){return Tl(void 0,void 0,void 0,function(){var o,l,p,w,z,q,D,V,Q,be,ce,ye,fe,be,we,Te;return gn(this,function(Ce){switch(Ce.label){case 0:if(!i)return[2];if(o=/{\\pict[\s\S]+?\\bliptag-?\d+(\\blipupi-?\d+)?({\\\*\\blipuid\s?[\da-fA-F]+)?[\s}]*?/,l=new RegExp("(?:("+o.source+"))([\\da-fA-F\\s]+)\\}","g"),p=i.match(l),w=[],p)for(z=0,q=p;z<q.length;z++)D=q[z],V=void 0,D.includes("\\pngblip")?V="image/png":D.includes("\\jpegblip")&&(V="image/jpeg"),V&&w.push({hex:D.replace(o,"").replace(/[^\da-fA-F]/g,""),type:V});for(Q=[],Jr(a,function(je){if(je.tagName==="V:SHAPE")return Jr(je,function(ke){ke.tagName==="V:IMAGEDATA"&&Q.push({shape:je,img:ke})}),!1}),be=0;be<Q.length;be++)ce=document.createElement("img"),ye="data:"+w[be].type+";base64,"+btoa((w[be].hex.match(/\w{2}/g)||[]).map(function(je){return String.fromCharCode(parseInt(je,16))}).join("")),ce.src=ye,ce.title=Q[be].img.getAttribute("title"),Q[be].shape.parentNode.replaceChild(ce,Q[be].shape);fe=a.querySelectorAll("img"),be=0,Ce.label=1;case 1:return be<fe.length?(we=fe[be].src||"",we?(Te=fe[be],[4,r.options.upload.base64ToLink(we)]):[3,3]):[3,4];case 2:Te.src=Ce.sent(),Ce.label=3;case 3:return be++,[3,1];case 4:return[2]}})})},Jr=function(r,a){var i=a(r);if(i!==!1)for(var o=0;o<r.children.length;o++)Jr(r.children[o],a)},$r,_l=function(r){var a,i;r.hint.render(r);var o=(0,W.zh)(r).startContainer,l=(0,A.a1)(o,"data-type","code-block-info");if(l)if(l.textContent.replace(b.g.ZWSP,"")===""&&r.hint.recentLanguage){l.textContent=b.g.ZWSP+r.hint.recentLanguage;var p=(0,W.zh)(r);p.selectNodeContents(l)}else{var w=[],z=l.textContent.substring(0,(0,W.im)(l,r.ir.element).start).replace(b.g.ZWSP,"");(r.options.preview.hljs.langs||b.g.ALIAS_CODE_LANGUAGES.concat(((i=(a=window.hljs)===null||a===void 0?void 0:a.listLanguages())!==null&&i!==void 0?i:[]).sort())).forEach(function(q){q.indexOf(z.toLowerCase())>-1&&w.push({html:q,value:q})}),r.hint.genHTML(w,z,r)}},Mn=function(r,a){a===void 0&&(a={enableAddUndoStack:!0,enableHint:!1,enableInput:!0}),(0,S.W)(r.ir.element,"ir",r.options.preview.markdown.imageCaption),a.enableHint&&_l(r),clearTimeout(r.ir.processTimeoutId),r.ir.processTimeoutId=window.setTimeout(function(){if(!r.ir.composingLock){var i=O(r);typeof r.options.input=="function"&&a.enableInput&&r.options.input(i),r.options.counter.enable&&r.counter.render(r,i),r.options.cache.enable&&(0,v.pK)()&&(localStorage.setItem(r.options.cache.id,i),r.options.cache.after&&r.options.cache.after(i)),r.devtools&&r.devtools.renderEchart(r),a.enableAddUndoStack&&r.undo.addToUndoStack(r)}},r.options.undoDelay)},Er=function(r,a){var i=(0,W.zh)(r),o=(0,A.F9)(i.startContainer)||i.startContainer;if(o){var l=o.querySelector(".vditor-ir__marker--heading");l?l.innerHTML=a:(o.insertAdjacentText("afterbegin",a),i.selectNodeContents(o),i.collapse(!1)),At(r,i.cloneRange()),La(r)}},lr=function(r,a,i){var o=(0,A.a1)(r.startContainer,"data-type",i);if(o){var l=!r.collapsed;if(o.firstElementChild.remove(),o.lastElementChild.remove(),l){var p=r.cloneRange();p.collapse(!1),p.insertNode(document.createElement("wbr"))}r.insertNode(document.createElement("wbr"));var w=document.createElement("div");if(w.innerHTML=a.lute.SpinVditorIRDOM(o.outerHTML),o.outerHTML=w.firstElementChild.innerHTML.trim(),l){(0,W.ib)(a.ir.element,r);var z=a.ir.element.querySelector("wbr");r.setEndBefore(z),z.remove(),(0,W.Hc)(r)}}},Ti=function(r,a,i,o){var l=(0,W.zh)(r),p=a.getAttribute("data-type"),w=l.startContainer;w.nodeType===3&&(w=w.parentElement);var z=!0;if(a.classList.contains("vditor-menu--current"))if(p==="quote"){var q=(0,A.lG)(w,"BLOCKQUOTE");q&&(l.insertNode(document.createElement("wbr")),q.outerHTML=q.innerHTML.trim()===""?'<p data-block="0">'.concat(q.innerHTML,"</p>"):q.innerHTML)}else if(p==="link"){var D=(0,A.a1)(l.startContainer,"data-type","a");if(D){var V=(0,A.fb)(l.startContainer,"vditor-ir__link");V?(l.insertNode(document.createElement("wbr")),D.outerHTML=V.innerHTML):D.outerHTML=D.querySelector(".vditor-ir__link").innerHTML+"<wbr>"}}else p==="italic"?lr(l,r,"em"):p==="bold"?lr(l,r,"strong"):p==="strike"?lr(l,r,"s"):p==="inline-code"?lr(l,r,"code"):(p==="check"||p==="list"||p==="ordered-list")&&(Ba(r,l,p),z=!1,a.classList.remove("vditor-menu--current"));else{r.ir.element.childNodes.length===0&&(r.ir.element.innerHTML='<p data-block="0"><wbr></p>',(0,W.ib)(r.ir.element,l));var Q=(0,A.F9)(l.startContainer);if(p==="line"){if(Q){var ce=`<hr data-block="0"><p data-block="0"><wbr>
</p>`;Q.innerHTML.trim()===""?Q.outerHTML=ce:Q.insertAdjacentHTML("afterend",ce)}}else if(p==="quote")Q&&(l.insertNode(document.createElement("wbr")),Q.outerHTML='<blockquote data-block="0">'.concat(Q.outerHTML,"</blockquote>"),z=!1,a.classList.add("vditor-menu--current"));else if(p==="link"){var ye=void 0;l.toString()===""?ye="".concat(i,"<wbr>").concat(o):ye="".concat(i).concat(l.toString()).concat(o.replace(")","<wbr>)")),document.execCommand("insertHTML",!1,ye),z=!1,a.classList.add("vditor-menu--current")}else if(p==="italic"||p==="bold"||p==="strike"||p==="inline-code"||p==="code"||p==="table"){var ye=void 0,fe=!1;l.toString()===""?ye="".concat(i,"<wbr>").concat(o):(p==="code"?ye="".concat(i,`
`).concat(l.toString(),"<wbr>").concat(o):p==="table"?ye="".concat(i).concat(l.toString(),"<wbr>").concat(o):(ye="".concat(i,"<wbr>").concat(l.toString(),"<wbr>").concat(o),fe=!0),l.deleteContents()),(p==="table"||p==="code")&&(ye=`
`+ye+`

`);var be=document.createElement("span");if(be.innerHTML=ye,l.insertNode(be),At(r,l),fe){var we=r.ir.element.querySelector("wbr");l.setEndBefore(we),we.remove(),(0,W.Hc)(l)}p==="table"&&(l.selectNodeContents(getSelection().getRangeAt(0).startContainer.parentElement),(0,W.Hc)(l))}else(p==="check"||p==="list"||p==="ordered-list")&&(Ba(r,l,p,!1),z=!1,M(r.toolbar.elements,["check","list","ordered-list"]),a.classList.add("vditor-menu--current"))}(0,W.ib)(r.ir.element,l),Mn(r),z&&La(r)},Ml=function(r,a,i,o){function l(p){return p instanceof i?p:new i(function(w){w(p)})}return new(i||(i=Promise))(function(p,w){function z(V){try{D(o.next(V))}catch(Q){w(Q)}}function q(V){try{D(o.throw(V))}catch(Q){w(Q)}}function D(V){V.done?p(V.value):l(V.value).then(z,q)}D((o=o.apply(r,a||[])).next())})},du=function(r,a){var i={label:0,sent:function(){if(p[0]&1)throw p[1];return p[1]},trys:[],ops:[]},o,l,p,w;return w={next:z(0),throw:z(1),return:z(2)},typeof Symbol=="function"&&(w[Symbol.iterator]=function(){return this}),w;function z(D){return function(V){return q([D,V])}}function q(D){if(o)throw new TypeError("Generator is already executing.");for(;w&&(w=0,D[0]&&(i=0)),i;)try{if(o=1,l&&(p=D[0]&2?l.return:D[0]?l.throw||((p=l.return)&&p.call(l),0):l.next)&&!(p=p.call(l,D[1])).done)return p;switch(l=0,p&&(D=[D[0]&2,p.value]),D[0]){case 0:case 1:p=D;break;case 4:return i.label++,{value:D[1],done:!1};case 5:i.label++,l=D[1],D=[0];continue;case 7:D=i.ops.pop(),i.trys.pop();continue;default:if(p=i.trys,!(p=p.length>0&&p[p.length-1])&&(D[0]===6||D[0]===2)){i=0;continue}if(D[0]===3&&(!p||D[1]>p[0]&&D[1]<p[3])){i.label=D[1];break}if(D[0]===6&&i.label<p[1]){i.label=p[1],p=D;break}if(p&&i.label<p[2]){i.label=p[2],i.ops.push(D);break}p[2]&&i.ops.pop(),i.trys.pop();continue}D=a.call(r,i)}catch(V){D=[6,V],l=0}finally{o=p=0}if(D[0]&5)throw D[1];return{value:D[0]?D[1]:void 0,done:!0}}},gu=(function(){function r(a){var i=this;this.splitChar="",this.lastIndex=-1,this.fillEmoji=function(o,l){if(i.element.style.display="none",l.currentMode!=="sv"){var p=decodeURIComponent(o.getAttribute("data-value")),w=window.getSelection().getRangeAt(0);if(l.currentMode==="ir"){var z=(0,A.a1)(w.startContainer,"data-type","code-block-info");if(z){z.textContent=b.g.ZWSP+p.trimRight(),w.selectNodeContents(z),w.collapse(!1),Mn(l),z.parentElement.querySelectorAll("code").forEach(function(Q){Q.className="language-"+p.trimRight()}),me(z.parentElement.querySelector(".vditor-ir__preview"),l),i.recentLanguage=p.trimRight();return}}if(l.currentMode==="wysiwyg"&&w.startContainer.nodeType!==3){var q=w.startContainer,D=void 0;if(q.classList.contains("vditor-input")?D=q:D=q.firstElementChild,D&&D.classList.contains("vditor-input")){D.value=p.trimRight(),w.selectNodeContents(D),w.collapse(!1),D.dispatchEvent(new CustomEvent("input",{detail:1})),i.recentLanguage=p.trimRight();return}}if(w.setStart(w.startContainer,i.lastIndex),w.deleteContents(),l.options.hint.parse?l.currentMode==="wysiwyg"?(0,W.oC)(l.lute.SpinVditorDOM(p),l):(0,W.oC)(l.lute.SpinVditorIRDOM(p),l):(0,W.oC)(p,l),i.splitChar===":"&&p.indexOf(":")>-1&&w.insertNode(document.createTextNode(" ")),w.collapse(!1),(0,W.Hc)(w),l.currentMode==="wysiwyg"){var V=(0,A.fb)(w.startContainer,"vditor-wysiwyg__block");V&&V.lastElementChild.classList.contains("vditor-wysiwyg__preview")&&(V.lastElementChild.innerHTML=V.firstElementChild.innerHTML,me(V.lastElementChild,l))}else if(l.currentMode==="ir"){var V=(0,A.fb)(w.startContainer,"vditor-ir__marker--pre");V&&V.nextElementSibling.classList.contains("vditor-ir__preview")&&(V.nextElementSibling.innerHTML=V.innerHTML,me(V.nextElementSibling,l))}qe(l)}},this.timeId=-1,this.element=document.createElement("div"),this.element.className="vditor-hint",this.recentLanguage="",a.push({key:":"})}return r.prototype.render=function(a){var i=this;if(a.currentMode==="sv"){this.element.style.display="none";return}if(window.getSelection().focusNode){var o,l=getSelection().getRangeAt(0);o=l.startContainer.textContent.substring(0,l.startOffset)||"";var p=this.getKey(o,a.options.hint.extend);if(typeof p>"u")this.element.style.display="none",clearTimeout(this.timeId);else if(this.splitChar===":"){var w=p===""?a.options.hint.emoji:a.lute.GetEmojis(),z=[];Object.keys(w).forEach(function(q){q.indexOf(p.toLowerCase())===0&&(w[q].indexOf(".")>-1?z.push({html:'<img src="'.concat(w[q],'" title=":').concat(q,':"/> :').concat(q,":"),value:":".concat(q,":")}):z.push({html:'<span class="vditor-hint__emoji">'.concat(w[q],"</span>").concat(q),value:w[q]}))}),this.genHTML(z,p,a)}else a.options.hint.extend.forEach(function(q){q.key===i.splitChar&&(clearTimeout(i.timeId),i.timeId=window.setTimeout(function(){return Ml(i,void 0,void 0,function(){var D;return du(this,function(V){switch(V.label){case 0:return D=this.genHTML,[4,q.hint(p)];case 1:return D.apply(this,[V.sent(),p,a]),[2]}})})},a.options.hint.delay))})}},r.prototype.genHTML=function(a,i,o){var l=this;if(a.length===0){this.element.style.display="none";return}var p=o[o.currentMode].element,w=(0,W.Ny)(p),z=w.left+(o.options.outline.position==="left"?o.outline.element.offsetWidth:0),q=w.top,D="";a.forEach(function(Q,ce){if(!(ce>7)){var ye=Q.html;if(i!==""){var fe=ye.lastIndexOf(">")+1,be=ye.substr(fe),we=be.toLowerCase().indexOf(i.toLowerCase());we>-1&&(be=be.substring(0,we)+"<b>"+be.substring(we,we+i.length)+"</b>"+be.substring(we+i.length),ye=ye.substr(0,fe)+be)}D+='<button type="button" data-value="'.concat(encodeURIComponent(Q.value),` "
`).concat(ce===0?"class='vditor-hint--current'":"","> ").concat(ye,"</button>")}}),this.element.innerHTML=D;var V=parseInt(document.defaultView.getComputedStyle(p,null).getPropertyValue("line-height"),10);this.element.style.top="".concat(q+(V||22),"px"),this.element.style.left="".concat(z,"px"),this.element.style.display="block",this.element.style.right="auto",this.element.querySelectorAll("button").forEach(function(Q){Q.addEventListener("click",function(ce){l.fillEmoji(Q,o),ce.preventDefault()})}),this.element.getBoundingClientRect().bottom>window.innerHeight&&(this.element.style.top="".concat(q-this.element.offsetHeight,"px")),this.element.getBoundingClientRect().right>window.innerWidth&&(this.element.style.left="auto",this.element.style.right="0")},r.prototype.select=function(a,i){if(this.element.querySelectorAll("button").length===0||this.element.style.display==="none")return!1;var o=this.element.querySelector(".vditor-hint--current");if(a.key==="ArrowDown")return a.preventDefault(),a.stopPropagation(),o.removeAttribute("class"),o.nextElementSibling?o.nextElementSibling.className="vditor-hint--current":this.element.children[0].className="vditor-hint--current",!0;if(a.key==="ArrowUp"){if(a.preventDefault(),a.stopPropagation(),o.removeAttribute("class"),o.previousElementSibling)o.previousElementSibling.className="vditor-hint--current";else{var l=this.element.children.length;this.element.children[l-1].className="vditor-hint--current"}return!0}else if(!(0,v.yl)(a)&&!a.shiftKey&&!a.altKey&&a.key==="Enter"&&!a.isComposing)return a.preventDefault(),a.stopPropagation(),this.fillEmoji(o,i),!0;return!1},r.prototype.getKey=function(a,i){var o=this;this.lastIndex=-1,this.splitChar="",i.forEach(function(D){var V=a.lastIndexOf(D.key);o.lastIndex<V&&(o.splitChar=D.key,o.lastIndex=V)});var l;if(this.lastIndex===-1)return l;var p=a.split(this.splitChar),w=p[p.length-1],z=32;if(p.length>1&&w.trim()===w)if(p.length===2&&p[0]===""&&p[1].length<z)l=p[1];else{var q=p[p.length-2].slice(-1);(0,T.X)(q)===" "&&w.length<z&&(l=w)}return l},r})(),Ll=function(r){return Array.from(r.children).find(function(a){return a.getAttribute("data-type")==="heading-marker"})},Ai=function(r,a){if(!(!r||!a||r.tagName!==a.tagName||r.getAttribute("data-marker")!==a.getAttribute("data-marker")||a.textContent.trim()===""||Ll(a))){var i=Ll(r);i&&(r.firstElementChild===i?a.insertBefore(i.cloneNode(!0),a.firstChild):r.lastElementChild===i&&a.appendChild(i.cloneNode(!0)))}},mu=(function(){function r(a){this.composingLock=!1;var i=document.createElement("div");i.className="vditor-ir",i.innerHTML='<pre class="vditor-reset" placeholder="'.concat(a.options.placeholder,`"
 contenteditable="true" spellcheck="false"></pre>`),this.element=i.firstElementChild,this.bindEvent(a),os(a,this.element),Da(a,this.element),Na(a,this.element),Ha(a,this.element),cs(a,this.element),Cn(a,this.element),dn(a,this.element,this.copy),us(a,this.element,this.copy)}return r.prototype.copy=function(a,i){var o=getSelection().getRangeAt(0);if(o.toString()!==""){a.stopPropagation(),a.preventDefault();var l=document.createElement("div");l.appendChild(o.cloneContents());var p=l.querySelectorAll("h1, h2, h3, h4, h5, h6");Ai((0,G.W)(o.startContainer),p.item(0)),Ai((0,G.W)(o.endContainer),p.item(p.length-1)),a.clipboardData.setData("text/plain",i.lute.VditorIRDOM2Md(l.innerHTML).trim()),a.clipboardData.setData("text/html","")}},r.prototype.bindEvent=function(a){var i=this;this.element.addEventListener("paste",function(o){Xt(a,o,{pasteCode:function(l){document.execCommand("insertHTML",!1,l)}})}),this.element.addEventListener("scroll",function(){L(a,["hint"])}),this.element.addEventListener("compositionstart",function(o){i.composingLock=!0}),this.element.addEventListener("compositionend",function(o){(0,v.vU)()||At(a,getSelection().getRangeAt(0).cloneRange()),i.composingLock=!1}),this.element.addEventListener("input",function(o){if(!(o.inputType==="deleteByDrag"||o.inputType==="insertFromDrop")){if(i.preventInput){i.preventInput=!1,Mn(a,{enableAddUndoStack:!0,enableHint:!0,enableInput:!0});return}i.composingLock||o.data==="‘"||o.data==="“"||o.data==="《"||At(a,getSelection().getRangeAt(0).cloneRange(),!1,o)}}),this.element.addEventListener("click",function(o){if(o.target.tagName==="INPUT"){o.target.checked?o.target.setAttribute("checked","checked"):o.target.removeAttribute("checked"),i.preventInput=!0,Mn(a);return}var l=(0,W.zh)(a),p=(0,A.fb)(o.target,"vditor-ir__preview");if(p||(p=(0,A.fb)(l.startContainer,"vditor-ir__preview")),p&&(p.previousElementSibling.firstElementChild?l.selectNodeContents(p.previousElementSibling.firstElementChild):l.selectNodeContents(p.previousElementSibling),l.collapse(!0),(0,W.Hc)(l),Kt(a)),o.target.tagName==="IMG"){var w=o.target.parentElement.querySelector(".vditor-ir__marker--link");w&&(l.selectNode(w),(0,W.Hc)(l))}var z=(0,A.a1)(o.target,"data-type","a");if(z&&!z.classList.contains("vditor-ir__node--expand")){a.options.link.click?a.options.link.click(z.querySelector(":scope > .vditor-ir__marker--link")):a.options.link.isOpen&&window.open(z.querySelector(":scope > .vditor-ir__marker--link").textContent);return}if(o.target.isEqualNode(i.element)&&i.element.lastElementChild&&l.collapsed){var q=i.element.lastElementChild.getBoundingClientRect();o.y>q.top+q.height&&(i.element.lastElementChild.tagName==="P"&&i.element.lastElementChild.textContent.trim().replace(b.g.ZWSP,"")===""?(l.selectNodeContents(i.element.lastElementChild),l.collapse(!1)):(i.element.insertAdjacentHTML("beforeend",'<p data-block="0">'.concat(b.g.ZWSP,"<wbr></p>")),(0,W.ib)(i.element,l)))}l.toString()===""?Bt(l,a):setTimeout(function(){Bt((0,W.zh)(a),a)}),Ie(o,a),La(a)}),this.element.addEventListener("keyup",function(o){if(!(o.isComposing||(0,v.yl)(o))){if(o.key==="Enter"&&Kt(a),La(a),(o.key==="Backspace"||o.key==="Delete")&&a.ir.element.innerHTML!==""&&a.ir.element.childNodes.length===1&&a.ir.element.firstElementChild&&a.ir.element.firstElementChild.tagName==="P"&&a.ir.element.firstElementChild.childElementCount===0&&(a.ir.element.textContent===""||a.ir.element.textContent===`
`)){a.ir.element.innerHTML="";return}var l=(0,W.zh)(a);o.key==="Backspace"?((0,v.vU)()&&l.startContainer.textContent===`
`&&l.startOffset===1&&(l.startContainer.textContent="",Bt(l,a)),i.element.querySelectorAll(".language-math").forEach(function(w){var z=w.querySelector("br");z&&z.remove()})):o.key.indexOf("Arrow")>-1?((o.key==="ArrowLeft"||o.key==="ArrowRight")&&_l(a),Bt(l,a)):o.keyCode===229&&o.code===""&&o.key==="Unidentified"&&Bt(l,a);var p=(0,A.fb)(l.startContainer,"vditor-ir__preview");if(p){if(o.key==="ArrowUp"||o.key==="ArrowLeft")return p.previousElementSibling.firstElementChild?l.selectNodeContents(p.previousElementSibling.firstElementChild):l.selectNodeContents(p.previousElementSibling),l.collapse(!1),o.preventDefault(),!0;if(p.tagName==="SPAN"&&(o.key==="ArrowDown"||o.key==="ArrowRight"))return p.parentElement.getAttribute("data-type")==="html-entity"?(p.parentElement.insertAdjacentText("afterend",b.g.ZWSP),l.setStart(p.parentElement.nextSibling,1)):l.selectNodeContents(p.parentElement.lastElementChild),l.collapse(!1),o.preventDefault(),!0}}})},r})(),jl=function(r){var a="";return r.currentMode==="sv"?a=r.lute.Md2HTML(O(r)):r.currentMode==="wysiwyg"?a=r.lute.VditorDOM2HTML(r.wysiwyg.element.innerHTML):r.currentMode==="ir"&&(a=r.lute.VditorIRDOM2HTML(r.ir.element.innerHTML)),(0,S.V)(a,r.options.preview.markdown.imageCaption)},yu=y(214),Ol=y(436),bu=(function(){function r(a){this.element=document.createElement("div"),this.element.className="vditor-outline",this.element.innerHTML='<div class="vditor-outline__title">'.concat(a,`</div>
<div class="vditor-outline__content"></div>`)}return r.prototype.render=function(a){var i="";return a.preview.element.style.display==="block"?i=(0,Ol.k)(a.preview.previewElement,this.element.lastElementChild,a):i=(0,Ol.k)(a[a.currentMode].element,this.element.lastElementChild,a),i},r.prototype.toggle=function(a,i,o){var l;i===void 0&&(i=!0),o===void 0&&(o=!0);var p=(l=a.toolbar.elements.outline)===null||l===void 0?void 0:l.firstElementChild;if(i&&window.innerWidth>=b.g.MOBILE_WIDTH?(this.element.style.display="block",this.render(a),p?.classList.add("vditor-menu--current")):(this.element.style.display="none",p?.classList.remove("vditor-menu--current")),o&&getSelection().rangeCount>0){var w=getSelection().getRangeAt(0);a[a.currentMode].element.contains(w.startContainer)&&(0,W.Hc)(w)}vn(a)},r})(),Rl=y(280),vu=(function(){function r(a){var i=this;this.element=document.createElement("div"),this.element.className="vditor-preview",this.previewElement=document.createElement("div"),this.previewElement.className="vditor-reset",a.options.classes.preview&&this.previewElement.classList.add(a.options.classes.preview),this.previewElement.style.maxWidth=a.options.preview.maxWidth+"px",this.previewElement.addEventListener("copy",function(q){if(q.target.tagName!=="TEXTAREA"){var D=document.createElement("div");D.className="vditor-reset",D.appendChild(getSelection().getRangeAt(0).cloneContents()),i.copyToX(a,D,"default"),q.preventDefault()}}),this.previewElement.addEventListener("click",function(q){var D=(0,A.lG)(q.target,"SPAN");if(D&&(0,A.fb)(D,"vditor-toc")){var V=i.previewElement.querySelector("#"+D.getAttribute("data-target-id"));V&&(i.element.scrollTop=V.offsetTop);return}if(q.target.tagName==="A"){a.options.link.click?a.options.link.click(q.target):a.options.link.isOpen&&window.open(q.target.getAttribute("href")),q.preventDefault();return}q.target.tagName==="IMG"&&(a.options.image.preview?a.options.image.preview(q.target):a.options.image.isPreview&&(0,un.E)(q.target,a.options.lang,a.options.theme))}),this.element.appendChild(this.previewElement);var o=a.options.preview.actions;if(o.length!==0){var l=document.createElement("div");l.className="vditor-preview__action";for(var p=[],w=0;w<o.length;w++){var z=o[w];if(typeof z=="object"){p.push('<button type="button" data-type="'.concat(z.key,'" class="').concat(z.className,'"').concat(z.tooltip?' aria-label="'.concat(z.tooltip,'"'):"",'">').concat(z.text,"</button>"));continue}switch(z){case"desktop":p.push('<button type="button" class="vditor-preview__action--current" data-type="desktop">Desktop</button>');break;case"tablet":p.push('<button type="button" data-type="tablet">Tablet</button>');break;case"mobile":p.push('<button type="button" data-type="mobile">Mobile/Wechat</button>');break;case"mp-wechat":p.push('<button type="button" data-type="mp-wechat" class="vditor-tooltipped vditor-tooltipped__w" aria-label="复制到公众号"><svg><use xlink:href="#vditor-icon-mp-wechat"></use></svg></button>');break;case"zhihu":p.push('<button type="button" data-type="zhihu" class="vditor-tooltipped vditor-tooltipped__w" aria-label="复制到知乎"><svg><use xlink:href="#vditor-icon-zhihu"></use></svg></button>');break}}l.innerHTML=p.join(""),l.addEventListener((0,v.Le)(),function(q){var D=(0,G.S)(q.target,"BUTTON");if(D){var V=D.getAttribute("data-type"),Q=o.find(function(ce){return ce?.key===V});if(Q){Q.click(V);return}if(V==="mp-wechat"||V==="zhihu"){i.copyToX(a,i.previewElement.cloneNode(!0),V);return}V==="desktop"?i.previewElement.style.width="auto":V==="tablet"?i.previewElement.style.width="780px":i.previewElement.style.width="360px",i.previewElement.scrollWidth>i.previewElement.parentElement.clientWidth&&(i.previewElement.style.width="auto"),i.render(a),l.querySelectorAll("button").forEach(function(ce){ce.classList.remove("vditor-preview__action--current")}),D.classList.add("vditor-preview__action--current")}}),this.element.insertBefore(l,this.previewElement)}}return r.prototype.render=function(a,i){var o=this;if(clearTimeout(this.mdTimeoutId),this.element.style.display==="none"){this.element.getAttribute("data-type")==="renderPerformance"&&a.tip.hide();return}if(i){this.previewElement.innerHTML=i,(0,S.W)(this.previewElement,"preview",a.options.preview.markdown.imageCaption);return}if(O(a).replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"")===""){this.previewElement.innerHTML="";return}var l=new Date().getTime(),p=O(a);this.mdTimeoutId=window.setTimeout(function(){if(a.options.preview.url){var w=new XMLHttpRequest;w.open("POST",a.options.preview.url),w.setRequestHeader("Content-Type","application/json;charset=UTF-8"),w.onreadystatechange=function(){if(w.readyState===XMLHttpRequest.DONE)if(w.status===200){var q=JSON.parse(w.responseText);if(q.code!==0){a.tip.show(q.msg);return}a.options.preview.transform&&(q.data=a.options.preview.transform(q.data)),o.previewElement.innerHTML=q.data,o.afterRender(a,l)}else{var D=a.lute.Md2HTML(p);a.options.preview.transform&&(D=a.options.preview.transform(D)),o.previewElement.innerHTML=D,o.afterRender(a,l)}},w.send(JSON.stringify({markdownText:p}))}else{var z=a.lute.Md2HTML(p);a.options.preview.transform&&(z=a.options.preview.transform(z)),o.previewElement.innerHTML=z,o.afterRender(a,l)}},a.options.preview.delay)},r.prototype.afterRender=function(a,i){(0,S.W)(this.previewElement,"preview",a.options.preview.markdown.imageCaption),a.options.preview.parse&&a.options.preview.parse(this.element);var o=new Date().getTime()-i;new Date().getTime()-i>2600?(a.tip.show(window.VditorI18n.performanceTip.replace("${x}",o.toString())),a.preview.element.setAttribute("data-type","renderPerformance")):a.preview.element.getAttribute("data-type")==="renderPerformance"&&(a.tip.hide(),a.preview.element.removeAttribute("data-type"));var l=a.preview.element.querySelector(".vditor-comment--focus");l&&l.classList.remove("vditor-comment--focus"),(0,ue.O)(a.preview.previewElement,a.options.preview.hljs),(0,Ke.s)(a.options.preview.hljs,a.preview.previewElement,a.options.cdn),(0,re.i)(a.preview.previewElement,a.options.cdn,a.options.theme),(0,he.K)(a.preview.previewElement,a.options.cdn),(0,Ye.J)(a.preview.previewElement,a.options.cdn,a.options.theme),(0,pe.P)(a.preview.previewElement,a.options.cdn),(0,ze.v)(a.preview.previewElement,a.options.cdn),(0,K.F)(a.preview.previewElement,a.options.cdn),(0,$.p)(a.preview.previewElement,a.options.cdn,a.options.theme),(0,Ee.P)(a.preview.previewElement,a.options.cdn,a.options.theme),(0,He.B)(a.preview.previewElement,a.options.cdn),(0,I.Q)(a.preview.previewElement,a.options.cdn),a.options.preview.render.media.enable&&(0,Rl.Y)(a.preview.previewElement),a.options.customRenders.forEach(function(z){z.render(a.preview.previewElement,a)});var p=a.preview.element,w=a.outline.render(a);w===""&&(w="[ToC]"),p.querySelectorAll('[data-type="toc-block"]').forEach(function(z){z.innerHTML=w,(0,Oe.H)(z,{cdn:a.options.cdn,math:a.options.preview.math})}),(0,Oe.H)(a.preview.previewElement,{cdn:a.options.cdn,math:a.options.preview.math})},r.prototype.copyToX=function(a,i,o){o===void 0&&(o="mp-wechat"),o!=="zhihu"?i.querySelectorAll(".katex-html .base").forEach(function(p){p.style.display="initial"}):i.querySelectorAll(".language-math").forEach(function(p){p.outerHTML='<img class="Formula-image" data-eeimg="true" src="//www.zhihu.com/equation?tex=" alt="'.concat(p.getAttribute("data-math"),'\\" style="display: block; margin: 0 auto; max-width: 100%;">')}),i.style.backgroundColor="#fff",i.querySelectorAll("code").forEach(function(p){p.style.backgroundImage="none"}),this.element.append(i);var l=i.ownerDocument.createRange();l.selectNode(i),(0,W.Hc)(l),document.execCommand("copy"),i.remove(),a.tip.show(["zhihu","mp-wechat"].includes(o)?"已复制，可到".concat(o==="zhihu"?"知乎":"微信公众号平台","进行粘贴"):"已复制到剪切板")},r})(),wu=(function(){function r(a){this.element=document.createElement("div"),this.element.className="vditor-resize vditor-resize--".concat(a.options.resize.position),this.element.innerHTML='<div><svg><use xlink:href="#vditor-icon-resize"></use></svg></div>',this.bindEvent(a)}return r.prototype.bindEvent=function(a){var i=this;this.element.addEventListener("mousedown",function(o){var l=document,p=o.clientY,w=a.element.offsetHeight,z=63+a.element.querySelector(".vditor-toolbar").clientHeight;l.ondragstart=function(){return!1},window.captureEvents&&window.captureEvents(),i.element.classList.add("vditor-resize--selected"),l.onmousemove=function(q){a.options.resize.position==="top"?a.element.style.height=Math.max(z,w+(p-q.clientY))+"px":a.element.style.height=Math.max(z,w+(q.clientY-p))+"px",a.options.typewriterMode&&(a.sv.element.style.paddingBottom=a.sv.element.parentElement.offsetHeight/2+"px")},l.onmouseup=function(){a.options.resize.after&&a.options.resize.after(a.element.offsetHeight-w),window.captureEvents&&window.captureEvents(),l.onmousemove=null,l.onmouseup=null,l.ondragstart=null,l.onselectstart=null,l.onselect=null,i.element.classList.remove("vditor-resize--selected")}})},r})(),Su=(function(){function r(a){this.composingLock=!1,this.element=document.createElement("textarea"),this.element.className="vditor-sv vditor-reset",this.element.placeholder=a.options.placeholder,this.element.spellcheck=!1,this.bindEvent(a),os(a,this.element),Ha(a,this.element),Cn(a,this.element,function(i){Be(a,i.replace(/&lt;/g,"<").replace(/&amp;/g,"&"))})}return r.prototype.bindEvent=function(a){var i=this;this.element.addEventListener("blur",function(){a.options.blur&&a.options.blur(O(a))}),this.element.addEventListener("paste",function(o){Xt(a,o,{pasteCode:function(l){Be(a,l.replace(/&lt;/g,"<").replace(/&amp;/g,"&"))}})}),this.element.addEventListener("scroll",function(){if(a.preview.element.style.display==="block"){var o=i.element.scrollTop,l=i.element.clientHeight,p=i.element.scrollHeight-parseFloat(i.element.style.paddingBottom||"0"),w=a.preview.element;o/l>.5?w.scrollTop=(o+l)*w.scrollHeight/p-l:w.scrollTop=o*w.scrollHeight/p}}),this.element.addEventListener("compositionstart",function(){i.composingLock=!0}),this.element.addEventListener("compositionend",function(){i.composingLock=!1,(0,v.vU)()||ge(a)}),this.element.addEventListener("input",function(){i.composingLock||ge(a)}),this.element.addEventListener("select",function(){var o=i.element.value.substring(i.element.selectionStart,i.element.selectionEnd);o.trim()?a.options.select&&a.options.select(o):a.options.unSelect&&a.options.unSelect()})},r})(),Dl=(function(){function r(){this.element=document.createElement("div"),this.element.className="vditor-tip"}return r.prototype.show=function(a,i){var o=this;i===void 0&&(i=6e3),this.element.className="vditor-tip vditor-tip--show",i===0?(this.element.innerHTML='<div class="vditor-tip__content">'.concat(a,`
<div class="vditor-tip__close">X</div></div>`),this.element.querySelector(".vditor-tip__close").addEventListener("click",function(){o.hide()})):(this.element.innerHTML='<div class="vditor-tip__content">'.concat(a,"</div>"),setTimeout(function(){o.hide()},i)),this.element.removeAttribute("style"),setTimeout(function(){var l=o.element.getBoundingClientRect();l.top<46&&(o.element.style.position="fixed",o.element.style.top="46px")},150)},r.prototype.hide=function(){this.element.className="vditor-messageElementtip",this.element.innerHTML=""},r})(),Va=function(r,a){if(a.options.preview.mode!==r){switch(a.options.preview.mode=r,r){case"both":a.sv.element.style.display="block",a.preview.element.style.display="block",a.preview.render(a),_(a.toolbar.elements,["both"]);break;case"editor":a.sv.element.style.display="block",a.preview.element.style.display="none",M(a.toolbar.elements,["both"]);break}a.devtools&&a.devtools.renderEchart(a)}},Eu=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),ku=(function(r){Eu(a,r);function a(i,o){var l=r.call(this,i,o)||this;return i.options.preview.mode==="both"&&l.element.children[0].classList.add("vditor-menu--current"),l.element.children[0].addEventListener((0,v.Le)(),function(p){var w=l.element.firstElementChild;w.classList.contains(b.g.CLASS_MENU_DISABLED)||(p.preventDefault(),i.currentMode==="sv"&&(i.options.preview.mode==="both"?Va("editor",i):Va("both",i)))}),l}return a})(st),xu=(function(){function r(){this.element=document.createElement("div"),this.element.className="vditor-toolbar__br"}return r})(),bs=y(580),Tu=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Au=(function(r){Tu(a,r);function a(i,o){var l=r.call(this,i,o)||this,p=l.element.children[0],w=document.createElement("div");w.className="vditor-hint".concat(o.level===2?"":" vditor-panel--arrow");var z="";return b.g.CODE_THEME.forEach(function(q){z+="<button>".concat(q,"</button>")}),w.innerHTML='<div style="overflow: auto;max-height:'.concat(window.innerHeight/2,'px">').concat(z,"</div>"),w.addEventListener((0,v.Le)(),function(q){q.target.tagName==="BUTTON"&&(L(i,["subToolbar"]),i.options.preview.hljs.style=q.target.textContent,(0,bs.Y)(q.target.textContent,i.options.cdn),q.preventDefault(),q.stopPropagation())}),l.element.appendChild(w),C(i,w,p,o.level),l}return a})(st),Cu=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),_u=(function(r){Cu(a,r);function a(i,o){var l=r.call(this,i,o)||this,p=l.element.children[0],w=document.createElement("div");w.className="vditor-hint".concat(o.level===2?"":" vditor-panel--arrow");var z="";return Object.keys(i.options.preview.theme.list).forEach(function(q){z+='<button data-type="'.concat(q,'">').concat(i.options.preview.theme.list[q],"</button>")}),w.innerHTML='<div style="overflow: auto;max-height:'.concat(window.innerHeight/2,'px">').concat(z,"</div>"),w.addEventListener((0,v.Le)(),function(q){q.target.tagName==="BUTTON"&&(L(i,["subToolbar"]),i.options.preview.theme.current=q.target.getAttribute("data-type"),(0,ls.Z)(i.options.preview.theme.current,i.options.preview.theme.path),q.preventDefault(),q.stopPropagation())}),l.element.appendChild(w),C(i,w,p,o.level),l}return a})(st),Mu=(function(){function r(a){this.element=document.createElement("span"),this.element.className="vditor-counter vditor-tooltipped vditor-tooltipped__nw",this.render(a,"")}return r.prototype.render=function(a,i){var o=i.endsWith(`
`)?i.length-1:i.length;if(a.options.counter.type==="text"&&a[a.currentMode]){var l=a[a.currentMode].element.cloneNode(!0);l.querySelectorAll(".vditor-wysiwyg__preview").forEach(function(p){p.remove()}),o=l.textContent.length}typeof a.options.counter.max=="number"?(o>a.options.counter.max?this.element.className="vditor-counter vditor-counter--error":this.element.className="vditor-counter",this.element.innerHTML="".concat(o,"/").concat(a.options.counter.max)):this.element.innerHTML="".concat(o),this.element.setAttribute("aria-label",a.options.counter.type),a.options.counter.after&&a.options.counter.after(o,{enable:a.options.counter.enable,max:a.options.counter.max,type:a.options.counter.type})},r})(),Lu=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),ju=(function(r){Lu(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l.element.children[0].innerHTML=o.icon,l.element.children[0].addEventListener((0,v.Le)(),function(p){p.preventDefault(),!p.currentTarget.classList.contains(b.g.CLASS_MENU_DISABLED)&&o.click(p,i)}),l}return a})(st),Ou=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Ru=(function(r){Ou(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l.element.firstElementChild.addEventListener((0,v.Le)(),function(p){var w=l.element.firstElementChild;w.classList.contains(b.g.CLASS_MENU_DISABLED)||(p.preventDefault(),w.classList.contains("vditor-menu--current")?(w.classList.remove("vditor-menu--current"),i.devtools.element.style.display="none",vn(i)):(w.classList.add("vditor-menu--current"),i.devtools.element.style.display="block",vn(i),i.devtools.renderEchart(i)))}),l}return a})(st),vs=(function(){function r(){this.element=document.createElement("div"),this.element.className="vditor-toolbar__divider"}return r})(),Wa=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Du=(function(r){Wa(a,r);function a(i,o){var l=r.call(this,i,o)||this,p=document.createElement("div");p.className="vditor-panel vditor-panel--arrow";var w="";return Object.keys(i.options.hint.emoji).forEach(function(z){var q=i.options.hint.emoji[z];q.indexOf(".")>-1?w+='<button data-value=":'.concat(z,': " data-key=":').concat(z,`:"><img
data-value=":`).concat(z,': " data-key=":').concat(z,':" class="vditor-emojis__icon" src="').concat(q,'"/></button>'):w+='<button data-value="'.concat(q,` "
 data-key="`).concat(z,'"><span class="vditor-emojis__icon">').concat(q,"</span></button>")}),p.innerHTML='<div class="vditor-emojis" style="max-height: '.concat(i.options.height==="auto"?"auto":i.options.height-80,'px">').concat(w,`</div><div class="vditor-emojis__tail">
    <span class="vditor-emojis__tip"></span><span>`).concat(i.options.hint.emojiTail||"",`</span>
</div>`),l.element.appendChild(p),C(i,p,l.element.firstElementChild,o.level),l.bindEvent(i),l}return a.prototype.bindEvent=function(i){var o=this;this.element.lastElementChild.addEventListener((0,v.Le)(),function(l){var p=(0,G.S)(l.target,"BUTTON");if(p){l.preventDefault();var w=p.getAttribute("data-value");if(i.currentMode==="sv"){Be(i,w),o.element.lastElementChild.style.display="none",qe(i);return}var z=(0,W.zh)(i),q=w;if(i.currentMode==="wysiwyg"?q=i.lute.SpinVditorDOM(w):i.currentMode==="ir"&&(q=i.lute.SpinVditorIRDOM(w)),w.indexOf(":")>-1){var D=document.createElement("div");D.innerHTML=q,q=D.firstElementChild.firstElementChild.outerHTML+" ",(0,W.oC)(q,i)}else z.extractContents(),z.insertNode(document.createTextNode(w)),(0,A.F9)(z.startContainer)||ss(i,z);z.collapse(!1),(0,W.Hc)(z),o.element.lastElementChild.style.display="none",qe(i)}}),this.element.lastElementChild.addEventListener("mouseover",function(l){var p=(0,G.S)(l.target,"BUTTON");p&&(o.element.querySelector(".vditor-emojis__tip").innerHTML=p.getAttribute("data-key"))})},a})(st),ws=function(r,a,i){var o=document.createElement("a");"download"in o?(o.download=i,o.style.display="none",o.href=URL.createObjectURL(new Blob([a])),document.body.appendChild(o),o.click(),o.remove()):r.tip.show(window.VditorI18n.downloadTip,0)},Nl=function(r){var a=O(r);ws(r,a,a.substr(0,10)+".md")},Hl=function(r){r.tip.show(window.VditorI18n.generate,3800);var a=document.querySelector("#vditorExportIframe");a.contentDocument.open(),a.contentDocument.write('<link rel="stylesheet" href="'.concat(r.options.cdn,`/dist/index.css"/>
<script src="`).concat(r.options.cdn,`/dist/method.min.js"><\/script>
<div id="preview" style="width: 800px"></div>
<script>
window.addEventListener("message", (e) => {
  if(!e.data) {
    return;
  }
  Vditor.preview(document.getElementById('preview'), e.data, {
    cdn: "`).concat(r.options.cdn,`",
    markdown: {
      callout: `).concat(JSON.stringify(r.options.preview.markdown.callout),`,
      inlineMath: `).concat(JSON.stringify(r.options.preview.markdown.inlineMath),`,
      theme: `).concat(JSON.stringify(r.options.preview.theme),`
    },
    hljs: {
      style: "`).concat(r.options.preview.hljs.style,`"
    }
  });
  setTimeout(() => {
        window.print();
    }, 3600);
}, false);
<\/script>`)),a.contentDocument.close(),setTimeout(function(){a.contentWindow.postMessage(O(r),"*")},200)},zl=function(r){var a=jl(r),i='<html><head><link rel="stylesheet" type="text/css" href="'.concat(r.options.cdn,`/dist/index.css"/>
<script src="`).concat(r.options.cdn,"/dist/js/i18n/").concat(r.options.lang,`.js"><\/script>
<script src="`).concat(r.options.cdn,`/dist/method.min.js"><\/script></head>
<body><div class="vditor-reset" id="preview">`).concat(a,`</div>
<script>
    const previewElement = document.getElementById('preview')
    Vditor.setContentTheme('`).concat(r.options.preview.theme.current,"', '").concat(r.options.preview.theme.path,`');
    Vditor.codeRender(previewElement);
    Vditor.highlightRender(`).concat(JSON.stringify(r.options.preview.hljs),", previewElement, '").concat(r.options.cdn,`');
    Vditor.mathRender(previewElement, {
        cdn: '`).concat(r.options.cdn,`',
        math: `).concat(JSON.stringify(r.options.preview.math),`,
    });
    Vditor.mermaidRender(previewElement, '`).concat(r.options.cdn,"', '").concat(r.options.theme,`');
    Vditor.SMILESRender(previewElement, '`).concat(r.options.cdn,"', '").concat(r.options.theme,`');
    Vditor.markmapRender(previewElement, '`).concat(r.options.cdn,`');
    Vditor.flowchartRender(previewElement, '`).concat(r.options.cdn,`');
    Vditor.graphvizRender(previewElement, '`).concat(r.options.cdn,`');
    Vditor.wavedromRender(previewElement, '`).concat(r.options.cdn,`');
    Vditor.chartRender(previewElement, '`).concat(r.options.cdn,"', '").concat(r.options.theme,`');
    Vditor.mindmapRender(previewElement, '`).concat(r.options.cdn,"', '").concat(r.options.theme,`');
    Vditor.abcRender(previewElement, '`).concat(r.options.cdn,`');
    `).concat(r.options.preview.render.media.enable?"Vditor.mediaRender(previewElement);":"",`
    Vditor.speechRender(previewElement);
<\/script>
<script src="`).concat(r.options.cdn,"/dist/js/icons/").concat(r.options.icon,'.js"><\/script></body></html>');ws(r,i,a.substr(0,10)+".html")},Bl=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),ea=(function(r){Bl(a,r);function a(i,o){var l=r.call(this,i,o)||this,p=l.element.children[0],w=document.createElement("div");return w.className="vditor-hint".concat(o.level===2?"":" vditor-panel--arrow"),w.innerHTML=`<button data-type="markdown">Markdown</button>
<button data-type="pdf">PDF</button>
<button data-type="html">HTML</button>`,w.addEventListener((0,v.Le)(),function(z){var q=z.target;if(q.tagName==="BUTTON"){switch(q.getAttribute("data-type")){case"markdown":Nl(i);break;case"pdf":Hl(i);break;case"html":zl(i);break}L(i,["subToolbar"]),z.preventDefault(),z.stopPropagation()}}),l.element.appendChild(w),C(i,w,p,o.level),l}return a})(st),Nu=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Hu=(function(r){Nu(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l._bindEvent(i,o),l}return a.prototype._bindEvent=function(i,o){this.element.children[0].addEventListener((0,v.Le)(),function(l){l.preventDefault(),i.element.className.includes("vditor--fullscreen")?(o.level||(this.innerHTML=o.icon),i.element.style.zIndex="",document.body.style.overflow="",i.element.classList.remove("vditor--fullscreen"),Object.keys(i.toolbar.elements).forEach(function(p){var w=i.toolbar.elements[p].firstChild;w&&(w.className=w.className.replace("__s","__n"),i.options.toolbar.forEach(function(z){typeof z!="string"&&z.tipPosition&&z.name===w.dataset.type&&(w.className="vditor-tooltipped vditor-tooltipped__".concat(z.tipPosition))}))}),i.counter&&(i.counter.element.className=i.counter.element.className.replace("__s","__n"))):(o.level||(this.innerHTML='<svg><use xlink:href="#vditor-icon-contract"></use></svg>'),i.element.style.zIndex=i.options.fullscreen.index.toString(),document.body.style.overflow="hidden",i.element.classList.add("vditor--fullscreen"),Object.keys(i.toolbar.elements).forEach(function(p){var w=i.toolbar.elements[p].firstChild;w&&(w.className=w.className.replace("__n","__s"))}),i.counter&&(i.counter.element.className=i.counter.element.className.replace("__n","__s"))),i.devtools&&i.devtools.renderEchart(i),o.click&&o.click(l,i),vn(i),dr(i)})},a})(st),zu=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Ul=(function(r){zu(a,r);function a(i,o){var l=r.call(this,i,o)||this,p=document.createElement("div");return p.className="vditor-hint vditor-panel--arrow",p.innerHTML='<button data-tag="h1" data-value="# ">'.concat(window.VditorI18n.heading1," ").concat((0,v.ns)("&lt;⌥⌘1>"),`</button>
<button data-tag="h2" data-value="## ">`).concat(window.VditorI18n.heading2," &lt;").concat((0,v.ns)("⌥⌘2"),`></button>
<button data-tag="h3" data-value="### ">`).concat(window.VditorI18n.heading3," &lt;").concat((0,v.ns)("⌥⌘3"),`></button>
<button data-tag="h4" data-value="#### ">`).concat(window.VditorI18n.heading4," &lt;").concat((0,v.ns)("⌥⌘4"),`></button>
<button data-tag="h5" data-value="##### ">`).concat(window.VditorI18n.heading5," &lt;").concat((0,v.ns)("⌥⌘5"),`></button>
<button data-tag="h6" data-value="###### ">`).concat(window.VditorI18n.heading6," &lt;").concat((0,v.ns)("⌥⌘6"),"></button>"),l.element.appendChild(p),l._bindEvent(i,p),l}return a.prototype._bindEvent=function(i,o){var l=this.element.children[0];l.addEventListener((0,v.Le)(),function(w){w.preventDefault(),clearTimeout(i.wysiwyg.afterRenderTimeoutId),clearTimeout(i.ir.processTimeoutId),clearTimeout(i.sv.processTimeoutId),!l.classList.contains(b.g.CLASS_MENU_DISABLED)&&(l.blur(),l.classList.contains("vditor-menu--current")?(i.currentMode==="wysiwyg"?(Oa(i),ht(i)):i.currentMode==="ir"&&Er(i,""),l.classList.remove("vditor-menu--current")):(L(i,["subToolbar"]),o.style.display="block"))});for(var p=0;p<6;p++)o.children.item(p).addEventListener((0,v.Le)(),function(w){w.preventDefault(),i.currentMode==="wysiwyg"?(ja(i,w.target.getAttribute("data-tag")),ht(i),l.classList.add("vditor-menu--current")):i.currentMode==="ir"?(Er(i,w.target.getAttribute("data-value")),l.classList.add("vditor-menu--current")):ve(i,w.target.getAttribute("data-value")),o.style.display="none"})},a})(st),ql=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Ya=(function(r){ql(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l.element.children[0].addEventListener((0,v.Le)(),function(p){p.preventDefault(),i.tip.show(`<div style="margin-bottom:14px;font-size: 14px;line-height: 22px;min-width:300px;max-width: 360px;display: flex;">
<div style="margin-top: 14px;flex: 1">
    <div>Markdown 使用指南</div>
    <ul style="list-style: none">
        <li><a href="https://ld246.com/article/1583308420519" target="_blank">语法速查手册</a></li>
        <li><a href="https://ld246.com/article/1583129520165" target="_blank">基础语法</a></li>
        <li><a href="https://ld246.com/article/1583305480675" target="_blank">扩展语法</a></li>
        <li><a href="https://ld246.com/article/1582778815353" target="_blank">键盘快捷键</a></li>
    </ul>
</div>
<div style="margin-top: 14px;flex: 1">
    <div>Vditor 支持</div>
    <ul style="list-style: none">
        <li><a href="https://github.com/Vanessa219/vditor/issues" target="_blank">Issues</a></li>
        <li><a href="https://ld246.com/tag/vditor" target="_blank">官方讨论区</a></li>
        <li><a href="https://ld246.com/article/1549638745630" target="_blank">开发手册</a></li>
        <li><a href="https://ld246.com/guide/markdown" target="_blank">演示地址</a></li>
    </ul>
</div></div>`,0)}),l}return a})(st),Ia=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Bu=(function(r){Ia(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l.element.children[0].addEventListener((0,v.Le)(),function(p){if(p.preventDefault(),!(l.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)||i.currentMode==="sv")){var w=(0,W.zh)(i),z=(0,A.lG)(w.startContainer,"LI");z&&wi(i,z,w)}}),l}return a})(st),Ci=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Gl=(function(r){Ci(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l.element.children[0].addEventListener((0,v.Le)(),function(p){p.preventDefault(),i.tip.show(`<div style="max-width: 520px; font-size: 14px;line-height: 22px;margin-bottom: 14px;">
<p style="text-align: center;margin: 14px 0">
    <em>下一代的 Markdown 编辑器，为未来而构建</em>
</p>
<div style="display: flex;margin-bottom: 14px;flex-wrap: wrap;align-items: center">
    <img src="https://unpkg.com/vditor/dist/images/logo.png" style="margin: 0 auto;height: 68px"/>
    <div>&nbsp;&nbsp;</div>
    <div style="flex: 1;min-width: 250px">
        Vditor 是一款浏览器端的 Markdown 编辑器，支持所见即所得、即时渲染（类似 Typora）和分屏预览模式。
        它使用 TypeScript 实现，支持原生 JavaScript 以及 Vue、React、Angular 和 Svelte 等框架。
    </div>
</div>
<div style="display: flex;flex-wrap: wrap;">
    <ul style="list-style: none;flex: 1;min-width:148px">
        <li>
        项目地址：<a href="https://b3log.org/vditor" target="_blank">b3log.org/vditor</a>
        </li>
        <li>
        开源协议：MIT
        </li>
    </ul>
    <ul style="list-style: none;margin-right: 18px">
        <li>
        组件版本：Vditor v`.concat(b.H," / Lute v").concat(Lute.Version,`
        </li>
        <li>
        赞助捐赠：<a href="https://ld246.com/sponsor" target="_blank">https://ld246.com/sponsor</a>
        </li>
    </ul>
</div>
</div>`),0)}),l}return a})(st),Vl=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Ss=(function(r){Vl(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l.element.children[0].addEventListener((0,v.Le)(),function(p){p.preventDefault(),!(l.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)||i.currentMode==="sv")&&Un(i,"afterend")}),l}return a})(st),Es=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Wl=(function(r){Es(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l.element.children[0].addEventListener((0,v.Le)(),function(p){p.preventDefault(),!(l.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)||i.currentMode==="sv")&&Un(i,"beforebegin")}),l}return a})(st),Yl=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Il=(function(r){Yl(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l.element.children[0].addEventListener((0,v.Le)(),function(p){if(p.preventDefault(),!(l.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)||i.currentMode==="sv")){var w=(0,W.zh)(i),z=(0,A.lG)(w.startContainer,"LI");z&&hs(i,z,w,z.parentElement)}}),l}return a})(st),Uu=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),qu=(function(r){Uu(a,r);function a(i,o){var l=r.call(this,i,o)||this;return i.options.outline&&l.element.firstElementChild.classList.add("vditor-menu--current"),l.element.children[0].addEventListener((0,v.Le)(),function(p){p.preventDefault();var w=i.toolbar.elements.outline.firstElementChild;w.classList.contains(b.g.CLASS_MENU_DISABLED)||(i.options.outline.enable=!l.element.firstElementChild.classList.contains("vditor-menu--current"),i.outline.toggle(i,i.options.outline.enable))}),l}return a})(st),Gu=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Vu=(function(r){Gu(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l._bindEvent(i),l}return a.prototype._bindEvent=function(i){var o=this;this.element.children[0].addEventListener((0,v.Le)(),function(l){l.preventDefault();var p=o.element.firstElementChild;if(!p.classList.contains(b.g.CLASS_MENU_DISABLED)){var w=b.g.EDIT_TOOLBARS.concat(["both","edit-mode","devtools"]);p.classList.contains("vditor-menu--current")?(p.classList.remove("vditor-menu--current"),i.currentMode==="sv"?(i.sv.element.style.display="block",i.options.preview.mode==="both"?i.preview.element.style.display="block":i.preview.element.style.display="none"):(i[i.currentMode].element.parentElement.style.display="block",i.preview.element.style.display="none"),k(i.toolbar.elements,w),i.outline.render(i)):(R(i.toolbar.elements,w),i.preview.element.style.display="block",i.currentMode==="sv"?i.sv.element.style.display="none":i[i.currentMode].element.parentElement.style.display="none",i.preview.render(i),p.classList.add("vditor-menu--current"),L(i,["subToolbar","hint","popover"]),setTimeout(function(){i.outline.render(i)},i.options.preview.delay+10)),vn(i)}})},a})(st),Wu=(function(){function r(a){this.SAMPLE_RATE=5e3,this.isRecording=!1,this.readyFlag=!1,this.leftChannel=[],this.rightChannel=[],this.recordingLength=0;var i;if(typeof AudioContext<"u")i=new AudioContext;else if(webkitAudioContext)i=new webkitAudioContext;else return;this.DEFAULT_SAMPLE_RATE=i.sampleRate;var o=i.createGain(),l=i.createMediaStreamSource(a);l.connect(o),this.recorder=i.createScriptProcessor(2048,2,1),this.recorder.onaudioprocess=null,o.connect(this.recorder),this.recorder.connect(i.destination),this.readyFlag=!0}return r.prototype.cloneChannelData=function(a,i){this.leftChannel.push(new Float32Array(a)),this.rightChannel.push(new Float32Array(i)),this.recordingLength+=2048},r.prototype.startRecordingNewWavFile=function(){this.readyFlag&&(this.isRecording=!0,this.leftChannel.length=this.rightChannel.length=0,this.recordingLength=0)},r.prototype.stopRecording=function(){this.isRecording=!1},r.prototype.buildWavFileBlob=function(){for(var a=this.mergeBuffers(this.leftChannel),i=this.mergeBuffers(this.rightChannel),o=new Float32Array(a.length),l=0;l<a.length;++l)o[l]=.5*(a[l]+i[l]);this.DEFAULT_SAMPLE_RATE>this.SAMPLE_RATE&&(o=this.downSampleBuffer(o,this.SAMPLE_RATE));var p=44+o.length*2,w=new ArrayBuffer(p),z=new DataView(w);this.writeUTFBytes(z,0,"RIFF"),z.setUint32(4,p,!0),this.writeUTFBytes(z,8,"WAVE"),this.writeUTFBytes(z,12,"fmt "),z.setUint32(16,16,!0),z.setUint16(20,1,!0),z.setUint16(22,1,!0),z.setUint32(24,this.SAMPLE_RATE,!0),z.setUint32(28,this.SAMPLE_RATE*2,!0),z.setUint16(32,2,!0),z.setUint16(34,16,!0);var q=o.length*2;this.writeUTFBytes(z,36,"data"),z.setUint32(40,q,!0);for(var D=o.length,V=44,Q=1,ce=0;ce<D;ce++)z.setInt16(V,o[ce]*(32767*Q),!0),V+=2;return new Blob([z],{type:"audio/wav"})},r.prototype.downSampleBuffer=function(a,i){if(i===this.DEFAULT_SAMPLE_RATE||i>this.DEFAULT_SAMPLE_RATE)return a;for(var o=this.DEFAULT_SAMPLE_RATE/i,l=Math.round(a.length/o),p=new Float32Array(l),w=0,z=0;w<p.length;){for(var q=Math.round((w+1)*o),D=0,V=0,Q=z;Q<q&&Q<a.length;Q++)D+=a[Q],V++;p[w]=D/V,w++,z=q}return p},r.prototype.mergeBuffers=function(a){for(var i=new Float32Array(this.recordingLength),o=0,l=a.length,p=0;p<l;++p){var w=a[p];i.set(w,o),o+=w.length}return i},r.prototype.writeUTFBytes=function(a,i,o){for(var l=o.length,p=0;p<l;p++)a.setUint8(i+p,o.charCodeAt(p))},r})(),mn=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Za=(function(r){mn(a,r);function a(i,o){var l=r.call(this,i,o)||this;return l._bindEvent(i),l}return a.prototype._bindEvent=function(i){var o=this,l;this.element.children[0].addEventListener((0,v.Le)(),function(p){if(p.preventDefault(),!o.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)){var w=i[i.currentMode].element;if(!l){navigator.mediaDevices.getUserMedia({audio:!0}).then(function(q){l=new Wu(q),l.recorder.onaudioprocess=function(D){if(l.isRecording){var V=D.inputBuffer.getChannelData(0),Q=D.inputBuffer.getChannelData(1);l.cloneChannelData(V,Q)}},l.startRecordingNewWavFile(),i.tip.show(window.VditorI18n.recording),i.currentMode==="sv"?i.sv.element.disabled=!0:w.setAttribute("contenteditable","false"),o.element.children[0].classList.add("vditor-menu--current")}).catch(function(){i.tip.show(window.VditorI18n["record-tip"])});return}if(l.isRecording){l.stopRecording(),i.tip.hide();var z=new File([l.buildWavFileBlob()],"record".concat(new Date().getTime(),".wav"),{type:"video/webm"});ar(i,[z]),o.element.children[0].classList.remove("vditor-menu--current")}else i.tip.show(window.VditorI18n.recording),i.currentMode==="sv"?i.sv.element.disabled=!0:w.setAttribute("contenteditable","false"),l.startRecordingNewWavFile(),o.element.children[0].classList.add("vditor-menu--current")}})},a})(st),Zl=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Kl=(function(r){Zl(a,r);function a(i,o){var l=r.call(this,i,o)||this;return R({redo:l.element},["redo"]),l.element.children[0].addEventListener((0,v.Le)(),function(p){p.preventDefault(),!l.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)&&i.undo.redo(i)}),l}return a})(st),Xl=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Pl=(function(r){Xl(a,r);function a(i,o){var l=r.call(this,i,o)||this;return R({undo:l.element},["undo"]),l.element.children[0].addEventListener((0,v.Le)(),function(p){p.preventDefault(),!l.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)&&i.undo.undo(i)}),l}return a})(st),ks=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),Yu=(function(r){ks(a,r);function a(i,o){var l=r.call(this,i,o)||this,p='<input type="file"';return i.options.upload.multiple&&(p+=' multiple="multiple"'),i.options.upload.accept&&(p+=' accept="'.concat(i.options.upload.accept,'"')),l.element.children[0].innerHTML="".concat(o.icon||'<svg><use xlink:href="#vditor-icon-upload"></use></svg>').concat(p,">"),l._bindEvent(i),l}return a.prototype._bindEvent=function(i){var o=this;this.element.children[0].addEventListener((0,v.Le)(),function(l){if(o.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)){l.stopPropagation(),l.preventDefault();return}}),this.element.querySelector("input").addEventListener("change",function(l){if(o.element.firstElementChild.classList.contains(b.g.CLASS_MENU_DISABLED)){l.stopPropagation(),l.preventDefault();return}l.target.files.length!==0&&ar(i,l.target.files,l.target)})},a})(st),ta=(function(){function r(a){var i=this,o=a.options;this.elements={},this.element=document.createElement("div"),this.element.className="vditor-toolbar",o.toolbar.forEach(function(l,p){var w=i.genItem(a,l,p);if(i.element.appendChild(w),l.toolbar){var z=document.createElement("div");z.className="vditor-hint vditor-panel--arrow",z.addEventListener((0,v.Le)(),function(q){z.style.display="none"}),l.toolbar.forEach(function(q,D){q.level=2,z.appendChild(i.genItem(a,q,p+D))}),w.appendChild(z),C(a,z,w.children[0])}}),a.options.toolbarConfig.hide&&this.element.classList.add("vditor-toolbar--hide"),a.options.toolbarConfig.pin&&this.element.classList.add("vditor-toolbar--pin"),a.options.counter.enable&&(a.counter=new Mu(a),this.element.appendChild(a.counter.element))}return r.prototype.updateConfig=function(a,i){a.options.toolbarConfig=Object.assign({hide:!1,pin:!1},i),a.options.toolbarConfig.hide?this.element.classList.add("vditor-toolbar--hide"):this.element.classList.remove("vditor-toolbar--hide"),a.options.toolbarConfig.pin?this.element.classList.add("vditor-toolbar--pin"):this.element.classList.remove("vditor-toolbar--pin")},r.prototype.genItem=function(a,i,o){var l;switch(i.name){case"bold":case"italic":case"more":case"strike":case"line":case"quote":case"list":case"ordered-list":case"check":case"code":case"inline-code":case"link":case"table":l=new st(a,i);break;case"emoji":l=new Du(a,i);break;case"headings":l=new Ul(a,i);break;case"|":l=new vs;break;case"br":l=new xu;break;case"undo":l=new Pl(a,i);break;case"redo":l=new Kl(a,i);break;case"help":l=new Ya(a,i);break;case"both":l=new ku(a,i);break;case"preview":l=new Vu(a,i);break;case"fullscreen":l=new Hu(a,i);break;case"upload":l=new Yu(a,i);break;case"record":l=new Za(a,i);break;case"info":l=new Gl(a,i);break;case"edit-mode":l=new xl(a,i);break;case"devtools":l=new Ru(a,i);break;case"outdent":l=new Il(a,i);break;case"indent":l=new Bu(a,i);break;case"outline":l=new qu(a,i);break;case"insert-after":l=new Ss(a,i);break;case"insert-before":l=new Wl(a,i);break;case"code-theme":l=new Au(a,i);break;case"content-theme":l=new _u(a,i);break;case"export":l=new ea(a,i);break;default:l=new ju(a,i);break}if(l){l.element.querySelectorAll("button").forEach(function(w){w.setAttribute("type","button")});var p=i.name;return(p==="br"||p==="|")&&(p=p+o),this.elements[p]=l.element,l.element}},r})(),xs=y(132),Ka=(function(){function r(){this.stackSize=50,this.resetStack(),this.dmp=new xs}return r.prototype.clearStack=function(a){this.resetStack(),this.resetIcon(a)},r.prototype.resetIcon=function(a){a.toolbar&&(this[a.currentMode].undoStack.length>1?k(a.toolbar.elements,["undo"]):R(a.toolbar.elements,["undo"]),this[a.currentMode].redoStack.length!==0?k(a.toolbar.elements,["redo"]):R(a.toolbar.elements,["redo"]))},r.prototype.undo=function(a){if(!(a.currentMode==="sv"?a.sv.element.disabled:a[a.currentMode].element.getAttribute("contenteditable")==="false")&&!(this[a.currentMode].undoStack.length<2)){var i=this[a.currentMode].undoStack.pop();i&&(this[a.currentMode].redoStack.push(i),this.renderDiff(i,a),this[a.currentMode].hasUndo=!0,L(a,["hint"]))}},r.prototype.redo=function(a){if(!(a.currentMode==="sv"?a.sv.element.disabled:a[a.currentMode].element.getAttribute("contenteditable")==="false")){var i=this[a.currentMode].redoStack.pop();i&&(this[a.currentMode].undoStack.push(i),this.renderDiff(i,a,!0))}},r.prototype.recordFirstPosition=function(a,i){if(!(a.currentMode!=="sv"&&getSelection().rangeCount===0)&&!(this[a.currentMode].undoStack.length!==1||this[a.currentMode].undoStack[0].length===0||this[a.currentMode].redoStack.length>0)&&!((0,v.vU)()&&i.key==="Backspace")&&!(0,v.G6)()){var o=this.addCaret(a);o.replace("<wbr>","").replace(" vditor-ir__node--expand","")===this[a.currentMode].undoStack[0][0].diffs[0][1].replace("<wbr>","")&&(this[a.currentMode].undoStack[0][0].diffs[0][1]=o,this[a.currentMode].lastText=o)}},r.prototype.addToUndoStack=function(a){var i=this.addCaret(a,!0),o=this.dmp.diff_main(i,this[a.currentMode].lastText,!0),l=this.dmp.patch_make(i,this[a.currentMode].lastText,o);l.length===0&&this[a.currentMode].undoStack.length>0||(this[a.currentMode].lastText=i,this[a.currentMode].undoStack.push(l),this[a.currentMode].undoStack.length>this.stackSize&&this[a.currentMode].undoStack.shift(),this[a.currentMode].hasUndo&&(this[a.currentMode].redoStack=[],this[a.currentMode].hasUndo=!1,R(a.toolbar.elements,["redo"])),this[a.currentMode].undoStack.length>1&&k(a.toolbar.elements,["undo"]))},r.prototype.renderDiff=function(a,i,o){o===void 0&&(o=!1);var l;if(o){var p=this.dmp.patch_deepCopy(a).reverse();p.forEach(function(q){q.diffs.forEach(function(D){D[0]=-D[0]})}),l=this.dmp.patch_apply(p,this[i.currentMode].lastText)[0]}else l=this.dmp.patch_apply(a,this[i.currentMode].lastText)[0];if(this[i.currentMode].lastText=l,i.currentMode==="sv"){var w=l.indexOf("<wbr>");i.sv.element.value=l.replace("<wbr>",""),i.sv.element.focus(),w>-1&&i.sv.element.setSelectionRange(w,w)}else if(i[i.currentMode].element.innerHTML=l,i[i.currentMode].element.querySelectorAll(".vditor-".concat(i.currentMode,"__preview")).forEach(function(q){q.parentElement.querySelector(".language-echarts")&&(i.currentMode==="ir"?q.parentElement.outerHTML=i.lute.SpinVditorIRDOM(q.parentElement.outerHTML):q.parentElement.outerHTML=i.lute.SpinVditorDOM(q.parentElement.outerHTML))}),i[i.currentMode].element.querySelectorAll(".vditor-".concat(i.currentMode,"__preview[data-render='2']")).forEach(function(q){me(q,i)}),i[i.currentMode].element.querySelector("wbr"))(0,W.ib)(i[i.currentMode].element,i[i.currentMode].element.ownerDocument.createRange()),Kt(i);else{var z=getSelection().getRangeAt(0);z.setEndBefore(i[i.currentMode].element),z.collapse(!1)}Le(i),qe(i,{enableAddUndoStack:!1,enableHint:!1,enableInput:!0}),i.currentMode!=="sv"&&An(i),i[i.currentMode].element.querySelectorAll(".vditor-".concat(i.currentMode,"__preview[data-render='2']")).forEach(function(q){me(q,i)}),this[i.currentMode].undoStack.length>1?k(i.toolbar.elements,["undo"]):R(i.toolbar.elements,["undo"]),this[i.currentMode].redoStack.length!==0?k(i.toolbar.elements,["redo"]):R(i.toolbar.elements,["redo"])},r.prototype.resetStack=function(){this.ir={hasUndo:!1,lastText:"",redoStack:[],undoStack:[]},this.sv={hasUndo:!1,lastText:"",redoStack:[],undoStack:[]},this.wysiwyg={hasUndo:!1,lastText:"",redoStack:[],undoStack:[]}},r.prototype.addCaret=function(a,i){if(i===void 0&&(i=!1),a.currentMode==="sv"){var o=a.sv.element;return o.value.substring(0,o.selectionStart)+"<wbr>"+o.value.substring(o.selectionStart)}var l;if(getSelection().rangeCount!==0&&!a[a.currentMode].element.querySelector("wbr")){var p=getSelection().getRangeAt(0);if(a[a.currentMode].element.contains(p.startContainer)){l=p.cloneRange();var w=document.createElement("span");w.className="vditor-wbr",p.insertNode(w)}}var z=a[a.currentMode].element.cloneNode(!0);z.querySelectorAll(".vditor-".concat(a.currentMode,"__preview[data-render='1']")).forEach(function(D){D.firstElementChild&&(D.firstElementChild.classList.contains("language-echarts")||D.firstElementChild.classList.contains("language-plantuml")||D.firstElementChild.classList.contains("language-mindmap")?(D.firstElementChild.removeAttribute("_echarts_instance_"),D.firstElementChild.removeAttribute("data-processed"),D.firstElementChild.innerHTML=D.previousElementSibling.firstElementChild.innerHTML,D.setAttribute("data-render","2")):D.firstElementChild.classList.contains("language-math")&&(D.setAttribute("data-render","2"),D.firstElementChild.textContent=D.firstElementChild.getAttribute("data-math"),D.firstElementChild.removeAttribute("data-math")))});var q=z.innerHTML;return a[a.currentMode].element.querySelectorAll(".vditor-wbr").forEach(function(D){D.remove()}),i&&l&&(0,W.Hc)(l),q.replace('<span class="vditor-wbr"></span>',"<wbr>")},r})(),Ts=y(673),Ql=(function(){function r(a){this.defaultOptions={rtl:!1,after:void 0,cache:{enable:!0},cdn:b.g.CDN,classes:{preview:""},comment:{enable:!1},counter:{enable:!1,type:"markdown"},customRenders:[],debugger:!1,fullscreen:{index:90},height:"auto",hint:{delay:200,emoji:{"+1":"👍","-1":"👎",confused:"😕",eyes:"👀️",heart:"❤️",rocket:"🚀️",smile:"😄",tada:"🎉️"},emojiPath:"".concat(b.g.CDN,"/dist/images/emoji"),extend:[],parse:!0},icon:"ant",lang:"zh_CN",mode:"ir",outline:{enable:!1,position:"left"},placeholder:"",preview:{actions:["desktop","tablet","mobile","mp-wechat","zhihu"],delay:1e3,hljs:b.g.HLJS_OPTIONS,markdown:b.g.MARKDOWN_OPTIONS,math:b.g.MATH_OPTIONS,maxWidth:800,mode:"both",theme:b.g.THEME_OPTIONS,render:{media:{enable:!0}}},link:{isOpen:!0},image:{isPreview:!0},resize:{enable:!1,position:"bottom"},theme:"classic",toolbar:["emoji","headings","bold","italic","strike","link","|","list","ordered-list","check","outdent","indent","|","quote","line","code","inline-code","insert-before","insert-after","|","upload","record","table","|","undo","redo","|","fullscreen","edit-mode",{name:"more",toolbar:["both","code-theme","content-theme","export","outline","preview","devtools","info","help"]}],toolbarConfig:{hide:!1,pin:!1},typewriterMode:!1,undoDelay:800,upload:{extraData:{},fieldName:"file[]",filename:function(i){return i.replace(/\W/g,"")},linkToImgUrl:"",max:10*1024*1024,multiple:!0,url:"",withCredentials:!1},value:"",width:"auto"},this.options=a}return r.prototype.merge=function(){var a,i,o,l,p,w,z,q,D;this.options&&(this.options.toolbar?this.options.toolbar=this.mergeToolbar(this.options.toolbar):this.options.toolbar=this.mergeToolbar(this.defaultOptions.toolbar),!((i=(a=this.options.preview)===null||a===void 0?void 0:a.theme)===null||i===void 0)&&i.list&&(this.defaultOptions.preview.theme.list=this.options.preview.theme.list),!((p=(l=(o=this.options.preview)===null||o===void 0?void 0:o.render)===null||l===void 0?void 0:l.media)===null||p===void 0)&&p.enable&&(this.defaultOptions.preview.render.media.enable=this.options.preview.render.media.enable),!((w=this.options.hint)===null||w===void 0)&&w.emoji&&(this.defaultOptions.hint.emoji=this.options.hint.emoji),this.options.comment&&(this.defaultOptions.comment=this.options.comment),this.options.cdn&&(!((q=(z=this.options.preview)===null||z===void 0?void 0:z.theme)===null||q===void 0)&&q.path||(this.defaultOptions.preview.theme.path="".concat(this.options.cdn,"/dist/css/content-theme")),!((D=this.options.hint)===null||D===void 0)&&D.emojiPath||(this.defaultOptions.hint.emojiPath="".concat(this.options.cdn,"/dist/images/emoji"))));var V=(0,Ts.T)(this.defaultOptions,this.options);if(V.cache.enable&&!V.cache.id)throw new Error("need options.cache.id, see https://ld246.com/article/1549638745630#options");return V},r.prototype.mergeToolbar=function(a){var i=this,o=[{icon:'<svg><use xlink:href="#vditor-icon-export"></use></svg>',name:"export",tipPosition:"ne"},{hotkey:"⌘E",icon:'<svg><use xlink:href="#vditor-icon-emoji"></use></svg>',name:"emoji",tipPosition:"ne"},{hotkey:"⌘H",icon:'<svg><use xlink:href="#vditor-icon-headings"></use></svg>',name:"headings",tipPosition:"ne"},{hotkey:"⌘B",icon:'<svg><use xlink:href="#vditor-icon-bold"></use></svg>',name:"bold",prefix:"**",suffix:"**",tipPosition:"ne"},{hotkey:"⌘I",icon:'<svg><use xlink:href="#vditor-icon-italic"></use></svg>',name:"italic",prefix:"*",suffix:"*",tipPosition:"ne"},{hotkey:"⌘D",icon:'<svg><use xlink:href="#vditor-icon-strike"></use></svg>',name:"strike",prefix:"~~",suffix:"~~",tipPosition:"ne"},{hotkey:"⌘K",icon:'<svg><use xlink:href="#vditor-icon-link"></use></svg>',name:"link",prefix:"[",suffix:"](https://)",tipPosition:"n"},{name:"|"},{hotkey:"⌘L",icon:'<svg><use xlink:href="#vditor-icon-list"></use></svg>',name:"list",prefix:"* ",tipPosition:"n"},{hotkey:"⌘O",icon:'<svg><use xlink:href="#vditor-icon-ordered-list"></use></svg>',name:"ordered-list",prefix:"1. ",tipPosition:"n"},{hotkey:"⌘J",icon:'<svg><use xlink:href="#vditor-icon-check"></use></svg>',name:"check",prefix:"* [ ] ",tipPosition:"n"},{hotkey:"⇧⌘I",icon:'<svg><use xlink:href="#vditor-icon-outdent"></use></svg>',name:"outdent",tipPosition:"n"},{hotkey:"⇧⌘O",icon:'<svg><use xlink:href="#vditor-icon-indent"></use></svg>',name:"indent",tipPosition:"n"},{name:"|"},{hotkey:"⌘;",icon:'<svg><use xlink:href="#vditor-icon-quote"></use></svg>',name:"quote",prefix:"> ",tipPosition:"n"},{hotkey:"⇧⌘H",icon:'<svg><use xlink:href="#vditor-icon-line"></use></svg>',name:"line",prefix:"***",tipPosition:"n"},{hotkey:"⌘U",icon:'<svg><use xlink:href="#vditor-icon-code"></use></svg>',name:"code",prefix:"```",suffix:"\n```",tipPosition:"n"},{hotkey:"⌘G",icon:'<svg><use xlink:href="#vditor-icon-inline-code"></use></svg>',name:"inline-code",prefix:"`",suffix:"`",tipPosition:"n"},{hotkey:"⇧⌘B",icon:'<svg><use xlink:href="#vditor-icon-before"></use></svg>',name:"insert-before",tipPosition:"n"},{hotkey:"⇧⌘E",icon:'<svg><use xlink:href="#vditor-icon-after"></use></svg>',name:"insert-after",tipPosition:"n"},{name:"|"},{icon:'<svg><use xlink:href="#vditor-icon-upload"></use></svg>',name:"upload",tipPosition:"n"},{icon:'<svg><use xlink:href="#vditor-icon-record"></use></svg>',name:"record",tipPosition:"n"},{hotkey:"⌘M",icon:'<svg><use xlink:href="#vditor-icon-table"></use></svg>',name:"table",prefix:"| col1",suffix:` | col2 | col3 |
| --- | --- | --- |
|  |  |  |
|  |  |  |`,tipPosition:"n"},{name:"|"},{hotkey:"⌘Z",icon:'<svg><use xlink:href="#vditor-icon-undo"></use></svg>',name:"undo",tipPosition:"nw"},{hotkey:"⌘Y",icon:'<svg><use xlink:href="#vditor-icon-redo"></use></svg>',name:"redo",tipPosition:"nw"},{name:"|"},{icon:'<svg><use xlink:href="#vditor-icon-more"></use></svg>',name:"more",tipPosition:"e"},{hotkey:"⌘'",icon:'<svg><use xlink:href="#vditor-icon-fullscreen"></use></svg>',name:"fullscreen",tipPosition:"nw"},{icon:'<svg><use xlink:href="#vditor-icon-edit"></use></svg>',name:"edit-mode",tipPosition:"nw"},{hotkey:"⌘P",icon:'<svg><use xlink:href="#vditor-icon-both"></use></svg>',name:"both",tipPosition:"nw"},{icon:'<svg><use xlink:href="#vditor-icon-preview"></use></svg>',name:"preview",tipPosition:"nw"},{icon:'<svg><use xlink:href="#vditor-icon-align-center"></use></svg>',name:"outline",tipPosition:"nw"},{icon:'<svg><use xlink:href="#vditor-icon-theme"></use></svg>',name:"content-theme",tipPosition:"nw"},{icon:'<svg><use xlink:href="#vditor-icon-code-theme"></use></svg>',name:"code-theme",tipPosition:"nw"},{icon:'<svg><use xlink:href="#vditor-icon-bug"></use></svg>',name:"devtools",tipPosition:"nw"},{icon:'<svg><use xlink:href="#vditor-icon-info"></use></svg>',name:"info",tipPosition:"nw"},{icon:'<svg><use xlink:href="#vditor-icon-help"></use></svg>',name:"help",tipPosition:"nw"},{name:"br"}],l=[];return a.forEach(function(p){var w=p;o.forEach(function(z){typeof p=="string"&&z.name===p&&(w=z),typeof p=="object"&&z.name===p.name&&(w=Object.assign({},z,p))}),p.toolbar&&(w.toolbar=i.mergeToolbar(p.toolbar)),l.push(w)}),l},r})(),kr=(function(){function r(a){var i=this;this.composingLock=!1,this.commentIds=[];var o=document.createElement("div");o.className="vditor-wysiwyg",o.innerHTML='<pre class="vditor-reset" placeholder="'.concat(a.options.placeholder,`"
 contenteditable="true" spellcheck="false"></pre>
<div class="vditor-panel vditor-panel--none"></div>
<div class="vditor-panel vditor-panel--none">
    <button type="button" aria-label="`).concat(window.VditorI18n.comment,`" class="vditor-icon vditor-tooltipped vditor-tooltipped__n">
        <svg><use xlink:href="#vditor-icon-comment"></use></svg>
    </button>
</div>`),this.element=o.firstElementChild,this.popover=o.firstElementChild.nextElementSibling,this.selectPopover=o.lastElementChild,this.bindEvent(a),os(a,this.element),Da(a,this.element),Na(a,this.element),Ha(a,this.element),cs(a,this.element),Cn(a,this.element),dn(a,this.element,this.copy),us(a,this.element,this.copy),a.options.comment.enable&&(this.selectPopover.querySelector("button").onclick=function(){var l=Lute.NewNodeID(),p=getSelection().getRangeAt(0),w=p.cloneRange(),z=p.extractContents(),q,D,V=!1,Q=!1;z.childNodes.forEach(function(fe,be){var we=!1;if(fe.nodeType===3?we=!0:fe.classList.contains("vditor-comment")?fe.classList.contains("vditor-comment")&&fe.setAttribute("data-cmtids",fe.getAttribute("data-cmtids")+" "+l):we=!0,we)if(fe.nodeType!==3&&fe.getAttribute("data-block")==="0"&&be===0&&w.startOffset>0)fe.innerHTML='<span class="vditor-comment" data-cmtids="'.concat(l,'">').concat(fe.innerHTML,"</span>"),q=fe;else if(fe.nodeType!==3&&fe.getAttribute("data-block")==="0"&&be===z.childNodes.length-1&&w.endOffset<w.endContainer.textContent.length)fe.innerHTML='<span class="vditor-comment" data-cmtids="'.concat(l,'">').concat(fe.innerHTML,"</span>"),D=fe;else if(fe.nodeType!==3&&fe.getAttribute("data-block")==="0")be===0?V=!0:be===z.childNodes.length-1&&(Q=!0),fe.innerHTML='<span class="vditor-comment" data-cmtids="'.concat(l,'">').concat(fe.innerHTML,"</span>");else{var Te=document.createElement("span");Te.classList.add("vditor-comment"),Te.setAttribute("data-cmtids",l),fe.parentNode.insertBefore(Te,fe),Te.appendChild(fe)}});var ce=(0,A.F9)(w.startContainer);ce&&(q?(ce.insertAdjacentHTML("beforeend",q.innerHTML),q.remove()):ce.textContent.trim().replace(b.g.ZWSP,"")===""&&V&&ce.remove());var ye=(0,A.F9)(w.endContainer);ye&&(D?(ye.insertAdjacentHTML("afterbegin",D.innerHTML),D.remove()):ye.textContent.trim().replace(b.g.ZWSP,"")===""&&Q&&ye.remove()),p.insertNode(z),a.options.comment.add(l,p.toString(),i.getComments(a,!0)),ht(a,{enableAddUndoStack:!0,enableHint:!1,enableInput:!1}),i.hideComment()})}return r.prototype.getComments=function(a,i){var o=this;if(i===void 0&&(i=!1),a.currentMode==="wysiwyg"&&a.options.comment.enable){this.commentIds=[],this.element.querySelectorAll(".vditor-comment").forEach(function(p){o.commentIds=o.commentIds.concat(p.getAttribute("data-cmtids").split(" "))}),this.commentIds=Array.from(new Set(this.commentIds));var l=[];if(i)return this.commentIds.forEach(function(p){l.push({id:p,top:o.element.querySelector('.vditor-comment[data-cmtids="'.concat(p,'"]')).offsetTop})}),l}else return[]},r.prototype.triggerRemoveComment=function(a){var i=function(p,w){var z=new Set(w);return p.filter(function(q){return!z.has(q)})};if(a.currentMode==="wysiwyg"&&a.options.comment.enable&&a.wysiwyg.commentIds.length>0){var o=JSON.parse(JSON.stringify(this.commentIds));this.getComments(a);var l=i(o,this.commentIds);l.length>0&&a.options.comment.remove(l)}},r.prototype.showComment=function(){var a=(0,W.Ny)(this.element);this.selectPopover.setAttribute("style","left:".concat(a.left,"px;display:block;top:").concat(Math.max(-8,a.top-21),"px"))},r.prototype.hideComment=function(){this.selectPopover.setAttribute("style","display:none")},r.prototype.unbindListener=function(){window.removeEventListener("scroll",this.scrollListener)},r.prototype.copy=function(a,i){var o=getSelection().getRangeAt(0);if(o.toString()!==""){a.stopPropagation(),a.preventDefault();var l=(0,A.lG)(o.startContainer,"CODE"),p=(0,A.lG)(o.endContainer,"CODE");if(l&&p&&p.isSameNode(l)){var w="";l.parentElement.tagName==="PRE"?w=o.toString():w="`"+o.toString()+"`",a.clipboardData.setData("text/plain",w),a.clipboardData.setData("text/html","");return}var z=(0,A.lG)(o.startContainer,"A"),q=(0,A.lG)(o.endContainer,"A");if(z&&q&&q.isSameNode(z)){var D=z.getAttribute("title")||"";D&&(D=' "'.concat(D,'"')),a.clipboardData.setData("text/plain","[".concat(o.toString(),"](").concat(z.getAttribute("href")).concat(D,")")),a.clipboardData.setData("text/html","");return}var V=document.createElement("div");V.appendChild(o.cloneContents()),a.clipboardData.setData("text/plain",i.lute.VditorDOM2Md(V.innerHTML).trim()),a.clipboardData.setData("text/html","")}},r.prototype.bindEvent=function(a){var i=this;this.unbindListener(),window.addEventListener("scroll",this.scrollListener=function(){if(L(a,["hint"]),!(i.popover.style.display!=="block"||i.selectPopover.style.display!=="block")){var o=parseInt(i.popover.getAttribute("data-top"),10);if(a.options.height!=="auto"){if(a.options.toolbarConfig.pin&&a.toolbar.element.getBoundingClientRect().top===0){var l=Math.max(window.scrollY-a.element.offsetTop-8,Math.min(o-a.wysiwyg.element.scrollTop,i.element.clientHeight-21))+"px";i.popover.style.display==="block"&&(i.popover.style.top=l),i.selectPopover.style.display==="block"&&(i.selectPopover.style.top=l)}return}else if(!a.options.toolbarConfig.pin)return;var p=Math.max(o,window.scrollY-a.element.offsetTop-8)+"px";i.popover.style.display==="block"&&(i.popover.style.top=p),i.selectPopover.style.display==="block"&&(i.selectPopover.style.top=p)}}),this.element.addEventListener("scroll",function(){if(L(a,["hint"]),a.options.comment&&a.options.comment.enable&&a.options.comment.scroll&&a.options.comment.scroll(a.wysiwyg.element.scrollTop),i.popover.style.display==="block"){var o=parseInt(i.popover.getAttribute("data-top"),10)-a.wysiwyg.element.scrollTop,l=-8;a.options.toolbarConfig.pin&&a.toolbar.element.getBoundingClientRect().top===0&&(l=window.scrollY-a.element.offsetTop+l);var p=Math.max(l,Math.min(o,i.element.clientHeight-21))+"px";i.popover.style.top=p,i.selectPopover.style.top=p}}),this.element.addEventListener("paste",function(o){Xt(a,o,{pasteCode:function(l){var p=(0,W.zh)(a),w=document.createElement("template");w.innerHTML=l,p.insertNode(w.content.cloneNode(!0));var z=(0,A.a1)(p.startContainer,"data-block","0");z?z.outerHTML=a.lute.SpinVditorDOM(z.outerHTML):a.wysiwyg.element.innerHTML=a.lute.SpinVditorDOM(a.wysiwyg.element.innerHTML),(0,W.ib)(a.wysiwyg.element,p)}})}),this.element.addEventListener("compositionstart",function(){i.composingLock=!0}),this.element.addEventListener("compositionend",function(o){var l=(0,G.W)(getSelection().getRangeAt(0).startContainer);if(l&&l.textContent===""){Le(a);return}(0,v.vU)()||Aa(a,getSelection().getRangeAt(0).cloneRange(),o),i.composingLock=!1}),this.element.addEventListener("input",function(o){if(!(o.inputType==="deleteByDrag"||o.inputType==="insertFromDrop")){if(i.preventInput){i.preventInput=!1,ht(a);return}if(i.composingLock||o.data==="‘"||o.data==="“"||o.data==="《"){ht(a);return}var l=getSelection().getRangeAt(0),p=(0,A.F9)(l.startContainer);if(p||(ss(a,l),p=(0,A.F9)(l.startContainer)),!!p){for(var w=(0,W.im)(p,a.wysiwyg.element,l).start,z=!0,q=w-1;q>p.textContent.substr(0,w).lastIndexOf(`
`);q--)if(p.textContent.charAt(q)!==" "&&p.textContent.charAt(q)!=="	"){z=!1;break}w===0&&(z=!1);for(var D=!0,q=w-1;q<p.textContent.length;q++)if(p.textContent.charAt(q)!==" "&&p.textContent.charAt(q)!==`
`){D=!1;break}D&&/^#{1,6} $/.test(p.textContent)&&(D=!1);var V=(0,G.W)(getSelection().getRangeAt(0).startContainer);if(V&&V.textContent===""&&(Le(a),V.remove()),z&&p.getAttribute("data-type")!=="code-block"||D||_n(p.innerHTML)||Pr(p.innerHTML)&&p.previousElementSibling){typeof a.options.input=="function"&&a.options.input(O(a));return}o.inputType==="insertParagraph"&&i.element.innerHTML==="<p><br></p><p><br></p>"&&p.previousElementSibling.remove(),Aa(a,l,o)}}}),this.element.addEventListener("click",function(o){if(o.target.tagName==="INPUT"){var l=o.target;l.checked?l.setAttribute("checked","checked"):l.removeAttribute("checked"),i.preventInput=!0,getSelection().rangeCount>0&&(0,W.Hc)(getSelection().getRangeAt(0)),ht(a);return}if(o.target.tagName==="IMG"&&!o.target.parentElement.classList.contains("vditor-wysiwyg__preview")){o.target.getAttribute("data-type")==="link-ref"?gi(a,o.target):Kr(o,a);return}var p=(0,A.lG)(o.target,"A");if(p){a.options.link.click?a.options.link.click(p):a.options.link.isOpen&&window.open(p.getAttribute("href")),o.preventDefault();return}var w=(0,W.zh)(a);if(o.target.isEqualNode(i.element)&&i.element.lastElementChild&&w.collapsed){var z=i.element.lastElementChild.getBoundingClientRect();o.y>z.top+z.height&&(i.element.lastElementChild.tagName==="P"&&i.element.lastElementChild.textContent.trim().replace(b.g.ZWSP,"")===""?(w.selectNodeContents(i.element.lastElementChild),w.collapse(!1)):(i.element.insertAdjacentHTML("beforeend",'<p data-block="0">'.concat(b.g.ZWSP,"<wbr></p>")),(0,W.ib)(i.element,w)))}Et(a);var q=(0,A.fb)(o.target,"vditor-wysiwyg__preview");q||(q=(0,A.fb)((0,W.zh)(a).startContainer,"vditor-wysiwyg__preview")),q&&gr(q,a),Ie(o,a)}),this.element.addEventListener("keyup",function(o){if(!(o.isComposing||(0,v.yl)(o))){o.key==="Enter"&&Kt(a),(o.key==="Backspace"||o.key==="Delete")&&a.wysiwyg.element.innerHTML!==""&&a.wysiwyg.element.childNodes.length===1&&a.wysiwyg.element.firstElementChild&&a.wysiwyg.element.firstElementChild.tagName==="P"&&a.wysiwyg.element.firstElementChild.childElementCount===0&&(a.wysiwyg.element.textContent===""||a.wysiwyg.element.textContent===`
`)&&(a.wysiwyg.element.innerHTML="");var l=(0,W.zh)(a);if(o.key==="Backspace"&&(0,v.vU)()&&l.startContainer.textContent===`
`&&l.startOffset===1&&(l.startContainer.textContent=""),ss(a,l),Et(a),!(o.key!=="ArrowDown"&&o.key!=="ArrowRight"&&o.key!=="Backspace"&&o.key!=="ArrowLeft"&&o.key!=="ArrowUp")){(o.key==="ArrowLeft"||o.key==="ArrowRight")&&a.hint.render(a);var p=(0,A.fb)(l.startContainer,"vditor-wysiwyg__preview");if(!p&&l.startContainer.nodeType!==3&&l.startOffset>0){var w=l.startContainer;w.classList.contains("vditor-wysiwyg__block")&&(p=w.lastElementChild)}if(p){var z=p.previousElementSibling;if(z.style.display==="none"){o.key==="ArrowDown"||o.key==="ArrowRight"?gr(p,a):gr(p,a,!1);return}var q=p.previousElementSibling;if(q.tagName==="PRE"&&(q=q.firstElementChild),o.key==="ArrowDown"||o.key==="ArrowRight"){var w=p.parentElement,D=ml(w);if(D&&D.nodeType!==3){var V=D.querySelector(".vditor-wysiwyg__preview");if(V){gr(V,a);return}}if(D.nodeType===3){for(;D.textContent.length===0&&D.nextSibling;)D=D.nextSibling;l.setStart(D,1)}else l.setStart(D.firstChild,0)}else l.selectNodeContents(q),l.collapse(!1)}}}})},r})(),na=(function(){var r=function(a,i){return r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,l){o.__proto__=l}||function(o,l){for(var p in l)Object.prototype.hasOwnProperty.call(l,p)&&(o[p]=l[p])},r(a,i)};return function(a,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");r(a,i);function o(){this.constructor=a}a.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}})(),As=(function(r){na(a,r);function a(i,o){var l=r.call(this)||this;if(l.isDestroyed=!1,l.version=b.H,typeof i=="string"){if(o?o.cache?o.cache.id||(o.cache.id="vditor".concat(i)):o.cache={id:"vditor".concat(i)}:o={cache:{id:"vditor".concat(i)}},!document.getElementById(i))return l.showErrorTip("Failed to get element by id: ".concat(i)),l;i=document.getElementById(i)}var p=new Ql(o),w=p.merge();if(w.i18n)window.VditorI18n=w.i18n,l.init(i,w);else if(["de_DE","en_US","es_ES","fr_FR","ja_JP","ko_KR","pt_BR","ru_RU","sv_SE","vi_VN","zh_CN","zh_TW"].includes(w.lang)){var z="vditorI18nScript",q=z+w.lang;document.querySelectorAll('head script[id^="'.concat(z,'"]')).forEach(function(D){D.id!==q&&document.head.removeChild(D)}),(0,N.G)("".concat(w.cdn,"/dist/js/i18n/").concat(w.lang,".js"),q).then(function(){l.init(i,w)}).catch(function(D){l.showErrorTip("GET ".concat(w.cdn,"/dist/js/i18n/").concat(w.lang,".js net::ERR_ABORTED 404 (Not Found)"))})}else throw new Error("options.lang error, see https://ld246.com/article/1549638745630#options");return l}return a.prototype.showErrorTip=function(i){var o=new Dl;document.body.appendChild(o.element),o.show(i,0)},a.prototype.updateToolbarConfig=function(i){this.vditor.toolbar.updateConfig(this.vditor,i)},a.prototype.setTheme=function(i,o,l,p){this.vditor.options.theme=i,yl(this.vditor),o&&(this.vditor.options.preview.theme.current=o,(0,ls.Z)(o,p||this.vditor.options.preview.theme.path)),l&&(this.vditor.options.preview.hljs.style=l,(0,bs.Y)(l,this.vditor.options.cdn))},a.prototype.getValue=function(){return O(this.vditor)},a.prototype.getCurrentMode=function(){return this.vditor.currentMode},a.prototype.focus=function(){this.vditor.currentMode==="sv"?this.vditor.sv.element.focus():this.vditor.currentMode==="wysiwyg"?this.vditor.wysiwyg.element.focus():this.vditor.currentMode==="ir"&&this.vditor.ir.element.focus()},a.prototype.blur=function(){this.vditor.currentMode==="sv"?this.vditor.sv.element.blur():this.vditor.currentMode==="wysiwyg"?this.vditor.wysiwyg.element.blur():this.vditor.currentMode==="ir"&&this.vditor.ir.element.blur()},a.prototype.disabled=function(){L(this.vditor,["subToolbar","hint","popover"]),R(this.vditor.toolbar.elements,b.g.EDIT_TOOLBARS.concat(["undo","redo","fullscreen","edit-mode"])),this.vditor.currentMode==="sv"?this.vditor.sv.element.disabled=!0:this.vditor[this.vditor.currentMode].element.setAttribute("contenteditable","false")},a.prototype.enable=function(){k(this.vditor.toolbar.elements,b.g.EDIT_TOOLBARS.concat(["undo","redo","fullscreen","edit-mode"])),this.vditor.undo.resetIcon(this.vditor),this.vditor.currentMode==="sv"?this.vditor.sv.element.disabled=!1:this.vditor[this.vditor.currentMode].element.setAttribute("contenteditable","true")},a.prototype.getSelection=function(){if(this.vditor.currentMode==="wysiwyg")return mi(this.vditor.wysiwyg.element);if(this.vditor.currentMode==="sv")return this.vditor.sv.element.value.substring(this.vditor.sv.element.selectionStart,this.vditor.sv.element.selectionEnd);if(this.vditor.currentMode==="ir")return mi(this.vditor.ir.element)},a.prototype.renderPreview=function(i){this.vditor.preview.render(this.vditor,i)},a.prototype.getCursorPosition=function(){if(this.vditor.currentMode==="sv"){var i=this.vditor.sv.element,o=parseInt(getComputedStyle(i).lineHeight,10)||22,l=i.value.substring(0,i.selectionStart).split(`
`).length-1;return{left:0,top:l*o-i.scrollTop}}return(0,W.Ny)(this.vditor[this.vditor.currentMode].element)},a.prototype.isUploading=function(){return this.vditor.upload.isUploading},a.prototype.clearCache=function(){this.vditor.options.cache.enable&&(0,v.pK)()&&localStorage.removeItem(this.vditor.options.cache.id)},a.prototype.disabledCache=function(){this.vditor.options.cache.enable=!1},a.prototype.enableCache=function(){if(!this.vditor.options.cache.id)throw new Error("need options.cache.id, see https://ld246.com/article/1549638745630#options");this.vditor.options.cache.enable=!0},a.prototype.html2md=function(i){return this.vditor.lute.HTML2Md(i)},a.prototype.exportJSON=function(i){return this.vditor.lute.RenderJSON(i)},a.prototype.getHTML=function(){return jl(this.vditor)},a.prototype.tip=function(i,o){this.vditor.tip.show(i,o)},a.prototype.setPreviewMode=function(i){Va(i,this.vditor)},a.prototype.deleteValue=function(){if(this.vditor.currentMode==="sv"){if(this.vditor.sv.element.selectionStart===this.vditor.sv.element.selectionEnd)return;Be(this.vditor,""),ge(this.vditor);return}window.getSelection().isCollapsed||document.execCommand("delete",!1)},a.prototype.updateValue=function(i){if(this.vditor.currentMode==="sv"){Be(this.vditor,i),ge(this.vditor);return}document.execCommand("insertHTML",!1,i)},a.prototype.insertValue=function(i,o){if(o===void 0&&(o=!0),this.vditor.currentMode==="sv"){Be(this.vditor,i),o&&ge(this.vditor);return}var l=(0,W.zh)(this.vditor);l.collapse(!0);var p=document.createElement("template");p.innerHTML=i,l.insertNode(p.content.cloneNode(!0)),l.collapse(!1),this.vditor.currentMode==="wysiwyg"?o&&Aa(this.vditor,getSelection().getRangeAt(0)):this.vditor.currentMode==="ir"&&(this.vditor.ir.preventInput=!0,o&&At(this.vditor,getSelection().getRangeAt(0),!0))},a.prototype.insertMD=function(i){this.vditor.currentMode==="ir"?(0,W.oC)(this.vditor.lute.Md2VditorIRDOM(i),this.vditor):this.vditor.currentMode==="wysiwyg"?(0,W.oC)(this.vditor.lute.Md2VditorDOM(i),this.vditor):Be(this.vditor,i),this.vditor.outline.render(this.vditor),qe(this.vditor)},a.prototype.setValue=function(i,o){var l=this;o===void 0&&(o=!1),this.vditor.currentMode==="sv"?(this.vditor.sv.element.value=i,ge(this.vditor,{enableAddUndoStack:!0,enableInput:!1})):this.vditor.currentMode==="wysiwyg"?Dt(this.vditor,i,{enableAddUndoStack:!0,enableHint:!1,enableInput:!1}):(this.vditor.ir.element.innerHTML=this.vditor.lute.Md2VditorIRDOM(i),this.vditor.ir.element.querySelectorAll(".vditor-ir__preview[data-render='2']").forEach(function(p){me(p,l.vditor)}),Mn(this.vditor,{enableAddUndoStack:!0,enableHint:!1,enableInput:!1})),this.vditor.outline.render(this.vditor),i||(L(this.vditor,["emoji","headings","submenu","hint"]),this.vditor.wysiwyg.popover&&(this.vditor.wysiwyg.popover.style.display="none"),this.clearCache()),o&&this.clearStack()},a.prototype.insertEmptyBlock=function(i){Un(this.vditor,i)},a.prototype.clearStack=function(){this.vditor.undo.clearStack(this.vditor),this.vditor.undo.addToUndoStack(this.vditor)},a.prototype.destroy=function(){this.vditor.element.innerHTML=this.vditor.originalInnerHTML,this.vditor.element.classList.remove("vditor"),this.vditor.element.removeAttribute("style");var i=document.getElementById("vditorIconScript");i&&i.remove(),this.clearCache(),_a(),this.vditor.wysiwyg.unbindListener(),this.vditor.options.after=void 0,this.isDestroyed=!0},a.prototype.getCommentIds=function(){return this.vditor.currentMode!=="wysiwyg"?[]:this.vditor.wysiwyg.getComments(this.vditor,!0)},a.prototype.hlCommentIds=function(i){if(this.vditor.currentMode==="wysiwyg"){var o=function(l){l.classList.remove("vditor-comment--hover"),i.forEach(function(p){l.getAttribute("data-cmtids").indexOf(p)>-1&&l.classList.add("vditor-comment--hover")})};this.vditor.wysiwyg.element.querySelectorAll(".vditor-comment").forEach(function(l){o(l)}),this.vditor.preview.element.style.display!=="none"&&this.vditor.preview.element.querySelectorAll(".vditor-comment").forEach(function(l){o(l)})}},a.prototype.unHlCommentIds=function(i){if(this.vditor.currentMode==="wysiwyg"){var o=function(l){i.forEach(function(p){l.getAttribute("data-cmtids").indexOf(p)>-1&&l.classList.remove("vditor-comment--hover")})};this.vditor.wysiwyg.element.querySelectorAll(".vditor-comment").forEach(function(l){o(l)}),this.vditor.preview.element.style.display!=="none"&&this.vditor.preview.element.querySelectorAll(".vditor-comment").forEach(function(l){o(l)})}},a.prototype.removeCommentIds=function(i){var o=this;if(this.vditor.currentMode==="wysiwyg"){var l=function(p,w){var z=p.getAttribute("data-cmtids").split(" ");z.find(function(q,D){if(q===w)return z.splice(D,1),!0}),z.length===0?(p.outerHTML=p.innerHTML,(0,W.zh)(o.vditor).collapse(!0)):p.setAttribute("data-cmtids",z.join(" "))};i.forEach(function(p){o.vditor.wysiwyg.element.querySelectorAll(".vditor-comment").forEach(function(w){l(w,p)}),o.vditor.preview.element.style.display!=="none"&&o.vditor.preview.element.querySelectorAll(".vditor-comment").forEach(function(w){l(w,p)})}),ht(this.vditor,{enableAddUndoStack:!0,enableHint:!1,enableInput:!1})}},a.prototype.init=function(i,o){var l=this;this.isDestroyed||(this.vditor={currentMode:o.mode,element:i,hint:new gu(o.hint.extend),lute:void 0,options:o,originalInnerHTML:i.innerHTML,outline:new bu(window.VditorI18n.outline),tip:new Dl},this.vditor.sv=new Su(this.vditor),this.vditor.undo=new Ka,this.vditor.wysiwyg=new kr(this.vditor),this.vditor.ir=new mu(this.vditor),this.vditor.toolbar=new ta(this.vditor),o.resize.enable&&(this.vditor.resize=new wu(this.vditor)),this.vditor.toolbar.elements.devtools&&(this.vditor.devtools=new m),(o.upload.url||o.upload.handler)&&(this.vditor.upload=new Ne),(0,N.G)(o._lutePath||"".concat(o.cdn,"/dist/js/lute/lute.min.js"),"vditorLuteScript").then(function(){l.vditor.lute=(0,yu.X)({autoSpace:l.vditor.options.preview.markdown.autoSpace,callout:l.vditor.options.preview.markdown.callout,inlineMath:l.vditor.options.preview.markdown.inlineMath,gfmAutoLink:l.vditor.options.preview.markdown.gfmAutoLink,codeBlockPreview:l.vditor.options.preview.markdown.codeBlockPreview,emojiSite:l.vditor.options.hint.emojiPath,emojis:l.vditor.options.hint.emoji,fixTermTypo:l.vditor.options.preview.markdown.fixTermTypo,footnotes:l.vditor.options.preview.markdown.footnotes,headingAnchor:!1,inlineMathDigit:l.vditor.options.preview.math.inlineDigit,linkBase:l.vditor.options.preview.markdown.linkBase,linkPrefix:l.vditor.options.preview.markdown.linkPrefix,listStyle:l.vditor.options.preview.markdown.listStyle,mark:l.vditor.options.preview.markdown.mark,mathBlockPreview:l.vditor.options.preview.markdown.mathBlockPreview,paragraphBeginningSpace:l.vditor.options.preview.markdown.paragraphBeginningSpace,sanitize:l.vditor.options.preview.markdown.sanitize,sub:l.vditor.options.preview.markdown.sub,sup:l.vditor.options.preview.markdown.sup,toc:l.vditor.options.preview.markdown.toc}),l.vditor.preview=new vu(l.vditor),hi(l.vditor),o.after&&o.after(),o.icon&&(0,N.J)("".concat(o.cdn,"/dist/js/icons/").concat(o.icon,".js"),"vditorIconScript")}))},a})(j.default);const Fl=As})(),x=x.default,x})()})})(tu)),tu.exports}var Mw=_w();const Lw=Wy(Mw);function Em({initial:c,onChange:f,onReady:g,height:d=480,placeholder:y}){const x=J.useRef(null),j=J.useRef(f);j.current=f;const b=J.useRef(g);return b.current=g,J.useEffect(()=>{if(!x.current)return;let T;return T=new Lw(x.current,{mode:"ir",lang:"zh_CN",cdn:"/vditor",height:d,minHeight:300,cache:{enable:!1},placeholder:y,value:c,input:O=>j.current(O),after:()=>{T&&b.current(T)},toolbar:["headings","bold","italic","strike","|","link","quote","|","list","ordered-list","check","|","code","inline-code","table","hr","|","undo","redo","|","preview","fullscreen"],toolbarConfig:{pin:!0},preview:{delay:300}}),()=>{try{T?.destroy()}catch{}}},[]),P.jsx("div",{ref:x})}const Jo="omni_admin_token";function jw(c){const f=new TextEncoder().encode(c);let g="";for(let d=0;d<f.length;d+=32768)g+=String.fromCharCode(...f.subarray(d,d+32768));return btoa(g)}function qf(c){return new TextDecoder().decode(Uint8Array.from(atob(c.replace(/\n/g,"")),f=>f.charCodeAt(0)))}function Ow(c){return new Promise((f,g)=>{const d=new FileReader;d.onload=()=>f(d.result.split(",")[1]),d.onerror=g,d.readAsDataURL(c)})}function Rw(c){return c.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"untitled"}function Gf(){const c=new Date,f=g=>String(g).padStart(2,"0");return`${c.getFullYear()}-${f(c.getMonth()+1)}-${f(c.getDate())}`}async function hr(c,f,g){const d=await fetch("/api/"+f,{...g,headers:{"x-admin-key":c,...g?.headers??{}}});if(!d.ok){const y=await d.text();throw d.status===401?new Error("密码错误 / Wrong password"):new Error(d.status+": "+y.slice(0,300))}return d.json()}async function km(c,f){const g=await hr(c,"contents/"+f);return{data:JSON.parse(qf(g.content)),sha:g.sha}}async function uh(c,f,g,d,y){const x={message:y,content:jw(g)};return d&&(x.sha=d),(await hr(c,"contents/"+f,{method:"PUT",body:JSON.stringify(x)})).content?.sha}async function Dw(c,f,g){await hr(c,"contents/"+f,{method:"PUT",body:JSON.stringify({message:"Upload "+f,content:await Ow(g)})})}const xm="content/posts/_index.json";async function Tm(c){try{const{data:f,sha:g}=await km(c,xm);return!f||typeof f.posts!="object"?null:{index:f,sha:g}}catch{return null}}async function Am(c,f){const g=await Tm(c),d=g?.index??{posts:{}};f(d),await uh(c,xm,JSON.stringify(d,null,2),g?.sha,"Update post index")}function Ug(c,f){const{meta:g,body:d}=vm(c);return{file:f,slug:f.replace(/\.md$/,""),title:g.title??"",excerpt:g.excerpt??"",date:g.date??Gf(),category:g.categories??"",tags:g.tags??"",thumb:g.thumb??"",lang:g.lang==="en"?"en":"zh",order:parseInt(g.order??"999",10)||999,body:d}}function Nw(c){return mw({title:c.title,date:c.date,categories:c.category,tags:c.tags,thumb:c.thumb,lang:c.lang,slug:c.slug.replace(/\.en$/,""),order:String(c.order),excerpt:c.excerpt},c.body)}function ch({text:c}){if(!c)return null;const f=/fail|error|wrong|错误|失败/i.test(c);return P.jsx("p",{className:"mb-6 px-4 py-3 text-sm "+(f?"bg-red-50 text-red-700":"bg-green-50 text-green-800"),children:c})}function es({onClick:c,children:f,primary:g,disabled:d}){return P.jsx("button",{onClick:c,disabled:d,className:(g?"bg-black text-white ":"border border-neutral-300 ")+"px-4 py-2 text-sm disabled:opacity-50",children:f})}const xa="w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black bg-white",Vr="mb-1 block text-xs font-semibold uppercase tracking-wider text-neutral-500";function Hw(){const[c,f]=J.useState(()=>localStorage.getItem(Jo)??""),[g,d]=J.useState(""),[y,x]=J.useState(!1),[j,b]=J.useState("posts"),[T,O]=J.useState(""),[N,m]=J.useState(!1),S=J.useCallback(async M=>{m(!0),O("");try{await hr(M,""),localStorage.setItem(Jo,M),f(M),x(!0)}catch(_){O("登录失败："+_.message),localStorage.removeItem(Jo)}finally{m(!1)}},[]);if(J.useEffect(()=>{c&&S(c)},[c,S]),!y)return P.jsxs("div",{className:"mx-auto max-w-md px-6 py-24",children:[P.jsx("h1",{className:"mb-2 text-2xl font-bold",children:"咩都有 · 后台登录"}),P.jsx("p",{className:"mb-6 text-sm text-neutral-500",children:"输入后台密码（只保存在本机浏览器）。密码对应 Cloudflare Pages 的 ADMIN_PASSWORD。"}),P.jsx("input",{type:"password",value:g,onChange:M=>d(M.target.value),onKeyDown:M=>M.key==="Enter"&&S(g),placeholder:"Password",className:xa+" mb-3"}),P.jsx(es,{primary:!0,onClick:()=>S(g),disabled:N||!g,children:N?"登录中…":"登录"}),T&&P.jsx("p",{className:"mt-4 text-sm text-red-600",children:T})]});const v=[{key:"posts",label:"推文"},{key:"about",label:"关于"},{key:"contact",label:"联系"}];return P.jsxs("div",{className:"mx-auto max-w-5xl px-6 py-10",children:[P.jsxs("div",{className:"mb-6 flex items-center justify-between",children:[P.jsx("h1",{className:"text-2xl font-bold",children:"咩都有 · 内容后台"}),P.jsx("button",{onClick:()=>{localStorage.removeItem(Jo),x(!1),f("")},className:"border border-neutral-300 px-4 py-2 text-sm",children:"退出"})]}),P.jsx("div",{className:"mb-8 flex gap-1 border-b border-neutral-200",children:v.map(M=>P.jsx("button",{onClick:()=>b(M.key),className:"px-4 py-2 text-sm "+(j===M.key?"border-b-2 border-black font-semibold":"text-neutral-500 hover:text-black"),children:M.label},M.key))}),j==="posts"&&P.jsx(zw,{pwd:c}),j==="about"&&P.jsx(qg,{pwd:c,file:"src/data/about.json",keys:["about_md","about_md_en"],labels:["关于 · 中文","About · English"]}),j==="contact"&&P.jsx(qg,{pwd:c,file:"src/data/contact.json",keys:["body_md","body_md_en"],labels:["联系 · 中文","Contact · English"]})]})}function qg({pwd:c,file:f,keys:g,labels:d}){const[y,x]=J.useState(null),[j,b]=J.useState(""),[T,O]=J.useState(0),[N,m]=J.useState(!1),[S,v]=J.useState(""),M=J.useRef(null);J.useEffect(()=>{km(c,f).then(R=>{x(R.data),b(R.sha)}).catch(R=>v("读取失败："+R.message))},[c,f]);const _=async()=>{if(y){m(!0),v("");try{const R=await uh(c,f,JSON.stringify(y,null,2),j,"Update "+f);R&&b(R),v("已保存并发布，约 30 秒后生效")}catch(R){v("保存失败："+R.message)}finally{m(!1)}}};if(!y)return P.jsx("p",{className:"text-sm text-neutral-500",children:S||"加载中…"});const k=g[T];return P.jsxs("div",{children:[P.jsx("div",{className:"mb-4 flex gap-2",children:d.map((R,H)=>P.jsx("button",{onClick:()=>O(H),className:"border px-3 py-1.5 text-sm "+(T===H?"border-black bg-black text-white":"border-neutral-300"),children:R},R))}),P.jsx(ch,{text:S}),P.jsx(Em,{initial:y[k]??"",onChange:R=>x({...y,[k]:R}),onReady:R=>{M.current=R},height:360},k),P.jsx("div",{className:"mt-5",children:P.jsx(es,{primary:!0,onClick:_,disabled:N,children:N?"保存中…":"保存并发布"})})]})}function zw({pwd:c}){const[f,g]=J.useState([]),[d,y]=J.useState(""),[x,j]=J.useState(!1),[b,T]=J.useState(null),O=J.useCallback(async()=>{const v=(await hr(c,"contents/content/posts")).filter(R=>R.name.endsWith(".md")&&!R.name.startsWith("_")),_=(await Tm(c))?.index.posts??{},k=[];for(const R of v){const H=R.name.replace(/\.md$/,"");if(_[H])k.push({name:R.name,sha:R.sha,title:_[H].title||H,date:_[H].date||"",lang:_[H].lang||(H.endsWith(".en")?"en":"zh")});else{const U=await hr(c,"contents/content/posts/"+R.name),L=Ug(qf(U.content),R.name);k.push({name:R.name,sha:R.sha,title:L.title,date:L.date,lang:L.lang})}}k.sort((R,H)=>R.lang.localeCompare(H.lang)||(H.date||"").localeCompare(R.date||"")),g(k)},[c]);J.useEffect(()=>{O().catch(S=>y("加载失败："+S.message))},[O]);const N=async S=>{j(!0),y("");try{const v=await hr(c,"contents/content/posts/"+S);T({...Ug(qf(v.content),S),sha:v.sha})}catch(v){y("读取失败："+v.message)}finally{j(!1)}},m=async(S,v)=>{if(confirm("确定删除 "+S+"？")){j(!0);try{await hr(c,"contents/content/posts/"+S,{method:"DELETE",body:JSON.stringify({message:"Delete "+S,sha:v})}),await Am(c,M=>{delete M.posts[S.replace(/\.md$/,"")]}),y("已删除 "+S),await O()}catch(M){y("删除失败："+M.message)}finally{j(!1)}}};return b?P.jsx(Bw,{pwd:c,editor:b,setEditor:T,onDone:async S=>{T(null),y(S),await O()}}):P.jsxs("div",{children:[P.jsxs("div",{className:"mb-5 flex gap-2",children:[P.jsx(es,{primary:!0,onClick:()=>T({file:null,slug:"",title:"",excerpt:"",date:Gf(),category:"",tags:"",thumb:"",lang:"zh",order:f.length/2+1,body:""}),children:"+ 新增中文推文"}),P.jsx(es,{onClick:()=>T({file:null,slug:"",title:"",excerpt:"",date:Gf(),category:"",tags:"",thumb:"",lang:"en",order:f.length/2+1,body:""}),children:"+ New English post"})]}),P.jsx(ch,{text:d}),x&&P.jsx("p",{className:"mb-4 text-sm text-neutral-400",children:"处理中…"}),P.jsx("ul",{className:"divide-y divide-neutral-200",children:f.map(S=>P.jsxs("li",{className:"flex items-center justify-between py-3 gap-3",children:[P.jsxs("span",{className:"text-sm truncate",children:[P.jsx("span",{className:"mr-2 inline-block px-1.5 py-0.5 text-[10px] font-bold "+(S.lang==="en"?"bg-blue-100 text-blue-700":"bg-red-100 text-red-700"),children:S.lang==="en"?"EN":"中"}),S.title,P.jsxs("span",{className:"ml-2 text-xs text-neutral-400",children:[S.date," · ",S.name]})]}),P.jsxs("span",{className:"flex shrink-0 gap-4 text-sm",children:[P.jsx("button",{onClick:()=>N(S.name),className:"text-blue-600 hover:underline",children:"编辑"}),P.jsx("button",{onClick:()=>m(S.name,S.sha),className:"text-red-600 hover:underline",children:"删除"})]})]},S.name))})]})}function Bw({pwd:c,editor:f,setEditor:g,onDone:d}){const[y,x]=J.useState([]),[j,b]=J.useState("p1"),[T,O]=J.useState([]),[N,m]=J.useState("100%"),[S,v]=J.useState("center"),[M,_]=J.useState(""),[k,R]=J.useState(!1),H=J.useRef(null),U=J.useRef(null);J.useEffect(()=>{hr(c,"contents/assets/img").then(G=>x(G.filter(X=>X.type==="dir").map(X=>X.name).sort())).catch(()=>{})},[c]),J.useEffect(()=>{j&&hr(c,"contents/assets/img/"+j).then(G=>O(G.filter(X=>X.type==="file"&&/\.(jpe?g|png|gif|webp)$/i.test(X.name)).map(X=>X.name))).catch(()=>O([]))},[c,j]);const L=async G=>{R(!0),_("");try{for(const X of Array.from(G)){const I=X.name.replace(/[^a-zA-Z0-9._-]/g,"_"),$="assets/img/uploads/"+Date.now()+"-"+I;await Dw(c,$,X),_("已上传 "+$)}b("uploads")}catch(X){_("上传失败："+X.message)}finally{R(!1),H.current&&(H.current.value="")}},C=G=>{const X="/assets/img/"+j+"/"+G,I=[N!=="100%"?N:"",S!=="center"?S:""].filter(Boolean).join(" "),$=`

![](`+X+(I?' "'+I+'"':"")+`)
`,ue=U.current;ue?(ue.insertValue($),ue.focus()):g(pe=>pe&&{...pe,body:pe.body+$})},A=async()=>{if(!f.title.trim()){_("请填写标题");return}R(!0),_("");try{const G=f.slug.trim()||Rw(f.title);if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(G)){_("slug 只能用小写字母、数字和连字符"),R(!1);return}const X=f.lang==="en"&&!G.endsWith(".en")?G+".en":G,I=X+".md",$=Nw({...f,slug:X});await uh(c,"content/posts/"+I,$,f.sha,(f.file?"Update ":"Add ")+I),await Am(c,ue=>{f.file&&f.file!==I&&delete ue.posts[f.file.replace(/\.md$/,"")],ue.posts[X]={title:f.title,date:f.date,tags:f.tags,lang:f.lang,order:f.order,slug:G}}),await d("已发布《"+f.title+"》，约 30 秒后生效：https://omnihere.art/blog/"+X)}catch(G){_("保存失败："+G.message),R(!1)}};return P.jsxs("div",{children:[P.jsxs("div",{className:"mb-6 flex items-center justify-between",children:[P.jsx("h2",{className:"text-xl font-bold",children:f.file?"编辑推文":"新增推文"}),P.jsx(es,{onClick:()=>g(null),children:"返回列表（不保存改动）"})]}),P.jsx(ch,{text:M}),P.jsx("div",{className:"mb-4 flex gap-2",children:["zh","en"].map(G=>P.jsx("button",{onClick:()=>g({...f,lang:G}),className:"border px-3 py-1.5 text-sm "+(f.lang===G?"border-black bg-black text-white":"border-neutral-300"),children:G==="zh"?"中文版":"English"},G))}),P.jsx("label",{className:Vr,children:"标题 / Title"}),P.jsx("input",{value:f.title,onChange:G=>g({...f,title:G.target.value}),className:xa+" mb-4"}),P.jsx("label",{className:Vr,children:"摘要 / Excerpt"}),P.jsx("input",{value:f.excerpt,onChange:G=>g({...f,excerpt:G.target.value}),className:xa+" mb-4"}),P.jsxs("div",{className:"mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4",children:[P.jsxs("div",{children:[P.jsx("label",{className:Vr,children:"日期"}),P.jsx("input",{type:"date",value:f.date,onChange:G=>g({...f,date:G.target.value}),className:xa})]}),P.jsxs("div",{children:[P.jsx("label",{className:Vr,children:"分类"}),P.jsx("input",{value:f.category,onChange:G=>g({...f,category:G.target.value}),className:xa})]}),P.jsxs("div",{children:[P.jsx("label",{className:Vr,children:"排序"}),P.jsx("input",{type:"number",value:f.order,onChange:G=>g({...f,order:+G.target.value}),className:xa})]}),P.jsxs("div",{children:[P.jsx("label",{className:Vr,children:"slug"}),P.jsx("input",{value:f.slug,onChange:G=>g({...f,slug:G.target.value.toLowerCase().replace(/[^a-z0-9.-]/g,"-")}),className:xa})]})]}),P.jsx("label",{className:Vr,children:"封面图路径（留空自动取正文首图）"}),P.jsx("input",{value:f.thumb,onChange:G=>g({...f,thumb:G.target.value}),className:xa+" mb-4",placeholder:"/assets/img/p1/01.png"}),P.jsx("label",{className:Vr,children:"图片库 · 点缩略图插入到正文光标处"}),P.jsxs("div",{className:"mb-3 flex flex-wrap items-center gap-3",children:[P.jsx("select",{value:j,onChange:G=>b(G.target.value),className:"border border-neutral-300 bg-white px-2 py-1.5 text-sm",children:y.map(G=>P.jsx("option",{value:G,children:G},G))}),P.jsx("span",{className:"text-xs text-neutral-500",children:"宽度"}),P.jsx("select",{value:N,onChange:G=>m(G.target.value),className:"border border-neutral-300 bg-white px-2 py-1.5 text-sm",children:["100%","75%","50%","40%","25%"].map(G=>P.jsx("option",{value:G,children:G},G))}),P.jsx("span",{className:"text-xs text-neutral-500",children:"位置"}),P.jsxs("select",{value:S,onChange:G=>v(G.target.value),className:"border border-neutral-300 bg-white px-2 py-1.5 text-sm",children:[P.jsx("option",{value:"left",children:"左对齐"}),P.jsx("option",{value:"center",children:"居中"}),P.jsx("option",{value:"right",children:"右对齐"})]}),P.jsx("input",{ref:H,type:"file",accept:"image/*",multiple:!0,onChange:G=>G.target.files&&L(G.target.files),className:"ml-auto text-xs"})]}),P.jsx("div",{className:"mb-5 grid max-h-72 grid-cols-5 gap-2 overflow-auto border border-neutral-200 p-2 sm:grid-cols-8",children:T.map(G=>P.jsx("button",{type:"button",onClick:()=>C(G),title:G,className:"relative aspect-square overflow-hidden border border-neutral-200 hover:border-black",children:P.jsx("img",{src:"/assets/img/"+j+"/"+G,alt:G,loading:"lazy",className:"h-full w-full object-cover"})},G))}),P.jsx("label",{className:Vr,children:"正文（Typora 式即时渲染，支持标题/字号/粗体/图片/撤销重做）"}),P.jsx("div",{className:"mb-6",children:P.jsx(Em,{initial:f.body,onChange:G=>g(X=>X&&{...X,body:G}),onReady:G=>{U.current=G},height:520})}),P.jsx("div",{className:"flex gap-3",children:P.jsx(es,{primary:!0,onClick:A,disabled:k,children:k?"保存中…":"保存并发布"})}),P.jsx("p",{className:"mt-3 text-xs text-neutral-400",children:"发布直接写入 GitHub 仓库，Cloudflare 约 30 秒后更新线上。"})]})}function Uw(){const{lang:c}=dl(),f=Sm(c),g=c==="en"?"Index":"索引",d=c==="en"?`${f.length} entries · click an image to open`:`${f.length} 篇 · 点击图片进入`;return P.jsxs("div",{children:[P.jsx("section",{className:"py-[clamp(36px,6vw,80px)] pb-[clamp(28px,4vw,52px)]",children:P.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-6",children:[P.jsxs("div",{children:[P.jsx("h1",{className:"text-[clamp(40px,7.6vw,104px)] font-extrabold leading-[1.02] tracking-[-0.035em]",children:Ta(cr.name,c)}),P.jsx("div",{className:"mt-2 text-[clamp(20px,3vw,38px)] font-semibold tracking-[-0.02em] text-[#7b766d]",children:c==="zh"?cr.name.en:cr.name.zh})]}),P.jsxs("div",{className:"max-w-[340px] pb-1.5 text-[13px] leading-[1.8] text-[#7b766d]",children:[P.jsxs("span",{className:"mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#c6472c]",children:[g," / ",f.length]}),Ta(cr.tagline,c)]})]})}),P.jsxs("div",{className:"flex items-baseline justify-between gap-4 border-t border-[#161513] py-3.5 pb-4.5 text-[11px] font-bold uppercase tracking-[0.18em]",children:[P.jsxs("span",{children:[g,"  ·  ",String(f.length).padStart(2,"0")]}),P.jsx("span",{className:"font-normal normal-case tracking-normal text-[#7b766d]",children:d})]}),P.jsx("div",{className:"omni-grid",children:f.map((y,x)=>P.jsxs(fr,{to:y.url,className:"group block min-w-0",children:[P.jsxs("div",{className:"tile-media relative aspect-square overflow-hidden bg-[#e4dfd4]",children:[y.thumb?P.jsx("img",{src:y.thumb,alt:y.title,loading:"lazy",className:"h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.055]"}):P.jsx("div",{className:"tile-placeholder",children:P.jsx("span",{children:String(x+1).padStart(2,"0")})}),P.jsx("span",{className:"absolute left-2.5 top-2.5 z-[2] bg-[#f2efe8]/90 px-2 py-0.5 text-[10px] font-bold tracking-[0.1em]",children:String(x+1).padStart(2,"0")}),P.jsx("span",{className:"absolute right-2.5 top-2.5 z-[2] bg-[#161513]/80 px-2 py-0.5 text-[10px] text-white",children:y.categories[0]?.name||""}),P.jsxs("span",{className:"absolute inset-0 z-[1] flex items-end justify-between gap-2 bg-gradient-to-t from-[#161513]/65 to-transparent p-3.5 text-[12px] font-semibold leading-snug text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100",children:[P.jsx("span",{children:y.title}),P.jsx("span",{className:"shrink-0 text-lg leading-none",children:"↗"})]})]}),P.jsxs("div",{className:"pt-2.5",children:[P.jsx("div",{className:"text-[clamp(13px,1.2vw,15px)] font-semibold leading-snug",children:y.title}),P.jsxs("div",{className:"mt-1 text-[11px] tracking-wide text-[#7b766d]",children:[y.date_display," · ",y.categories[0]?.name||""]})]})]},y.slug))})]})}function qw(){const{slug:c=""}=Ub(),{lang:f}=dl(),g=Df(c,f)||Df(c,f==="zh"?"en":"zh");if(!g)return P.jsxs("div",{className:"mx-auto max-w-2xl py-32 text-center",children:[P.jsx("h1",{className:"text-3xl font-bold uppercase tracking-widest",children:f==="en"?"Not found":"未找到"}),P.jsx(fr,{to:"/",className:"mt-8 inline-block text-sm underline",children:f==="en"?"Back to index":"返回索引"})]});const{prev:d,next:y}=Ew(g,g.lang),x=Df(g.baseSlug,g.lang==="zh"?"en":"zh");return P.jsxs("article",{className:"omni-post mx-auto max-w-[960px]",children:[P.jsxs(fr,{to:"/",className:"inline-flex items-center gap-2 py-6 text-[12px] font-semibold text-[#7b766d] hover:text-[#c6472c]",children:["← ",g.lang==="en"?"Index":"返回索引"]}),P.jsxs("div",{className:"post-meta mb-3.5 flex flex-wrap items-center gap-3.5 text-[11px] font-bold uppercase tracking-[0.12em]",children:[P.jsx("span",{className:"text-[#c6472c]",children:g.categories.map(j=>j.name).join(" / ")}),P.jsx("span",{className:"font-medium normal-case tracking-normal text-[#7b766d]",children:g.date_display}),x&&P.jsx(fr,{to:x.url,className:"ml-auto border-b border-[#d9d4c8] text-[#7b766d] hover:text-[#c6472c]",children:x.lang==="en"?"English version":"中文版本"})]}),P.jsx("h1",{className:"text-[clamp(30px,5vw,58px)] font-extrabold leading-[1.15] tracking-[-0.025em]",children:g.title}),g.excerpt&&P.jsx("p",{className:"mt-3.5 font-serif text-[15px] leading-[1.8] text-[#7b766d]",children:g.excerpt}),g.thumb&&P.jsx("div",{className:"post-hero mb-[clamp(32px,5vw,60px)] mt-8",children:P.jsx("img",{src:g.thumb,alt:g.title,className:"w-full max-h-[70vh] object-cover bg-[#d9d4c8]"})}),P.jsx("div",{className:"mx-auto max-w-[800px]",children:P.jsx(oh,{html:g.body_html,className:"omni-body post-"+g.slug})}),P.jsxs("nav",{className:"mt-[clamp(60px,8vw,110px)] grid grid-cols-1 gap-5 border-t border-[#d9d4c8] pt-6 sm:grid-cols-2",children:[d?P.jsxs(fr,{to:d.url,className:"group",children:[P.jsxs("div",{className:"mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7b766d]",children:["← ",g.lang==="en"?"Previous":"上一篇"]}),P.jsx("div",{className:"text-[14px] font-semibold leading-snug group-hover:text-[#c6472c]",children:d.title})]}):P.jsx("span",{}),y&&P.jsxs(fr,{to:y.url,className:"group sm:text-right",children:[P.jsxs("div",{className:"mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7b766d]",children:[g.lang==="en"?"Next":"下一篇"," →"]}),P.jsx("div",{className:"text-[14px] font-semibold leading-snug group-hover:text-[#c6472c]",children:y.title})]})]})]})}function Gw(){const{lang:c}=dl();return P.jsxs("div",{className:"mx-auto max-w-[860px]",children:[P.jsx("h1",{className:"border-b border-[#161513] py-[clamp(36px,6vw,70px)] pb-7 text-[clamp(36px,6vw,72px)] font-extrabold leading-[1.1] tracking-[-0.03em]",children:c==="en"?"Contact":"联系"}),P.jsx("div",{className:"mt-10",children:P.jsx(oh,{html:Sw(c),className:"omni-body"})})]})}function Vw(){return P.jsxs(xw,{children:[P.jsx(Tw,{}),P.jsxs(tv,{children:[P.jsx(si,{path:"/",element:P.jsx(Uw,{})}),P.jsx(si,{path:"/about",element:P.jsx(Aw,{})}),P.jsx(si,{path:"/contact",element:P.jsx(Gw,{})}),P.jsx(si,{path:"/blog/:slug",element:P.jsx(qw,{})}),P.jsx(si,{path:"/admin",element:P.jsx(Hw,{})}),P.jsx(si,{path:"*",element:P.jsx($b,{to:"/",replace:!0})})]})]})}$y.createRoot(document.getElementById("root")).render(P.jsx(J.StrictMode,{children:P.jsx(Tv,{children:P.jsx(Vw,{})})}));
