var ft=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function _e(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var X={exports:{}},l={};var se;function we(){if(se)return l;se=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),a=Symbol.for("react.consumer"),s=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),E=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),w=Symbol.iterator;function R(e){return e===null||typeof e!="object"?null:(e=w&&e[w]||e["@@iterator"],typeof e=="function"?e:null)}var H={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,I={};function S(e,o,f){this.props=e,this.context=o,this.refs=I,this.updater=f||H}S.prototype.isReactComponent={},S.prototype.setState=function(e,o){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,o,"setState")},S.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function L(){}L.prototype=S.prototype;function T(e,o,f){this.props=e,this.context=o,this.refs=I,this.updater=f||H}var N=T.prototype=new L;N.constructor=T,M(N,S.prototype),N.isPureReactComponent=!0;var te=Array.isArray;function F(){}var b={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function W(e,o,f){var c=f.ref;return{$$typeof:t,type:e,key:o,ref:c!==void 0?c:null,props:f}}function ye(e,o){return W(e.type,o,e.props)}function Z(e){return typeof e=="object"&&e!==null&&e.$$typeof===t}function ve(e){var o={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(f){return o[f]})}var oe=/\/+/g;function Q(e,o){return typeof e=="object"&&e!==null&&e.key!=null?ve(""+e.key):o.toString(36)}function ge(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(F,F):(e.status="pending",e.then(function(o){e.status==="pending"&&(e.status="fulfilled",e.value=o)},function(o){e.status==="pending"&&(e.status="rejected",e.reason=o)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function D(e,o,f,c,m){var h=typeof e;(h==="undefined"||h==="boolean")&&(e=null);var _=!1;if(e===null)_=!0;else switch(h){case"bigint":case"string":case"number":_=!0;break;case"object":switch(e.$$typeof){case t:case r:_=!0;break;case g:return _=e._init,D(_(e._payload),o,f,c,m)}}if(_)return m=m(e),_=c===""?"."+Q(e,0):c,te(m)?(f="",_!=null&&(f=_.replace(oe,"$&/")+"/"),D(m,o,f,"",function(be){return be})):m!=null&&(Z(m)&&(m=ye(m,f+(m.key==null||e&&e.key===m.key?"":(""+m.key).replace(oe,"$&/")+"/")+_)),o.push(m)),1;_=0;var A=c===""?".":c+":";if(te(e))for(var C=0;C<e.length;C++)c=e[C],h=A+Q(c,C),_+=D(c,o,f,h,m);else if(C=R(e),typeof C=="function")for(e=C.call(e),C=0;!(c=e.next()).done;)c=c.value,h=A+Q(c,C++),_+=D(c,o,f,h,m);else if(h==="object"){if(typeof e.then=="function")return D(ge(e),o,f,c,m);throw o=String(e),Error("Objects are not valid as a React child (found: "+(o==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":o)+"). If you meant to render a collection of children, use an array instead.")}return _}function z(e,o,f){if(e==null)return e;var c=[],m=0;return D(e,c,"","",function(h){return o.call(f,h,m++)}),c}function he(e){if(e._status===-1){var o=e._result;o=o(),o.then(function(f){(e._status===0||e._status===-1)&&(e._status=1,e._result=f)},function(f){(e._status===0||e._status===-1)&&(e._status=2,e._result=f)}),e._status===-1&&(e._status=0,e._result=o)}if(e._status===1)return e._result.default;throw e._result}var ne=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var o=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(o))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ee={map:z,forEach:function(e,o,f){z(e,function(){o.apply(this,arguments)},f)},count:function(e){var o=0;return z(e,function(){o++}),o},toArray:function(e){return z(e,function(o){return o})||[]},only:function(e){if(!Z(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};return l.Activity=v,l.Children=Ee,l.Component=S,l.Fragment=n,l.Profiler=u,l.PureComponent=T,l.StrictMode=i,l.Suspense=d,l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b,l.__COMPILER_RUNTIME={__proto__:null,c:function(e){return b.H.useMemoCache(e)}},l.cache=function(e){return function(){return e.apply(null,arguments)}},l.cacheSignal=function(){return null},l.cloneElement=function(e,o,f){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var c=M({},e.props),m=e.key;if(o!=null)for(h in o.key!==void 0&&(m=""+o.key),o)!re.call(o,h)||h==="key"||h==="__self"||h==="__source"||h==="ref"&&o.ref===void 0||(c[h]=o[h]);var h=arguments.length-2;if(h===1)c.children=f;else if(1<h){for(var _=Array(h),A=0;A<h;A++)_[A]=arguments[A+2];c.children=_}return W(e.type,m,c)},l.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:a,_context:e},e},l.createElement=function(e,o,f){var c,m={},h=null;if(o!=null)for(c in o.key!==void 0&&(h=""+o.key),o)re.call(o,c)&&c!=="key"&&c!=="__self"&&c!=="__source"&&(m[c]=o[c]);var _=arguments.length-2;if(_===1)m.children=f;else if(1<_){for(var A=Array(_),C=0;C<_;C++)A[C]=arguments[C+2];m.children=A}if(e&&e.defaultProps)for(c in _=e.defaultProps,_)m[c]===void 0&&(m[c]=_[c]);return W(e,h,m)},l.createRef=function(){return{current:null}},l.forwardRef=function(e){return{$$typeof:p,render:e}},l.isValidElement=Z,l.lazy=function(e){return{$$typeof:g,_payload:{_status:-1,_result:e},_init:he}},l.memo=function(e,o){return{$$typeof:E,type:e,compare:o===void 0?null:o}},l.startTransition=function(e){var o=b.T,f={};b.T=f;try{var c=e(),m=b.S;m!==null&&m(f,c),typeof c=="object"&&c!==null&&typeof c.then=="function"&&c.then(F,ne)}catch(h){ne(h)}finally{o!==null&&f.types!==null&&(o.types=f.types),b.T=o}},l.unstable_useCacheRefresh=function(){return b.H.useCacheRefresh()},l.use=function(e){return b.H.use(e)},l.useActionState=function(e,o,f){return b.H.useActionState(e,o,f)},l.useCallback=function(e,o){return b.H.useCallback(e,o)},l.useContext=function(e){return b.H.useContext(e)},l.useDebugValue=function(){},l.useDeferredValue=function(e,o){return b.H.useDeferredValue(e,o)},l.useEffect=function(e,o){return b.H.useEffect(e,o)},l.useEffectEvent=function(e){return b.H.useEffectEvent(e)},l.useId=function(){return b.H.useId()},l.useImperativeHandle=function(e,o,f){return b.H.useImperativeHandle(e,o,f)},l.useInsertionEffect=function(e,o){return b.H.useInsertionEffect(e,o)},l.useLayoutEffect=function(e,o){return b.H.useLayoutEffect(e,o)},l.useMemo=function(e,o){return b.H.useMemo(e,o)},l.useOptimistic=function(e,o){return b.H.useOptimistic(e,o)},l.useReducer=function(e,o,f){return b.H.useReducer(e,o,f)},l.useRef=function(e){return b.H.useRef(e)},l.useState=function(e){return b.H.useState(e)},l.useSyncExternalStore=function(e,o,f){return b.H.useSyncExternalStore(e,o,f)},l.useTransition=function(){return b.H.useTransition()},l.version="19.2.5",l}var ie;function xe(){return ie||(ie=1,X.exports=we()),X.exports}var y=xe();const pt=_e(y);let Re={data:""},Te=t=>{if(typeof window=="object"){let r=(t?t.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return r.nonce=window.__nonce__,r.parentNode||(t||document.head).appendChild(r),r.firstChild}return t||Re},Ce=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,Ae=/\/\*[^]*?\*\/|  +/g,ae=/\n+/g,k=(t,r)=>{let n="",i="",u="";for(let a in t){let s=t[a];a[0]=="@"?a[1]=="i"?n=a+" "+s+";":i+=a[1]=="f"?k(s,a):a+"{"+k(s,a[1]=="k"?"":r)+"}":typeof s=="object"?i+=k(s,r?r.replace(/([^,])+/g,p=>a.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,d=>/&/.test(d)?d.replace(/&/g,p):p?p+" "+d:d)):a):s!=null&&(a=/^--/.test(a)?a:a.replace(/[A-Z]/g,"-$&").toLowerCase(),u+=k.p?k.p(a,s):a+":"+s+";")}return n+(r&&u?r+"{"+u+"}":u)+i},O={},ue=t=>{if(typeof t=="object"){let r="";for(let n in t)r+=n+ue(t[n]);return r}return t},$e=(t,r,n,i,u)=>{let a=ue(t),s=O[a]||(O[a]=(d=>{let E=0,g=11;for(;E<d.length;)g=101*g+d.charCodeAt(E++)>>>0;return"go"+g})(a));if(!O[s]){let d=a!==t?t:(E=>{let g,v,w=[{}];for(;g=Ce.exec(E.replace(Ae,""));)g[4]?w.shift():g[3]?(v=g[3].replace(ae," ").trim(),w.unshift(w[0][v]=w[0][v]||{})):w[0][g[1]]=g[2].replace(ae," ").trim();return w[0]})(t);O[s]=k(u?{["@keyframes "+s]:d}:d,n?"":"."+s)}let p=n&&O.g?O.g:null;return n&&(O.g=O[s]),((d,E,g,v)=>{v?E.data=E.data.replace(v,d):E.data.indexOf(d)===-1&&(E.data=g?d+E.data:E.data+d)})(O[s],r,i,p),s},Oe=(t,r,n)=>t.reduce((i,u,a)=>{let s=r[a];if(s&&s.call){let p=s(n),d=p&&p.props&&p.props.className||/^go/.test(p)&&p;s=d?"."+d:p&&typeof p=="object"?p.props?"":k(p,""):p===!1?"":p}return i+u+(s??"")},"");function G(t){let r=this||{},n=t.call?t(r.p):t;return $e(n.unshift?n.raw?Oe(n,[].slice.call(arguments,1),r.p):n.reduce((i,u)=>Object.assign(i,u&&u.call?u(r.p):u),{}):n,Te(r.target),r.g,r.o,r.k)}let le,J,V;G.bind({g:1});let j=G.bind({k:1});function je(t,r,n,i){k.p=r,le=t,J=n,V=i}function P(t,r){let n=this||{};return function(){let i=arguments;function u(a,s){let p=Object.assign({},a),d=p.className||u.className;n.p=Object.assign({theme:J&&J()},p),n.o=/ *go\d+/.test(d),p.className=G.apply(n,i)+(d?" "+d:"");let E=t;return t[0]&&(E=p.as||t,delete p.as),V&&E[0]&&V(p),le(E,p)}return u}}var Se=t=>typeof t=="function",B=(t,r)=>Se(t)?t(r):t,ke=(()=>{let t=0;return()=>(++t).toString()})(),ce=(()=>{let t;return()=>{if(t===void 0&&typeof window<"u"){let r=matchMedia("(prefers-reduced-motion: reduce)");t=!r||r.matches}return t}})(),Pe=20,ee="default",fe=(t,r)=>{let{toastLimit:n}=t.settings;switch(r.type){case 0:return{...t,toasts:[r.toast,...t.toasts].slice(0,n)};case 1:return{...t,toasts:t.toasts.map(s=>s.id===r.toast.id?{...s,...r.toast}:s)};case 2:let{toast:i}=r;return fe(t,{type:t.toasts.find(s=>s.id===i.id)?1:0,toast:i});case 3:let{toastId:u}=r;return{...t,toasts:t.toasts.map(s=>s.id===u||u===void 0?{...s,dismissed:!0,visible:!1}:s)};case 4:return r.toastId===void 0?{...t,toasts:[]}:{...t,toasts:t.toasts.filter(s=>s.id!==r.toastId)};case 5:return{...t,pausedAt:r.time};case 6:let a=r.time-(t.pausedAt||0);return{...t,pausedAt:void 0,toasts:t.toasts.map(s=>({...s,pauseDuration:s.pauseDuration+a}))}}},q=[],pe={toasts:[],pausedAt:void 0,settings:{toastLimit:Pe}},$={},de=(t,r=ee)=>{$[r]=fe($[r]||pe,t),q.forEach(([n,i])=>{n===r&&i($[r])})},me=t=>Object.keys($).forEach(r=>de(t,r)),He=t=>Object.keys($).find(r=>$[r].toasts.some(n=>n.id===t)),K=(t=ee)=>r=>{de(r,t)},Ne={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},Ie=(t={},r=ee)=>{let[n,i]=y.useState($[r]||pe),u=y.useRef($[r]);y.useEffect(()=>(u.current!==$[r]&&i($[r]),q.push([r,i]),()=>{let s=q.findIndex(([p])=>p===r);s>-1&&q.splice(s,1)}),[r]);let a=n.toasts.map(s=>{var p,d,E;return{...t,...t[s.type],...s,removeDelay:s.removeDelay||((p=t[s.type])==null?void 0:p.removeDelay)||t?.removeDelay,duration:s.duration||((d=t[s.type])==null?void 0:d.duration)||t?.duration||Ne[s.type],style:{...t.style,...(E=t[s.type])==null?void 0:E.style,...s.style}}});return{...n,toasts:a}},De=(t,r="blank",n)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:r,ariaProps:{role:"status","aria-live":"polite"},message:t,pauseDuration:0,...n,id:n?.id||ke()}),Y=t=>(r,n)=>{let i=De(r,t,n);return K(i.toasterId||He(i.id))({type:2,toast:i}),i.id},x=(t,r)=>Y("blank")(t,r);x.error=Y("error");x.success=Y("success");x.loading=Y("loading");x.custom=Y("custom");x.dismiss=(t,r)=>{let n={type:3,toastId:t};r?K(r)(n):me(n)};x.dismissAll=t=>x.dismiss(void 0,t);x.remove=(t,r)=>{let n={type:4,toastId:t};r?K(r)(n):me(n)};x.removeAll=t=>x.remove(void 0,t);x.promise=(t,r,n)=>{let i=x.loading(r.loading,{...n,...n?.loading});return typeof t=="function"&&(t=t()),t.then(u=>{let a=r.success?B(r.success,u):void 0;return a?x.success(a,{id:i,...n,...n?.success}):x.dismiss(i),u}).catch(u=>{let a=r.error?B(r.error,u):void 0;a?x.error(a,{id:i,...n,...n?.error}):x.dismiss(i)}),t};var Me=1e3,Le=(t,r="default")=>{let{toasts:n,pausedAt:i}=Ie(t,r),u=y.useRef(new Map).current,a=y.useCallback((v,w=Me)=>{if(u.has(v))return;let R=setTimeout(()=>{u.delete(v),s({type:4,toastId:v})},w);u.set(v,R)},[]);y.useEffect(()=>{if(i)return;let v=Date.now(),w=n.map(R=>{if(R.duration===1/0)return;let H=(R.duration||0)+R.pauseDuration-(v-R.createdAt);if(H<0){R.visible&&x.dismiss(R.id);return}return setTimeout(()=>x.dismiss(R.id,r),H)});return()=>{w.forEach(R=>R&&clearTimeout(R))}},[n,i,r]);let s=y.useCallback(K(r),[r]),p=y.useCallback(()=>{s({type:5,time:Date.now()})},[s]),d=y.useCallback((v,w)=>{s({type:1,toast:{id:v,height:w}})},[s]),E=y.useCallback(()=>{i&&s({type:6,time:Date.now()})},[i,s]),g=y.useCallback((v,w)=>{let{reverseOrder:R=!1,gutter:H=8,defaultPosition:M}=w||{},I=n.filter(T=>(T.position||M)===(v.position||M)&&T.height),S=I.findIndex(T=>T.id===v.id),L=I.filter((T,N)=>N<S&&T.visible).length;return I.filter(T=>T.visible).slice(...R?[L+1]:[0,L]).reduce((T,N)=>T+(N.height||0)+H,0)},[n]);return y.useEffect(()=>{n.forEach(v=>{if(v.dismissed)a(v.id,v.removeDelay);else{let w=u.get(v.id);w&&(clearTimeout(w),u.delete(v.id))}})},[n,a]),{toasts:n,handlers:{updateHeight:d,startPause:p,endPause:E,calculateOffset:g}}},Ye=j`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,ze=j`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Ue=j`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,qe=P("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${t=>t.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Ye} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${ze} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${t=>t.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${Ue} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,Be=j`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Ge=P("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${t=>t.secondary||"#e0e0e0"};
  border-right-color: ${t=>t.primary||"#616161"};
  animation: ${Be} 1s linear infinite;
`,Ke=j`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Fe=j`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,We=P("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${t=>t.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Ke} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${Fe} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${t=>t.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,Ze=P("div")`
  position: absolute;
`,Qe=P("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Xe=j`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Je=P("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Xe} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,Ve=({toast:t})=>{let{icon:r,type:n,iconTheme:i}=t;return r!==void 0?typeof r=="string"?y.createElement(Je,null,r):r:n==="blank"?null:y.createElement(Qe,null,y.createElement(Ge,{...i}),n!=="loading"&&y.createElement(Ze,null,n==="error"?y.createElement(qe,{...i}):y.createElement(We,{...i})))},et=t=>`
0% {transform: translate3d(0,${t*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,tt=t=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${t*-150}%,-1px) scale(.6); opacity:0;}
`,rt="0%{opacity:0;} 100%{opacity:1;}",ot="0%{opacity:1;} 100%{opacity:0;}",nt=P("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,st=P("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,it=(t,r)=>{let n=t.includes("top")?1:-1,[i,u]=ce()?[rt,ot]:[et(n),tt(n)];return{animation:r?`${j(i)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${j(u)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},at=y.memo(({toast:t,position:r,style:n,children:i})=>{let u=t.height?it(t.position||r||"top-center",t.visible):{opacity:0},a=y.createElement(Ve,{toast:t}),s=y.createElement(st,{...t.ariaProps},B(t.message,t));return y.createElement(nt,{className:t.className,style:{...u,...n,...t.style}},typeof i=="function"?i({icon:a,message:s}):y.createElement(y.Fragment,null,a,s))});je(y.createElement);var ut=({id:t,className:r,style:n,onHeightUpdate:i,children:u})=>{let a=y.useCallback(s=>{if(s){let p=()=>{let d=s.getBoundingClientRect().height;i(t,d)};p(),new MutationObserver(p).observe(s,{subtree:!0,childList:!0,characterData:!0})}},[t,i]);return y.createElement("div",{ref:a,className:r,style:n},u)},lt=(t,r)=>{let n=t.includes("top"),i=n?{top:0}:{bottom:0},u=t.includes("center")?{justifyContent:"center"}:t.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:ce()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${r*(n?1:-1)}px)`,...i,...u}},ct=G`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,U=16,dt=({reverseOrder:t,position:r="top-center",toastOptions:n,gutter:i,children:u,toasterId:a,containerStyle:s,containerClassName:p})=>{let{toasts:d,handlers:E}=Le(n,a);return y.createElement("div",{"data-rht-toaster":a||"",style:{position:"fixed",zIndex:9999,top:U,left:U,right:U,bottom:U,pointerEvents:"none",...s},className:p,onMouseEnter:E.startPause,onMouseLeave:E.endPause},d.map(g=>{let v=g.position||r,w=E.calculateOffset(g,{reverseOrder:t,gutter:i,defaultPosition:r}),R=lt(v,w);return y.createElement(ut,{id:g.id,key:g.id,onHeightUpdate:E.updateHeight,className:g.visible?ct:"",style:R},g.type==="custom"?B(g.message,g):u?u(g):y.createElement(at,{toast:g,position:v}))}))},mt=x;export{dt as F,pt as R,xe as a,ft as c,_e as g,y as r,mt as z};
