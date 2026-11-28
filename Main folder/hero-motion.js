(()=>{var hT=Object.create;var G0=Object.defineProperty;var pT=Object.getOwnPropertyDescriptor;var mT=Object.getOwnPropertyNames;var gT=Object.getPrototypeOf,_T=Object.prototype.hasOwnProperty;var gt=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(i){throw n=0,i}};var vT=(e,n,i,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of mT(n))!_T.call(e,a)&&a!==i&&G0(e,a,{get:()=>n[a],enumerable:!(r=pT(n,a))||r.enumerable});return e};var fi=(e,n,i)=>(i=e!=null?hT(gT(e)):{},vT(n||!e||!e.__esModule?G0(i,"default",{value:e,enumerable:!0}):i,e));var $0=gt(We=>{"use strict";var zd=Symbol.for("react.transitional.element"),bT=Symbol.for("react.portal"),yT=Symbol.for("react.fragment"),xT=Symbol.for("react.strict_mode"),ST=Symbol.for("react.profiler"),ET=Symbol.for("react.consumer"),MT=Symbol.for("react.context"),TT=Symbol.for("react.forward_ref"),wT=Symbol.for("react.suspense"),AT=Symbol.for("react.memo"),X0=Symbol.for("react.lazy"),CT=Symbol.for("react.activity"),H0=Symbol.iterator;function RT(e){return e===null||typeof e!="object"?null:(e=H0&&e[H0]||e["@@iterator"],typeof e=="function"?e:null)}var W0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Y0=Object.assign,Z0={};function vo(e,n,i){this.props=e,this.context=n,this.refs=Z0,this.updater=i||W0}vo.prototype.isReactComponent={};vo.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};vo.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function K0(){}K0.prototype=vo.prototype;function Fd(e,n,i){this.props=e,this.context=n,this.refs=Z0,this.updater=i||W0}var Bd=Fd.prototype=new K0;Bd.constructor=Fd;Y0(Bd,vo.prototype);Bd.isPureReactComponent=!0;var V0=Array.isArray;function Id(){}var Ot={H:null,A:null,T:null,S:null},Q0=Object.prototype.hasOwnProperty;function kd(e,n,i){var r=i.ref;return{$$typeof:zd,type:e,key:n,ref:r!==void 0?r:null,props:i}}function DT(e,n){return kd(e.type,n,e.props)}function Gd(e){return typeof e=="object"&&e!==null&&e.$$typeof===zd}function OT(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(i){return n[i]})}var j0=/\/+/g;function Ud(e,n){return typeof e=="object"&&e!==null&&e.key!=null?OT(""+e.key):n.toString(36)}function PT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Id,Id):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function _o(e,n,i,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(o){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case zd:case bT:s=!0;break;case X0:return s=e._init,_o(s(e._payload),n,i,r,a)}}if(s)return a=a(e),s=r===""?"."+Ud(e,0):r,V0(a)?(i="",s!=null&&(i=s.replace(j0,"$&/")+"/"),_o(a,n,i,"",function(u){return u})):a!=null&&(Gd(a)&&(a=DT(a,i+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(j0,"$&/")+"/")+s)),n.push(a)),1;s=0;var l=r===""?".":r+":";if(V0(e))for(var c=0;c<e.length;c++)r=e[c],o=l+Ud(r,c),s+=_o(r,n,i,o,a);else if(c=RT(e),typeof c=="function")for(e=c.call(e),c=0;!(r=e.next()).done;)r=r.value,o=l+Ud(r,c++),s+=_o(r,n,i,o,a);else if(o==="object"){if(typeof e.then=="function")return _o(PT(e),n,i,r,a);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return s}function wc(e,n,i){if(e==null)return e;var r=[],a=0;return _o(e,r,"","",function(o){return n.call(i,o,a++)}),r}function LT(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i)},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var q0=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},NT={map:wc,forEach:function(e,n,i){wc(e,function(){n.apply(this,arguments)},i)},count:function(e){var n=0;return wc(e,function(){n++}),n},toArray:function(e){return wc(e,function(n){return n})||[]},only:function(e){if(!Gd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};We.Activity=CT;We.Children=NT;We.Component=vo;We.Fragment=yT;We.Profiler=ST;We.PureComponent=Fd;We.StrictMode=xT;We.Suspense=wT;We.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ot;We.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ot.H.useMemoCache(e)}};We.cache=function(e){return function(){return e.apply(null,arguments)}};We.cacheSignal=function(){return null};We.cloneElement=function(e,n,i){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var r=Y0({},e.props),a=e.key;if(n!=null)for(o in n.key!==void 0&&(a=""+n.key),n)!Q0.call(n,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&n.ref===void 0||(r[o]=n[o]);var o=arguments.length-2;if(o===1)r.children=i;else if(1<o){for(var s=Array(o),l=0;l<o;l++)s[l]=arguments[l+2];r.children=s}return kd(e.type,a,r)};We.createContext=function(e){return e={$$typeof:MT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:ET,_context:e},e};We.createElement=function(e,n,i){var r,a={},o=null;if(n!=null)for(r in n.key!==void 0&&(o=""+n.key),n)Q0.call(n,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(a[r]=n[r]);var s=arguments.length-2;if(s===1)a.children=i;else if(1<s){for(var l=Array(s),c=0;c<s;c++)l[c]=arguments[c+2];a.children=l}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)a[r]===void 0&&(a[r]=s[r]);return kd(e,o,a)};We.createRef=function(){return{current:null}};We.forwardRef=function(e){return{$$typeof:TT,render:e}};We.isValidElement=Gd;We.lazy=function(e){return{$$typeof:X0,_payload:{_status:-1,_result:e},_init:LT}};We.memo=function(e,n){return{$$typeof:AT,type:e,compare:n===void 0?null:n}};We.startTransition=function(e){var n=Ot.T,i={};Ot.T=i;try{var r=e(),a=Ot.S;a!==null&&a(i,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(Id,q0)}catch(o){q0(o)}finally{n!==null&&i.types!==null&&(n.types=i.types),Ot.T=n}};We.unstable_useCacheRefresh=function(){return Ot.H.useCacheRefresh()};We.use=function(e){return Ot.H.use(e)};We.useActionState=function(e,n,i){return Ot.H.useActionState(e,n,i)};We.useCallback=function(e,n){return Ot.H.useCallback(e,n)};We.useContext=function(e){return Ot.H.useContext(e)};We.useDebugValue=function(){};We.useDeferredValue=function(e,n){return Ot.H.useDeferredValue(e,n)};We.useEffect=function(e,n){return Ot.H.useEffect(e,n)};We.useEffectEvent=function(e){return Ot.H.useEffectEvent(e)};We.useId=function(){return Ot.H.useId()};We.useImperativeHandle=function(e,n,i){return Ot.H.useImperativeHandle(e,n,i)};We.useInsertionEffect=function(e,n){return Ot.H.useInsertionEffect(e,n)};We.useLayoutEffect=function(e,n){return Ot.H.useLayoutEffect(e,n)};We.useMemo=function(e,n){return Ot.H.useMemo(e,n)};We.useOptimistic=function(e,n){return Ot.H.useOptimistic(e,n)};We.useReducer=function(e,n,i){return Ot.H.useReducer(e,n,i)};We.useRef=function(e){return Ot.H.useRef(e)};We.useState=function(e){return Ot.H.useState(e)};We.useSyncExternalStore=function(e,n,i){return Ot.H.useSyncExternalStore(e,n,i)};We.useTransition=function(){return Ot.H.useTransition()};We.version="19.2.8"});var Os=gt((c7,J0)=>{"use strict";J0.exports=$0()});var Vd=gt((h7,r_)=>{r_.exports=globalThis.portfolioGraphCore});var uh=gt((aF,Fv)=>{Fv.exports=function(n){return n===0?"x":n===1?"y":n===2?"z":"c"+(n+1)}});var Na=gt((oF,Bv)=>{var dD=uh();Bv.exports=function(n){return i;function i(r,a){let o=a&&a.indent||0,s=a&&a.join!==void 0?a.join:`
`,l=Array(o+1).join(" "),c=[];for(let u=0;u<n;++u){let d=dD(u),p=u===0?"":l;c.push(p+r.replace(/{var}/g,d))}return c.join(s)}}});var jv=gt((sF,Ys)=>{var kv=Na();Ys.exports=hD;Ys.exports.generateCreateBodyFunctionBody=Gv;Ys.exports.getVectorCode=Vv;Ys.exports.getBodyCode=Hv;function hD(e,n){let i=Gv(e,n),{Body:r}=new Function(i)();return r}function Gv(e,n){return`
${Vv(e,n)}
${Hv(e,n)}
return {Body: Body, Vector: Vector};
`}function Hv(e){let n=kv(e),i=n("{var}",{join:", "});return`
function Body(${i}) {
  this.isPinned = false;
  this.pos = new Vector(${i});
  this.force = new Vector();
  this.velocity = new Vector();
  this.mass = 1;

  this.springCount = 0;
  this.springLength = 0;
}

Body.prototype.reset = function() {
  this.force.reset();
  this.springCount = 0;
  this.springLength = 0;
}

Body.prototype.setPosition = function (${i}) {
  ${n("this.pos.{var} = {var} || 0;",{indent:2})}
};`}function Vv(e,n){let i=kv(e),r="";return n&&(r=`${i(`
   var v{var};
Object.defineProperty(this, '{var}', {
  set: function(v) { 
    if (!Number.isFinite(v)) throw new Error('Cannot set non-numbers to {var}');
    v{var} = v; 
  },
  get: function() { return v{var}; }
});`)}`),`function Vector(${i("{var}",{join:", "})}) {
  ${r}
    if (typeof arguments[0] === 'object') {
      // could be another vector
      let v = arguments[0];
      ${i('if (!Number.isFinite(v.{var})) throw new Error("Expected value is not a finite number at Vector constructor ({var})");',{indent:4})}
      ${i("this.{var} = v.{var};",{indent:4})}
    } else {
      ${i('this.{var} = typeof {var} === "number" ? {var} : 0;',{indent:4})}
    }
  }
  
  Vector.prototype.reset = function () {
    ${i("this.{var} = ",{join:""})}0;
  };`}});var Qv=gt((lF,Vr)=>{var fh=Na(),Hr=uh();Vr.exports=pD;Vr.exports.generateQuadTreeFunctionBody=qv;Vr.exports.getInsertStackCode=Kv;Vr.exports.getQuadNodeCode=Zv;Vr.exports.isSamePosition=Xv;Vr.exports.getChildBodyCode=Yv;Vr.exports.setChildBodyCode=Wv;function pD(e){let n=qv(e);return new Function(n)()}function qv(e){let n=fh(e),i=Math.pow(2,e);return`
${Kv()}
${Zv(e)}
${Xv(e)}
${Yv(e)}
${Wv(e)}

function createQuadTree(options, random) {
  options = options || {};
  options.gravity = typeof options.gravity === 'number' ? options.gravity : -1;
  options.theta = typeof options.theta === 'number' ? options.theta : 0.8;

  var gravity = options.gravity;
  var updateQueue = [];
  var insertStack = new InsertStack();
  var theta = options.theta;

  var nodesCache = [];
  var currentInCache = 0;
  var root = newNode();

  return {
    insertBodies: insertBodies,

    /**
     * Gets root node if it is present
     */
    getRoot: function() {
      return root;
    },

    updateBodyForce: update,

    options: function(newOptions) {
      if (newOptions) {
        if (typeof newOptions.gravity === 'number') {
          gravity = newOptions.gravity;
        }
        if (typeof newOptions.theta === 'number') {
          theta = newOptions.theta;
        }

        return this;
      }

      return {
        gravity: gravity,
        theta: theta
      };
    }
  };

  function newNode() {
    // To avoid pressure on GC we reuse nodes.
    var node = nodesCache[currentInCache];
    if (node) {
${s("      node.")}
      node.body = null;
      node.mass = ${n("node.mass_{var} = ",{join:""})}0;
      ${n("node.min_{var} = node.max_{var} = ",{join:""})}0;
    } else {
      node = new QuadNode();
      nodesCache[currentInCache] = node;
    }

    ++currentInCache;
    return node;
  }

  function update(sourceBody) {
    var queue = updateQueue;
    var v;
    ${n("var d{var};",{indent:4})}
    var r; 
    ${n("var f{var} = 0;",{indent:4})}
    var queueLength = 1;
    var shiftIdx = 0;
    var pushIdx = 1;

    queue[0] = root;

    while (queueLength) {
      var node = queue[shiftIdx];
      var body = node.body;

      queueLength -= 1;
      shiftIdx += 1;
      var differentBody = (body !== sourceBody);
      if (body && differentBody) {
        // If the current node is a leaf node (and it is not source body),
        // calculate the force exerted by the current node on body, and add this
        // amount to body's net force.
        ${n("d{var} = body.pos.{var} - sourceBody.pos.{var};",{indent:8})}
        r = Math.sqrt(${n("d{var} * d{var}",{join:" + "})});

        if (r === 0) {
          // Poor man's protection against zero distance.
          ${n("d{var} = (random.nextDouble() - 0.5) / 50;",{indent:10})}
          r = Math.sqrt(${n("d{var} * d{var}",{join:" + "})});
        }

        // This is standard gravitation force calculation but we divide
        // by r^3 to save two operations when normalizing force vector.
        v = gravity * body.mass * sourceBody.mass / (r * r * r);
        ${n("f{var} += v * d{var};",{indent:8})}
      } else if (differentBody) {
        // Otherwise, calculate the ratio s / r,  where s is the width of the region
        // represented by the internal node, and r is the distance between the body
        // and the node's center-of-mass
        ${n("d{var} = node.mass_{var} / node.mass - sourceBody.pos.{var};",{indent:8})}
        r = Math.sqrt(${n("d{var} * d{var}",{join:" + "})});

        if (r === 0) {
          // Sorry about code duplication. I don't want to create many functions
          // right away. Just want to see performance first.
          ${n("d{var} = (random.nextDouble() - 0.5) / 50;",{indent:10})}
          r = Math.sqrt(${n("d{var} * d{var}",{join:" + "})});
        }
        // If s / r < \u03B8, treat this internal node as a single body, and calculate the
        // force it exerts on sourceBody, and add this amount to sourceBody's net force.
        if ((node.max_${Hr(0)} - node.min_${Hr(0)}) / r < theta) {
          // in the if statement above we consider node's width only
          // because the region was made into square during tree creation.
          // Thus there is no difference between using width or height.
          v = gravity * node.mass * sourceBody.mass / (r * r * r);
          ${n("f{var} += v * d{var};",{indent:10})}
        } else {
          // Otherwise, run the procedure recursively on each of the current node's children.

          // I intentionally unfolded this loop, to save several CPU cycles.
${o()}
        }
      }
    }

    ${n("sourceBody.force.{var} += f{var};",{indent:4})}
  }

  function insertBodies(bodies) {
    ${n("var {var}min = Number.MAX_VALUE;",{indent:4})}
    ${n("var {var}max = Number.MIN_VALUE;",{indent:4})}
    var i = bodies.length;

    // To reduce quad tree depth we are looking for exact bounding box of all particles.
    while (i--) {
      var pos = bodies[i].pos;
      ${n("if (pos.{var} < {var}min) {var}min = pos.{var};",{indent:6})}
      ${n("if (pos.{var} > {var}max) {var}max = pos.{var};",{indent:6})}
    }

    // Makes the bounds square.
    var maxSideLength = -Infinity;
    ${n("if ({var}max - {var}min > maxSideLength) maxSideLength = {var}max - {var}min ;",{indent:4})}

    currentInCache = 0;
    root = newNode();
    ${n("root.min_{var} = {var}min;",{indent:4})}
    ${n("root.max_{var} = {var}min + maxSideLength;",{indent:4})}

    i = bodies.length - 1;
    if (i >= 0) {
      root.body = bodies[i];
    }
    while (i--) {
      insert(bodies[i], root);
    }
  }

  function insert(newBody) {
    insertStack.reset();
    insertStack.push(root, newBody);

    while (!insertStack.isEmpty()) {
      var stackItem = insertStack.pop();
      var node = stackItem.node;
      var body = stackItem.body;

      if (!node.body) {
        // This is internal node. Update the total mass of the node and center-of-mass.
        ${n("var {var} = body.pos.{var};",{indent:8})}
        node.mass += body.mass;
        ${n("node.mass_{var} += body.mass * {var};",{indent:8})}

        // Recursively insert the body in the appropriate quadrant.
        // But first find the appropriate quadrant.
        var quadIdx = 0; // Assume we are in the 0's quad.
        ${n("var min_{var} = node.min_{var};",{indent:8})}
        ${n("var max_{var} = (min_{var} + node.max_{var}) / 2;",{indent:8})}

${a(8)}

        var child = getChild(node, quadIdx);

        if (!child) {
          // The node is internal but this quadrant is not taken. Add
          // subnode to it.
          child = newNode();
          ${n("child.min_{var} = min_{var};",{indent:10})}
          ${n("child.max_{var} = max_{var};",{indent:10})}
          child.body = body;

          setChild(node, quadIdx, child);
        } else {
          // continue searching in this quadrant.
          insertStack.push(child, body);
        }
      } else {
        // We are trying to add to the leaf node.
        // We have to convert current leaf into internal node
        // and continue adding two nodes.
        var oldBody = node.body;
        node.body = null; // internal nodes do not cary bodies

        if (isSamePosition(oldBody.pos, body.pos)) {
          // Prevent infinite subdivision by bumping one node
          // anywhere in this quadrant
          var retriesCount = 3;
          do {
            var offset = random.nextDouble();
            ${n("var d{var} = (node.max_{var} - node.min_{var}) * offset;",{indent:12})}

            ${n("oldBody.pos.{var} = node.min_{var} + d{var};",{indent:12})}
            retriesCount -= 1;
            // Make sure we don't bump it out of the box. If we do, next iteration should fix it
          } while (retriesCount > 0 && isSamePosition(oldBody.pos, body.pos));

          if (retriesCount === 0 && isSamePosition(oldBody.pos, body.pos)) {
            // This is very bad, we ran out of precision.
            // if we do not return from the method we'll get into
            // infinite loop here. So we sacrifice correctness of layout, and keep the app running
            // Next layout iteration should get larger bounding box in the first step and fix this
            return;
          }
        }
        // Next iteration should subdivide node further.
        insertStack.push(node, oldBody);
        insertStack.push(node, body);
      }
    }
  }
}
return createQuadTree;

`;function a(l){let c=[],u=Array(l+1).join(" ");for(let d=0;d<e;++d)c.push(u+`if (${Hr(d)} > max_${Hr(d)}) {`),c.push(u+`  quadIdx = quadIdx + ${Math.pow(2,d)};`),c.push(u+`  min_${Hr(d)} = max_${Hr(d)};`),c.push(u+`  max_${Hr(d)} = node.max_${Hr(d)};`),c.push(u+"}");return c.join(`
`)}function o(){let l=Array(11).join(" "),c=[];for(let u=0;u<i;++u)c.push(l+`if (node.quad${u}) {`),c.push(l+`  queue[pushIdx] = node.quad${u};`),c.push(l+"  queueLength += 1;"),c.push(l+"  pushIdx += 1;"),c.push(l+"}");return c.join(`
`)}function s(l){let c=[];for(let u=0;u<i;++u)c.push(`${l}quad${u} = null;`);return c.join(`
`)}}function Xv(e){let n=fh(e);return`
  function isSamePosition(point1, point2) {
    ${n("var d{var} = Math.abs(point1.{var} - point2.{var});",{indent:2})}
  
    return ${n("d{var} < 1e-8",{join:" && "})};
  }  
`}function Wv(e){var n=Math.pow(2,e);return`
function setChild(node, idx, child) {
  ${i()}
}`;function i(){let r=[];for(let a=0;a<n;++a){let o=a===0?"  ":"  else ";r.push(`${o}if (idx === ${a}) node.quad${a} = child;`)}return r.join(`
`)}}function Yv(e){return`function getChild(node, idx) {
${n()}
  return null;
}`;function n(){let i=[],r=Math.pow(2,e);for(let a=0;a<r;++a)i.push(`  if (idx === ${a}) return node.quad${a};`);return i.join(`
`)}}function Zv(e){let n=fh(e),i=Math.pow(2,e);var r=`
function QuadNode() {
  // body stored inside this node. In quad tree only leaf nodes (by construction)
  // contain bodies:
  this.body = null;

  // Child nodes are stored in quads. Each quad is presented by number:
  // 0 | 1
  // -----
  // 2 | 3
${a("  this.")}

  // Total mass of current node
  this.mass = 0;

  // Center of mass coordinates
  ${n("this.mass_{var} = 0;",{indent:2})}

  // bounding box coordinates
  ${n("this.min_{var} = 0;",{indent:2})}
  ${n("this.max_{var} = 0;",{indent:2})}
}
`;return r;function a(o){let s=[];for(let l=0;l<i;++l)s.push(`${o}quad${l} = null;`);return s.join(`
`)}}function Kv(){return`
/**
 * Our implementation of QuadTree is non-recursive to avoid GC hit
 * This data structure represent stack of elements
 * which we are trying to insert into quad tree.
 */
function InsertStack () {
    this.stack = [];
    this.popIdx = 0;
}

InsertStack.prototype = {
    isEmpty: function() {
        return this.popIdx === 0;
    },
    push: function (node, body) {
        var item = this.stack[this.popIdx];
        if (!item) {
            // we are trying to avoid memory pressure: create new element
            // only when absolutely necessary
            this.stack[this.popIdx] = new InsertStackElement(node, body);
        } else {
            item.node = node;
            item.body = body;
        }
        ++this.popIdx;
    },
    pop: function () {
        if (this.popIdx > 0) {
            return this.stack[--this.popIdx];
        }
    },
    reset: function () {
        this.popIdx = 0;
    }
};

function InsertStackElement(node, body) {
    this.node = node; // QuadTree node
    this.body = body; // physical body which needs to be inserted to node
}
`}});var Jv=gt((cF,dh)=>{dh.exports=gD;dh.exports.generateFunctionBody=$v;var mD=Na();function gD(e){let n=$v(e);return new Function("bodies","settings","random",n)}function $v(e){let n=mD(e);return`
  var boundingBox = {
    ${n("min_{var}: 0, max_{var}: 0,",{indent:4})}
  };

  return {
    box: boundingBox,

    update: updateBoundingBox,

    reset: resetBoundingBox,

    getBestNewPosition: function (neighbors) {
      var ${n("base_{var} = 0",{join:", "})};

      if (neighbors.length) {
        for (var i = 0; i < neighbors.length; ++i) {
          let neighborPos = neighbors[i].pos;
          ${n("base_{var} += neighborPos.{var};",{indent:10})}
        }

        ${n("base_{var} /= neighbors.length;",{indent:8})}
      } else {
        ${n("base_{var} = (boundingBox.min_{var} + boundingBox.max_{var}) / 2;",{indent:8})}
      }

      var springLength = settings.springLength;
      return {
        ${n("{var}: base_{var} + (random.nextDouble() - 0.5) * springLength,",{indent:8})}
      };
    }
  };

  function updateBoundingBox() {
    var i = bodies.length;
    if (i === 0) return; // No bodies - no borders.

    ${n("var max_{var} = -Infinity;",{indent:4})}
    ${n("var min_{var} = Infinity;",{indent:4})}

    while(i--) {
      // this is O(n), it could be done faster with quadtree, if we check the root node bounds
      var bodyPos = bodies[i].pos;
      ${n("if (bodyPos.{var} < min_{var}) min_{var} = bodyPos.{var};",{indent:6})}
      ${n("if (bodyPos.{var} > max_{var}) max_{var} = bodyPos.{var};",{indent:6})}
    }

    ${n("boundingBox.min_{var} = min_{var};",{indent:4})}
    ${n("boundingBox.max_{var} = max_{var};",{indent:4})}
  }

  function resetBoundingBox() {
    ${n("boundingBox.min_{var} = boundingBox.max_{var} = 0;",{indent:4})}
  }
`}});var tb=gt((uF,hh)=>{var _D=Na();hh.exports=vD;hh.exports.generateCreateDragForceFunctionBody=eb;function vD(e){let n=eb(e);return new Function("options",n)}function eb(e){return`
  if (!Number.isFinite(options.dragCoefficient)) throw new Error('dragCoefficient is not a finite number');

  return {
    update: function(body) {
      ${_D(e)("body.force.{var} -= options.dragCoefficient * body.velocity.{var};",{indent:6})}
    }
  };
`}});var ib=gt((fF,ph)=>{var bD=Na();ph.exports=yD;ph.exports.generateCreateSpringForceFunctionBody=nb;function yD(e){let n=nb(e);return new Function("options","random",n)}function nb(e){let n=bD(e);return`
  if (!Number.isFinite(options.springCoefficient)) throw new Error('Spring coefficient is not a number');
  if (!Number.isFinite(options.springLength)) throw new Error('Spring length is not a number');

  return {
    /**
     * Updates forces acting on a spring
     */
    update: function (spring) {
      var body1 = spring.from;
      var body2 = spring.to;
      var length = spring.length < 0 ? options.springLength : spring.length;
      ${n("var d{var} = body2.pos.{var} - body1.pos.{var};",{indent:6})}
      var r = Math.sqrt(${n("d{var} * d{var}",{join:" + "})});

      if (r === 0) {
        ${n("d{var} = (random.nextDouble() - 0.5) / 50;",{indent:8})}
        r = Math.sqrt(${n("d{var} * d{var}",{join:" + "})});
      }

      var d = r - length;
      var coefficient = ((spring.coefficient > 0) ? spring.coefficient : options.springCoefficient) * d / r;

      ${n("body1.force.{var} += coefficient * d{var}",{indent:6})};
      body1.springCount += 1;
      body1.springLength += r;

      ${n("body2.force.{var} -= coefficient * d{var}",{indent:6})};
      body2.springCount += 1;
      body2.springLength += r;
    }
  };
`}});var ab=gt((dF,mh)=>{var xD=Na();mh.exports=SD;mh.exports.generateIntegratorFunctionBody=rb;function SD(e){let n=rb(e);return new Function("bodies","timeStep","adaptiveTimeStepWeight",n)}function rb(e){let n=xD(e);return`
  var length = bodies.length;
  if (length === 0) return 0;

  ${n("var d{var} = 0, t{var} = 0;",{indent:2})}

  for (var i = 0; i < length; ++i) {
    var body = bodies[i];
    if (body.isPinned) continue;

    if (adaptiveTimeStepWeight && body.springCount) {
      timeStep = (adaptiveTimeStepWeight * body.springLength/body.springCount);
    }

    var coeff = timeStep / body.mass;

    ${n("body.velocity.{var} += coeff * body.force.{var};",{indent:4})}
    ${n("var v{var} = body.velocity.{var};",{indent:4})}
    var v = Math.sqrt(${n("v{var} * v{var}",{join:" + "})});

    if (v > 1) {
      // We normalize it so that we move within timeStep range. 
      // for the case when v <= 1 - we let velocity to fade out.
      ${n("body.velocity.{var} = v{var} / v;",{indent:6})}
    }

    ${n("d{var} = timeStep * body.velocity.{var};",{indent:4})}

    ${n("body.pos.{var} += d{var};",{indent:4})}

    ${n("t{var} += Math.abs(d{var});",{indent:4})}
  }

  return (${n("t{var} * t{var}",{join:" + "})})/length;
`}});var sb=gt((hF,ob)=>{ob.exports=ED;function ED(e,n,i,r){this.from=e,this.to=n,this.length=i,this.coefficient=r}});var ub=gt((pF,cb)=>{cb.exports=lb;function lb(e,n){var i;if(e||(e={}),n){for(i in n)if(n.hasOwnProperty(i)){var r=e.hasOwnProperty(i),a=typeof n[i],o=!r||typeof e[i]!==a;o?e[i]=n[i]:a==="object"&&(e[i]=lb(e[i],n[i]))}}return e}});var gh=gt((mF,fb)=>{"use strict";function MD(e){wD(e);let n=TD(e);return e.on=n.on,e.off=n.off,e.fire=n.fire,e}function TD(e){let n=Object.create(null);return{on:function(i,r,a){if(typeof r!="function")throw new Error("callback is expected to be a function");let o=n[i];return o||(o=n[i]=[]),o.push({callback:r,ctx:a}),e},off:function(i,r){if(typeof i>"u")return n=Object.create(null),e;if(n[i])if(typeof r!="function")delete n[i];else{let a=n[i];for(let o=0;o<a.length;++o)a[o].callback===r&&a.splice(o,1)}return e},fire:function(i){let r=n[i];if(!r)return e;let a;arguments.length>1&&(a=Array.prototype.slice.call(arguments,1));for(let o=0;o<r.length;++o){let s=r[o];s.callback.apply(s.ctx,a)}return e}}}function wD(e){if(!e)throw new Error("Eventify cannot use falsy object as events subject");let n=["on","fire","off"];for(let i=0;i<n.length;++i)if(e.hasOwnProperty(n[i]))throw new Error("Subject cannot be eventified, since it already has property '"+n[i]+"'")}fb.exports=MD});var hb=gt((gF,qc)=>{qc.exports=_h;qc.exports.random=_h,qc.exports.randomIterator=DD;function _h(e){var n=typeof e=="number"?e:+new Date;return new Ua(n)}function Ua(e){this.seed=e}Ua.prototype.next=RD;Ua.prototype.nextDouble=vh;Ua.prototype.uniform=vh;Ua.prototype.gaussian=AD;Ua.prototype.random=vh;function AD(){var e,n,i;do n=this.nextDouble()*2-1,i=this.nextDouble()*2-1,e=n*n+i*i;while(e>=1||e===0);return n*Math.sqrt(-2*Math.log(e)/e)}Ua.prototype.levy=CD;function CD(){var e=1.5,n=Math.pow(db(1+e)*Math.sin(Math.PI*e/2)/(db((1+e)/2)*e*Math.pow(2,(e-1)/2)),1/e);return this.gaussian()*n/Math.pow(Math.abs(this.gaussian()),1/e)}function db(e){return Math.sqrt(2*Math.PI/e)*Math.pow(1/Math.E*(e+1/(12*e-1/(10*e))),e)}function vh(){var e=this.seed;return e=e+2127912214+(e<<12)&4294967295,e=(e^3345072700^e>>>19)&4294967295,e=e+374761393+(e<<5)&4294967295,e=(e+3550635116^e<<9)&4294967295,e=e+4251993797+(e<<3)&4294967295,e=(e^3042594569^e>>>16)&4294967295,this.seed=e,(e&268435455)/268435456}function RD(e){return Math.floor(this.nextDouble()*e)}function DD(e,n){var i=n||_h();if(typeof i.next!="function")throw new Error("customRandom does not match expected API: next() function is missing");return{forEach:a,shuffle:r};function r(){var o,s,l;for(o=e.length-1;o>0;--o)s=i.next(o+1),l=e[s],e[s]=e[o],e[o]=l;return e}function a(o){var s,l,c;for(s=e.length-1;s>0;--s)l=i.next(s+1),c=e[l],e[l]=e[s],e[s]=c,o(c);e.length&&o(e[0])}}});var bh=gt((_F,mb)=>{mb.exports=zD;var OD=jv(),PD=Qv(),LD=Jv(),ND=tb(),UD=ib(),ID=ab(),pb={};function zD(e){var n=sb(),i=ub(),r=gh();if(e){if(e.springCoeff!==void 0)throw new Error("springCoeff was renamed to springCoefficient");if(e.dragCoeff!==void 0)throw new Error("dragCoeff was renamed to dragCoefficient")}e=i(e,{springLength:10,springCoefficient:.8,gravity:-12,theta:.8,dragCoefficient:.9,timeStep:.5,adaptiveTimeStepWeight:0,dimensions:2,debug:!1});var a=pb[e.dimensions];if(!a){var o=e.dimensions;a={Body:OD(o,e.debug),createQuadTree:PD(o),createBounds:LD(o),createDragForce:ND(o),createSpringForce:UD(o),integrate:ID(o)},pb[o]=a}var s=a.Body,l=a.createQuadTree,c=a.createBounds,u=a.createDragForce,d=a.createSpringForce,p=a.integrate,g=L=>new s(L),h=hb().random(42),y=[],M=[],b=l(e,h),m=c(y,e,h),_=d(e,h),S=u(e),x=0,E=[],A=new Map,v=0;O("nbody",W),O("spring",w);var T={bodies:y,quadTree:b,springs:M,settings:e,addForce:O,removeForce:U,getForces:B,step:function(){for(var L=0;L<E.length;++L)E[L](v);var P=p(y,e.timeStep,e.adaptiveTimeStepWeight);return v+=1,P},addBody:function(L){if(!L)throw new Error("Body is required");return y.push(L),L},addBodyAt:function(L){if(!L)throw new Error("Body position is required");var P=g(L);return y.push(P),P},removeBody:function(L){if(L){var P=y.indexOf(L);if(!(P<0))return y.splice(P,1),y.length===0&&m.reset(),!0}},addSpring:function(L,P,F,te){if(!L||!P)throw new Error("Cannot add null spring to force simulator");typeof F!="number"&&(F=-1);var X=new n(L,P,F,te>=0?te:-1);return M.push(X),X},getTotalMovement:function(){return x},removeSpring:function(L){if(L){var P=M.indexOf(L);if(P>-1)return M.splice(P,1),!0}},getBestNewBodyPosition:function(L){return m.getBestNewPosition(L)},getBBox:I,getBoundingBox:I,invalidateBBox:function(){console.warn("invalidateBBox() is deprecated, bounds always recomputed on `getBBox()` call")},gravity:function(L){return L!==void 0?(e.gravity=L,b.options({gravity:L}),this):e.gravity},theta:function(L){return L!==void 0?(e.theta=L,b.options({theta:L}),this):e.theta},random:h};return FD(e,T),r(T),T;function I(){return m.update(),m.box}function O(L,P){if(A.has(L))throw new Error("Force "+L+" is already added");A.set(L,P),E.push(P)}function U(L){var P=E.indexOf(A.get(L));P<0||(E.splice(P,1),A.delete(L))}function B(){return A}function W(){if(y.length!==0){b.insertBodies(y);for(var L=y.length;L--;){var P=y[L];P.isPinned||(P.reset(),b.updateBodyForce(P),S.update(P))}}}function w(){for(var L=M.length;L--;)_.update(M[L])}}function FD(e,n){for(var i in e)BD(e,n,i)}function BD(e,n,i){if(e.hasOwnProperty(i)&&typeof n[i]!="function"){var r=Number.isFinite(e[i]);r?n[i]=function(a){if(a!==void 0){if(!Number.isFinite(a))throw new Error("Value of "+i+" should be a valid number.");return e[i]=a,n}return e[i]}:n[i]=function(a){return a!==void 0?(e[i]=a,n):e[i]}}}});var gb=gt((vF,yh)=>{yh.exports=GD;yh.exports.simulator=bh();var kD=gh();function GD(e,n){if(!e)throw new Error("Graph structure cannot be undefined");var i=n&&n.createSimulator||bh(),r=i(n);if(Array.isArray(n))throw new Error("Physics settings is expected to be an object");var a=e.version>19?W:B;n&&typeof n.nodeMass=="function"&&(a=n.nodeMass);var o=new Map,s={},l=0,c=r.settings.springTransform||HD;S(),b();var u=!1,d={step:function(){if(l===0)return p(!0),!0;var w=r.step();d.lastMove=w,d.fire("step");var L=w/l,P=L<=.01;return p(P),P},getNodePosition:function(w){return U(w).pos},setNodePosition:function(w){var L=U(w);L.setPosition.apply(L,Array.prototype.slice.call(arguments,1))},getLinkPosition:function(w){var L=s[w];if(L)return{from:L.from.pos,to:L.to.pos}},getGraphRect:function(){return r.getBBox()},forEachBody:g,pinNode:function(w,L){var P=U(w.id);P.isPinned=!!L},isNodePinned:function(w){return U(w.id).isPinned},dispose:function(){e.off("changed",_),d.fire("disposed")},getBody:M,getSpring:y,getForceVectorLength:h,simulator:r,graph:e,lastMove:0};return kD(d),d;function p(w){u!==w&&(u=w,m(w))}function g(w){o.forEach(w)}function h(){var w=0,L=0;return g(function(P){w+=Math.abs(P.force.x),L+=Math.abs(P.force.y)}),Math.sqrt(w*w+L*L)}function y(w,L){var P;if(L===void 0)typeof w!="object"?P=w:P=w.id;else{var F=e.hasLink(w,L);if(!F)return;P=F.id}return s[P]}function M(w){return o.get(w)}function b(){e.on("changed",_)}function m(w){d.fire("stable",w)}function _(w){for(var L=0;L<w.length;++L){var P=w[L];P.changeType==="add"?(P.node&&x(P.node.id),P.link&&A(P.link)):P.changeType==="remove"&&(P.node&&E(P.node),P.link&&v(P.link))}l=e.getNodesCount()}function S(){l=0,e.forEachNode(function(w){x(w.id),l+=1}),e.forEachLink(A)}function x(w){var L=o.get(w);if(!L){var P=e.getNode(w);if(!P)throw new Error("initBody() was called with unknown node id");var F=P.position;if(!F){var te=T(P);F=r.getBestNewBodyPosition(te)}L=r.addBodyAt(F),L.id=w,o.set(w,L),I(w),O(P)&&(L.isPinned=!0)}}function E(w){var L=w.id,P=o.get(L);P&&(o.delete(L),r.removeBody(P))}function A(w){I(w.fromId),I(w.toId);var L=o.get(w.fromId),P=o.get(w.toId),F=r.addSpring(L,P,w.length);c(w,F),s[w.id]=F}function v(w){var L=s[w.id];if(L){var P=e.getNode(w.fromId),F=e.getNode(w.toId);P&&I(P.id),F&&I(F.id),delete s[w.id],r.removeSpring(L)}}function T(w){var L=[];if(!w.links)return L;for(var P=Math.min(w.links.length,2),F=0;F<P;++F){var te=w.links[F],X=te.fromId!==w.id?o.get(te.fromId):o.get(te.toId);X&&X.pos&&L.push(X)}return L}function I(w){var L=o.get(w);if(L.mass=a(w),Number.isNaN(L.mass))throw new Error("Node mass should be a number")}function O(w){return w&&(w.isPinned||w.data&&w.data.isPinned)}function U(w){var L=o.get(w);return L||(x(w),L=o.get(w)),L}function B(w){var L=e.getLinks(w);return L?1+L.length/3:1}function W(w){var L=e.getLinks(w);return L?1+L.size/3:1}}function HD(){}});var zy=gt((Ik,Iy)=>{Iy.exports=globalThis.portfolioGraphRenderer});var N1=gt((EH,L1)=>{"use strict";var r4="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";L1.exports=r4});var F1=gt((MH,z1)=>{"use strict";var a4=N1();function U1(){}function I1(){}I1.resetWarningCache=U1;z1.exports=function(){function e(r,a,o,s,l,c){if(c!==a4){var u=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw u.name="Invariant Violation",u}}e.isRequired=e;function n(){return e}var i={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:n,element:e,elementType:e,instanceOf:n,node:e,objectOf:n,oneOf:n,oneOfType:n,shape:n,exact:n,checkPropTypes:I1,resetWarningCache:U1};return i.PropTypes=i,i}});var Mp=gt((AH,B1)=>{B1.exports=F1()();var TH,wH});var H1=gt(Ln=>{"use strict";var s4=Os();function G1(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ea(){}var Pn={d:{f:ea,r:function(){throw Error(G1(522))},D:ea,C:ea,L:ea,m:ea,X:ea,S:ea,M:ea},p:0,findDOMNode:null},l4=Symbol.for("react.portal");function c4(e,n,i){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l4,key:r==null?null:""+r,children:e,containerInfo:n,implementation:i}}var pl=s4.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function qu(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Pn;Ln.createPortal=function(e,n){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(G1(299));return c4(e,n,null,i)};Ln.flushSync=function(e){var n=pl.T,i=Pn.p;try{if(pl.T=null,Pn.p=2,e)return e()}finally{pl.T=n,Pn.p=i,Pn.d.f()}};Ln.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Pn.d.C(e,n))};Ln.prefetchDNS=function(e){typeof e=="string"&&Pn.d.D(e)};Ln.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var i=n.as,r=qu(i,n.crossOrigin),a=typeof n.integrity=="string"?n.integrity:void 0,o=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;i==="style"?Pn.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):i==="script"&&Pn.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Ln.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var i=qu(n.as,n.crossOrigin);Pn.d.M(e,{crossOrigin:i,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0})}}else n==null&&Pn.d.M(e)};Ln.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var i=n.as,r=qu(i,n.crossOrigin);Pn.d.L(e,i,{crossOrigin:r,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Ln.preloadModule=function(e,n){if(typeof e=="string")if(n){var i=qu(n.as,n.crossOrigin);Pn.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:i,integrity:typeof n.integrity=="string"?n.integrity:void 0})}else Pn.d.m(e)};Ln.requestFormReset=function(e){Pn.d.r(e)};Ln.unstable_batchedUpdates=function(e,n){return e(n)};Ln.useFormState=function(e,n,i){return pl.H.useFormState(e,n,i)};Ln.useFormStatus=function(){return pl.H.useHostTransitionStatus()};Ln.version="19.2.8"});var wp=gt((PH,j1)=>{"use strict";function V1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(V1)}catch(e){console.error(e)}}V1(),j1.exports=H1()});var ex=gt(Bt=>{"use strict";function Dp(e,n){var i=e.length;e.push(n);e:for(;0<i;){var r=i-1>>>1,a=e[r];if(0<Xu(a,n))e[r]=n,e[i]=a,i=r;else break e}}function Ki(e){return e.length===0?null:e[0]}function Yu(e){if(e.length===0)return null;var n=e[0],i=e.pop();if(i!==n){e[0]=i;e:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,l=e[s],c=s+1,u=e[c];if(0>Xu(l,i))c<a&&0>Xu(u,l)?(e[r]=u,e[c]=i,r=c):(e[r]=l,e[s]=i,r=s);else if(c<a&&0>Xu(u,i))e[r]=u,e[c]=i,r=c;else break e}}return n}function Xu(e,n){var i=e.sortIndex-n.sortIndex;return i!==0?i:e.id-n.id}Bt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(q1=performance,Bt.unstable_now=function(){return q1.now()}):(Ap=Date,X1=Ap.now(),Bt.unstable_now=function(){return Ap.now()-X1});var q1,Ap,X1,hr=[],ta=[],u4=1,gi=null,An=3,Op=!1,ml=!1,gl=!1,Pp=!1,Z1=typeof setTimeout=="function"?setTimeout:null,K1=typeof clearTimeout=="function"?clearTimeout:null,W1=typeof setImmediate<"u"?setImmediate:null;function Wu(e){for(var n=Ki(ta);n!==null;){if(n.callback===null)Yu(ta);else if(n.startTime<=e)Yu(ta),n.sortIndex=n.expirationTime,Dp(hr,n);else break;n=Ki(ta)}}function Lp(e){if(gl=!1,Wu(e),!ml)if(Ki(hr)!==null)ml=!0,zo||(zo=!0,Io());else{var n=Ki(ta);n!==null&&Np(Lp,n.startTime-e)}}var zo=!1,_l=-1,Q1=5,$1=-1;function J1(){return Pp?!0:!(Bt.unstable_now()-$1<Q1)}function Cp(){if(Pp=!1,zo){var e=Bt.unstable_now();$1=e;var n=!0;try{e:{ml=!1,gl&&(gl=!1,K1(_l),_l=-1),Op=!0;var i=An;try{t:{for(Wu(e),gi=Ki(hr);gi!==null&&!(gi.expirationTime>e&&J1());){var r=gi.callback;if(typeof r=="function"){gi.callback=null,An=gi.priorityLevel;var a=r(gi.expirationTime<=e);if(e=Bt.unstable_now(),typeof a=="function"){gi.callback=a,Wu(e),n=!0;break t}gi===Ki(hr)&&Yu(hr),Wu(e)}else Yu(hr);gi=Ki(hr)}if(gi!==null)n=!0;else{var o=Ki(ta);o!==null&&Np(Lp,o.startTime-e),n=!1}}break e}finally{gi=null,An=i,Op=!1}n=void 0}}finally{n?Io():zo=!1}}}var Io;typeof W1=="function"?Io=function(){W1(Cp)}:typeof MessageChannel<"u"?(Rp=new MessageChannel,Y1=Rp.port2,Rp.port1.onmessage=Cp,Io=function(){Y1.postMessage(null)}):Io=function(){Z1(Cp,0)};var Rp,Y1;function Np(e,n){_l=Z1(function(){e(Bt.unstable_now())},n)}Bt.unstable_IdlePriority=5;Bt.unstable_ImmediatePriority=1;Bt.unstable_LowPriority=4;Bt.unstable_NormalPriority=3;Bt.unstable_Profiling=null;Bt.unstable_UserBlockingPriority=2;Bt.unstable_cancelCallback=function(e){e.callback=null};Bt.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q1=0<e?Math.floor(1e3/e):5};Bt.unstable_getCurrentPriorityLevel=function(){return An};Bt.unstable_next=function(e){switch(An){case 1:case 2:case 3:var n=3;break;default:n=An}var i=An;An=n;try{return e()}finally{An=i}};Bt.unstable_requestPaint=function(){Pp=!0};Bt.unstable_runWithPriority=function(e,n){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var i=An;An=e;try{return n()}finally{An=i}};Bt.unstable_scheduleCallback=function(e,n,i){var r=Bt.unstable_now();switch(typeof i=="object"&&i!==null?(i=i.delay,i=typeof i=="number"&&0<i?r+i:r):i=r,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=i+a,e={id:u4++,callback:n,priorityLevel:e,startTime:i,expirationTime:a,sortIndex:-1},i>r?(e.sortIndex=i,Dp(ta,e),Ki(hr)===null&&e===Ki(ta)&&(gl?(K1(_l),_l=-1):gl=!0,Np(Lp,i-r))):(e.sortIndex=a,Dp(hr,e),ml||Op||(ml=!0,zo||(zo=!0,Io()))),e};Bt.unstable_shouldYield=J1;Bt.unstable_wrapCallback=function(e){var n=An;return function(){var i=An;An=n;try{return e.apply(this,arguments)}finally{An=i}}}});var nx=gt((NH,tx)=>{"use strict";tx.exports=ex()});var p2=gt(yd=>{"use strict";var on=nx(),CS=Os(),f4=wp();function le(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function RS(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ic(e){var n=e,i=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(i=n.return),e=n.return;while(e)}return n.tag===3?i:null}function DS(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function OS(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ix(e){if(ic(e)!==e)throw Error(le(188))}function d4(e){var n=e.alternate;if(!n){if(n=ic(e),n===null)throw Error(le(188));return n!==e?null:e}for(var i=e,r=n;;){var a=i.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){i=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===i)return ix(a),e;if(o===r)return ix(a),n;o=o.sibling}throw Error(le(188))}if(i.return!==r.return)i=a,r=o;else{for(var s=!1,l=a.child;l;){if(l===i){s=!0,i=a,r=o;break}if(l===r){s=!0,r=a,i=o;break}l=l.sibling}if(!s){for(l=o.child;l;){if(l===i){s=!0,i=o,r=a;break}if(l===r){s=!0,r=o,i=a;break}l=l.sibling}if(!s)throw Error(le(189))}}if(i.alternate!==r)throw Error(le(190))}if(i.tag!==3)throw Error(le(188));return i.stateNode.current===i?e:n}function PS(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=PS(e),n!==null)return n;e=e.sibling}return null}var Nt=Object.assign,h4=Symbol.for("react.element"),Zu=Symbol.for("react.transitional.element"),Tl=Symbol.for("react.portal"),Vo=Symbol.for("react.fragment"),LS=Symbol.for("react.strict_mode"),pm=Symbol.for("react.profiler"),NS=Symbol.for("react.consumer"),xr=Symbol.for("react.context"),cg=Symbol.for("react.forward_ref"),mm=Symbol.for("react.suspense"),gm=Symbol.for("react.suspense_list"),ug=Symbol.for("react.memo"),na=Symbol.for("react.lazy"),_m=Symbol.for("react.activity"),p4=Symbol.for("react.memo_cache_sentinel"),rx=Symbol.iterator;function vl(e){return e===null||typeof e!="object"?null:(e=rx&&e[rx]||e["@@iterator"],typeof e=="function"?e:null)}var m4=Symbol.for("react.client.reference");function vm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===m4?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Vo:return"Fragment";case pm:return"Profiler";case LS:return"StrictMode";case mm:return"Suspense";case gm:return"SuspenseList";case _m:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Tl:return"Portal";case xr:return e.displayName||"Context";case NS:return(e._context.displayName||"Context")+".Consumer";case cg:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ug:return n=e.displayName||null,n!==null?n:vm(e.type)||"Memo";case na:n=e._payload,e=e._init;try{return vm(e(n))}catch{}}return null}var wl=Array.isArray,He=CS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,dt=f4.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ja={pending:!1,data:null,method:null,action:null},bm=[],jo=-1;function tr(e){return{current:e}}function hn(e){0>jo||(e.current=bm[jo],bm[jo]=null,jo--)}function Ct(e,n){jo++,bm[jo]=e.current,e.current=n}var er=tr(null),Vl=tr(null),ha=tr(null),Rf=tr(null);function Df(e,n){switch(Ct(ha,n),Ct(Vl,e),Ct(er,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?fS(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=fS(n),e=e2(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}hn(er),Ct(er,e)}function ls(){hn(er),hn(Vl),hn(ha)}function ym(e){e.memoizedState!==null&&Ct(Rf,e);var n=er.current,i=e2(n,e.type);n!==i&&(Ct(Vl,e),Ct(er,i))}function Of(e){Vl.current===e&&(hn(er),hn(Vl)),Rf.current===e&&(hn(Rf),ec._currentValue=Ja)}var Up,ax;function Za(e){if(Up===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);Up=n&&n[1]||"",ax=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Up+e+ax}var Ip=!1;function zp(e,n){if(!e||Ip)return"";Ip=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var g=h}Reflect.construct(e,[],p)}else{try{p.call()}catch(h){g=h}e.call(p.prototype)}}else{try{throw Error()}catch(h){g=h}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&g&&typeof h.stack=="string")return[h.stack,g.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=r.DetermineComponentFrameRoot(),s=o[0],l=o[1];if(s&&l){var c=s.split(`
`),u=l.split(`
`);for(a=r=0;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(r===c.length||a===u.length)for(r=c.length-1,a=u.length-1;1<=r&&0<=a&&c[r]!==u[a];)a--;for(;1<=r&&0<=a;r--,a--)if(c[r]!==u[a]){if(r!==1||a!==1)do if(r--,a--,0>a||c[r]!==u[a]){var d=`
`+c[r].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=r&&0<=a);break}}}finally{Ip=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?Za(i):""}function g4(e,n){switch(e.tag){case 26:case 27:case 5:return Za(e.type);case 16:return Za("Lazy");case 13:return e.child!==n&&n!==null?Za("Suspense Fallback"):Za("Suspense");case 19:return Za("SuspenseList");case 0:case 15:return zp(e.type,!1);case 11:return zp(e.type.render,!1);case 1:return zp(e.type,!0);case 31:return Za("Activity");default:return""}}function ox(e){try{var n="",i=null;do n+=g4(e,i),i=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var xm=Object.prototype.hasOwnProperty,fg=on.unstable_scheduleCallback,Fp=on.unstable_cancelCallback,_4=on.unstable_shouldYield,v4=on.unstable_requestPaint,ti=on.unstable_now,b4=on.unstable_getCurrentPriorityLevel,US=on.unstable_ImmediatePriority,IS=on.unstable_UserBlockingPriority,Pf=on.unstable_NormalPriority,y4=on.unstable_LowPriority,zS=on.unstable_IdlePriority,x4=on.log,S4=on.unstable_setDisableYieldValue,rc=null,ni=null;function la(e){if(typeof x4=="function"&&S4(e),ni&&typeof ni.setStrictMode=="function")try{ni.setStrictMode(rc,e)}catch{}}var ii=Math.clz32?Math.clz32:T4,E4=Math.log,M4=Math.LN2;function T4(e){return e>>>=0,e===0?32:31-(E4(e)/M4|0)|0}var Ku=256,Qu=262144,$u=4194304;function Ka(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function rd(e,n,i){var r=e.pendingLanes;if(r===0)return 0;var a=0,o=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var l=r&134217727;return l!==0?(r=l&~o,r!==0?a=Ka(r):(s&=l,s!==0?a=Ka(s):i||(i=l&~e,i!==0&&(a=Ka(i))))):(l=r&~o,l!==0?a=Ka(l):s!==0?a=Ka(s):i||(i=r&~e,i!==0&&(a=Ka(i)))),a===0?0:n!==0&&n!==a&&(n&o)===0&&(o=a&-a,i=n&-n,o>=i||o===32&&(i&4194048)!==0)?n:a}function ac(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function w4(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function FS(){var e=$u;return $u<<=1,($u&62914560)===0&&($u=4194304),e}function Bp(e){for(var n=[],i=0;31>i;i++)n.push(e);return n}function oc(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function A4(e,n,i,r,a,o){var s=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var l=e.entanglements,c=e.expirationTimes,u=e.hiddenUpdates;for(i=s&~i;0<i;){var d=31-ii(i),p=1<<d;l[d]=0,c[d]=-1;var g=u[d];if(g!==null)for(u[d]=null,d=0;d<g.length;d++){var h=g[d];h!==null&&(h.lane&=-536870913)}i&=~p}r!==0&&BS(e,r,0),o!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=o&~(s&~n))}function BS(e,n,i){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-ii(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|i&261930}function kS(e,n){var i=e.entangledLanes|=n;for(e=e.entanglements;i;){var r=31-ii(i),a=1<<r;a&n|e[r]&n&&(e[r]|=n),i&=~a}}function GS(e,n){var i=n&-n;return i=(i&42)!==0?1:dg(i),(i&(e.suspendedLanes|n))!==0?0:i}function dg(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function hg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function HS(){var e=dt.p;return e!==0?e:(e=window.event,e===void 0?32:f2(e.type))}function sx(e,n){var i=dt.p;try{return dt.p=e,n()}finally{dt.p=i}}var wa=Math.random().toString(36).slice(2),_n="__reactFiber$"+wa,jn="__reactProps$"+wa,bs="__reactContainer$"+wa,Sm="__reactEvents$"+wa,C4="__reactListeners$"+wa,R4="__reactHandles$"+wa,lx="__reactResources$"+wa,sc="__reactMarker$"+wa;function pg(e){delete e[_n],delete e[jn],delete e[Sm],delete e[C4],delete e[R4]}function qo(e){var n=e[_n];if(n)return n;for(var i=e.parentNode;i;){if(n=i[bs]||i[_n]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(e=gS(e);e!==null;){if(i=e[_n])return i;e=gS(e)}return n}e=i,i=e.parentNode}return null}function ys(e){if(e=e[_n]||e[bs]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Al(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(le(33))}function ts(e){var n=e[lx];return n||(n=e[lx]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function dn(e){e[sc]=!0}var VS=new Set,jS={};function co(e,n){cs(e,n),cs(e+"Capture",n)}function cs(e,n){for(jS[e]=n,e=0;e<n.length;e++)VS.add(n[e])}var D4=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),cx={},ux={};function O4(e){return xm.call(ux,e)?!0:xm.call(cx,e)?!1:D4.test(e)?ux[e]=!0:(cx[e]=!0,!1)}function pf(e,n,i){if(O4(n))if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+i)}}function Ju(e,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+i)}}function pr(e,n,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(n,i,""+r)}}function vi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function qS(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function P4(e,n,i){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,o=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return a.call(this)},set:function(s){i=""+s,o.call(this,s)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Em(e){if(!e._valueTracker){var n=qS(e)?"checked":"value";e._valueTracker=P4(e,n,""+e[n])}}function XS(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var i=n.getValue(),r="";return e&&(r=qS(e)?e.checked?"true":"false":e.value),e=r,e!==i?(n.setValue(e),!0):!1}function Lf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var L4=/[\n"\\]/g;function xi(e){return e.replace(L4,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Mm(e,n,i,r,a,o,s,l){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),n!=null?s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+vi(n)):e.value!==""+vi(n)&&(e.value=""+vi(n)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),n!=null?Tm(e,s,vi(n)):i!=null?Tm(e,s,vi(i)):r!=null&&e.removeAttribute("value"),a==null&&o!=null&&(e.defaultChecked=!!o),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+vi(l):e.removeAttribute("name")}function WS(e,n,i,r,a,o,s,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),n!=null||i!=null){if(!(o!=="submit"&&o!=="reset"||n!=null)){Em(e);return}i=i!=null?""+vi(i):"",n=n!=null?""+vi(n):i,l||n===e.value||(e.value=n),e.defaultValue=n}r=r??a,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=l?e.checked:!!r,e.defaultChecked=!!r,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Em(e)}function Tm(e,n,i){n==="number"&&Lf(e.ownerDocument)===e||e.defaultValue===""+i||(e.defaultValue=""+i)}function ns(e,n,i,r){if(e=e.options,n){n={};for(var a=0;a<i.length;a++)n["$"+i[a]]=!0;for(i=0;i<e.length;i++)a=n.hasOwnProperty("$"+e[i].value),e[i].selected!==a&&(e[i].selected=a),a&&r&&(e[i].defaultSelected=!0)}else{for(i=""+vi(i),n=null,a=0;a<e.length;a++){if(e[a].value===i){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}n!==null||e[a].disabled||(n=e[a])}n!==null&&(n.selected=!0)}}function YS(e,n,i){if(n!=null&&(n=""+vi(n),n!==e.value&&(e.value=n),i==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=i!=null?""+vi(i):""}function ZS(e,n,i,r){if(n==null){if(r!=null){if(i!=null)throw Error(le(92));if(wl(r)){if(1<r.length)throw Error(le(93));r=r[0]}i=r}i==null&&(i=""),n=i}i=vi(n),e.defaultValue=i,r=e.textContent,r===i&&r!==""&&r!==null&&(e.value=r),Em(e)}function us(e,n){if(n){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=n;return}}e.textContent=n}var N4=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fx(e,n,i){var r=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,i):typeof i!="number"||i===0||N4.has(n)?n==="float"?e.cssFloat=i:e[n]=(""+i).trim():e[n]=i+"px"}function KS(e,n,i){if(n!=null&&typeof n!="object")throw Error(le(62));if(e=e.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var a in n)r=n[a],n.hasOwnProperty(a)&&i[a]!==r&&fx(e,a,r)}else for(var o in n)n.hasOwnProperty(o)&&fx(e,o,n[o])}function mg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var U4=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),I4=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mf(e){return I4.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Sr(){}var wm=null;function gg(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Xo=null,is=null;function dx(e){var n=ys(e);if(n&&(e=n.stateNode)){var i=e[jn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Mm(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var r=i[n];if(r!==e&&r.form===e.form){var a=r[jn]||null;if(!a)throw Error(le(90));Mm(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(n=0;n<i.length;n++)r=i[n],r.form===e.form&&XS(r)}break e;case"textarea":YS(e,i.value,i.defaultValue);break e;case"select":n=i.value,n!=null&&ns(e,!!i.multiple,n,!1)}}}var kp=!1;function QS(e,n,i){if(kp)return e(n,i);kp=!0;try{var r=e(n);return r}finally{if(kp=!1,(Xo!==null||is!==null)&&(gd(),Xo&&(n=Xo,e=is,is=Xo=null,dx(n),e)))for(n=0;n<e.length;n++)dx(e[n])}}function jl(e,n){var i=e.stateNode;if(i===null)return null;var r=i[jn]||null;if(r===null)return null;i=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(le(231,n,typeof i));return i}var Ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Am=!1;if(Ar)try{Fo={},Object.defineProperty(Fo,"passive",{get:function(){Am=!0}}),window.addEventListener("test",Fo,Fo),window.removeEventListener("test",Fo,Fo)}catch{Am=!1}var Fo,ca=null,_g=null,gf=null;function $S(){if(gf)return gf;var e,n=_g,i=n.length,r,a="value"in ca?ca.value:ca.textContent,o=a.length;for(e=0;e<i&&n[e]===a[e];e++);var s=i-e;for(r=1;r<=s&&n[i-r]===a[o-r];r++);return gf=a.slice(e,1<r?1-r:void 0)}function _f(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ef(){return!0}function hx(){return!1}function qn(e){function n(i,r,a,o,s){this._reactName=i,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(i=e[l],this[l]=i?i(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?ef:hx,this.isPropagationStopped=hx,this}return Nt(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=ef)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=ef)},persist:function(){},isPersistent:ef}),n}var uo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ad=qn(uo),lc=Nt({},uo,{view:0,detail:0}),z4=qn(lc),Gp,Hp,bl,od=Nt({},lc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==bl&&(bl&&e.type==="mousemove"?(Gp=e.screenX-bl.screenX,Hp=e.screenY-bl.screenY):Hp=Gp=0,bl=e),Gp)},movementY:function(e){return"movementY"in e?e.movementY:Hp}}),px=qn(od),F4=Nt({},od,{dataTransfer:0}),B4=qn(F4),k4=Nt({},lc,{relatedTarget:0}),Vp=qn(k4),G4=Nt({},uo,{animationName:0,elapsedTime:0,pseudoElement:0}),H4=qn(G4),V4=Nt({},uo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),j4=qn(V4),q4=Nt({},uo,{data:0}),mx=qn(q4),X4={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},W4={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Y4={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Z4(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Y4[e])?!!n[e]:!1}function vg(){return Z4}var K4=Nt({},lc,{key:function(e){if(e.key){var n=X4[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=_f(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?W4[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vg,charCode:function(e){return e.type==="keypress"?_f(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_f(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Q4=qn(K4),$4=Nt({},od,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gx=qn($4),J4=Nt({},lc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vg}),e8=qn(J4),t8=Nt({},uo,{propertyName:0,elapsedTime:0,pseudoElement:0}),n8=qn(t8),i8=Nt({},od,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),r8=qn(i8),a8=Nt({},uo,{newState:0,oldState:0}),o8=qn(a8),s8=[9,13,27,32],bg=Ar&&"CompositionEvent"in window,Dl=null;Ar&&"documentMode"in document&&(Dl=document.documentMode);var l8=Ar&&"TextEvent"in window&&!Dl,JS=Ar&&(!bg||Dl&&8<Dl&&11>=Dl),_x=" ",vx=!1;function eE(e,n){switch(e){case"keyup":return s8.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tE(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Wo=!1;function c8(e,n){switch(e){case"compositionend":return tE(n);case"keypress":return n.which!==32?null:(vx=!0,_x);case"textInput":return e=n.data,e===_x&&vx?null:e;default:return null}}function u8(e,n){if(Wo)return e==="compositionend"||!bg&&eE(e,n)?(e=$S(),gf=_g=ca=null,Wo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return JS&&n.locale!=="ko"?null:n.data;default:return null}}var f8={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bx(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!f8[e.type]:n==="textarea"}function nE(e,n,i,r){Xo?is?is.push(r):is=[r]:Xo=r,n=Qf(n,"onChange"),0<n.length&&(i=new ad("onChange","change",null,i,r),e.push({event:i,listeners:n}))}var Ol=null,ql=null;function d8(e){QM(e,0)}function sd(e){var n=Al(e);if(XS(n))return e}function yx(e,n){if(e==="change")return n}var iE=!1;Ar&&(Ar?(nf="oninput"in document,nf||(jp=document.createElement("div"),jp.setAttribute("oninput","return;"),nf=typeof jp.oninput=="function"),tf=nf):tf=!1,iE=tf&&(!document.documentMode||9<document.documentMode));var tf,nf,jp;function xx(){Ol&&(Ol.detachEvent("onpropertychange",rE),ql=Ol=null)}function rE(e){if(e.propertyName==="value"&&sd(ql)){var n=[];nE(n,ql,e,gg(e)),QS(d8,n)}}function h8(e,n,i){e==="focusin"?(xx(),Ol=n,ql=i,Ol.attachEvent("onpropertychange",rE)):e==="focusout"&&xx()}function p8(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return sd(ql)}function m8(e,n){if(e==="click")return sd(n)}function g8(e,n){if(e==="input"||e==="change")return sd(n)}function _8(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ai=typeof Object.is=="function"?Object.is:_8;function Xl(e,n){if(ai(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var i=Object.keys(e),r=Object.keys(n);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var a=i[r];if(!xm.call(n,a)||!ai(e[a],n[a]))return!1}return!0}function Sx(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ex(e,n){var i=Sx(e);e=0;for(var r;i;){if(i.nodeType===3){if(r=e+i.textContent.length,e<=n&&r>=n)return{node:i,offset:n-e};e=r}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Sx(i)}}function aE(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?aE(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function oE(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Lf(e.document);n instanceof e.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)e=n.contentWindow;else break;n=Lf(e.document)}return n}function yg(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var v8=Ar&&"documentMode"in document&&11>=document.documentMode,Yo=null,Cm=null,Pl=null,Rm=!1;function Mx(e,n,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Rm||Yo==null||Yo!==Lf(r)||(r=Yo,"selectionStart"in r&&yg(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Pl&&Xl(Pl,r)||(Pl=r,r=Qf(Cm,"onSelect"),0<r.length&&(n=new ad("onSelect","select",null,n,i),e.push({event:n,listeners:r}),n.target=Yo)))}function Ya(e,n){var i={};return i[e.toLowerCase()]=n.toLowerCase(),i["Webkit"+e]="webkit"+n,i["Moz"+e]="moz"+n,i}var Zo={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionrun:Ya("Transition","TransitionRun"),transitionstart:Ya("Transition","TransitionStart"),transitioncancel:Ya("Transition","TransitionCancel"),transitionend:Ya("Transition","TransitionEnd")},qp={},sE={};Ar&&(sE=document.createElement("div").style,"AnimationEvent"in window||(delete Zo.animationend.animation,delete Zo.animationiteration.animation,delete Zo.animationstart.animation),"TransitionEvent"in window||delete Zo.transitionend.transition);function fo(e){if(qp[e])return qp[e];if(!Zo[e])return e;var n=Zo[e],i;for(i in n)if(n.hasOwnProperty(i)&&i in sE)return qp[e]=n[i];return e}var lE=fo("animationend"),cE=fo("animationiteration"),uE=fo("animationstart"),b8=fo("transitionrun"),y8=fo("transitionstart"),x8=fo("transitioncancel"),fE=fo("transitionend"),dE=new Map,Dm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Dm.push("scrollEnd");function ki(e,n){dE.set(e,n),co(n,[e])}var Nf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},_i=[],Ko=0,xg=0;function ld(){for(var e=Ko,n=xg=Ko=0;n<e;){var i=_i[n];_i[n++]=null;var r=_i[n];_i[n++]=null;var a=_i[n];_i[n++]=null;var o=_i[n];if(_i[n++]=null,r!==null&&a!==null){var s=r.pending;s===null?a.next=a:(a.next=s.next,s.next=a),r.pending=a}o!==0&&hE(i,a,o)}}function cd(e,n,i,r){_i[Ko++]=e,_i[Ko++]=n,_i[Ko++]=i,_i[Ko++]=r,xg|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Sg(e,n,i,r){return cd(e,n,i,r),Uf(e)}function ho(e,n){return cd(e,null,null,n),Uf(e)}function hE(e,n,i){e.lanes|=i;var r=e.alternate;r!==null&&(r.lanes|=i);for(var a=!1,o=e.return;o!==null;)o.childLanes|=i,r=o.alternate,r!==null&&(r.childLanes|=i),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(a=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,a&&n!==null&&(a=31-ii(i),e=o.hiddenUpdates,r=e[a],r===null?e[a]=[n]:r.push(n),n.lane=i|536870912),o):null}function Uf(e){if(50<Gl)throw Gl=0,Qm=null,Error(le(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Qo={};function S8(e,n,i,r){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,n,i,r){return new S8(e,n,i,r)}function Eg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Mr(e,n){var i=e.alternate;return i===null?(i=Jn(e.tag,n,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=n,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&65011712,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,n=e.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function pE(e,n){e.flags&=65011714;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,n=i.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function vf(e,n,i,r,a,o){var s=0;if(r=e,typeof e=="function")Eg(e)&&(s=1);else if(typeof e=="string")s=T6(e,i,er.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case _m:return e=Jn(31,i,n,a),e.elementType=_m,e.lanes=o,e;case Vo:return eo(i.children,a,o,n);case LS:s=8,a|=24;break;case pm:return e=Jn(12,i,n,a|2),e.elementType=pm,e.lanes=o,e;case mm:return e=Jn(13,i,n,a),e.elementType=mm,e.lanes=o,e;case gm:return e=Jn(19,i,n,a),e.elementType=gm,e.lanes=o,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case xr:s=10;break e;case NS:s=9;break e;case cg:s=11;break e;case ug:s=14;break e;case na:s=16,r=null;break e}s=29,i=Error(le(130,e===null?"null":typeof e,"")),r=null}return n=Jn(s,i,n,a),n.elementType=e,n.type=r,n.lanes=o,n}function eo(e,n,i,r){return e=Jn(7,e,r,n),e.lanes=i,e}function Xp(e,n,i){return e=Jn(6,e,null,n),e.lanes=i,e}function mE(e){var n=Jn(18,null,null,0);return n.stateNode=e,n}function Wp(e,n,i){return n=Jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=i,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Tx=new WeakMap;function Si(e,n){if(typeof e=="object"&&e!==null){var i=Tx.get(e);return i!==void 0?i:(n={value:e,source:n,stack:ox(n)},Tx.set(e,n),n)}return{value:e,source:n,stack:ox(n)}}var $o=[],Jo=0,If=null,Wl=0,bi=[],yi=0,Sa=null,Qi=1,$i="";function br(e,n){$o[Jo++]=Wl,$o[Jo++]=If,If=e,Wl=n}function gE(e,n,i){bi[yi++]=Qi,bi[yi++]=$i,bi[yi++]=Sa,Sa=e;var r=Qi;e=$i;var a=32-ii(r)-1;r&=~(1<<a),i+=1;var o=32-ii(n)+a;if(30<o){var s=a-a%5;o=(r&(1<<s)-1).toString(32),r>>=s,a-=s,Qi=1<<32-ii(n)+a|i<<a|r,$i=o+e}else Qi=1<<o|i<<a|r,$i=e}function Mg(e){e.return!==null&&(br(e,1),gE(e,1,0))}function Tg(e){for(;e===If;)If=$o[--Jo],$o[Jo]=null,Wl=$o[--Jo],$o[Jo]=null;for(;e===Sa;)Sa=bi[--yi],bi[yi]=null,$i=bi[--yi],bi[yi]=null,Qi=bi[--yi],bi[yi]=null}function _E(e,n){bi[yi++]=Qi,bi[yi++]=$i,bi[yi++]=Sa,Qi=n.id,$i=n.overflow,Sa=e}var vn=null,Lt=null,at=!1,pa=null,Ei=!1,Om=Error(le(519));function Ea(e){var n=Error(le(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yl(Si(n,e)),Om}function wx(e){var n=e.stateNode,i=e.type,r=e.memoizedProps;switch(n[_n]=e,n[jn]=r,i){case"dialog":et("cancel",n),et("close",n);break;case"iframe":case"object":case"embed":et("load",n);break;case"video":case"audio":for(i=0;i<$l.length;i++)et($l[i],n);break;case"source":et("error",n);break;case"img":case"image":case"link":et("error",n),et("load",n);break;case"details":et("toggle",n);break;case"input":et("invalid",n),WS(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":et("invalid",n);break;case"textarea":et("invalid",n),ZS(n,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||r.suppressHydrationWarning===!0||JM(n.textContent,i)?(r.popover!=null&&(et("beforetoggle",n),et("toggle",n)),r.onScroll!=null&&et("scroll",n),r.onScrollEnd!=null&&et("scrollend",n),r.onClick!=null&&(n.onclick=Sr),n=!0):n=!1,n||Ea(e,!0)}function Ax(e){for(vn=e.return;vn;)switch(vn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:vn=vn.return}}function Bo(e){if(e!==vn)return!1;if(!at)return Ax(e),at=!0,!1;var n=e.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||ng(e.type,e.memoizedProps)),i=!i),i&&Lt&&Ea(e),Ax(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(le(317));Lt=mS(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(le(317));Lt=mS(e)}else n===27?(n=Lt,Aa(e.type)?(e=og,og=null,Lt=e):Lt=n):Lt=vn?Ti(e.stateNode.nextSibling):null;return!0}function ro(){Lt=vn=null,at=!1}function Yp(){var e=pa;return e!==null&&(Hn===null?Hn=e:Hn.push.apply(Hn,e),pa=null),e}function Yl(e){pa===null?pa=[e]:pa.push(e)}var Pm=tr(null),po=null,Er=null;function ra(e,n,i){Ct(Pm,n._currentValue),n._currentValue=i}function Tr(e){e._currentValue=Pm.current,hn(Pm)}function Lm(e,n,i){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===i)break;e=e.return}}function Nm(e,n,i,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=a;for(var c=0;c<n.length;c++)if(l.context===n[c]){o.lanes|=i,l=o.alternate,l!==null&&(l.lanes|=i),Lm(o.return,i,e),r||(s=null);break e}o=l.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(le(341));s.lanes|=i,o=s.alternate,o!==null&&(o.lanes|=i),Lm(s,i,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function xs(e,n,i,r){e=null;for(var a=n,o=!1;a!==null;){if(!o){if((a.flags&524288)!==0)o=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(le(387));if(s=s.memoizedProps,s!==null){var l=a.type;ai(a.pendingProps.value,s.value)||(e!==null?e.push(l):e=[l])}}else if(a===Rf.current){if(s=a.alternate,s===null)throw Error(le(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ec):e=[ec])}a=a.return}e!==null&&Nm(n,e,i,r),n.flags|=262144}function zf(e){for(e=e.firstContext;e!==null;){if(!ai(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ao(e){po=e,Er=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function bn(e){return vE(po,e)}function rf(e,n){return po===null&&ao(e),vE(e,n)}function vE(e,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},Er===null){if(e===null)throw Error(le(308));Er=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Er=Er.next=n;return i}var E8=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(i,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(i){return i()})}},M8=on.unstable_scheduleCallback,T8=on.unstable_NormalPriority,$t={$$typeof:xr,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wg(){return{controller:new E8,data:new Map,refCount:0}}function cc(e){e.refCount--,e.refCount===0&&M8(T8,function(){e.controller.abort()})}var Ll=null,Um=0,fs=0,rs=null;function w8(e,n){if(Ll===null){var i=Ll=[];Um=0,fs=Qg(),rs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Um++,n.then(Cx,Cx),n}function Cx(){if(--Um===0&&Ll!==null){rs!==null&&(rs.status="fulfilled");var e=Ll;Ll=null,fs=0,rs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function A8(e,n){var i=[],r={status:"pending",value:null,reason:null,then:function(a){i.push(a)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var a=0;a<i.length;a++)(0,i[a])(n)},function(a){for(r.status="rejected",r.reason=a,a=0;a<i.length;a++)(0,i[a])(void 0)}),r}var Rx=He.S;He.S=function(e,n){PM=ti(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&w8(e,n),Rx!==null&&Rx(e,n)};var to=tr(null);function Ag(){var e=to.current;return e!==null?e:Mt.pooledCache}function bf(e,n){n===null?Ct(to,to.current):Ct(to,n.pool)}function bE(){var e=Ag();return e===null?null:{parent:$t._currentValue,pool:e}}var Ss=Error(le(460)),Cg=Error(le(474)),ud=Error(le(542)),Ff={then:function(){}};function Dx(e){return e=e.status,e==="fulfilled"||e==="rejected"}function yE(e,n,i){switch(i=e[i],i===void 0?e.push(n):i!==n&&(n.then(Sr,Sr),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Px(e),e;default:if(typeof n.status=="string")n.then(Sr,Sr);else{if(e=Mt,e!==null&&100<e.shellSuspendCounter)throw Error(le(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var a=n;a.status="fulfilled",a.value=r}},function(r){if(n.status==="pending"){var a=n;a.status="rejected",a.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Px(e),e}throw no=n,Ss}}function Qa(e){try{var n=e._init;return n(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(no=i,Ss):i}}var no=null;function Ox(){if(no===null)throw Error(le(459));var e=no;return no=null,e}function Px(e){if(e===Ss||e===ud)throw Error(le(483))}var as=null,Zl=0;function af(e){var n=Zl;return Zl+=1,as===null&&(as=[]),yE(as,e,n)}function yl(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function of(e,n){throw n.$$typeof===h4?Error(le(525)):(e=Object.prototype.toString.call(n),Error(le(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function xE(e){function n(m,_){if(e){var S=m.deletions;S===null?(m.deletions=[_],m.flags|=16):S.push(_)}}function i(m,_){if(!e)return null;for(;_!==null;)n(m,_),_=_.sibling;return null}function r(m){for(var _=new Map;m!==null;)m.key!==null?_.set(m.key,m):_.set(m.index,m),m=m.sibling;return _}function a(m,_){return m=Mr(m,_),m.index=0,m.sibling=null,m}function o(m,_,S){return m.index=S,e?(S=m.alternate,S!==null?(S=S.index,S<_?(m.flags|=67108866,_):S):(m.flags|=67108866,_)):(m.flags|=1048576,_)}function s(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function l(m,_,S,x){return _===null||_.tag!==6?(_=Xp(S,m.mode,x),_.return=m,_):(_=a(_,S),_.return=m,_)}function c(m,_,S,x){var E=S.type;return E===Vo?d(m,_,S.props.children,x,S.key):_!==null&&(_.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===na&&Qa(E)===_.type)?(_=a(_,S.props),yl(_,S),_.return=m,_):(_=vf(S.type,S.key,S.props,null,m.mode,x),yl(_,S),_.return=m,_)}function u(m,_,S,x){return _===null||_.tag!==4||_.stateNode.containerInfo!==S.containerInfo||_.stateNode.implementation!==S.implementation?(_=Wp(S,m.mode,x),_.return=m,_):(_=a(_,S.children||[]),_.return=m,_)}function d(m,_,S,x,E){return _===null||_.tag!==7?(_=eo(S,m.mode,x,E),_.return=m,_):(_=a(_,S),_.return=m,_)}function p(m,_,S){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return _=Xp(""+_,m.mode,S),_.return=m,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Zu:return S=vf(_.type,_.key,_.props,null,m.mode,S),yl(S,_),S.return=m,S;case Tl:return _=Wp(_,m.mode,S),_.return=m,_;case na:return _=Qa(_),p(m,_,S)}if(wl(_)||vl(_))return _=eo(_,m.mode,S,null),_.return=m,_;if(typeof _.then=="function")return p(m,af(_),S);if(_.$$typeof===xr)return p(m,rf(m,_),S);of(m,_)}return null}function g(m,_,S,x){var E=_!==null?_.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return E!==null?null:l(m,_,""+S,x);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Zu:return S.key===E?c(m,_,S,x):null;case Tl:return S.key===E?u(m,_,S,x):null;case na:return S=Qa(S),g(m,_,S,x)}if(wl(S)||vl(S))return E!==null?null:d(m,_,S,x,null);if(typeof S.then=="function")return g(m,_,af(S),x);if(S.$$typeof===xr)return g(m,_,rf(m,S),x);of(m,S)}return null}function h(m,_,S,x,E){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return m=m.get(S)||null,l(_,m,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Zu:return m=m.get(x.key===null?S:x.key)||null,c(_,m,x,E);case Tl:return m=m.get(x.key===null?S:x.key)||null,u(_,m,x,E);case na:return x=Qa(x),h(m,_,S,x,E)}if(wl(x)||vl(x))return m=m.get(S)||null,d(_,m,x,E,null);if(typeof x.then=="function")return h(m,_,S,af(x),E);if(x.$$typeof===xr)return h(m,_,S,rf(_,x),E);of(_,x)}return null}function y(m,_,S,x){for(var E=null,A=null,v=_,T=_=0,I=null;v!==null&&T<S.length;T++){v.index>T?(I=v,v=null):I=v.sibling;var O=g(m,v,S[T],x);if(O===null){v===null&&(v=I);break}e&&v&&O.alternate===null&&n(m,v),_=o(O,_,T),A===null?E=O:A.sibling=O,A=O,v=I}if(T===S.length)return i(m,v),at&&br(m,T),E;if(v===null){for(;T<S.length;T++)v=p(m,S[T],x),v!==null&&(_=o(v,_,T),A===null?E=v:A.sibling=v,A=v);return at&&br(m,T),E}for(v=r(v);T<S.length;T++)I=h(v,m,T,S[T],x),I!==null&&(e&&I.alternate!==null&&v.delete(I.key===null?T:I.key),_=o(I,_,T),A===null?E=I:A.sibling=I,A=I);return e&&v.forEach(function(U){return n(m,U)}),at&&br(m,T),E}function M(m,_,S,x){if(S==null)throw Error(le(151));for(var E=null,A=null,v=_,T=_=0,I=null,O=S.next();v!==null&&!O.done;T++,O=S.next()){v.index>T?(I=v,v=null):I=v.sibling;var U=g(m,v,O.value,x);if(U===null){v===null&&(v=I);break}e&&v&&U.alternate===null&&n(m,v),_=o(U,_,T),A===null?E=U:A.sibling=U,A=U,v=I}if(O.done)return i(m,v),at&&br(m,T),E;if(v===null){for(;!O.done;T++,O=S.next())O=p(m,O.value,x),O!==null&&(_=o(O,_,T),A===null?E=O:A.sibling=O,A=O);return at&&br(m,T),E}for(v=r(v);!O.done;T++,O=S.next())O=h(v,m,T,O.value,x),O!==null&&(e&&O.alternate!==null&&v.delete(O.key===null?T:O.key),_=o(O,_,T),A===null?E=O:A.sibling=O,A=O);return e&&v.forEach(function(B){return n(m,B)}),at&&br(m,T),E}function b(m,_,S,x){if(typeof S=="object"&&S!==null&&S.type===Vo&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Zu:e:{for(var E=S.key;_!==null;){if(_.key===E){if(E=S.type,E===Vo){if(_.tag===7){i(m,_.sibling),x=a(_,S.props.children),x.return=m,m=x;break e}}else if(_.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===na&&Qa(E)===_.type){i(m,_.sibling),x=a(_,S.props),yl(x,S),x.return=m,m=x;break e}i(m,_);break}else n(m,_);_=_.sibling}S.type===Vo?(x=eo(S.props.children,m.mode,x,S.key),x.return=m,m=x):(x=vf(S.type,S.key,S.props,null,m.mode,x),yl(x,S),x.return=m,m=x)}return s(m);case Tl:e:{for(E=S.key;_!==null;){if(_.key===E)if(_.tag===4&&_.stateNode.containerInfo===S.containerInfo&&_.stateNode.implementation===S.implementation){i(m,_.sibling),x=a(_,S.children||[]),x.return=m,m=x;break e}else{i(m,_);break}else n(m,_);_=_.sibling}x=Wp(S,m.mode,x),x.return=m,m=x}return s(m);case na:return S=Qa(S),b(m,_,S,x)}if(wl(S))return y(m,_,S,x);if(vl(S)){if(E=vl(S),typeof E!="function")throw Error(le(150));return S=E.call(S),M(m,_,S,x)}if(typeof S.then=="function")return b(m,_,af(S),x);if(S.$$typeof===xr)return b(m,_,rf(m,S),x);of(m,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,_!==null&&_.tag===6?(i(m,_.sibling),x=a(_,S),x.return=m,m=x):(i(m,_),x=Xp(S,m.mode,x),x.return=m,m=x),s(m)):i(m,_)}return function(m,_,S,x){try{Zl=0;var E=b(m,_,S,x);return as=null,E}catch(v){if(v===Ss||v===ud)throw v;var A=Jn(29,v,null,m.mode);return A.lanes=x,A.return=m,A}}}var oo=xE(!0),SE=xE(!1),ia=!1;function Rg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Im(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ma(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ga(e,n,i){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ft&2)!==0){var a=r.pending;return a===null?n.next=n:(n.next=a.next,a.next=n),r.pending=n,n=Uf(e),hE(e,null,i),n}return cd(e,r,n,i),Uf(e)}function Nl(e,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,i|=r,n.lanes=i,kS(e,i)}}function Zp(e,n){var i=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var a=null,o=null;if(i=i.firstBaseUpdate,i!==null){do{var s={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};o===null?a=o=s:o=o.next=s,i=i.next}while(i!==null);o===null?a=o=n:o=o.next=n}else a=o=n;i={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,callbacks:r.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=n:e.next=n,i.lastBaseUpdate=n}var zm=!1;function Ul(){if(zm){var e=rs;if(e!==null)throw e}}function Il(e,n,i,r){zm=!1;var a=e.updateQueue;ia=!1;var o=a.firstBaseUpdate,s=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var c=l,u=c.next;c.next=null,s===null?o=u:s.next=u,s=c;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==s&&(l===null?d.firstBaseUpdate=u:l.next=u,d.lastBaseUpdate=c))}if(o!==null){var p=a.baseState;s=0,d=u=c=null,l=o;do{var g=l.lane&-536870913,h=g!==l.lane;if(h?(rt&g)===g:(r&g)===g){g!==0&&g===fs&&(zm=!0),d!==null&&(d=d.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var y=e,M=l;g=n;var b=i;switch(M.tag){case 1:if(y=M.payload,typeof y=="function"){p=y.call(b,p,g);break e}p=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=M.payload,g=typeof y=="function"?y.call(b,p,g):y,g==null)break e;p=Nt({},p,g);break e;case 2:ia=!0}}g=l.callback,g!==null&&(e.flags|=64,h&&(e.flags|=8192),h=a.callbacks,h===null?a.callbacks=[g]:h.push(g))}else h={lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(u=d=h,c=p):d=d.next=h,s|=g;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;h=l,l=h.next,h.next=null,a.lastBaseUpdate=h,a.shared.pending=null}}while(!0);d===null&&(c=p),a.baseState=c,a.firstBaseUpdate=u,a.lastBaseUpdate=d,o===null&&(a.shared.lanes=0),Ta|=s,e.lanes=s,e.memoizedState=p}}function EE(e,n){if(typeof e!="function")throw Error(le(191,e));e.call(n)}function ME(e,n){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)EE(i[e],n)}var ds=tr(null),Bf=tr(0);function Lx(e,n){e=Or,Ct(Bf,e),Ct(ds,n),Or=e|n.baseLanes}function Fm(){Ct(Bf,Or),Ct(ds,ds.current)}function Dg(){Or=Bf.current,hn(ds),hn(Bf)}var oi=tr(null),Mi=null;function aa(e){var n=e.alternate;Ct(Xt,Xt.current&1),Ct(oi,e),Mi===null&&(n===null||ds.current!==null||n.memoizedState!==null)&&(Mi=e)}function Bm(e){Ct(Xt,Xt.current),Ct(oi,e),Mi===null&&(Mi=e)}function TE(e){e.tag===22?(Ct(Xt,Xt.current),Ct(oi,e),Mi===null&&(Mi=e)):oa(e)}function oa(){Ct(Xt,Xt.current),Ct(oi,oi.current)}function $n(e){hn(oi),Mi===e&&(Mi=null),hn(Xt)}var Xt=tr(0);function kf(e){for(var n=e;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||rg(i)||ag(i)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Cr=0,Ke=null,xt=null,Kt=null,Gf=!1,os=!1,so=!1,Hf=0,Kl=0,ss=null,C8=0;function jt(){throw Error(le(321))}function Og(e,n){if(n===null)return!1;for(var i=0;i<n.length&&i<e.length;i++)if(!ai(e[i],n[i]))return!1;return!0}function Pg(e,n,i,r,a,o){return Cr=o,Ke=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,He.H=e===null||e.memoizedState===null?nM:Vg,so=!1,o=i(r,a),so=!1,os&&(o=AE(n,i,r,a)),wE(e),o}function wE(e){He.H=Ql;var n=xt!==null&&xt.next!==null;if(Cr=0,Kt=xt=Ke=null,Gf=!1,Kl=0,ss=null,n)throw Error(le(300));e===null||Jt||(e=e.dependencies,e!==null&&zf(e)&&(Jt=!0))}function AE(e,n,i,r){Ke=e;var a=0;do{if(os&&(ss=null),Kl=0,os=!1,25<=a)throw Error(le(301));if(a+=1,Kt=xt=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}He.H=iM,o=n(i,r)}while(os);return o}function R8(){var e=He.H,n=e.useState()[0];return n=typeof n.then=="function"?uc(n):n,e=e.useState()[0],(xt!==null?xt.memoizedState:null)!==e&&(Ke.flags|=1024),n}function Lg(){var e=Hf!==0;return Hf=0,e}function Ng(e,n,i){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i}function Ug(e){if(Gf){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Gf=!1}Cr=0,Kt=xt=Ke=null,os=!1,Kl=Hf=0,ss=null}function Nn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kt===null?Ke.memoizedState=Kt=e:Kt=Kt.next=e,Kt}function Wt(){if(xt===null){var e=Ke.alternate;e=e!==null?e.memoizedState:null}else e=xt.next;var n=Kt===null?Ke.memoizedState:Kt.next;if(n!==null)Kt=n,xt=e;else{if(e===null)throw Ke.alternate===null?Error(le(467)):Error(le(310));xt=e,e={memoizedState:xt.memoizedState,baseState:xt.baseState,baseQueue:xt.baseQueue,queue:xt.queue,next:null},Kt===null?Ke.memoizedState=Kt=e:Kt=Kt.next=e}return Kt}function fd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function uc(e){var n=Kl;return Kl+=1,ss===null&&(ss=[]),e=yE(ss,e,n),n=Ke,(Kt===null?n.memoizedState:Kt.next)===null&&(n=n.alternate,He.H=n===null||n.memoizedState===null?nM:Vg),e}function dd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return uc(e);if(e.$$typeof===xr)return bn(e)}throw Error(le(438,String(e)))}function Ig(e){var n=null,i=Ke.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var r=Ke.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(a){return a.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=fd(),Ke.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(e),r=0;r<e;r++)i[r]=p4;return n.index++,i}function Rr(e,n){return typeof n=="function"?n(e):n}function yf(e){var n=Wt();return zg(n,xt,e)}function zg(e,n,i){var r=e.queue;if(r===null)throw Error(le(311));r.lastRenderedReducer=i;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}n.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{n=a.next;var l=s=null,c=null,u=n,d=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(rt&p)===p:(Cr&p)===p){var g=u.revertLane;if(g===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===fs&&(d=!0);else if((Cr&g)===g){u=u.next,g===fs&&(d=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},c===null?(l=c=p,s=o):c=c.next=p,Ke.lanes|=g,Ta|=g;p=u.action,so&&i(o,p),o=u.hasEagerState?u.eagerState:i(o,p)}else g={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},c===null?(l=c=g,s=o):c=c.next=g,Ke.lanes|=p,Ta|=p;u=u.next}while(u!==null&&u!==n);if(c===null?s=o:c.next=l,!ai(o,e.memoizedState)&&(Jt=!0,d&&(i=rs,i!==null)))throw i;e.memoizedState=o,e.baseState=s,e.baseQueue=c,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Kp(e){var n=Wt(),i=n.queue;if(i===null)throw Error(le(311));i.lastRenderedReducer=e;var r=i.dispatch,a=i.pending,o=n.memoizedState;if(a!==null){i.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);ai(o,n.memoizedState)||(Jt=!0),n.memoizedState=o,n.baseQueue===null&&(n.baseState=o),i.lastRenderedState=o}return[o,r]}function CE(e,n,i){var r=Ke,a=Wt(),o=at;if(o){if(i===void 0)throw Error(le(407));i=i()}else i=n();var s=!ai((xt||a).memoizedState,i);if(s&&(a.memoizedState=i,Jt=!0),a=a.queue,Fg(OE.bind(null,r,a,e),[e]),a.getSnapshot!==n||s||Kt!==null&&Kt.memoizedState.tag&1){if(r.flags|=2048,hs(9,{destroy:void 0},DE.bind(null,r,a,i,n),null),Mt===null)throw Error(le(349));o||(Cr&127)!==0||RE(r,n,i)}return i}function RE(e,n,i){e.flags|=16384,e={getSnapshot:n,value:i},n=Ke.updateQueue,n===null?(n=fd(),Ke.updateQueue=n,n.stores=[e]):(i=n.stores,i===null?n.stores=[e]:i.push(e))}function DE(e,n,i,r){n.value=i,n.getSnapshot=r,PE(n)&&LE(e)}function OE(e,n,i){return i(function(){PE(n)&&LE(e)})}function PE(e){var n=e.getSnapshot;e=e.value;try{var i=n();return!ai(e,i)}catch{return!0}}function LE(e){var n=ho(e,2);n!==null&&Vn(n,e,2)}function km(e){var n=Nn();if(typeof e=="function"){var i=e;if(e=i(),so){la(!0);try{i()}finally{la(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rr,lastRenderedState:e},n}function NE(e,n,i,r){return e.baseState=i,zg(e,xt,typeof r=="function"?r:Rr)}function D8(e,n,i,r,a){if(pd(e))throw Error(le(485));if(e=n.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){o.listeners.push(s)}};He.T!==null?i(!0):o.isTransition=!1,r(o),i=n.pending,i===null?(o.next=n.pending=o,UE(n,o)):(o.next=i.next,n.pending=i.next=o)}}function UE(e,n){var i=n.action,r=n.payload,a=e.state;if(n.isTransition){var o=He.T,s={};He.T=s;try{var l=i(a,r),c=He.S;c!==null&&c(s,l),Nx(e,n,l)}catch(u){Gm(e,n,u)}finally{o!==null&&s.types!==null&&(o.types=s.types),He.T=o}}else try{o=i(a,r),Nx(e,n,o)}catch(u){Gm(e,n,u)}}function Nx(e,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){Ux(e,n,r)},function(r){return Gm(e,n,r)}):Ux(e,n,i)}function Ux(e,n,i){n.status="fulfilled",n.value=i,IE(n),e.state=i,n=e.pending,n!==null&&(i=n.next,i===n?e.pending=null:(i=i.next,n.next=i,UE(e,i)))}function Gm(e,n,i){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=i,IE(n),n=n.next;while(n!==r)}e.action=null}function IE(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function zE(e,n){return n}function Ix(e,n){if(at){var i=Mt.formState;if(i!==null){e:{var r=Ke;if(at){if(Lt){t:{for(var a=Lt,o=Ei;a.nodeType!==8;){if(!o){a=null;break t}if(a=Ti(a.nextSibling),a===null){a=null;break t}}o=a.data,a=o==="F!"||o==="F"?a:null}if(a){Lt=Ti(a.nextSibling),r=a.data==="F!";break e}}Ea(r)}r=!1}r&&(n=i[0])}}return i=Nn(),i.memoizedState=i.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zE,lastRenderedState:n},i.queue=r,i=JE.bind(null,Ke,r),r.dispatch=i,r=km(!1),o=Hg.bind(null,Ke,!1,r.queue),r=Nn(),a={state:n,dispatch:null,action:e,pending:null},r.queue=a,i=D8.bind(null,Ke,a,o,i),a.dispatch=i,r.memoizedState=e,[n,i,!1]}function zx(e){var n=Wt();return FE(n,xt,e)}function FE(e,n,i){if(n=zg(e,n,zE)[0],e=yf(Rr)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=uc(n)}catch(s){throw s===Ss?ud:s}else r=n;n=Wt();var a=n.queue,o=a.dispatch;return i!==n.memoizedState&&(Ke.flags|=2048,hs(9,{destroy:void 0},O8.bind(null,a,i),null)),[r,o,e]}function O8(e,n){e.action=n}function Fx(e){var n=Wt(),i=xt;if(i!==null)return FE(n,i,e);Wt(),n=n.memoizedState,i=Wt();var r=i.queue.dispatch;return i.memoizedState=e,[n,r,!1]}function hs(e,n,i,r){return e={tag:e,create:i,deps:r,inst:n,next:null},n=Ke.updateQueue,n===null&&(n=fd(),Ke.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=e.next=e:(r=i.next,i.next=e,e.next=r,n.lastEffect=e),e}function BE(){return Wt().memoizedState}function xf(e,n,i,r){var a=Nn();Ke.flags|=e,a.memoizedState=hs(1|n,{destroy:void 0},i,r===void 0?null:r)}function hd(e,n,i,r){var a=Wt();r=r===void 0?null:r;var o=a.memoizedState.inst;xt!==null&&r!==null&&Og(r,xt.memoizedState.deps)?a.memoizedState=hs(n,o,i,r):(Ke.flags|=e,a.memoizedState=hs(1|n,o,i,r))}function Bx(e,n){xf(8390656,8,e,n)}function Fg(e,n){hd(2048,8,e,n)}function P8(e){Ke.flags|=4;var n=Ke.updateQueue;if(n===null)n=fd(),Ke.updateQueue=n,n.events=[e];else{var i=n.events;i===null?n.events=[e]:i.push(e)}}function kE(e){var n=Wt().memoizedState;return P8({ref:n,nextImpl:e}),function(){if((ft&2)!==0)throw Error(le(440));return n.impl.apply(void 0,arguments)}}function GE(e,n){return hd(4,2,e,n)}function HE(e,n){return hd(4,4,e,n)}function VE(e,n){if(typeof n=="function"){e=e();var i=n(e);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function jE(e,n,i){i=i!=null?i.concat([e]):null,hd(4,4,VE.bind(null,n,e),i)}function Bg(){}function qE(e,n){var i=Wt();n=n===void 0?null:n;var r=i.memoizedState;return n!==null&&Og(n,r[1])?r[0]:(i.memoizedState=[e,n],e)}function XE(e,n){var i=Wt();n=n===void 0?null:n;var r=i.memoizedState;if(n!==null&&Og(n,r[1]))return r[0];if(r=e(),so){la(!0);try{e()}finally{la(!1)}}return i.memoizedState=[r,n],r}function kg(e,n,i){return i===void 0||(Cr&1073741824)!==0&&(rt&261930)===0?e.memoizedState=n:(e.memoizedState=i,e=NM(),Ke.lanes|=e,Ta|=e,i)}function WE(e,n,i,r){return ai(i,n)?i:ds.current!==null?(e=kg(e,i,r),ai(e,n)||(Jt=!0),e):(Cr&42)===0||(Cr&1073741824)!==0&&(rt&261930)===0?(Jt=!0,e.memoizedState=i):(e=NM(),Ke.lanes|=e,Ta|=e,n)}function YE(e,n,i,r,a){var o=dt.p;dt.p=o!==0&&8>o?o:8;var s=He.T,l={};He.T=l,Hg(e,!1,n,i);try{var c=a(),u=He.S;if(u!==null&&u(l,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=A8(c,r);zl(e,n,d,ri(e))}else zl(e,n,r,ri(e))}catch(p){zl(e,n,{then:function(){},status:"rejected",reason:p},ri())}finally{dt.p=o,s!==null&&l.types!==null&&(s.types=l.types),He.T=s}}function L8(){}function Hm(e,n,i,r){if(e.tag!==5)throw Error(le(476));var a=ZE(e).queue;YE(e,a,n,Ja,i===null?L8:function(){return KE(e),i(r)})}function ZE(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Ja,baseState:Ja,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rr,lastRenderedState:Ja},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rr,lastRenderedState:i},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function KE(e){var n=ZE(e);n.next===null&&(n=e.alternate.memoizedState),zl(e,n.next.queue,{},ri())}function Gg(){return bn(ec)}function QE(){return Wt().memoizedState}function $E(){return Wt().memoizedState}function N8(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var i=ri();e=ma(i);var r=ga(n,e,i);r!==null&&(Vn(r,n,i),Nl(r,n,i)),n={cache:wg()},e.payload=n;return}n=n.return}}function U8(e,n,i){var r=ri();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},pd(e)?eM(n,i):(i=Sg(e,n,i,r),i!==null&&(Vn(i,e,r),tM(i,n,r)))}function JE(e,n,i){var r=ri();zl(e,n,i,r)}function zl(e,n,i,r){var a={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(pd(e))eM(n,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=n.lastRenderedReducer,o!==null))try{var s=n.lastRenderedState,l=o(s,i);if(a.hasEagerState=!0,a.eagerState=l,ai(l,s))return cd(e,n,a,0),Mt===null&&ld(),!1}catch{}if(i=Sg(e,n,a,r),i!==null)return Vn(i,e,r),tM(i,n,r),!0}return!1}function Hg(e,n,i,r){if(r={lane:2,revertLane:Qg(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pd(e)){if(n)throw Error(le(479))}else n=Sg(e,i,r,2),n!==null&&Vn(n,e,2)}function pd(e){var n=e.alternate;return e===Ke||n!==null&&n===Ke}function eM(e,n){os=Gf=!0;var i=e.pending;i===null?n.next=n:(n.next=i.next,i.next=n),e.pending=n}function tM(e,n,i){if((i&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,i|=r,n.lanes=i,kS(e,i)}}var Ql={readContext:bn,use:dd,useCallback:jt,useContext:jt,useEffect:jt,useImperativeHandle:jt,useLayoutEffect:jt,useInsertionEffect:jt,useMemo:jt,useReducer:jt,useRef:jt,useState:jt,useDebugValue:jt,useDeferredValue:jt,useTransition:jt,useSyncExternalStore:jt,useId:jt,useHostTransitionStatus:jt,useFormState:jt,useActionState:jt,useOptimistic:jt,useMemoCache:jt,useCacheRefresh:jt};Ql.useEffectEvent=jt;var nM={readContext:bn,use:dd,useCallback:function(e,n){return Nn().memoizedState=[e,n===void 0?null:n],e},useContext:bn,useEffect:Bx,useImperativeHandle:function(e,n,i){i=i!=null?i.concat([e]):null,xf(4194308,4,VE.bind(null,n,e),i)},useLayoutEffect:function(e,n){return xf(4194308,4,e,n)},useInsertionEffect:function(e,n){xf(4,2,e,n)},useMemo:function(e,n){var i=Nn();n=n===void 0?null:n;var r=e();if(so){la(!0);try{e()}finally{la(!1)}}return i.memoizedState=[r,n],r},useReducer:function(e,n,i){var r=Nn();if(i!==void 0){var a=i(n);if(so){la(!0);try{i(n)}finally{la(!1)}}}else a=n;return r.memoizedState=r.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=U8.bind(null,Ke,e),[r.memoizedState,e]},useRef:function(e){var n=Nn();return e={current:e},n.memoizedState=e},useState:function(e){e=km(e);var n=e.queue,i=JE.bind(null,Ke,n);return n.dispatch=i,[e.memoizedState,i]},useDebugValue:Bg,useDeferredValue:function(e,n){var i=Nn();return kg(i,e,n)},useTransition:function(){var e=km(!1);return e=YE.bind(null,Ke,e.queue,!0,!1),Nn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,i){var r=Ke,a=Nn();if(at){if(i===void 0)throw Error(le(407));i=i()}else{if(i=n(),Mt===null)throw Error(le(349));(rt&127)!==0||RE(r,n,i)}a.memoizedState=i;var o={value:i,getSnapshot:n};return a.queue=o,Bx(OE.bind(null,r,o,e),[e]),r.flags|=2048,hs(9,{destroy:void 0},DE.bind(null,r,o,i,n),null),i},useId:function(){var e=Nn(),n=Mt.identifierPrefix;if(at){var i=$i,r=Qi;i=(r&~(1<<32-ii(r)-1)).toString(32)+i,n="_"+n+"R_"+i,i=Hf++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=C8++,n="_"+n+"r_"+i.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Gg,useFormState:Ix,useActionState:Ix,useOptimistic:function(e){var n=Nn();n.memoizedState=n.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=Hg.bind(null,Ke,!0,i),i.dispatch=n,[e,n]},useMemoCache:Ig,useCacheRefresh:function(){return Nn().memoizedState=N8.bind(null,Ke)},useEffectEvent:function(e){var n=Nn(),i={impl:e};return n.memoizedState=i,function(){if((ft&2)!==0)throw Error(le(440));return i.impl.apply(void 0,arguments)}}},Vg={readContext:bn,use:dd,useCallback:qE,useContext:bn,useEffect:Fg,useImperativeHandle:jE,useInsertionEffect:GE,useLayoutEffect:HE,useMemo:XE,useReducer:yf,useRef:BE,useState:function(){return yf(Rr)},useDebugValue:Bg,useDeferredValue:function(e,n){var i=Wt();return WE(i,xt.memoizedState,e,n)},useTransition:function(){var e=yf(Rr)[0],n=Wt().memoizedState;return[typeof e=="boolean"?e:uc(e),n]},useSyncExternalStore:CE,useId:QE,useHostTransitionStatus:Gg,useFormState:zx,useActionState:zx,useOptimistic:function(e,n){var i=Wt();return NE(i,xt,e,n)},useMemoCache:Ig,useCacheRefresh:$E};Vg.useEffectEvent=kE;var iM={readContext:bn,use:dd,useCallback:qE,useContext:bn,useEffect:Fg,useImperativeHandle:jE,useInsertionEffect:GE,useLayoutEffect:HE,useMemo:XE,useReducer:Kp,useRef:BE,useState:function(){return Kp(Rr)},useDebugValue:Bg,useDeferredValue:function(e,n){var i=Wt();return xt===null?kg(i,e,n):WE(i,xt.memoizedState,e,n)},useTransition:function(){var e=Kp(Rr)[0],n=Wt().memoizedState;return[typeof e=="boolean"?e:uc(e),n]},useSyncExternalStore:CE,useId:QE,useHostTransitionStatus:Gg,useFormState:Fx,useActionState:Fx,useOptimistic:function(e,n){var i=Wt();return xt!==null?NE(i,xt,e,n):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:Ig,useCacheRefresh:$E};iM.useEffectEvent=kE;function Qp(e,n,i,r){n=e.memoizedState,i=i(r,n),i=i==null?n:Nt({},n,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var Vm={enqueueSetState:function(e,n,i){e=e._reactInternals;var r=ri(),a=ma(r);a.payload=n,i!=null&&(a.callback=i),n=ga(e,a,r),n!==null&&(Vn(n,e,r),Nl(n,e,r))},enqueueReplaceState:function(e,n,i){e=e._reactInternals;var r=ri(),a=ma(r);a.tag=1,a.payload=n,i!=null&&(a.callback=i),n=ga(e,a,r),n!==null&&(Vn(n,e,r),Nl(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var i=ri(),r=ma(i);r.tag=2,n!=null&&(r.callback=n),n=ga(e,r,i),n!==null&&(Vn(n,e,i),Nl(n,e,i))}};function kx(e,n,i,r,a,o,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,s):n.prototype&&n.prototype.isPureReactComponent?!Xl(i,r)||!Xl(a,o):!0}function Gx(e,n,i,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,r),n.state!==e&&Vm.enqueueReplaceState(n,n.state,null)}function lo(e,n){var i=n;if("ref"in n){i={};for(var r in n)r!=="ref"&&(i[r]=n[r])}if(e=e.defaultProps){i===n&&(i=Nt({},i));for(var a in e)i[a]===void 0&&(i[a]=e[a])}return i}function rM(e){Nf(e)}function aM(e){console.error(e)}function oM(e){Nf(e)}function Vf(e,n){try{var i=e.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Hx(e,n,i){try{var r=e.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function jm(e,n,i){return i=ma(i),i.tag=3,i.payload={element:null},i.callback=function(){Vf(e,n)},i}function sM(e){return e=ma(e),e.tag=3,e}function lM(e,n,i,r){var a=i.type.getDerivedStateFromError;if(typeof a=="function"){var o=r.value;e.payload=function(){return a(o)},e.callback=function(){Hx(n,i,r)}}var s=i.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){Hx(n,i,r),typeof a!="function"&&(_a===null?_a=new Set([this]):_a.add(this));var l=r.stack;this.componentDidCatch(r.value,{componentStack:l!==null?l:""})})}function I8(e,n,i,r,a){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=i.alternate,n!==null&&xs(n,i,a,!0),i=oi.current,i!==null){switch(i.tag){case 31:case 13:return Mi===null?Yf():i.alternate===null&&qt===0&&(qt=3),i.flags&=-257,i.flags|=65536,i.lanes=a,r===Ff?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([r]):n.add(r),lm(e,r,a)),!1;case 22:return i.flags|=65536,r===Ff?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([r]):i.add(r)),lm(e,r,a)),!1}throw Error(le(435,i.tag))}return lm(e,r,a),Yf(),!1}if(at)return n=oi.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=a,r!==Om&&(e=Error(le(422),{cause:r}),Yl(Si(e,i)))):(r!==Om&&(n=Error(le(423),{cause:r}),Yl(Si(n,i))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Si(r,i),a=jm(e.stateNode,r,a),Zp(e,a),qt!==4&&(qt=2)),!1;var o=Error(le(520),{cause:r});if(o=Si(o,i),kl===null?kl=[o]:kl.push(o),qt!==4&&(qt=2),n===null)return!0;r=Si(r,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,e=a&-a,i.lanes|=e,e=jm(i.stateNode,r,e),Zp(i,e),!1;case 1:if(n=i.type,o=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(_a===null||!_a.has(o))))return i.flags|=65536,a&=-a,i.lanes|=a,a=sM(a),lM(a,e,i,r),Zp(i,a),!1}i=i.return}while(i!==null);return!1}var jg=Error(le(461)),Jt=!1;function gn(e,n,i,r){n.child=e===null?SE(n,null,i,r):oo(n,e.child,i,r)}function Vx(e,n,i,r,a){i=i.render;var o=n.ref;if("ref"in r){var s={};for(var l in r)l!=="ref"&&(s[l]=r[l])}else s=r;return ao(n),r=Pg(e,n,i,s,o,a),l=Lg(),e!==null&&!Jt?(Ng(e,n,a),Dr(e,n,a)):(at&&l&&Mg(n),n.flags|=1,gn(e,n,r,a),n.child)}function jx(e,n,i,r,a){if(e===null){var o=i.type;return typeof o=="function"&&!Eg(o)&&o.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=o,cM(e,n,o,r,a)):(e=vf(i.type,null,r,n,n.mode,a),e.ref=n.ref,e.return=n,n.child=e)}if(o=e.child,!qg(e,a)){var s=o.memoizedProps;if(i=i.compare,i=i!==null?i:Xl,i(s,r)&&e.ref===n.ref)return Dr(e,n,a)}return n.flags|=1,e=Mr(o,r),e.ref=n.ref,e.return=n,n.child=e}function cM(e,n,i,r,a){if(e!==null){var o=e.memoizedProps;if(Xl(o,r)&&e.ref===n.ref)if(Jt=!1,n.pendingProps=r=o,qg(e,a))(e.flags&131072)!==0&&(Jt=!0);else return n.lanes=e.lanes,Dr(e,n,a)}return qm(e,n,i,r,a)}function uM(e,n,i,r){var a=r.children,o=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(o=o!==null?o.baseLanes|i:i,e!==null){for(r=n.child=e.child,a=0;r!==null;)a=a|r.lanes|r.childLanes,r=r.sibling;r=a&~o}else r=0,n.child=null;return qx(e,n,o,i,r)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&bf(n,o!==null?o.cachePool:null),o!==null?Lx(n,o):Fm(),TE(n);else return r=n.lanes=536870912,qx(e,n,o!==null?o.baseLanes|i:i,i,r)}else o!==null?(bf(n,o.cachePool),Lx(n,o),oa(n),n.memoizedState=null):(e!==null&&bf(n,null),Fm(),oa(n));return gn(e,n,a,i),n.child}function Cl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function qx(e,n,i,r,a){var o=Ag();return o=o===null?null:{parent:$t._currentValue,pool:o},n.memoizedState={baseLanes:i,cachePool:o},e!==null&&bf(n,null),Fm(),TE(n),e!==null&&xs(e,n,r,!0),n.childLanes=a,null}function Sf(e,n){return n=jf({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Xx(e,n,i){return oo(n,e.child,null,i),e=Sf(n,n.pendingProps),e.flags|=2,$n(n),n.memoizedState=null,e}function z8(e,n,i){var r=n.pendingProps,a=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(at){if(r.mode==="hidden")return e=Sf(n,r),n.lanes=536870912,Cl(null,e);if(Bm(n),(e=Lt)?(e=n2(e,Ei),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Sa!==null?{id:Qi,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},i=mE(e),i.return=n,n.child=i,vn=n,Lt=null)):e=null,e===null)throw Ea(n);return n.lanes=536870912,null}return Sf(n,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Bm(n),a)if(n.flags&256)n.flags&=-257,n=Xx(e,n,i);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(le(558));else if(Jt||xs(e,n,i,!1),a=(i&e.childLanes)!==0,Jt||a){if(r=Mt,r!==null&&(s=GS(r,i),s!==0&&s!==o.retryLane))throw o.retryLane=s,ho(e,s),Vn(r,e,s),jg;Yf(),n=Xx(e,n,i)}else e=o.treeContext,Lt=Ti(s.nextSibling),vn=n,at=!0,pa=null,Ei=!1,e!==null&&_E(n,e),n=Sf(n,r),n.flags|=4096;return n}return e=Mr(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ef(e,n){var i=n.ref;if(i===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(le(284));(e===null||e.ref!==i)&&(n.flags|=4194816)}}function qm(e,n,i,r,a){return ao(n),i=Pg(e,n,i,r,void 0,a),r=Lg(),e!==null&&!Jt?(Ng(e,n,a),Dr(e,n,a)):(at&&r&&Mg(n),n.flags|=1,gn(e,n,i,a),n.child)}function Wx(e,n,i,r,a,o){return ao(n),n.updateQueue=null,i=AE(n,r,i,a),wE(e),r=Lg(),e!==null&&!Jt?(Ng(e,n,o),Dr(e,n,o)):(at&&r&&Mg(n),n.flags|=1,gn(e,n,i,o),n.child)}function Yx(e,n,i,r,a){if(ao(n),n.stateNode===null){var o=Qo,s=i.contextType;typeof s=="object"&&s!==null&&(o=bn(s)),o=new i(r,o),n.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Vm,n.stateNode=o,o._reactInternals=n,o=n.stateNode,o.props=r,o.state=n.memoizedState,o.refs={},Rg(n),s=i.contextType,o.context=typeof s=="object"&&s!==null?bn(s):Qo,o.state=n.memoizedState,s=i.getDerivedStateFromProps,typeof s=="function"&&(Qp(n,i,s,r),o.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(s=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),s!==o.state&&Vm.enqueueReplaceState(o,o.state,null),Il(n,r,o,a),Ul(),o.state=n.memoizedState),typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){o=n.stateNode;var l=n.memoizedProps,c=lo(i,l);o.props=c;var u=o.context,d=i.contextType;s=Qo,typeof d=="object"&&d!==null&&(s=bn(d));var p=i.getDerivedStateFromProps;d=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=n.pendingProps!==l,d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||u!==s)&&Gx(n,o,r,s),ia=!1;var g=n.memoizedState;o.state=g,Il(n,r,o,a),Ul(),u=n.memoizedState,l||g!==u||ia?(typeof p=="function"&&(Qp(n,i,p,r),u=n.memoizedState),(c=ia||kx(n,i,c,r,g,u,s))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=u),o.props=r,o.state=u,o.context=s,r=c):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,Im(e,n),s=n.memoizedProps,d=lo(i,s),o.props=d,p=n.pendingProps,g=o.context,u=i.contextType,c=Qo,typeof u=="object"&&u!==null&&(c=bn(u)),l=i.getDerivedStateFromProps,(u=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==p||g!==c)&&Gx(n,o,r,c),ia=!1,g=n.memoizedState,o.state=g,Il(n,r,o,a),Ul();var h=n.memoizedState;s!==p||g!==h||ia||e!==null&&e.dependencies!==null&&zf(e.dependencies)?(typeof l=="function"&&(Qp(n,i,l,r),h=n.memoizedState),(d=ia||kx(n,i,d,r,g,h,c)||e!==null&&e.dependencies!==null&&zf(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,h,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,h,c)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=h),o.props=r,o.state=h,o.context=c,r=d):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),r=!1)}return o=r,Ef(e,n),r=(n.flags&128)!==0,o||r?(o=n.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:o.render(),n.flags|=1,e!==null&&r?(n.child=oo(n,e.child,null,a),n.child=oo(n,null,i,a)):gn(e,n,i,a),n.memoizedState=o.state,e=n.child):e=Dr(e,n,a),e}function Zx(e,n,i,r){return ro(),n.flags|=256,gn(e,n,i,r),n.child}var $p={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jp(e){return{baseLanes:e,cachePool:bE()}}function em(e,n,i){return e=e!==null?e.childLanes&~i:0,n&&(e|=ei),e}function fM(e,n,i){var r=n.pendingProps,a=!1,o=(n.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(Xt.current&2)!==0),s&&(a=!0,n.flags&=-129),s=(n.flags&32)!==0,n.flags&=-33,e===null){if(at){if(a?aa(n):oa(n),(e=Lt)?(e=n2(e,Ei),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Sa!==null?{id:Qi,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},i=mE(e),i.return=n,n.child=i,vn=n,Lt=null)):e=null,e===null)throw Ea(n);return ag(e)?n.lanes=32:n.lanes=536870912,null}var l=r.children;return r=r.fallback,a?(oa(n),a=n.mode,l=jf({mode:"hidden",children:l},a),r=eo(r,a,i,null),l.return=n,r.return=n,l.sibling=r,n.child=l,r=n.child,r.memoizedState=Jp(i),r.childLanes=em(e,s,i),n.memoizedState=$p,Cl(null,r)):(aa(n),Xm(n,l))}var c=e.memoizedState;if(c!==null&&(l=c.dehydrated,l!==null)){if(o)n.flags&256?(aa(n),n.flags&=-257,n=tm(e,n,i)):n.memoizedState!==null?(oa(n),n.child=e.child,n.flags|=128,n=null):(oa(n),l=r.fallback,a=n.mode,r=jf({mode:"visible",children:r.children},a),l=eo(l,a,i,null),l.flags|=2,r.return=n,l.return=n,r.sibling=l,n.child=r,oo(n,e.child,null,i),r=n.child,r.memoizedState=Jp(i),r.childLanes=em(e,s,i),n.memoizedState=$p,n=Cl(null,r));else if(aa(n),ag(l)){if(s=l.nextSibling&&l.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(le(419)),r.stack="",r.digest=s,Yl({value:r,source:null,stack:null}),n=tm(e,n,i)}else if(Jt||xs(e,n,i,!1),s=(i&e.childLanes)!==0,Jt||s){if(s=Mt,s!==null&&(r=GS(s,i),r!==0&&r!==c.retryLane))throw c.retryLane=r,ho(e,r),Vn(s,e,r),jg;rg(l)||Yf(),n=tm(e,n,i)}else rg(l)?(n.flags|=192,n.child=e.child,n=null):(e=c.treeContext,Lt=Ti(l.nextSibling),vn=n,at=!0,pa=null,Ei=!1,e!==null&&_E(n,e),n=Xm(n,r.children),n.flags|=4096);return n}return a?(oa(n),l=r.fallback,a=n.mode,c=e.child,u=c.sibling,r=Mr(c,{mode:"hidden",children:r.children}),r.subtreeFlags=c.subtreeFlags&65011712,u!==null?l=Mr(u,l):(l=eo(l,a,i,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Cl(null,r),r=n.child,l=e.child.memoizedState,l===null?l=Jp(i):(a=l.cachePool,a!==null?(c=$t._currentValue,a=a.parent!==c?{parent:c,pool:c}:a):a=bE(),l={baseLanes:l.baseLanes|i,cachePool:a}),r.memoizedState=l,r.childLanes=em(e,s,i),n.memoizedState=$p,Cl(e.child,r)):(aa(n),i=e.child,e=i.sibling,i=Mr(i,{mode:"visible",children:r.children}),i.return=n,i.sibling=null,e!==null&&(s=n.deletions,s===null?(n.deletions=[e],n.flags|=16):s.push(e)),n.child=i,n.memoizedState=null,i)}function Xm(e,n){return n=jf({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function jf(e,n){return e=Jn(22,e,null,n),e.lanes=0,e}function tm(e,n,i){return oo(n,e.child,null,i),e=Xm(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Kx(e,n,i){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Lm(e.return,n,i)}function nm(e,n,i,r,a,o){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:a,treeForkCount:o}:(s.isBackwards=n,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=i,s.tailMode=a,s.treeForkCount=o)}function dM(e,n,i){var r=n.pendingProps,a=r.revealOrder,o=r.tail;r=r.children;var s=Xt.current,l=(s&2)!==0;if(l?(s=s&1|2,n.flags|=128):s&=1,Ct(Xt,s),gn(e,n,r,i),r=at?Wl:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Kx(e,i,n);else if(e.tag===19)Kx(e,i,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(i=n.child,a=null;i!==null;)e=i.alternate,e!==null&&kf(e)===null&&(a=i),i=i.sibling;i=a,i===null?(a=n.child,n.child=null):(a=i.sibling,i.sibling=null),nm(n,!1,a,i,o,r);break;case"backwards":case"unstable_legacy-backwards":for(i=null,a=n.child,n.child=null;a!==null;){if(e=a.alternate,e!==null&&kf(e)===null){n.child=a;break}e=a.sibling,a.sibling=i,i=a,a=e}nm(n,!0,i,null,o,r);break;case"together":nm(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Dr(e,n,i){if(e!==null&&(n.dependencies=e.dependencies),Ta|=n.lanes,(i&n.childLanes)===0)if(e!==null){if(xs(e,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(le(153));if(n.child!==null){for(e=n.child,i=Mr(e,e.pendingProps),n.child=i,i.return=n;e.sibling!==null;)e=e.sibling,i=i.sibling=Mr(e,e.pendingProps),i.return=n;i.sibling=null}return n.child}function qg(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&zf(e)))}function F8(e,n,i){switch(n.tag){case 3:Df(n,n.stateNode.containerInfo),ra(n,$t,e.memoizedState.cache),ro();break;case 27:case 5:ym(n);break;case 4:Df(n,n.stateNode.containerInfo);break;case 10:ra(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Bm(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(aa(n),n.flags|=128,null):(i&n.child.childLanes)!==0?fM(e,n,i):(aa(n),e=Dr(e,n,i),e!==null?e.sibling:null);aa(n);break;case 19:var a=(e.flags&128)!==0;if(r=(i&n.childLanes)!==0,r||(xs(e,n,i,!1),r=(i&n.childLanes)!==0),a){if(r)return dM(e,n,i);n.flags|=128}if(a=n.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ct(Xt,Xt.current),r)break;return null;case 22:return n.lanes=0,uM(e,n,i,n.pendingProps);case 24:ra(n,$t,e.memoizedState.cache)}return Dr(e,n,i)}function hM(e,n,i){if(e!==null)if(e.memoizedProps!==n.pendingProps)Jt=!0;else{if(!qg(e,i)&&(n.flags&128)===0)return Jt=!1,F8(e,n,i);Jt=(e.flags&131072)!==0}else Jt=!1,at&&(n.flags&1048576)!==0&&gE(n,Wl,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=Qa(n.elementType),n.type=e,typeof e=="function")Eg(e)?(r=lo(e,r),n.tag=1,n=Yx(null,n,e,r,i)):(n.tag=0,n=qm(null,n,e,r,i));else{if(e!=null){var a=e.$$typeof;if(a===cg){n.tag=11,n=Vx(null,n,e,r,i);break e}else if(a===ug){n.tag=14,n=jx(null,n,e,r,i);break e}}throw n=vm(e)||e,Error(le(306,n,""))}}return n;case 0:return qm(e,n,n.type,n.pendingProps,i);case 1:return r=n.type,a=lo(r,n.pendingProps),Yx(e,n,r,a,i);case 3:e:{if(Df(n,n.stateNode.containerInfo),e===null)throw Error(le(387));r=n.pendingProps;var o=n.memoizedState;a=o.element,Im(e,n),Il(n,r,null,i);var s=n.memoizedState;if(r=s.cache,ra(n,$t,r),r!==o.cache&&Nm(n,[$t],i,!0),Ul(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},n.updateQueue.baseState=o,n.memoizedState=o,n.flags&256){n=Zx(e,n,r,i);break e}else if(r!==a){a=Si(Error(le(424)),n),Yl(a),n=Zx(e,n,r,i);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Lt=Ti(e.firstChild),vn=n,at=!0,pa=null,Ei=!0,i=SE(n,null,r,i),n.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(ro(),r===a){n=Dr(e,n,i);break e}gn(e,n,r,i)}n=n.child}return n;case 26:return Ef(e,n),e===null?(i=vS(n.type,null,n.pendingProps,null))?n.memoizedState=i:at||(i=n.type,e=n.pendingProps,r=$f(ha.current).createElement(i),r[_n]=n,r[jn]=e,yn(r,i,e),dn(r),n.stateNode=r):n.memoizedState=vS(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ym(n),e===null&&at&&(r=n.stateNode=i2(n.type,n.pendingProps,ha.current),vn=n,Ei=!0,a=Lt,Aa(n.type)?(og=a,Lt=Ti(r.firstChild)):Lt=a),gn(e,n,n.pendingProps.children,i),Ef(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&at&&((a=r=Lt)&&(r=d6(r,n.type,n.pendingProps,Ei),r!==null?(n.stateNode=r,vn=n,Lt=Ti(r.firstChild),Ei=!1,a=!0):a=!1),a||Ea(n)),ym(n),a=n.type,o=n.pendingProps,s=e!==null?e.memoizedProps:null,r=o.children,ng(a,o)?r=null:s!==null&&ng(a,s)&&(n.flags|=32),n.memoizedState!==null&&(a=Pg(e,n,R8,null,null,i),ec._currentValue=a),Ef(e,n),gn(e,n,r,i),n.child;case 6:return e===null&&at&&((e=i=Lt)&&(i=h6(i,n.pendingProps,Ei),i!==null?(n.stateNode=i,vn=n,Lt=null,e=!0):e=!1),e||Ea(n)),null;case 13:return fM(e,n,i);case 4:return Df(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=oo(n,null,r,i):gn(e,n,r,i),n.child;case 11:return Vx(e,n,n.type,n.pendingProps,i);case 7:return gn(e,n,n.pendingProps,i),n.child;case 8:return gn(e,n,n.pendingProps.children,i),n.child;case 12:return gn(e,n,n.pendingProps.children,i),n.child;case 10:return r=n.pendingProps,ra(n,n.type,r.value),gn(e,n,r.children,i),n.child;case 9:return a=n.type._context,r=n.pendingProps.children,ao(n),a=bn(a),r=r(a),n.flags|=1,gn(e,n,r,i),n.child;case 14:return jx(e,n,n.type,n.pendingProps,i);case 15:return cM(e,n,n.type,n.pendingProps,i);case 19:return dM(e,n,i);case 31:return z8(e,n,i);case 22:return uM(e,n,i,n.pendingProps);case 24:return ao(n),r=bn($t),e===null?(a=Ag(),a===null&&(a=Mt,o=wg(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=i),a=o),n.memoizedState={parent:r,cache:a},Rg(n),ra(n,$t,a)):((e.lanes&i)!==0&&(Im(e,n),Il(n,null,null,i),Ul()),a=e.memoizedState,o=n.memoizedState,a.parent!==r?(a={parent:r,cache:r},n.memoizedState=a,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=a),ra(n,$t,r)):(r=o.cache,ra(n,$t,r),r!==a.cache&&Nm(n,[$t],i,!0))),gn(e,n,n.pendingProps.children,i),n.child;case 29:throw n.pendingProps}throw Error(le(156,n.tag))}function mr(e){e.flags|=4}function im(e,n,i,r,a){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(zM())e.flags|=8192;else throw no=Ff,Cg}else e.flags&=-16777217}function Qx(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!o2(n))if(zM())e.flags|=8192;else throw no=Ff,Cg}function sf(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?FS():536870912,e.lanes|=n,ps|=n)}function xl(e,n){if(!at)switch(e.tailMode){case"hidden":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Pt(e){var n=e.alternate!==null&&e.alternate.child===e.child,i=0,r=0;if(n)for(var a=e.child;a!==null;)i|=a.lanes|a.childLanes,r|=a.subtreeFlags&65011712,r|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)i|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=i,n}function B8(e,n,i){var r=n.pendingProps;switch(Tg(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pt(n),null;case 1:return Pt(n),null;case 3:return i=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Tr($t),ls(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(Bo(n)?mr(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Yp())),Pt(n),null;case 26:var a=n.type,o=n.memoizedState;return e===null?(mr(n),o!==null?(Pt(n),Qx(n,o)):(Pt(n),im(n,a,null,r,i))):o?o!==e.memoizedState?(mr(n),Pt(n),Qx(n,o)):(Pt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&mr(n),Pt(n),im(n,a,e,r,i)),null;case 27:if(Of(n),i=ha.current,a=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&mr(n);else{if(!r){if(n.stateNode===null)throw Error(le(166));return Pt(n),null}e=er.current,Bo(n)?wx(n,e):(e=i2(a,r,i),n.stateNode=e,mr(n))}return Pt(n),null;case 5:if(Of(n),a=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&mr(n);else{if(!r){if(n.stateNode===null)throw Error(le(166));return Pt(n),null}if(o=er.current,Bo(n))wx(n,o);else{var s=$f(ha.current);switch(o){case 1:o=s.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:o=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":o=s.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":o=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":o=s.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof r.is=="string"?s.createElement("select",{is:r.is}):s.createElement("select"),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is=="string"?s.createElement(a,{is:r.is}):s.createElement(a)}}o[_n]=n,o[jn]=r;e:for(s=n.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break e;for(;s.sibling===null;){if(s.return===null||s.return===n)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}n.stateNode=o;e:switch(yn(o,a,r),a){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&mr(n)}}return Pt(n),im(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,i),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&mr(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(le(166));if(e=ha.current,Bo(n)){if(e=n.stateNode,i=n.memoizedProps,r=null,a=vn,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[_n]=n,e=!!(e.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||JM(e.nodeValue,i)),e||Ea(n,!0)}else e=$f(e).createTextNode(r),e[_n]=n,n.stateNode=e}return Pt(n),null;case 31:if(i=n.memoizedState,e===null||e.memoizedState!==null){if(r=Bo(n),i!==null){if(e===null){if(!r)throw Error(le(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(le(557));e[_n]=n}else ro(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Pt(n),e=!1}else i=Yp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return n.flags&256?($n(n),n):($n(n),null);if((n.flags&128)!==0)throw Error(le(558))}return Pt(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Bo(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(le(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(le(317));a[_n]=n}else ro(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Pt(n),a=!1}else a=Yp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return n.flags&256?($n(n),n):($n(n),null)}return $n(n),(n.flags&128)!==0?(n.lanes=i,n):(i=r!==null,e=e!==null&&e.memoizedState!==null,i&&(r=n.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),i!==e&&i&&(n.child.flags|=8192),sf(n,n.updateQueue),Pt(n),null);case 4:return ls(),e===null&&$g(n.stateNode.containerInfo),Pt(n),null;case 10:return Tr(n.type),Pt(n),null;case 19:if(hn(Xt),r=n.memoizedState,r===null)return Pt(n),null;if(a=(n.flags&128)!==0,o=r.rendering,o===null)if(a)xl(r,!1);else{if(qt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(o=kf(e),o!==null){for(n.flags|=128,xl(r,!1),e=o.updateQueue,n.updateQueue=e,sf(n,e),n.subtreeFlags=0,e=i,i=n.child;i!==null;)pE(i,e),i=i.sibling;return Ct(Xt,Xt.current&1|2),at&&br(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&ti()>Xf&&(n.flags|=128,a=!0,xl(r,!1),n.lanes=4194304)}else{if(!a)if(e=kf(o),e!==null){if(n.flags|=128,a=!0,e=e.updateQueue,n.updateQueue=e,sf(n,e),xl(r,!0),r.tail===null&&r.tailMode==="hidden"&&!o.alternate&&!at)return Pt(n),null}else 2*ti()-r.renderingStartTime>Xf&&i!==536870912&&(n.flags|=128,a=!0,xl(r,!1),n.lanes=4194304);r.isBackwards?(o.sibling=n.child,n.child=o):(e=r.last,e!==null?e.sibling=o:n.child=o,r.last=o)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ti(),e.sibling=null,i=Xt.current,Ct(Xt,a?i&1|2:i&1),at&&br(n,r.treeForkCount),e):(Pt(n),null);case 22:case 23:return $n(n),Dg(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(i&536870912)!==0&&(n.flags&128)===0&&(Pt(n),n.subtreeFlags&6&&(n.flags|=8192)):Pt(n),i=n.updateQueue,i!==null&&sf(n,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048),e!==null&&hn(to),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),Tr($t),Pt(n),null;case 25:return null;case 30:return null}throw Error(le(156,n.tag))}function k8(e,n){switch(Tg(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Tr($t),ls(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Of(n),null;case 31:if(n.memoizedState!==null){if($n(n),n.alternate===null)throw Error(le(340));ro()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if($n(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(le(340));ro()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return hn(Xt),null;case 4:return ls(),null;case 10:return Tr(n.type),null;case 22:case 23:return $n(n),Dg(),e!==null&&hn(to),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Tr($t),null;case 25:return null;default:return null}}function pM(e,n){switch(Tg(n),n.tag){case 3:Tr($t),ls();break;case 26:case 27:case 5:Of(n);break;case 4:ls();break;case 31:n.memoizedState!==null&&$n(n);break;case 13:$n(n);break;case 19:hn(Xt);break;case 10:Tr(n.type);break;case 22:case 23:$n(n),Dg(),e!==null&&hn(to);break;case 24:Tr($t)}}function fc(e,n){try{var i=n.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var a=r.next;i=a;do{if((i.tag&e)===e){r=void 0;var o=i.create,s=i.inst;r=o(),s.destroy=r}i=i.next}while(i!==a)}}catch(l){bt(n,n.return,l)}}function Ma(e,n,i){try{var r=n.updateQueue,a=r!==null?r.lastEffect:null;if(a!==null){var o=a.next;r=o;do{if((r.tag&e)===e){var s=r.inst,l=s.destroy;if(l!==void 0){s.destroy=void 0,a=n;var c=i,u=l;try{u()}catch(d){bt(a,c,d)}}}r=r.next}while(r!==o)}}catch(d){bt(n,n.return,d)}}function mM(e){var n=e.updateQueue;if(n!==null){var i=e.stateNode;try{ME(n,i)}catch(r){bt(e,e.return,r)}}}function gM(e,n,i){i.props=lo(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(r){bt(e,n,r)}}function Fl(e,n){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof i=="function"?e.refCleanup=i(r):i.current=r}}catch(a){bt(e,n,a)}}function Ji(e,n){var i=e.ref,r=e.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(a){bt(e,n,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(a){bt(e,n,a)}else i.current=null}function _M(e){var n=e.type,i=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break e;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(a){bt(e,e.return,a)}}function rm(e,n,i){try{var r=e.stateNode;o6(r,e.type,i,n),r[jn]=n}catch(a){bt(e,e.return,a)}}function vM(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Aa(e.type)||e.tag===4}function am(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||vM(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Aa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Wm(e,n,i){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(e,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(e),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=Sr));else if(r!==4&&(r===27&&Aa(e.type)&&(i=e.stateNode,n=null),e=e.child,e!==null))for(Wm(e,n,i),e=e.sibling;e!==null;)Wm(e,n,i),e=e.sibling}function qf(e,n,i){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?i.insertBefore(e,n):i.appendChild(e);else if(r!==4&&(r===27&&Aa(e.type)&&(i=e.stateNode),e=e.child,e!==null))for(qf(e,n,i),e=e.sibling;e!==null;)qf(e,n,i),e=e.sibling}function bM(e){var n=e.stateNode,i=e.memoizedProps;try{for(var r=e.type,a=n.attributes;a.length;)n.removeAttributeNode(a[0]);yn(n,r,i),n[_n]=e,n[jn]=i}catch(o){bt(e,e.return,o)}}var yr=!1,Qt=!1,om=!1,$x=typeof WeakSet=="function"?WeakSet:Set,fn=null;function G8(e,n){if(e=e.containerInfo,eg=nd,e=oE(e),yg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{i.nodeType,o.nodeType}catch{i=null;break e}var s=0,l=-1,c=-1,u=0,d=0,p=e,g=null;t:for(;;){for(var h;p!==i||a!==0&&p.nodeType!==3||(l=s+a),p!==o||r!==0&&p.nodeType!==3||(c=s+r),p.nodeType===3&&(s+=p.nodeValue.length),(h=p.firstChild)!==null;)g=p,p=h;for(;;){if(p===e)break t;if(g===i&&++u===a&&(l=s),g===o&&++d===r&&(c=s),(h=p.nextSibling)!==null)break;p=g,g=p.parentNode}p=h}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(tg={focusedElem:e,selectionRange:i},nd=!1,fn=n;fn!==null;)if(n=fn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,fn=e;else for(;fn!==null;){switch(n=fn,o=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(i=0;i<e.length;i++)a=e[i],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&o!==null){e=void 0,i=n,a=o.memoizedProps,o=o.memoizedState,r=i.stateNode;try{var y=lo(i.type,a);e=r.getSnapshotBeforeUpdate(y,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(M){bt(i,i.return,M)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,i=e.nodeType,i===9)ig(e);else if(i===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ig(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(le(163))}if(e=n.sibling,e!==null){e.return=n.return,fn=e;break}fn=n.return}}function yM(e,n,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:_r(e,i),r&4&&fc(5,i);break;case 1:if(_r(e,i),r&4)if(e=i.stateNode,n===null)try{e.componentDidMount()}catch(s){bt(i,i.return,s)}else{var a=lo(i.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(a,n,e.__reactInternalSnapshotBeforeUpdate)}catch(s){bt(i,i.return,s)}}r&64&&mM(i),r&512&&Fl(i,i.return);break;case 3:if(_r(e,i),r&64&&(e=i.updateQueue,e!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{ME(e,n)}catch(s){bt(i,i.return,s)}}break;case 27:n===null&&r&4&&bM(i);case 26:case 5:_r(e,i),n===null&&r&4&&_M(i),r&512&&Fl(i,i.return);break;case 12:_r(e,i);break;case 31:_r(e,i),r&4&&EM(e,i);break;case 13:_r(e,i),r&4&&MM(e,i),r&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=K8.bind(null,i),p6(e,i))));break;case 22:if(r=i.memoizedState!==null||yr,!r){n=n!==null&&n.memoizedState!==null||Qt,a=yr;var o=Qt;yr=r,(Qt=n)&&!o?vr(e,i,(i.subtreeFlags&8772)!==0):_r(e,i),yr=a,Qt=o}break;case 30:break;default:_r(e,i)}}function xM(e){var n=e.alternate;n!==null&&(e.alternate=null,xM(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&pg(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var kt=null,Gn=!1;function gr(e,n,i){for(i=i.child;i!==null;)SM(e,n,i),i=i.sibling}function SM(e,n,i){if(ni&&typeof ni.onCommitFiberUnmount=="function")try{ni.onCommitFiberUnmount(rc,i)}catch{}switch(i.tag){case 26:Qt||Ji(i,n),gr(e,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Qt||Ji(i,n);var r=kt,a=Gn;Aa(i.type)&&(kt=i.stateNode,Gn=!1),gr(e,n,i),Hl(i.stateNode),kt=r,Gn=a;break;case 5:Qt||Ji(i,n);case 6:if(r=kt,a=Gn,kt=null,gr(e,n,i),kt=r,Gn=a,kt!==null)if(Gn)try{(kt.nodeType===9?kt.body:kt.nodeName==="HTML"?kt.ownerDocument.body:kt).removeChild(i.stateNode)}catch(o){bt(i,n,o)}else try{kt.removeChild(i.stateNode)}catch(o){bt(i,n,o)}break;case 18:kt!==null&&(Gn?(e=kt,hS(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),vs(e)):hS(kt,i.stateNode));break;case 4:r=kt,a=Gn,kt=i.stateNode.containerInfo,Gn=!0,gr(e,n,i),kt=r,Gn=a;break;case 0:case 11:case 14:case 15:Ma(2,i,n),Qt||Ma(4,i,n),gr(e,n,i);break;case 1:Qt||(Ji(i,n),r=i.stateNode,typeof r.componentWillUnmount=="function"&&gM(i,n,r)),gr(e,n,i);break;case 21:gr(e,n,i);break;case 22:Qt=(r=Qt)||i.memoizedState!==null,gr(e,n,i),Qt=r;break;default:gr(e,n,i)}}function EM(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{vs(e)}catch(i){bt(n,n.return,i)}}}function MM(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{vs(e)}catch(i){bt(n,n.return,i)}}function H8(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new $x),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new $x),n;default:throw Error(le(435,e.tag))}}function lf(e,n){var i=H8(e);n.forEach(function(r){if(!i.has(r)){i.add(r);var a=Q8.bind(null,e,r);r.then(a,a)}})}function Bn(e,n){var i=n.deletions;if(i!==null)for(var r=0;r<i.length;r++){var a=i[r],o=e,s=n,l=s;e:for(;l!==null;){switch(l.tag){case 27:if(Aa(l.type)){kt=l.stateNode,Gn=!1;break e}break;case 5:kt=l.stateNode,Gn=!1;break e;case 3:case 4:kt=l.stateNode.containerInfo,Gn=!0;break e}l=l.return}if(kt===null)throw Error(le(160));SM(o,s,a),kt=null,Gn=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)TM(n,e),n=n.sibling}var Bi=null;function TM(e,n){var i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(n,e),kn(e),r&4&&(Ma(3,e,e.return),fc(3,e),Ma(5,e,e.return));break;case 1:Bn(n,e),kn(e),r&512&&(Qt||i===null||Ji(i,i.return)),r&64&&yr&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?r:i.concat(r))));break;case 26:var a=Bi;if(Bn(n,e),kn(e),r&512&&(Qt||i===null||Ji(i,i.return)),r&4){var o=i!==null?i.memoizedState:null;if(r=e.memoizedState,i===null)if(r===null)if(e.stateNode===null){e:{r=e.type,i=e.memoizedProps,a=a.ownerDocument||a;t:switch(r){case"title":o=a.getElementsByTagName("title")[0],(!o||o[sc]||o[_n]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector("head > title"))),yn(o,r,i),o[_n]=e,dn(o),r=o;break e;case"link":var s=yS("link","href",a).get(r+(i.href||""));if(s){for(var l=0;l<s.length;l++)if(o=s[l],o.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&o.getAttribute("rel")===(i.rel==null?null:i.rel)&&o.getAttribute("title")===(i.title==null?null:i.title)&&o.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){s.splice(l,1);break t}}o=a.createElement(r),yn(o,r,i),a.head.appendChild(o);break;case"meta":if(s=yS("meta","content",a).get(r+(i.content||""))){for(l=0;l<s.length;l++)if(o=s[l],o.getAttribute("content")===(i.content==null?null:""+i.content)&&o.getAttribute("name")===(i.name==null?null:i.name)&&o.getAttribute("property")===(i.property==null?null:i.property)&&o.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&o.getAttribute("charset")===(i.charSet==null?null:i.charSet)){s.splice(l,1);break t}}o=a.createElement(r),yn(o,r,i),a.head.appendChild(o);break;default:throw Error(le(468,r))}o[_n]=e,dn(o),r=o}e.stateNode=r}else xS(a,e.type,e.stateNode);else e.stateNode=bS(a,r,e.memoizedProps);else o!==r?(o===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):o.count--,r===null?xS(a,e.type,e.stateNode):bS(a,r,e.memoizedProps)):r===null&&e.stateNode!==null&&rm(e,e.memoizedProps,i.memoizedProps)}break;case 27:Bn(n,e),kn(e),r&512&&(Qt||i===null||Ji(i,i.return)),i!==null&&r&4&&rm(e,e.memoizedProps,i.memoizedProps);break;case 5:if(Bn(n,e),kn(e),r&512&&(Qt||i===null||Ji(i,i.return)),e.flags&32){a=e.stateNode;try{us(a,"")}catch(y){bt(e,e.return,y)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,rm(e,a,i!==null?i.memoizedProps:a)),r&1024&&(om=!0);break;case 6:if(Bn(n,e),kn(e),r&4){if(e.stateNode===null)throw Error(le(162));r=e.memoizedProps,i=e.stateNode;try{i.nodeValue=r}catch(y){bt(e,e.return,y)}}break;case 3:if(wf=null,a=Bi,Bi=Jf(n.containerInfo),Bn(n,e),Bi=a,kn(e),r&4&&i!==null&&i.memoizedState.isDehydrated)try{vs(n.containerInfo)}catch(y){bt(e,e.return,y)}om&&(om=!1,wM(e));break;case 4:r=Bi,Bi=Jf(e.stateNode.containerInfo),Bn(n,e),kn(e),Bi=r;break;case 12:Bn(n,e),kn(e);break;case 31:Bn(n,e),kn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,lf(e,r)));break;case 13:Bn(n,e),kn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(md=ti()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,lf(e,r)));break;case 22:a=e.memoizedState!==null;var c=i!==null&&i.memoizedState!==null,u=yr,d=Qt;if(yr=u||a,Qt=d||c,Bn(n,e),Qt=d,yr=u,kn(e),r&8192)e:for(n=e.stateNode,n._visibility=a?n._visibility&-2:n._visibility|1,a&&(i===null||c||yr||Qt||$a(e)),i=null,n=e;;){if(n.tag===5||n.tag===26){if(i===null){c=i=n;try{if(o=c.stateNode,a)s=o.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{l=c.stateNode;var p=c.memoizedProps.style,g=p!=null&&p.hasOwnProperty("display")?p.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(y){bt(c,c.return,y)}}}else if(n.tag===6){if(i===null){c=n;try{c.stateNode.nodeValue=a?"":c.memoizedProps}catch(y){bt(c,c.return,y)}}}else if(n.tag===18){if(i===null){c=n;try{var h=c.stateNode;a?pS(h,!0):pS(c.stateNode,!1)}catch(y){bt(c,c.return,y)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;i===n&&(i=null),n=n.return}i===n&&(i=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(i=r.retryQueue,i!==null&&(r.retryQueue=null,lf(e,i))));break;case 19:Bn(n,e),kn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,lf(e,r)));break;case 30:break;case 21:break;default:Bn(n,e),kn(e)}}function kn(e){var n=e.flags;if(n&2){try{for(var i,r=e.return;r!==null;){if(vM(r)){i=r;break}r=r.return}if(i==null)throw Error(le(160));switch(i.tag){case 27:var a=i.stateNode,o=am(e);qf(e,o,a);break;case 5:var s=i.stateNode;i.flags&32&&(us(s,""),i.flags&=-33);var l=am(e);qf(e,l,s);break;case 3:case 4:var c=i.stateNode.containerInfo,u=am(e);Wm(e,u,c);break;default:throw Error(le(161))}}catch(d){bt(e,e.return,d)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function wM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;wM(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function _r(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)yM(e,n.alternate,n),n=n.sibling}function $a(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Ma(4,n,n.return),$a(n);break;case 1:Ji(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&gM(n,n.return,i),$a(n);break;case 27:Hl(n.stateNode);case 26:case 5:Ji(n,n.return),$a(n);break;case 22:n.memoizedState===null&&$a(n);break;case 30:$a(n);break;default:$a(n)}e=e.sibling}}function vr(e,n,i){for(i=i&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,a=e,o=n,s=o.flags;switch(o.tag){case 0:case 11:case 15:vr(a,o,i),fc(4,o);break;case 1:if(vr(a,o,i),r=o,a=r.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(u){bt(r,r.return,u)}if(r=o,a=r.updateQueue,a!==null){var l=r.stateNode;try{var c=a.shared.hiddenCallbacks;if(c!==null)for(a.shared.hiddenCallbacks=null,a=0;a<c.length;a++)EE(c[a],l)}catch(u){bt(r,r.return,u)}}i&&s&64&&mM(o),Fl(o,o.return);break;case 27:bM(o);case 26:case 5:vr(a,o,i),i&&r===null&&s&4&&_M(o),Fl(o,o.return);break;case 12:vr(a,o,i);break;case 31:vr(a,o,i),i&&s&4&&EM(a,o);break;case 13:vr(a,o,i),i&&s&4&&MM(a,o);break;case 22:o.memoizedState===null&&vr(a,o,i),Fl(o,o.return);break;case 30:break;default:vr(a,o,i)}n=n.sibling}}function Xg(e,n){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&cc(i))}function Wg(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&cc(e))}function Fi(e,n,i,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)AM(e,n,i,r),n=n.sibling}function AM(e,n,i,r){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Fi(e,n,i,r),a&2048&&fc(9,n);break;case 1:Fi(e,n,i,r);break;case 3:Fi(e,n,i,r),a&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&cc(e)));break;case 12:if(a&2048){Fi(e,n,i,r),e=n.stateNode;try{var o=n.memoizedProps,s=o.id,l=o.onPostCommit;typeof l=="function"&&l(s,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(c){bt(n,n.return,c)}}else Fi(e,n,i,r);break;case 31:Fi(e,n,i,r);break;case 13:Fi(e,n,i,r);break;case 23:break;case 22:o=n.stateNode,s=n.alternate,n.memoizedState!==null?o._visibility&2?Fi(e,n,i,r):Bl(e,n):o._visibility&2?Fi(e,n,i,r):(o._visibility|=2,Go(e,n,i,r,(n.subtreeFlags&10256)!==0||!1)),a&2048&&Xg(s,n);break;case 24:Fi(e,n,i,r),a&2048&&Wg(n.alternate,n);break;default:Fi(e,n,i,r)}}function Go(e,n,i,r,a){for(a=a&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var o=e,s=n,l=i,c=r,u=s.flags;switch(s.tag){case 0:case 11:case 15:Go(o,s,l,c,a),fc(8,s);break;case 23:break;case 22:var d=s.stateNode;s.memoizedState!==null?d._visibility&2?Go(o,s,l,c,a):Bl(o,s):(d._visibility|=2,Go(o,s,l,c,a)),a&&u&2048&&Xg(s.alternate,s);break;case 24:Go(o,s,l,c,a),a&&u&2048&&Wg(s.alternate,s);break;default:Go(o,s,l,c,a)}n=n.sibling}}function Bl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=e,r=n,a=r.flags;switch(r.tag){case 22:Bl(i,r),a&2048&&Xg(r.alternate,r);break;case 24:Bl(i,r),a&2048&&Wg(r.alternate,r);break;default:Bl(i,r)}n=n.sibling}}var Rl=8192;function ko(e,n,i){if(e.subtreeFlags&Rl)for(e=e.child;e!==null;)CM(e,n,i),e=e.sibling}function CM(e,n,i){switch(e.tag){case 26:ko(e,n,i),e.flags&Rl&&e.memoizedState!==null&&w6(i,Bi,e.memoizedState,e.memoizedProps);break;case 5:ko(e,n,i);break;case 3:case 4:var r=Bi;Bi=Jf(e.stateNode.containerInfo),ko(e,n,i),Bi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Rl,Rl=16777216,ko(e,n,i),Rl=r):ko(e,n,i));break;default:ko(e,n,i)}}function RM(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Sl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];fn=r,OM(r,e)}RM(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)DM(e),e=e.sibling}function DM(e){switch(e.tag){case 0:case 11:case 15:Sl(e),e.flags&2048&&Ma(9,e,e.return);break;case 3:Sl(e);break;case 12:Sl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Mf(e)):Sl(e);break;default:Sl(e)}}function Mf(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];fn=r,OM(r,e)}RM(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ma(8,n,n.return),Mf(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,Mf(n));break;default:Mf(n)}e=e.sibling}}function OM(e,n){for(;fn!==null;){var i=fn;switch(i.tag){case 0:case 11:case 15:Ma(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:cc(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,fn=r;else e:for(i=e;fn!==null;){r=fn;var a=r.sibling,o=r.return;if(xM(r),r===i){fn=null;break e}if(a!==null){a.return=o,fn=a;break e}fn=o}}}var V8={getCacheForType:function(e){var n=bn($t),i=n.data.get(e);return i===void 0&&(i=e(),n.data.set(e,i)),i},cacheSignal:function(){return bn($t).controller.signal}},j8=typeof WeakMap=="function"?WeakMap:Map,ft=0,Mt=null,tt=null,rt=0,vt=0,Qn=null,ua=!1,Es=!1,Yg=!1,Or=0,qt=0,Ta=0,io=0,Zg=0,ei=0,ps=0,kl=null,Hn=null,Ym=!1,md=0,PM=0,Xf=1/0,Wf=null,_a=null,an=0,va=null,ms=null,wr=0,Zm=0,Km=null,LM=null,Gl=0,Qm=null;function ri(){return(ft&2)!==0&&rt!==0?rt&-rt:He.T!==null?Qg():HS()}function NM(){if(ei===0)if((rt&536870912)===0||at){var e=Qu;Qu<<=1,(Qu&3932160)===0&&(Qu=262144),ei=e}else ei=536870912;return e=oi.current,e!==null&&(e.flags|=32),ei}function Vn(e,n,i){(e===Mt&&(vt===2||vt===9)||e.cancelPendingCommit!==null)&&(gs(e,0),fa(e,rt,ei,!1)),oc(e,i),((ft&2)===0||e!==Mt)&&(e===Mt&&((ft&2)===0&&(io|=i),qt===4&&fa(e,rt,ei,!1)),nr(e))}function UM(e,n,i){if((ft&6)!==0)throw Error(le(327));var r=!i&&(n&127)===0&&(n&e.expiredLanes)===0||ac(e,n),a=r?W8(e,n):sm(e,n,!0),o=r;do{if(a===0){Es&&!r&&fa(e,n,0,!1);break}else{if(i=e.current.alternate,o&&!q8(i)){a=sm(e,n,!1),o=!1;continue}if(a===2){if(o=n,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){n=s;e:{var l=e;a=kl;var c=l.current.memoizedState.isDehydrated;if(c&&(gs(l,s).flags|=256),s=sm(l,s,!1),s!==2){if(Yg&&!c){l.errorRecoveryDisabledLanes|=o,io|=o,a=4;break e}o=Hn,Hn=a,o!==null&&(Hn===null?Hn=o:Hn.push.apply(Hn,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){gs(e,0),fa(e,n,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(le(345));case 4:if((n&4194048)!==n)break;case 6:fa(r,n,ei,!ua);break e;case 2:Hn=null;break;case 3:case 5:break;default:throw Error(le(329))}if((n&62914560)===n&&(a=md+300-ti(),10<a)){if(fa(r,n,ei,!ua),rd(r,0,!0)!==0)break e;wr=n,r.timeoutHandle=t2(Jx.bind(null,r,i,Hn,Wf,Ym,n,ei,io,ps,ua,o,"Throttled",-0,0),a);break e}Jx(r,i,Hn,Wf,Ym,n,ei,io,ps,ua,o,null,-0,0)}}break}while(!0);nr(e)}function Jx(e,n,i,r,a,o,s,l,c,u,d,p,g,h){if(e.timeoutHandle=-1,p=n.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sr},CM(n,o,p);var y=(o&62914560)===o?md-ti():(o&4194048)===o?PM-ti():0;if(y=A6(p,y),y!==null){wr=o,e.cancelPendingCommit=y(tS.bind(null,e,n,o,i,r,a,s,l,c,d,p,null,g,h)),fa(e,o,s,!u);return}}tS(e,n,o,i,r,a,s,l,c)}function q8(e){for(var n=e;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var a=i[r],o=a.getSnapshot;a=a.value;try{if(!ai(o(),a))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fa(e,n,i,r){n&=~Zg,n&=~io,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var a=n;0<a;){var o=31-ii(a),s=1<<o;r[o]=-1,a&=~s}i!==0&&BS(e,i,n)}function gd(){return(ft&6)===0?(dc(0,!1),!1):!0}function Kg(){if(tt!==null){if(vt===0)var e=tt.return;else e=tt,Er=po=null,Ug(e),as=null,Zl=0,e=tt;for(;e!==null;)pM(e.alternate,e),e=e.return;tt=null}}function gs(e,n){var i=e.timeoutHandle;i!==-1&&(e.timeoutHandle=-1,c6(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),wr=0,Kg(),Mt=e,tt=i=Mr(e.current,null),rt=n,vt=0,Qn=null,ua=!1,Es=ac(e,n),Yg=!1,ps=ei=Zg=io=Ta=qt=0,Hn=kl=null,Ym=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var a=31-ii(r),o=1<<a;n|=e[a],r&=~o}return Or=n,ld(),i}function IM(e,n){Ke=null,He.H=Ql,n===Ss||n===ud?(n=Ox(),vt=3):n===Cg?(n=Ox(),vt=4):vt=n===jg?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Qn=n,tt===null&&(qt=1,Vf(e,Si(n,e.current)))}function zM(){var e=oi.current;return e===null?!0:(rt&4194048)===rt?Mi===null:(rt&62914560)===rt||(rt&536870912)!==0?e===Mi:!1}function FM(){var e=He.H;return He.H=Ql,e===null?Ql:e}function BM(){var e=He.A;return He.A=V8,e}function Yf(){qt=4,ua||(rt&4194048)!==rt&&oi.current!==null||(Es=!0),(Ta&134217727)===0&&(io&134217727)===0||Mt===null||fa(Mt,rt,ei,!1)}function sm(e,n,i){var r=ft;ft|=2;var a=FM(),o=BM();(Mt!==e||rt!==n)&&(Wf=null,gs(e,n)),n=!1;var s=qt;e:do try{if(vt!==0&&tt!==null){var l=tt,c=Qn;switch(vt){case 8:Kg(),s=6;break e;case 3:case 2:case 9:case 6:oi.current===null&&(n=!0);var u=vt;if(vt=0,Qn=null,es(e,l,c,u),i&&Es){s=0;break e}break;default:u=vt,vt=0,Qn=null,es(e,l,c,u)}}X8(),s=qt;break}catch(d){IM(e,d)}while(!0);return n&&e.shellSuspendCounter++,Er=po=null,ft=r,He.H=a,He.A=o,tt===null&&(Mt=null,rt=0,ld()),s}function X8(){for(;tt!==null;)kM(tt)}function W8(e,n){var i=ft;ft|=2;var r=FM(),a=BM();Mt!==e||rt!==n?(Wf=null,Xf=ti()+500,gs(e,n)):Es=ac(e,n);e:do try{if(vt!==0&&tt!==null){n=tt;var o=Qn;t:switch(vt){case 1:vt=0,Qn=null,es(e,n,o,1);break;case 2:case 9:if(Dx(o)){vt=0,Qn=null,eS(n);break}n=function(){vt!==2&&vt!==9||Mt!==e||(vt=7),nr(e)},o.then(n,n);break e;case 3:vt=7;break e;case 4:vt=5;break e;case 7:Dx(o)?(vt=0,Qn=null,eS(n)):(vt=0,Qn=null,es(e,n,o,7));break;case 5:var s=null;switch(tt.tag){case 26:s=tt.memoizedState;case 5:case 27:var l=tt;if(s?o2(s):l.stateNode.complete){vt=0,Qn=null;var c=l.sibling;if(c!==null)tt=c;else{var u=l.return;u!==null?(tt=u,_d(u)):tt=null}break t}}vt=0,Qn=null,es(e,n,o,5);break;case 6:vt=0,Qn=null,es(e,n,o,6);break;case 8:Kg(),qt=6;break e;default:throw Error(le(462))}}Y8();break}catch(d){IM(e,d)}while(!0);return Er=po=null,He.H=r,He.A=a,ft=i,tt!==null?0:(Mt=null,rt=0,ld(),qt)}function Y8(){for(;tt!==null&&!_4();)kM(tt)}function kM(e){var n=hM(e.alternate,e,Or);e.memoizedProps=e.pendingProps,n===null?_d(e):tt=n}function eS(e){var n=e,i=n.alternate;switch(n.tag){case 15:case 0:n=Wx(i,n,n.pendingProps,n.type,void 0,rt);break;case 11:n=Wx(i,n,n.pendingProps,n.type.render,n.ref,rt);break;case 5:Ug(n);default:pM(i,n),n=tt=pE(n,Or),n=hM(i,n,Or)}e.memoizedProps=e.pendingProps,n===null?_d(e):tt=n}function es(e,n,i,r){Er=po=null,Ug(n),as=null,Zl=0;var a=n.return;try{if(I8(e,a,n,i,rt)){qt=1,Vf(e,Si(i,e.current)),tt=null;return}}catch(o){if(a!==null)throw tt=a,o;qt=1,Vf(e,Si(i,e.current)),tt=null;return}n.flags&32768?(at||r===1?e=!0:Es||(rt&536870912)!==0?e=!1:(ua=e=!0,(r===2||r===9||r===3||r===6)&&(r=oi.current,r!==null&&r.tag===13&&(r.flags|=16384))),GM(n,e)):_d(n)}function _d(e){var n=e;do{if((n.flags&32768)!==0){GM(n,ua);return}e=n.return;var i=B8(n.alternate,n,Or);if(i!==null){tt=i;return}if(n=n.sibling,n!==null){tt=n;return}tt=n=e}while(n!==null);qt===0&&(qt=5)}function GM(e,n){do{var i=k8(e.alternate,e);if(i!==null){i.flags&=32767,tt=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(e=e.sibling,e!==null)){tt=e;return}tt=e=i}while(e!==null);qt=6,tt=null}function tS(e,n,i,r,a,o,s,l,c){e.cancelPendingCommit=null;do vd();while(an!==0);if((ft&6)!==0)throw Error(le(327));if(n!==null){if(n===e.current)throw Error(le(177));if(o=n.lanes|n.childLanes,o|=xg,A4(e,i,o,s,l,c),e===Mt&&(tt=Mt=null,rt=0),ms=n,va=e,wr=i,Zm=o,Km=a,LM=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,$8(Pf,function(){return XM(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=He.T,He.T=null,a=dt.p,dt.p=2,s=ft,ft|=4;try{G8(e,n,i)}finally{ft=s,dt.p=a,He.T=r}}an=1,HM(),VM(),jM()}}function HM(){if(an===1){an=0;var e=va,n=ms,i=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||i){i=He.T,He.T=null;var r=dt.p;dt.p=2;var a=ft;ft|=4;try{TM(n,e);var o=tg,s=oE(e.containerInfo),l=o.focusedElem,c=o.selectionRange;if(s!==l&&l&&l.ownerDocument&&aE(l.ownerDocument.documentElement,l)){if(c!==null&&yg(l)){var u=c.start,d=c.end;if(d===void 0&&(d=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(d,l.value.length);else{var p=l.ownerDocument||document,g=p&&p.defaultView||window;if(g.getSelection){var h=g.getSelection(),y=l.textContent.length,M=Math.min(c.start,y),b=c.end===void 0?M:Math.min(c.end,y);!h.extend&&M>b&&(s=b,b=M,M=s);var m=Ex(l,M),_=Ex(l,b);if(m&&_&&(h.rangeCount!==1||h.anchorNode!==m.node||h.anchorOffset!==m.offset||h.focusNode!==_.node||h.focusOffset!==_.offset)){var S=p.createRange();S.setStart(m.node,m.offset),h.removeAllRanges(),M>b?(h.addRange(S),h.extend(_.node,_.offset)):(S.setEnd(_.node,_.offset),h.addRange(S))}}}}for(p=[],h=l;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var x=p[l];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}nd=!!eg,tg=eg=null}finally{ft=a,dt.p=r,He.T=i}}e.current=n,an=2}}function VM(){if(an===2){an=0;var e=va,n=ms,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=He.T,He.T=null;var r=dt.p;dt.p=2;var a=ft;ft|=4;try{yM(e,n.alternate,n)}finally{ft=a,dt.p=r,He.T=i}}an=3}}function jM(){if(an===4||an===3){an=0,v4();var e=va,n=ms,i=wr,r=LM;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?an=5:(an=0,ms=va=null,qM(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(_a=null),hg(i),n=n.stateNode,ni&&typeof ni.onCommitFiberRoot=="function")try{ni.onCommitFiberRoot(rc,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=He.T,a=dt.p,dt.p=2,He.T=null;try{for(var o=e.onRecoverableError,s=0;s<r.length;s++){var l=r[s];o(l.value,{componentStack:l.stack})}}finally{He.T=n,dt.p=a}}(wr&3)!==0&&vd(),nr(e),a=e.pendingLanes,(i&261930)!==0&&(a&42)!==0?e===Qm?Gl++:(Gl=0,Qm=e):Gl=0,dc(0,!1)}}function qM(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,cc(n)))}function vd(){return HM(),VM(),jM(),XM()}function XM(){if(an!==5)return!1;var e=va,n=Zm;Zm=0;var i=hg(wr),r=He.T,a=dt.p;try{dt.p=32>i?32:i,He.T=null,i=Km,Km=null;var o=va,s=wr;if(an=0,ms=va=null,wr=0,(ft&6)!==0)throw Error(le(331));var l=ft;if(ft|=4,DM(o.current),AM(o,o.current,s,i),ft=l,dc(0,!1),ni&&typeof ni.onPostCommitFiberRoot=="function")try{ni.onPostCommitFiberRoot(rc,o)}catch{}return!0}finally{dt.p=a,He.T=r,qM(e,n)}}function nS(e,n,i){n=Si(i,n),n=jm(e.stateNode,n,2),e=ga(e,n,2),e!==null&&(oc(e,2),nr(e))}function bt(e,n,i){if(e.tag===3)nS(e,e,i);else for(;n!==null;){if(n.tag===3){nS(n,e,i);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(_a===null||!_a.has(r))){e=Si(i,e),i=sM(2),r=ga(n,i,2),r!==null&&(lM(i,r,n,e),oc(r,2),nr(r));break}}n=n.return}}function lm(e,n,i){var r=e.pingCache;if(r===null){r=e.pingCache=new j8;var a=new Set;r.set(n,a)}else a=r.get(n),a===void 0&&(a=new Set,r.set(n,a));a.has(i)||(Yg=!0,a.add(i),e=Z8.bind(null,e,n,i),n.then(e,e))}function Z8(e,n,i){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Mt===e&&(rt&i)===i&&(qt===4||qt===3&&(rt&62914560)===rt&&300>ti()-md?(ft&2)===0&&gs(e,0):Zg|=i,ps===rt&&(ps=0)),nr(e)}function WM(e,n){n===0&&(n=FS()),e=ho(e,n),e!==null&&(oc(e,n),nr(e))}function K8(e){var n=e.memoizedState,i=0;n!==null&&(i=n.retryLane),WM(e,i)}function Q8(e,n){var i=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(i=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(le(314))}r!==null&&r.delete(n),WM(e,i)}function $8(e,n){return fg(e,n)}var Zf=null,Ho=null,$m=!1,Kf=!1,cm=!1,da=0;function nr(e){e!==Ho&&e.next===null&&(Ho===null?Zf=Ho=e:Ho=Ho.next=e),Kf=!0,$m||($m=!0,e6())}function dc(e,n){if(!cm&&Kf){cm=!0;do for(var i=!1,r=Zf;r!==null;){if(!n)if(e!==0){var a=r.pendingLanes;if(a===0)var o=0;else{var s=r.suspendedLanes,l=r.pingedLanes;o=(1<<31-ii(42|e)+1)-1,o&=a&~(s&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(i=!0,iS(r,o))}else o=rt,o=rd(r,r===Mt?o:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(o&3)===0||ac(r,o)||(i=!0,iS(r,o));r=r.next}while(i);cm=!1}}function J8(){YM()}function YM(){Kf=$m=!1;var e=0;da!==0&&l6()&&(e=da);for(var n=ti(),i=null,r=Zf;r!==null;){var a=r.next,o=ZM(r,n);o===0?(r.next=null,i===null?Zf=a:i.next=a,a===null&&(Ho=i)):(i=r,(e!==0||(o&3)!==0)&&(Kf=!0)),r=a}an!==0&&an!==5||dc(e,!1),da!==0&&(da=0)}function ZM(e,n){for(var i=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var s=31-ii(o),l=1<<s,c=a[s];c===-1?((l&i)===0||(l&r)!==0)&&(a[s]=w4(l,n)):c<=n&&(e.expiredLanes|=l),o&=~l}if(n=Mt,i=rt,i=rd(e,e===n?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,i===0||e===n&&(vt===2||vt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Fp(r),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||ac(e,i)){if(n=i&-i,n===e.callbackPriority)return n;switch(r!==null&&Fp(r),hg(i)){case 2:case 8:i=IS;break;case 32:i=Pf;break;case 268435456:i=zS;break;default:i=Pf}return r=KM.bind(null,e),i=fg(i,r),e.callbackPriority=n,e.callbackNode=i,n}return r!==null&&r!==null&&Fp(r),e.callbackPriority=2,e.callbackNode=null,2}function KM(e,n){if(an!==0&&an!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(vd()&&e.callbackNode!==i)return null;var r=rt;return r=rd(e,e===Mt?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(UM(e,r,n),ZM(e,ti()),e.callbackNode!=null&&e.callbackNode===i?KM.bind(null,e):null)}function iS(e,n){if(vd())return null;UM(e,n,!0)}function e6(){u6(function(){(ft&6)!==0?fg(US,J8):YM()})}function Qg(){if(da===0){var e=fs;e===0&&(e=Ku,Ku<<=1,(Ku&261888)===0&&(Ku=256)),da=e}return da}function rS(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:mf(""+e)}function aS(e,n){var i=n.ownerDocument.createElement("input");return i.name=n.name,i.value=n.value,e.id&&i.setAttribute("form",e.id),n.parentNode.insertBefore(i,n),e=new FormData(e),i.parentNode.removeChild(i),e}function t6(e,n,i,r,a){if(n==="submit"&&i&&i.stateNode===a){var o=rS((a[jn]||null).action),s=r.submitter;s&&(n=(n=s[jn]||null)?rS(n.formAction):s.getAttribute("formAction"),n!==null&&(o=n,s=null));var l=new ad("action","action",null,r,a);e.push({event:l,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(da!==0){var c=s?aS(a,s):new FormData(a);Hm(i,{pending:!0,data:c,method:a.method,action:o},null,c)}}else typeof o=="function"&&(l.preventDefault(),c=s?aS(a,s):new FormData(a),Hm(i,{pending:!0,data:c,method:a.method,action:o},o,c))},currentTarget:a}]})}}for(cf=0;cf<Dm.length;cf++)uf=Dm[cf],oS=uf.toLowerCase(),sS=uf[0].toUpperCase()+uf.slice(1),ki(oS,"on"+sS);var uf,oS,sS,cf;ki(lE,"onAnimationEnd");ki(cE,"onAnimationIteration");ki(uE,"onAnimationStart");ki("dblclick","onDoubleClick");ki("focusin","onFocus");ki("focusout","onBlur");ki(b8,"onTransitionRun");ki(y8,"onTransitionStart");ki(x8,"onTransitionCancel");ki(fE,"onTransitionEnd");cs("onMouseEnter",["mouseout","mouseover"]);cs("onMouseLeave",["mouseout","mouseover"]);cs("onPointerEnter",["pointerout","pointerover"]);cs("onPointerLeave",["pointerout","pointerover"]);co("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));co("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));co("onBeforeInput",["compositionend","keypress","textInput","paste"]);co("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));co("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));co("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),n6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($l));function QM(e,n){n=(n&4)!==0;for(var i=0;i<e.length;i++){var r=e[i],a=r.event;r=r.listeners;e:{var o=void 0;if(n)for(var s=r.length-1;0<=s;s--){var l=r[s],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=u;try{o(a)}catch(d){Nf(d)}a.currentTarget=null,o=c}else for(s=0;s<r.length;s++){if(l=r[s],c=l.instance,u=l.currentTarget,l=l.listener,c!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=u;try{o(a)}catch(d){Nf(d)}a.currentTarget=null,o=c}}}}function et(e,n){var i=n[Sm];i===void 0&&(i=n[Sm]=new Set);var r=e+"__bubble";i.has(r)||($M(n,e,2,!1),i.add(r))}function um(e,n,i){var r=0;n&&(r|=4),$M(i,e,r,n)}var ff="_reactListening"+Math.random().toString(36).slice(2);function $g(e){if(!e[ff]){e[ff]=!0,VS.forEach(function(i){i!=="selectionchange"&&(n6.has(i)||um(i,!1,e),um(i,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ff]||(n[ff]=!0,um("selectionchange",!1,n))}}function $M(e,n,i,r){switch(f2(n)){case 2:var a=D6;break;case 8:a=O6;break;default:a=n0}i=a.bind(null,n,i,e),a=void 0,!Am||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(n,i,{capture:!0,passive:a}):e.addEventListener(n,i,!0):a!==void 0?e.addEventListener(n,i,{passive:a}):e.addEventListener(n,i,!1)}function fm(e,n,i,r,a){var o=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var l=r.stateNode.containerInfo;if(l===a)break;if(s===4)for(s=r.return;s!==null;){var c=s.tag;if((c===3||c===4)&&s.stateNode.containerInfo===a)return;s=s.return}for(;l!==null;){if(s=qo(l),s===null)return;if(c=s.tag,c===5||c===6||c===26||c===27){r=o=s;continue e}l=l.parentNode}}r=r.return}QS(function(){var u=o,d=gg(i),p=[];e:{var g=dE.get(e);if(g!==void 0){var h=ad,y=e;switch(e){case"keypress":if(_f(i)===0)break e;case"keydown":case"keyup":h=Q4;break;case"focusin":y="focus",h=Vp;break;case"focusout":y="blur",h=Vp;break;case"beforeblur":case"afterblur":h=Vp;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=px;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=B4;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=e8;break;case lE:case cE:case uE:h=H4;break;case fE:h=n8;break;case"scroll":case"scrollend":h=z4;break;case"wheel":h=r8;break;case"copy":case"cut":case"paste":h=j4;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=gx;break;case"toggle":case"beforetoggle":h=o8}var M=(n&4)!==0,b=!M&&(e==="scroll"||e==="scrollend"),m=M?g!==null?g+"Capture":null:g;M=[];for(var _=u,S;_!==null;){var x=_;if(S=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||S===null||m===null||(x=jl(_,m),x!=null&&M.push(Jl(_,x,S))),b)break;_=_.return}0<M.length&&(g=new h(g,y,null,i,d),p.push({event:g,listeners:M}))}}if((n&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&i!==wm&&(y=i.relatedTarget||i.fromElement)&&(qo(y)||y[bs]))break e;if((h||g)&&(g=d.window===d?d:(g=d.ownerDocument)?g.defaultView||g.parentWindow:window,h?(y=i.relatedTarget||i.toElement,h=u,y=y?qo(y):null,y!==null&&(b=ic(y),M=y.tag,y!==b||M!==5&&M!==27&&M!==6)&&(y=null)):(h=null,y=u),h!==y)){if(M=px,x="onMouseLeave",m="onMouseEnter",_="mouse",(e==="pointerout"||e==="pointerover")&&(M=gx,x="onPointerLeave",m="onPointerEnter",_="pointer"),b=h==null?g:Al(h),S=y==null?g:Al(y),g=new M(x,_+"leave",h,i,d),g.target=b,g.relatedTarget=S,x=null,qo(d)===u&&(M=new M(m,_+"enter",y,i,d),M.target=S,M.relatedTarget=b,x=M),b=x,h&&y)t:{for(M=i6,m=h,_=y,S=0,x=m;x;x=M(x))S++;x=0;for(var E=_;E;E=M(E))x++;for(;0<S-x;)m=M(m),S--;for(;0<x-S;)_=M(_),x--;for(;S--;){if(m===_||_!==null&&m===_.alternate){M=m;break t}m=M(m),_=M(_)}M=null}else M=null;h!==null&&lS(p,g,h,M,!1),y!==null&&b!==null&&lS(p,b,y,M,!0)}}e:{if(g=u?Al(u):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var A=yx;else if(bx(g))if(iE)A=g8;else{A=p8;var v=h8}else h=g.nodeName,!h||h.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?u&&mg(u.elementType)&&(A=yx):A=m8;if(A&&(A=A(e,u))){nE(p,A,i,d);break e}v&&v(e,g,u),e==="focusout"&&u&&g.type==="number"&&u.memoizedProps.value!=null&&Tm(g,"number",g.value)}switch(v=u?Al(u):window,e){case"focusin":(bx(v)||v.contentEditable==="true")&&(Yo=v,Cm=u,Pl=null);break;case"focusout":Pl=Cm=Yo=null;break;case"mousedown":Rm=!0;break;case"contextmenu":case"mouseup":case"dragend":Rm=!1,Mx(p,i,d);break;case"selectionchange":if(v8)break;case"keydown":case"keyup":Mx(p,i,d)}var T;if(bg)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Wo?eE(e,i)&&(I="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(I="onCompositionStart");I&&(JS&&i.locale!=="ko"&&(Wo||I!=="onCompositionStart"?I==="onCompositionEnd"&&Wo&&(T=$S()):(ca=d,_g="value"in ca?ca.value:ca.textContent,Wo=!0)),v=Qf(u,I),0<v.length&&(I=new mx(I,e,null,i,d),p.push({event:I,listeners:v}),T?I.data=T:(T=tE(i),T!==null&&(I.data=T)))),(T=l8?c8(e,i):u8(e,i))&&(I=Qf(u,"onBeforeInput"),0<I.length&&(v=new mx("onBeforeInput","beforeinput",null,i,d),p.push({event:v,listeners:I}),v.data=T)),t6(p,e,u,i,d)}QM(p,n)})}function Jl(e,n,i){return{instance:e,listener:n,currentTarget:i}}function Qf(e,n){for(var i=n+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||o===null||(a=jl(e,i),a!=null&&r.unshift(Jl(e,a,o)),a=jl(e,n),a!=null&&r.push(Jl(e,a,o))),e.tag===3)return r;e=e.return}return[]}function i6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function lS(e,n,i,r,a){for(var o=n._reactName,s=[];i!==null&&i!==r;){var l=i,c=l.alternate,u=l.stateNode;if(l=l.tag,c!==null&&c===r)break;l!==5&&l!==26&&l!==27||u===null||(c=u,a?(u=jl(i,o),u!=null&&s.unshift(Jl(i,u,c))):a||(u=jl(i,o),u!=null&&s.push(Jl(i,u,c)))),i=i.return}s.length!==0&&e.push({event:n,listeners:s})}var r6=/\r\n?/g,a6=/\u0000|\uFFFD/g;function cS(e){return(typeof e=="string"?e:""+e).replace(r6,`
`).replace(a6,"")}function JM(e,n){return n=cS(n),cS(e)===n}function yt(e,n,i,r,a,o){switch(i){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||us(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&us(e,""+r);break;case"className":Ju(e,"class",r);break;case"tabIndex":Ju(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ju(e,i,r);break;case"style":KS(e,r,o);break;case"data":if(n!=="object"){Ju(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||i!=="href")){e.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(i);break}r=mf(""+r),e.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(i==="formAction"?(n!=="input"&&yt(e,n,"name",a.name,a,null),yt(e,n,"formEncType",a.formEncType,a,null),yt(e,n,"formMethod",a.formMethod,a,null),yt(e,n,"formTarget",a.formTarget,a,null)):(yt(e,n,"encType",a.encType,a,null),yt(e,n,"method",a.method,a,null),yt(e,n,"target",a.target,a,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(i);break}r=mf(""+r),e.setAttribute(i,r);break;case"onClick":r!=null&&(e.onclick=Sr);break;case"onScroll":r!=null&&et("scroll",e);break;case"onScrollEnd":r!=null&&et("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(le(61));if(i=r.__html,i!=null){if(a.children!=null)throw Error(le(60));e.innerHTML=i}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}i=mf(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,""+r):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":r===!0?e.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,r):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(i,r):e.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(i):e.setAttribute(i,r);break;case"popover":et("beforetoggle",e),et("toggle",e),pf(e,"popover",r);break;case"xlinkActuate":pr(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":pr(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":pr(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":pr(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":pr(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":pr(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":pr(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":pr(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":pr(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":pf(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(i=U4.get(i)||i,pf(e,i,r))}}function Jm(e,n,i,r,a,o){switch(i){case"style":KS(e,r,o);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(le(61));if(i=r.__html,i!=null){if(a.children!=null)throw Error(le(60));e.innerHTML=i}}break;case"children":typeof r=="string"?us(e,r):(typeof r=="number"||typeof r=="bigint")&&us(e,""+r);break;case"onScroll":r!=null&&et("scroll",e);break;case"onScrollEnd":r!=null&&et("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Sr);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!jS.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(a=i.endsWith("Capture"),n=i.slice(2,a?i.length-7:void 0),o=e[jn]||null,o=o!=null?o[i]:null,typeof o=="function"&&e.removeEventListener(n,o,a),typeof r=="function")){typeof o!="function"&&o!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(n,r,a);break e}i in e?e[i]=r:r===!0?e.setAttribute(i,""):pf(e,i,r)}}}function yn(e,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":et("error",e),et("load",e);var r=!1,a=!1,o;for(o in i)if(i.hasOwnProperty(o)){var s=i[o];if(s!=null)switch(o){case"src":r=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(le(137,n));default:yt(e,n,o,s,i,null)}}a&&yt(e,n,"srcSet",i.srcSet,i,null),r&&yt(e,n,"src",i.src,i,null);return;case"input":et("invalid",e);var l=o=s=a=null,c=null,u=null;for(r in i)if(i.hasOwnProperty(r)){var d=i[r];if(d!=null)switch(r){case"name":a=d;break;case"type":s=d;break;case"checked":c=d;break;case"defaultChecked":u=d;break;case"value":o=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(le(137,n));break;default:yt(e,n,r,d,i,null)}}WS(e,o,l,c,u,s,a,!1);return;case"select":et("invalid",e),r=s=o=null;for(a in i)if(i.hasOwnProperty(a)&&(l=i[a],l!=null))switch(a){case"value":o=l;break;case"defaultValue":s=l;break;case"multiple":r=l;default:yt(e,n,a,l,i,null)}n=o,i=s,e.multiple=!!r,n!=null?ns(e,!!r,n,!1):i!=null&&ns(e,!!r,i,!0);return;case"textarea":et("invalid",e),o=a=r=null;for(s in i)if(i.hasOwnProperty(s)&&(l=i[s],l!=null))switch(s){case"value":r=l;break;case"defaultValue":a=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(le(91));break;default:yt(e,n,s,l,i,null)}ZS(e,r,a,o);return;case"option":for(c in i)i.hasOwnProperty(c)&&(r=i[c],r!=null)&&(c==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":yt(e,n,c,r,i,null));return;case"dialog":et("beforetoggle",e),et("toggle",e),et("cancel",e),et("close",e);break;case"iframe":case"object":et("load",e);break;case"video":case"audio":for(r=0;r<$l.length;r++)et($l[r],e);break;case"image":et("error",e),et("load",e);break;case"details":et("toggle",e);break;case"embed":case"source":case"link":et("error",e),et("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in i)if(i.hasOwnProperty(u)&&(r=i[u],r!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(le(137,n));default:yt(e,n,u,r,i,null)}return;default:if(mg(n)){for(d in i)i.hasOwnProperty(d)&&(r=i[d],r!==void 0&&Jm(e,n,d,r,i,void 0));return}}for(l in i)i.hasOwnProperty(l)&&(r=i[l],r!=null&&yt(e,n,l,r,i,null))}function o6(e,n,i,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,o=null,s=null,l=null,c=null,u=null,d=null;for(h in i){var p=i[h];if(i.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":c=p;default:r.hasOwnProperty(h)||yt(e,n,h,null,r,p)}}for(var g in r){var h=r[g];if(p=i[g],r.hasOwnProperty(g)&&(h!=null||p!=null))switch(g){case"type":o=h;break;case"name":a=h;break;case"checked":u=h;break;case"defaultChecked":d=h;break;case"value":s=h;break;case"defaultValue":l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(le(137,n));break;default:h!==p&&yt(e,n,g,h,r,p)}}Mm(e,s,l,c,u,d,o,a);return;case"select":h=s=l=g=null;for(o in i)if(c=i[o],i.hasOwnProperty(o)&&c!=null)switch(o){case"value":break;case"multiple":h=c;default:r.hasOwnProperty(o)||yt(e,n,o,null,r,c)}for(a in r)if(o=r[a],c=i[a],r.hasOwnProperty(a)&&(o!=null||c!=null))switch(a){case"value":g=o;break;case"defaultValue":l=o;break;case"multiple":s=o;default:o!==c&&yt(e,n,a,o,r,c)}n=l,i=s,r=h,g!=null?ns(e,!!i,g,!1):!!r!=!!i&&(n!=null?ns(e,!!i,n,!0):ns(e,!!i,i?[]:"",!1));return;case"textarea":h=g=null;for(l in i)if(a=i[l],i.hasOwnProperty(l)&&a!=null&&!r.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:yt(e,n,l,null,r,a)}for(s in r)if(a=r[s],o=i[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case"value":g=a;break;case"defaultValue":h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(le(91));break;default:a!==o&&yt(e,n,s,a,r,o)}YS(e,g,h);return;case"option":for(var y in i)g=i[y],i.hasOwnProperty(y)&&g!=null&&!r.hasOwnProperty(y)&&(y==="selected"?e.selected=!1:yt(e,n,y,null,r,g));for(c in r)g=r[c],h=i[c],r.hasOwnProperty(c)&&g!==h&&(g!=null||h!=null)&&(c==="selected"?e.selected=g&&typeof g!="function"&&typeof g!="symbol":yt(e,n,c,g,r,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in i)g=i[M],i.hasOwnProperty(M)&&g!=null&&!r.hasOwnProperty(M)&&yt(e,n,M,null,r,g);for(u in r)if(g=r[u],h=i[u],r.hasOwnProperty(u)&&g!==h&&(g!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(le(137,n));break;default:yt(e,n,u,g,r,h)}return;default:if(mg(n)){for(var b in i)g=i[b],i.hasOwnProperty(b)&&g!==void 0&&!r.hasOwnProperty(b)&&Jm(e,n,b,void 0,r,g);for(d in r)g=r[d],h=i[d],!r.hasOwnProperty(d)||g===h||g===void 0&&h===void 0||Jm(e,n,d,g,r,h);return}}for(var m in i)g=i[m],i.hasOwnProperty(m)&&g!=null&&!r.hasOwnProperty(m)&&yt(e,n,m,null,r,g);for(p in r)g=r[p],h=i[p],!r.hasOwnProperty(p)||g===h||g==null&&h==null||yt(e,n,p,g,r,h)}function uS(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function s6(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var a=i[r],o=a.transferSize,s=a.initiatorType,l=a.duration;if(o&&l&&uS(s)){for(s=0,l=a.responseEnd,r+=1;r<i.length;r++){var c=i[r],u=c.startTime;if(u>l)break;var d=c.transferSize,p=c.initiatorType;d&&uS(p)&&(c=c.responseEnd,s+=d*(c<l?1:(l-u)/(c-u)))}if(--r,n+=8*(o+s)/(a.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var eg=null,tg=null;function $f(e){return e.nodeType===9?e:e.ownerDocument}function fS(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function e2(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function ng(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var dm=null;function l6(){var e=window.event;return e&&e.type==="popstate"?e===dm?!1:(dm=e,!0):(dm=null,!1)}var t2=typeof setTimeout=="function"?setTimeout:void 0,c6=typeof clearTimeout=="function"?clearTimeout:void 0,dS=typeof Promise=="function"?Promise:void 0,u6=typeof queueMicrotask=="function"?queueMicrotask:typeof dS<"u"?function(e){return dS.resolve(null).then(e).catch(f6)}:t2;function f6(e){setTimeout(function(){throw e})}function Aa(e){return e==="head"}function hS(e,n){var i=n,r=0;do{var a=i.nextSibling;if(e.removeChild(i),a&&a.nodeType===8)if(i=a.data,i==="/$"||i==="/&"){if(r===0){e.removeChild(a),vs(n);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Hl(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,Hl(i);for(var o=i.firstChild;o;){var s=o.nextSibling,l=o.nodeName;o[sc]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||i.removeChild(o),o=s}}else i==="body"&&Hl(e.ownerDocument.body);i=a}while(i);vs(n)}function pS(e,n){var i=e;e=0;do{var r=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=r}while(i)}function ig(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":ig(i),pg(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function d6(e,n,i,r){for(;e.nodeType===1;){var a=i;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[sc])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var o=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Ti(e.nextSibling),e===null)break}return null}function h6(e,n,i){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Ti(e.nextSibling),e===null))return null;return e}function n2(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ti(e.nextSibling),e===null))return null;return e}function rg(e){return e.data==="$?"||e.data==="$~"}function ag(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function p6(e,n){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||i.readyState!=="loading")n();else{var r=function(){n(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ti(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var og=null;function mS(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(n===0)return Ti(e.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}e=e.nextSibling}return null}function gS(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return e;n--}else i!=="/$"&&i!=="/&"||n++}e=e.previousSibling}return null}function i2(e,n,i){switch(n=$f(i),e){case"html":if(e=n.documentElement,!e)throw Error(le(452));return e;case"head":if(e=n.head,!e)throw Error(le(453));return e;case"body":if(e=n.body,!e)throw Error(le(454));return e;default:throw Error(le(451))}}function Hl(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);pg(e)}var wi=new Map,_S=new Set;function Jf(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Pr=dt.d;dt.d={f:m6,r:g6,D:_6,C:v6,L:b6,m:y6,X:S6,S:x6,M:E6};function m6(){var e=Pr.f(),n=gd();return e||n}function g6(e){var n=ys(e);n!==null&&n.tag===5&&n.type==="form"?KE(n):Pr.r(e)}var Ms=typeof document>"u"?null:document;function r2(e,n,i){var r=Ms;if(r&&typeof n=="string"&&n){var a=xi(n);a='link[rel="'+e+'"][href="'+a+'"]',typeof i=="string"&&(a+='[crossorigin="'+i+'"]'),_S.has(a)||(_S.add(a),e={rel:e,crossOrigin:i,href:n},r.querySelector(a)===null&&(n=r.createElement("link"),yn(n,"link",e),dn(n),r.head.appendChild(n)))}}function _6(e){Pr.D(e),r2("dns-prefetch",e,null)}function v6(e,n){Pr.C(e,n),r2("preconnect",e,n)}function b6(e,n,i){Pr.L(e,n,i);var r=Ms;if(r&&e&&n){var a='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&i&&i.imageSrcSet?(a+='[imagesrcset="'+xi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(a+='[imagesizes="'+xi(i.imageSizes)+'"]')):a+='[href="'+xi(e)+'"]';var o=a;switch(n){case"style":o=_s(e);break;case"script":o=Ts(e)}wi.has(o)||(e=Nt({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:e,as:n},i),wi.set(o,e),r.querySelector(a)!==null||n==="style"&&r.querySelector(hc(o))||n==="script"&&r.querySelector(pc(o))||(n=r.createElement("link"),yn(n,"link",e),dn(n),r.head.appendChild(n)))}}function y6(e,n){Pr.m(e,n);var i=Ms;if(i&&e){var r=n&&typeof n.as=="string"?n.as:"script",a='link[rel="modulepreload"][as="'+xi(r)+'"][href="'+xi(e)+'"]',o=a;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Ts(e)}if(!wi.has(o)&&(e=Nt({rel:"modulepreload",href:e},n),wi.set(o,e),i.querySelector(a)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(pc(o)))return}r=i.createElement("link"),yn(r,"link",e),dn(r),i.head.appendChild(r)}}}function x6(e,n,i){Pr.S(e,n,i);var r=Ms;if(r&&e){var a=ts(r).hoistableStyles,o=_s(e);n=n||"default";var s=a.get(o);if(!s){var l={loading:0,preload:null};if(s=r.querySelector(hc(o)))l.loading=5;else{e=Nt({rel:"stylesheet",href:e,"data-precedence":n},i),(i=wi.get(o))&&Jg(e,i);var c=s=r.createElement("link");dn(c),yn(c,"link",e),c._p=new Promise(function(u,d){c.onload=u,c.onerror=d}),c.addEventListener("load",function(){l.loading|=1}),c.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Tf(s,n,r)}s={type:"stylesheet",instance:s,count:1,state:l},a.set(o,s)}}}function S6(e,n){Pr.X(e,n);var i=Ms;if(i&&e){var r=ts(i).hoistableScripts,a=Ts(e),o=r.get(a);o||(o=i.querySelector(pc(a)),o||(e=Nt({src:e,async:!0},n),(n=wi.get(a))&&e0(e,n),o=i.createElement("script"),dn(o),yn(o,"link",e),i.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function E6(e,n){Pr.M(e,n);var i=Ms;if(i&&e){var r=ts(i).hoistableScripts,a=Ts(e),o=r.get(a);o||(o=i.querySelector(pc(a)),o||(e=Nt({src:e,async:!0,type:"module"},n),(n=wi.get(a))&&e0(e,n),o=i.createElement("script"),dn(o),yn(o,"link",e),i.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function vS(e,n,i,r){var a=(a=ha.current)?Jf(a):null;if(!a)throw Error(le(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(n=_s(i.href),i=ts(a).hoistableStyles,r=i.get(n),r||(r={type:"style",instance:null,count:0,state:null},i.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=_s(i.href);var o=ts(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(hc(e)))&&!o._p&&(s.instance=o,s.state.loading=5),wi.has(e)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},wi.set(e,i),o||M6(a,e,i,s.state))),n&&r===null)throw Error(le(528,""));return s}if(n&&r!==null)throw Error(le(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Ts(i),i=ts(a).hoistableScripts,r=i.get(n),r||(r={type:"script",instance:null,count:0,state:null},i.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(le(444,e))}}function _s(e){return'href="'+xi(e)+'"'}function hc(e){return'link[rel="stylesheet"]['+e+"]"}function a2(e){return Nt({},e,{"data-precedence":e.precedence,precedence:null})}function M6(e,n,i,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),yn(n,"link",i),dn(n),e.head.appendChild(n))}function Ts(e){return'[src="'+xi(e)+'"]'}function pc(e){return"script[async]"+e}function bS(e,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+xi(i.href)+'"]');if(r)return n.instance=r,dn(r),r;var a=Nt({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),dn(r),yn(r,"style",a),Tf(r,i.precedence,e),n.instance=r;case"stylesheet":a=_s(i.href);var o=e.querySelector(hc(a));if(o)return n.state.loading|=4,n.instance=o,dn(o),o;r=a2(i),(a=wi.get(a))&&Jg(r,a),o=(e.ownerDocument||e).createElement("link"),dn(o);var s=o;return s._p=new Promise(function(l,c){s.onload=l,s.onerror=c}),yn(o,"link",r),n.state.loading|=4,Tf(o,i.precedence,e),n.instance=o;case"script":return o=Ts(i.src),(a=e.querySelector(pc(o)))?(n.instance=a,dn(a),a):(r=i,(a=wi.get(o))&&(r=Nt({},i),e0(r,a)),e=e.ownerDocument||e,a=e.createElement("script"),dn(a),yn(a,"link",r),e.head.appendChild(a),n.instance=a);case"void":return null;default:throw Error(le(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Tf(r,i.precedence,e));return n.instance}function Tf(e,n,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=r.length?r[r.length-1]:null,o=a,s=0;s<r.length;s++){var l=r[s];if(l.dataset.precedence===n)o=l;else if(o!==a)break}o?o.parentNode.insertBefore(e,o.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(e,n.firstChild))}function Jg(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function e0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var wf=null;function yS(e,n,i){if(wf===null){var r=new Map,a=wf=new Map;a.set(i,r)}else a=wf,r=a.get(i),r||(r=new Map,a.set(i,r));if(r.has(e))return r;for(r.set(e,null),i=i.getElementsByTagName(e),a=0;a<i.length;a++){var o=i[a];if(!(o[sc]||o[_n]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var s=o.getAttribute(n)||"";s=e+s;var l=r.get(s);l?l.push(o):r.set(s,[o])}}return r}function xS(e,n,i){e=e.ownerDocument||e,e.head.insertBefore(i,n==="title"?e.querySelector("head > title"):null)}function T6(e,n,i){if(i===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function o2(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function w6(e,n,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var a=_s(r.href),o=n.querySelector(hc(a));if(o){n=o._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ed.bind(e),n.then(e,e)),i.state.loading|=4,i.instance=o,dn(o);return}o=n.ownerDocument||n,r=a2(r),(a=wi.get(a))&&Jg(r,a),o=o.createElement("link"),dn(o);var s=o;s._p=new Promise(function(l,c){s.onload=l,s.onerror=c}),yn(o,"link",r),i.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=ed.bind(e),n.addEventListener("load",i),n.addEventListener("error",i))}}var hm=0;function A6(e,n){return e.stylesheets&&e.count===0&&Af(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var r=setTimeout(function(){if(e.stylesheets&&Af(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+n);0<e.imgBytes&&hm===0&&(hm=62500*s6());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Af(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>hm?50:800)+n);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(a)}}:null}function ed(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Af(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var td=null;function Af(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,td=new Map,n.forEach(C6,e),td=null,ed.call(e))}function C6(e,n){if(!(n.state.loading&4)){var i=td.get(e);if(i)var r=i.get(null);else{i=new Map,td.set(e,i);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<a.length;o++){var s=a[o];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(i.set(s.dataset.precedence,s),r=s)}r&&i.set(null,r)}a=n.instance,s=a.getAttribute("data-precedence"),o=i.get(s)||r,o===r&&i.set(null,a),i.set(s,a),this.count++,r=ed.bind(this),a.addEventListener("load",r),a.addEventListener("error",r),o?o.parentNode.insertBefore(a,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),n.state.loading|=4}}var ec={$$typeof:xr,Provider:null,Consumer:null,_currentValue:Ja,_currentValue2:Ja,_threadCount:0};function R6(e,n,i,r,a,o,s,l,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bp(0),this.hiddenUpdates=Bp(null),this.identifierPrefix=r,this.onUncaughtError=a,this.onCaughtError=o,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function s2(e,n,i,r,a,o,s,l,c,u,d,p){return e=new R6(e,n,i,s,c,u,d,p,l),n=1,o===!0&&(n|=24),o=Jn(3,null,null,n),e.current=o,o.stateNode=e,n=wg(),n.refCount++,e.pooledCache=n,n.refCount++,o.memoizedState={element:r,isDehydrated:i,cache:n},Rg(o),e}function l2(e){return e?(e=Qo,e):Qo}function c2(e,n,i,r,a,o){a=l2(a),r.context===null?r.context=a:r.pendingContext=a,r=ma(n),r.payload={element:i},o=o===void 0?null:o,o!==null&&(r.callback=o),i=ga(e,r,n),i!==null&&(Vn(i,e,n),Nl(i,e,n))}function SS(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<n?i:n}}function t0(e,n){SS(e,n),(e=e.alternate)&&SS(e,n)}function u2(e){if(e.tag===13||e.tag===31){var n=ho(e,67108864);n!==null&&Vn(n,e,67108864),t0(e,67108864)}}function ES(e){if(e.tag===13||e.tag===31){var n=ri();n=dg(n);var i=ho(e,n);i!==null&&Vn(i,e,n),t0(e,n)}}var nd=!0;function D6(e,n,i,r){var a=He.T;He.T=null;var o=dt.p;try{dt.p=2,n0(e,n,i,r)}finally{dt.p=o,He.T=a}}function O6(e,n,i,r){var a=He.T;He.T=null;var o=dt.p;try{dt.p=8,n0(e,n,i,r)}finally{dt.p=o,He.T=a}}function n0(e,n,i,r){if(nd){var a=sg(r);if(a===null)fm(e,n,r,id,i),MS(e,r);else if(L6(a,e,n,i,r))r.stopPropagation();else if(MS(e,r),n&4&&-1<P6.indexOf(e)){for(;a!==null;){var o=ys(a);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var s=Ka(o.pendingLanes);if(s!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;s;){var c=1<<31-ii(s);l.entanglements[1]|=c,s&=~c}nr(o),(ft&6)===0&&(Xf=ti()+500,dc(0,!1))}}break;case 31:case 13:l=ho(o,2),l!==null&&Vn(l,o,2),gd(),t0(o,2)}if(o=sg(r),o===null&&fm(e,n,r,id,i),o===a)break;a=o}a!==null&&r.stopPropagation()}else fm(e,n,r,null,i)}}function sg(e){return e=gg(e),i0(e)}var id=null;function i0(e){if(id=null,e=qo(e),e!==null){var n=ic(e);if(n===null)e=null;else{var i=n.tag;if(i===13){if(e=DS(n),e!==null)return e;e=null}else if(i===31){if(e=OS(n),e!==null)return e;e=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return id=e,null}function f2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(b4()){case US:return 2;case IS:return 8;case Pf:case y4:return 32;case zS:return 268435456;default:return 32}default:return 32}}var lg=!1,ba=null,ya=null,xa=null,tc=new Map,nc=new Map,sa=[],P6="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function MS(e,n){switch(e){case"focusin":case"focusout":ba=null;break;case"dragenter":case"dragleave":ya=null;break;case"mouseover":case"mouseout":xa=null;break;case"pointerover":case"pointerout":tc.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nc.delete(n.pointerId)}}function El(e,n,i,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:n,domEventName:i,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},n!==null&&(n=ys(n),n!==null&&u2(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,a!==null&&n.indexOf(a)===-1&&n.push(a),e)}function L6(e,n,i,r,a){switch(n){case"focusin":return ba=El(ba,e,n,i,r,a),!0;case"dragenter":return ya=El(ya,e,n,i,r,a),!0;case"mouseover":return xa=El(xa,e,n,i,r,a),!0;case"pointerover":var o=a.pointerId;return tc.set(o,El(tc.get(o)||null,e,n,i,r,a)),!0;case"gotpointercapture":return o=a.pointerId,nc.set(o,El(nc.get(o)||null,e,n,i,r,a)),!0}return!1}function d2(e){var n=qo(e.target);if(n!==null){var i=ic(n);if(i!==null){if(n=i.tag,n===13){if(n=DS(i),n!==null){e.blockedOn=n,sx(e.priority,function(){ES(i)});return}}else if(n===31){if(n=OS(i),n!==null){e.blockedOn=n,sx(e.priority,function(){ES(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cf(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var i=sg(e.nativeEvent);if(i===null){i=e.nativeEvent;var r=new i.constructor(i.type,i);wm=r,i.target.dispatchEvent(r),wm=null}else return n=ys(i),n!==null&&u2(n),e.blockedOn=i,!1;n.shift()}return!0}function TS(e,n,i){Cf(e)&&i.delete(n)}function N6(){lg=!1,ba!==null&&Cf(ba)&&(ba=null),ya!==null&&Cf(ya)&&(ya=null),xa!==null&&Cf(xa)&&(xa=null),tc.forEach(TS),nc.forEach(TS)}function df(e,n){e.blockedOn===n&&(e.blockedOn=null,lg||(lg=!0,on.unstable_scheduleCallback(on.unstable_NormalPriority,N6)))}var hf=null;function wS(e){hf!==e&&(hf=e,on.unstable_scheduleCallback(on.unstable_NormalPriority,function(){hf===e&&(hf=null);for(var n=0;n<e.length;n+=3){var i=e[n],r=e[n+1],a=e[n+2];if(typeof r!="function"){if(i0(r||i)===null)continue;break}var o=ys(i);o!==null&&(e.splice(n,3),n-=3,Hm(o,{pending:!0,data:a,method:i.method,action:r},r,a))}}))}function vs(e){function n(c){return df(c,e)}ba!==null&&df(ba,e),ya!==null&&df(ya,e),xa!==null&&df(xa,e),tc.forEach(n),nc.forEach(n);for(var i=0;i<sa.length;i++){var r=sa[i];r.blockedOn===e&&(r.blockedOn=null)}for(;0<sa.length&&(i=sa[0],i.blockedOn===null);)d2(i),i.blockedOn===null&&sa.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var a=i[r],o=i[r+1],s=a[jn]||null;if(typeof o=="function")s||wS(i);else if(s){var l=null;if(o&&o.hasAttribute("formAction")){if(a=o,s=o[jn]||null)l=s.formAction;else if(i0(a)!==null)continue}else l=s.action;typeof l=="function"?i[r+1]=l:(i.splice(r,3),r-=3),wS(i)}}}function h2(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(s){return a=s})},focusReset:"manual",scroll:"manual"})}function n(){a!==null&&(a(),a=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),a!==null&&(a(),a=null)}}}function r0(e){this._internalRoot=e}bd.prototype.render=r0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(le(409));var i=n.current,r=ri();c2(i,r,e,n,null,null)};bd.prototype.unmount=r0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;c2(e.current,2,null,e,null,null),gd(),n[bs]=null}};function bd(e){this._internalRoot=e}bd.prototype.unstable_scheduleHydration=function(e){if(e){var n=HS();e={blockedOn:null,target:e,priority:n};for(var i=0;i<sa.length&&n!==0&&n<sa[i].priority;i++);sa.splice(i,0,e),i===0&&d2(e)}};var AS=CS.version;if(AS!=="19.2.8")throw Error(le(527,AS,"19.2.8"));dt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(le(188)):(e=Object.keys(e).join(","),Error(le(268,e)));return e=d4(n),e=e!==null?PS(e):null,e=e===null?null:e.stateNode,e};var U6={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:He,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ml=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ml.isDisabled&&Ml.supportsFiber))try{rc=Ml.inject(U6),ni=Ml}catch{}var Ml;yd.createRoot=function(e,n){if(!RS(e))throw Error(le(299));var i=!1,r="",a=rM,o=aM,s=oM;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=s2(e,1,!1,null,null,i,r,null,a,o,s,h2),e[bs]=n.current,$g(e),new r0(n)};yd.hydrateRoot=function(e,n,i){if(!RS(e))throw Error(le(299));var r=!1,a="",o=rM,s=aM,l=oM,c=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(a=i.identifierPrefix),i.onUncaughtError!==void 0&&(o=i.onUncaughtError),i.onCaughtError!==void 0&&(s=i.onCaughtError),i.onRecoverableError!==void 0&&(l=i.onRecoverableError),i.formState!==void 0&&(c=i.formState)),n=s2(e,1,!0,n,i??null,r,a,c,o,s,l,h2),n.context=l2(null),i=n.current,r=ri(),r=dg(r),a=ma(r),a.callback=null,ga(i,a,r),i=r,n.current.lanes=i,oc(n,i),nr(n),e[bs]=n.current,$g(e),new bd(n)};yd.version="19.2.8"});var _2=gt((IH,g2)=>{"use strict";function m2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m2)}catch(e){console.error(e)}}m2(),g2.exports=p2()});var K2=gt(Od=>{"use strict";var Z9=Symbol.for("react.transitional.element"),K9=Symbol.for("react.fragment");function Z2(e,n,i){var r=null;if(i!==void 0&&(r=""+i),n.key!==void 0&&(r=""+n.key),"key"in n){i={};for(var a in n)a!=="key"&&(i[a]=n[a])}else i=n;return n=i.ref,{$$typeof:Z9,type:e,key:r,ref:n!==void 0?n:null,props:i}}Od.Fragment=K9;Od.jsx=Z2;Od.jsxs=Z2});var w0=gt((tj,Q2)=>{"use strict";Q2.exports=K2()});var Vt=fi(Os(),1);function UT(e,n){var i=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(i!=null){var r,a,o,s,l=[],c=!0,u=!1;try{if(o=(i=i.call(e)).next,n===0){if(Object(i)!==i)return;c=!1}else for(;!(c=(r=o.call(i)).done)&&(l.push(r.value),l.length!==n);c=!0);}catch(d){u=!0,a=d}finally{try{if(!c&&i.return!=null&&(s=i.return(),Object(s)!==s))return}finally{if(u)throw a}}return l}}function IT(e,n,i){return n=jT(n),n in e?Object.defineProperty(e,n,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[n]=i,e}function e_(e,n){return BT(e)||UT(e,n)||t_(e,n)||HT()}function zT(e){return FT(e)||kT(e)||t_(e)||GT()}function FT(e){if(Array.isArray(e))return Hd(e)}function BT(e){if(Array.isArray(e))return e}function kT(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function t_(e,n){if(e){if(typeof e=="string")return Hd(e,n);var i=Object.prototype.toString.call(e).slice(8,-1);if(i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set")return Array.from(e);if(i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return Hd(e,n)}}function Hd(e,n){(n==null||n>e.length)&&(n=e.length);for(var i=0,r=new Array(n);i<n;i++)r[i]=e[i];return r}function GT(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function HT(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function VT(e,n){if(typeof e!="object"||e===null)return e;var i=e[Symbol.toPrimitive];if(i!==void 0){var r=i.call(e,n||"default");if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(e)}function jT(e){var n=VT(e,"string");return typeof n=="symbol"?n:String(n)}var n_=function(n,i){var r=new Set(i);return Object.assign.apply(Object,[{}].concat(zT(Object.entries(n).filter(function(a){var o=e_(a,1),s=o[0];return!r.has(s)}).map(function(a){var o=e_(a,2),s=o[0],l=o[1];return IT({},s,l)}))))};function Ac(e,{wrapperElementType:n="div",nodeMapper:i=o=>o,methodNames:r=[],initPropNames:a=[]}={}){return(0,Vt.forwardRef)((o,s)=>{let l=(0,Vt.useRef)(),c=(0,Vt.useMemo)(()=>{let p=Object.fromEntries(a.filter(g=>o.hasOwnProperty(g)).map(g=>[g,o[g]]));return e(p)},[]);i_(()=>{c(i(l.current))},Vt.useLayoutEffect),i_(()=>c._destructor instanceof Function?c._destructor:void 0);let u=(0,Vt.useCallback)((p,...g)=>c[p]instanceof Function?c[p](...g):void 0,[c]),d=(0,Vt.useRef)({});return Object.keys(n_(o,[...r,...a])).filter(p=>d.current[p]!==o[p]).forEach(p=>u(p,o[p])),d.current=o,(0,Vt.useImperativeHandle)(s,()=>Object.fromEntries(r.map(p=>[p,(...g)=>u(p,...g)])),[u]),Vt.default.createElement(n,{ref:l})})}function i_(e,n=Vt.useEffect){let i=(0,Vt.useRef)(),r=(0,Vt.useRef)(!1),a=(0,Vt.useRef)(!1),[o,s]=(0,Vt.useState)(0);r.current&&(a.current=!0),n(()=>(r.current||(i.current=e(),r.current=!0),s(l=>l+1),()=>{a.current&&(i.current&&i.current(),i.current=void 0,r.current=!1,a.current=!1)}),[])}var f=fi(Vd(),1),C=fi(Vd(),1);function w_(){let e=null,n=!1,i=null,r=null;function a(o,s){r=e.requestAnimationFrame(a),i(o,s)}return{start:function(){n!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),n=!1},setAnimationLoop:function(o){i=o},setContext:function(o){e=o}}}function qT(e){let n=new WeakMap;function i(l,c){let u=l.array,d=l.usage,p=u.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,u,d),l.onUploadCallback();let h;if(u instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=e.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=e.SHORT;else if(u instanceof Uint32Array)h=e.UNSIGNED_INT;else if(u instanceof Int32Array)h=e.INT;else if(u instanceof Int8Array)h=e.BYTE;else if(u instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,c,u){let d=c.array,p=c.updateRanges;if(e.bindBuffer(u,l),p.length===0)e.bufferSubData(u,0,d);else{p.sort((h,y)=>h.start-y.start);let g=0;for(let h=1;h<p.length;h++){let y=p[g],M=p[h];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++g,p[g]=M)}p.length=g+1;for(let h=0,y=p.length;h<y;h++){let M=p[h];e.bufferSubData(u,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=n.get(l);c&&(e.deleteBuffer(c.buffer),n.delete(l))}function s(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=n.get(l);if(u===void 0)n.set(l,i(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,c),u.version=l.version}}return{get:a,remove:o,update:s}}var XT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WT=`#ifdef USE_ALPHAHASH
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
#endif`,YT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$T=`#ifdef USE_AOMAP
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
#endif`,JT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ew=`#ifdef USE_BATCHING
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
#endif`,tw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aw=`#ifdef USE_IRIDESCENCE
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
#endif`,ow=`#ifdef USE_BUMPMAP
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
#endif`,sw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mw=`#define PI 3.141592653589793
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
} // validated`,gw=`vec3 transformedNormal = objectNormal;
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
#endif`,_w=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ew=`#ifdef USE_ENVMAP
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
#endif`,Mw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tw=`#ifdef USE_ENVMAP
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
#endif`,ww=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Aw=`#ifdef USE_ENVMAP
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
#endif`,Cw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ow=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pw=`#ifdef USE_GRADIENTMAP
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
}`,Lw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zw=`#ifdef USE_ENVMAP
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
#endif`,Fw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hw=`PhysicalMaterial material;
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
#endif`,Vw=`uniform sampler2D dfgLUT;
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
}`,jw=`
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
#endif`,qw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ww=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$w=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tA=`#if defined( USE_POINTS_UV )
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
#endif`,nA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aA=`#if defined( USE_MORPHCOLORS )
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
#endif`,oA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sA=`#ifdef USE_MORPHTARGETS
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
#endif`,lA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pA=`#ifdef USE_NORMALMAP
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
#endif`,mA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_A=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DA=`float getShadowMask() {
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
}`,OA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PA=`#ifdef USE_SKINNING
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
#endif`,LA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NA=`#ifdef USE_SKINNING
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
#endif`,UA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BA=`#ifdef USE_TRANSMISSION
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
#endif`,kA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XA=`uniform sampler2D t2D;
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
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YA=`uniform float backgroundBlurriness;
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
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`#include <common>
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
}`,$A=`#if DEPTH_PACKING == 3200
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
}`,JA=`#define DISTANCE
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
}`,e3=`#define DISTANCE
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
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i3=`uniform float scale;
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
}`,r3=`uniform vec3 diffuse;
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
}`,a3=`#include <common>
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
}`,o3=`uniform vec3 diffuse;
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
}`,s3=`#define LAMBERT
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
}`,l3=`#define LAMBERT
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
}`,c3=`#define MATCAP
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
}`,u3=`#define MATCAP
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
}`,f3=`#define NORMAL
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
}`,d3=`#define NORMAL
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
}`,h3=`#define PHONG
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
}`,p3=`#define PHONG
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
}`,m3=`#define STANDARD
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
}`,g3=`#define STANDARD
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
}`,_3=`#define TOON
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
}`,v3=`#define TOON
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
}`,b3=`uniform float size;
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
}`,y3=`uniform vec3 diffuse;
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
}`,x3=`#include <common>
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
}`,S3=`uniform vec3 color;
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
}`,E3=`uniform float rotation;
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
}`,M3=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:XT,alphahash_pars_fragment:WT,alphamap_fragment:YT,alphamap_pars_fragment:ZT,alphatest_fragment:KT,alphatest_pars_fragment:QT,aomap_fragment:$T,aomap_pars_fragment:JT,batching_pars_vertex:ew,batching_vertex:tw,begin_vertex:nw,beginnormal_vertex:iw,bsdfs:rw,iridescence_fragment:aw,bumpmap_pars_fragment:ow,clipping_planes_fragment:sw,clipping_planes_pars_fragment:lw,clipping_planes_pars_vertex:cw,clipping_planes_vertex:uw,color_fragment:fw,color_pars_fragment:dw,color_pars_vertex:hw,color_vertex:pw,common:mw,defaultnormal_vertex:gw,displacementmap_pars_vertex:_w,displacementmap_vertex:vw,emissivemap_fragment:bw,emissivemap_pars_fragment:yw,colorspace_fragment:xw,colorspace_pars_fragment:Sw,envmap_fragment:Ew,envmap_common_pars_fragment:Mw,envmap_pars_fragment:Tw,envmap_pars_vertex:ww,envmap_physical_pars_fragment:zw,envmap_vertex:Aw,fog_vertex:Cw,fog_pars_vertex:Rw,fog_fragment:Dw,fog_pars_fragment:Ow,gradientmap_pars_fragment:Pw,lightmap_pars_fragment:Lw,lights_lambert_fragment:Nw,lights_lambert_pars_fragment:Uw,lights_pars_begin:Iw,lights_toon_fragment:Fw,lights_toon_pars_fragment:Bw,lights_phong_fragment:kw,lights_phong_pars_fragment:Gw,lights_physical_fragment:Hw,lights_physical_pars_fragment:Vw,lights_fragment_begin:jw,lights_fragment_maps:qw,lights_fragment_end:Xw,lightprobes_pars_fragment:Ww,logdepthbuf_fragment:Yw,logdepthbuf_pars_fragment:Zw,logdepthbuf_pars_vertex:Kw,logdepthbuf_vertex:Qw,map_fragment:$w,map_pars_fragment:Jw,map_particle_fragment:eA,map_particle_pars_fragment:tA,metalnessmap_fragment:nA,metalnessmap_pars_fragment:iA,morphinstance_vertex:rA,morphcolor_vertex:aA,morphnormal_vertex:oA,morphtarget_pars_vertex:sA,morphtarget_vertex:lA,normal_fragment_begin:cA,normal_fragment_maps:uA,normal_pars_fragment:fA,normal_pars_vertex:dA,normal_vertex:hA,normalmap_pars_fragment:pA,clearcoat_normal_fragment_begin:mA,clearcoat_normal_fragment_maps:gA,clearcoat_pars_fragment:_A,iridescence_pars_fragment:vA,opaque_fragment:bA,packing:yA,premultiplied_alpha_fragment:xA,project_vertex:SA,dithering_fragment:EA,dithering_pars_fragment:MA,roughnessmap_fragment:TA,roughnessmap_pars_fragment:wA,shadowmap_pars_fragment:AA,shadowmap_pars_vertex:CA,shadowmap_vertex:RA,shadowmask_pars_fragment:DA,skinbase_vertex:OA,skinning_pars_vertex:PA,skinning_vertex:LA,skinnormal_vertex:NA,specularmap_fragment:UA,specularmap_pars_fragment:IA,tonemapping_fragment:zA,tonemapping_pars_fragment:FA,transmission_fragment:BA,transmission_pars_fragment:kA,uv_pars_fragment:GA,uv_pars_vertex:HA,uv_vertex:VA,worldpos_vertex:jA,background_vert:qA,background_frag:XA,backgroundCube_vert:WA,backgroundCube_frag:YA,cube_vert:ZA,cube_frag:KA,depth_vert:QA,depth_frag:$A,distance_vert:JA,distance_frag:e3,equirect_vert:t3,equirect_frag:n3,linedashed_vert:i3,linedashed_frag:r3,meshbasic_vert:a3,meshbasic_frag:o3,meshlambert_vert:s3,meshlambert_frag:l3,meshmatcap_vert:c3,meshmatcap_frag:u3,meshnormal_vert:f3,meshnormal_frag:d3,meshphong_vert:h3,meshphong_frag:p3,meshphysical_vert:m3,meshphysical_frag:g3,meshtoon_vert:_3,meshtoon_frag:v3,points_vert:b3,points_frag:y3,shadow_vert:x3,shadow_frag:S3,sprite_vert:E3,sprite_frag:M3},we={common:{diffuse:{value:new f.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new f.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new f.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new f.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new f.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new f.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new f.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new f.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new f.Matrix3},normalScale:{value:new f.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new f.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new f.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new f.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new f.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new f.Color(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new f.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new f.Matrix3},alphaTest:{value:0},uvTransform:{value:new f.Matrix3}},sprite:{diffuse:{value:new f.Color(16777215)},opacity:{value:1},center:{value:new f.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new f.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new f.Matrix3},alphaTest:{value:0}}},qi={basic:{uniforms:(0,f.mergeUniforms)([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:(0,f.mergeUniforms)([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new f.Color(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:(0,f.mergeUniforms)([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new f.Color(0)},specular:{value:new f.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:(0,f.mergeUniforms)([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new f.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:(0,f.mergeUniforms)([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new f.Color(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:(0,f.mergeUniforms)([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:(0,f.mergeUniforms)([we.points,we.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:(0,f.mergeUniforms)([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:(0,f.mergeUniforms)([we.common,we.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:(0,f.mergeUniforms)([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:(0,f.mergeUniforms)([we.sprite,we.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new f.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new f.Matrix3}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:(0,f.mergeUniforms)([we.common,we.displacementmap,{referencePosition:{value:new f.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:(0,f.mergeUniforms)([we.lights,we.fog,{color:{value:new f.Color(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};qi.physical={uniforms:(0,f.mergeUniforms)([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new f.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new f.Matrix3},clearcoatNormalScale:{value:new f.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new f.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new f.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new f.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new f.Matrix3},sheen:{value:0},sheenColor:{value:new f.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new f.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new f.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new f.Matrix3},transmissionSamplerSize:{value:new f.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new f.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new f.Color(0)},specularColor:{value:new f.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new f.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new f.Matrix3},anisotropyVector:{value:new f.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new f.Matrix3}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Cc={r:0,b:0,g:0},T3=new f.Matrix4,A_=new f.Matrix3;A_.set(-1,0,0,0,1,0,0,0,1);function w3(e,n,i,r,a,o){let s=new f.Color(0),l=a===!0?0:1,c,u,d=null,p=0,g=null;function h(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let x=_.backgroundBlurriness>0;S=n.get(S,x)}return S}function y(_){let S=!1,x=h(_);x===null?b(s,l):x&&x.isColor&&(b(x,1),S=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(_,S){let x=h(S);x&&x.isCubeTexture?(u===void 0&&(u=new f.Mesh(new f.BoxGeometry(1,1,1),new f.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,f.cloneUniforms)(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:f.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T3.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(A_),u.material.toneMapped=f.ColorManagement.getTransfer(x.colorSpace)!==f.SRGBTransfer,(d!==x||p!==x.version||g!==e.toneMapping)&&(u.material.needsUpdate=!0,d=x,p=x.version,g=e.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new f.Mesh(new f.PlaneGeometry(2,2),new f.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,f.cloneUniforms)(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:f.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=f.ColorManagement.getTransfer(x.colorSpace)!==f.SRGBTransfer,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||p!==x.version||g!==e.toneMapping)&&(c.material.needsUpdate=!0,d=x,p=x.version,g=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function b(_,S){_.getRGB(Cc,(0,f.getUnlitUniformColorSpace)(e)),i.buffers.color.setClear(Cc.r,Cc.g,Cc.b,S,o)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(_,S=1){s.set(_),l=S,b(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,b(s,l)},render:y,addToRenderList:M,dispose:m}}function A3(e,n){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=g(null),o=a,s=!1;function l(U,B,W,w,L){let P=!1,F=p(U,w,W,B);o!==F&&(o=F,u(o.object)),P=h(U,w,W,L),P&&y(U,w,W,L),L!==null&&n.update(L,e.ELEMENT_ARRAY_BUFFER),(P||s)&&(s=!1,x(U,B,W,w),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(L).buffer))}function c(){return e.createVertexArray()}function u(U){return e.bindVertexArray(U)}function d(U){return e.deleteVertexArray(U)}function p(U,B,W,w){let L=w.wireframe===!0,P=r[B.id];P===void 0&&(P={},r[B.id]=P);let F=U.isInstancedMesh===!0?U.id:0,te=P[F];te===void 0&&(te={},P[F]=te);let X=te[W.id];X===void 0&&(X={},te[W.id]=X);let ee=X[L];return ee===void 0&&(ee=g(c()),X[L]=ee),ee}function g(U){let B=[],W=[],w=[];for(let L=0;L<i;L++)B[L]=0,W[L]=0,w[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:w,object:U,attributes:{},index:null}}function h(U,B,W,w){let L=o.attributes,P=B.attributes,F=0,te=W.getAttributes();for(let X in te)if(te[X].location>=0){let q=L[X],ne=P[X];if(ne===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor)),q===void 0||q.attribute!==ne||ne&&q.data!==ne.data)return!0;F++}return o.attributesNum!==F||o.index!==w}function y(U,B,W,w){let L={},P=B.attributes,F=0,te=W.getAttributes();for(let X in te)if(te[X].location>=0){let q=P[X];q===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(q=U.instanceColor));let ne={};ne.attribute=q,q&&q.data&&(ne.data=q.data),L[X]=ne,F++}o.attributes=L,o.attributesNum=F,o.index=w}function M(){let U=o.newAttributes;for(let B=0,W=U.length;B<W;B++)U[B]=0}function b(U){m(U,0)}function m(U,B){let W=o.newAttributes,w=o.enabledAttributes,L=o.attributeDivisors;W[U]=1,w[U]===0&&(e.enableVertexAttribArray(U),w[U]=1),L[U]!==B&&(e.vertexAttribDivisor(U,B),L[U]=B)}function _(){let U=o.newAttributes,B=o.enabledAttributes;for(let W=0,w=B.length;W<w;W++)B[W]!==U[W]&&(e.disableVertexAttribArray(W),B[W]=0)}function S(U,B,W,w,L,P,F){F===!0?e.vertexAttribIPointer(U,B,W,L,P):e.vertexAttribPointer(U,B,W,w,L,P)}function x(U,B,W,w){M();let L=w.attributes,P=W.getAttributes(),F=B.defaultAttributeValues;for(let te in P){let X=P[te];if(X.location>=0){let ee=L[te];if(ee===void 0&&(te==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),te==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){let q=ee.normalized,ne=ee.itemSize,de=n.get(ee);if(de===void 0)continue;let Y=de.buffer,ce=de.type,ue=de.bytesPerElement,Me=ce===e.INT||ce===e.UNSIGNED_INT||ee.gpuType===f.IntType;if(ee.isInterleavedBufferAttribute){let V=ee.data,$=V.isInterleavedBuffer===!0?V.stride:V.itemSize,Ge=ee.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let Re=0;Re<X.locationSize;Re++)m(X.location+Re,V.meshPerAttribute);U.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Re=0;Re<X.locationSize;Re++)b(X.location+Re);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let Re=0;Re<X.locationSize;Re++)S(X.location+Re,ne/X.locationSize,ce,q,$*ue,(Ge+ne/X.locationSize*Re)*ue,Me)}else{if(ee.isInstancedBufferAttribute){for(let V=0;V<X.locationSize;V++)m(X.location+V,ee.meshPerAttribute);U.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let V=0;V<X.locationSize;V++)b(X.location+V);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let V=0;V<X.locationSize;V++)S(X.location+V,ne/X.locationSize,ce,q,ne*ue,ne/X.locationSize*V*ue,Me)}}else if(F!==void 0){let q=F[te];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(X.location,q);break;case 3:e.vertexAttrib3fv(X.location,q);break;case 4:e.vertexAttrib4fv(X.location,q);break;default:e.vertexAttrib1fv(X.location,q)}}}}_()}function E(){I();for(let U in r){let B=r[U];for(let W in B){let w=B[W];for(let L in w){let P=w[L];for(let F in P)d(P[F].object),delete P[F];delete w[L]}}delete r[U]}}function A(U){if(r[U.id]===void 0)return;let B=r[U.id];for(let W in B){let w=B[W];for(let L in w){let P=w[L];for(let F in P)d(P[F].object),delete P[F];delete w[L]}}delete r[U.id]}function v(U){for(let B in r){let W=r[B];for(let w in W){let L=W[w];if(L[U.id]===void 0)continue;let P=L[U.id];for(let F in P)d(P[F].object),delete P[F];delete L[U.id]}}}function T(U){for(let B in r){let W=r[B],w=U.isInstancedMesh===!0?U.id:0,L=W[w];if(L!==void 0){for(let P in L){let F=L[P];for(let te in F)d(F[te].object),delete F[te];delete L[P]}delete W[w],Object.keys(W).length===0&&delete r[B]}}}function I(){O(),s=!0,o!==a&&(o=a,u(o.object))}function O(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:I,resetDefaultState:O,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:b,disableUnusedAttributes:_}}function C3(e,n,i){let r;function a(c){r=c}function o(c,u){e.drawArrays(r,c,u),i.update(u,r,1)}function s(c,u,d){d!==0&&(e.drawArraysInstanced(r,c,u,d),i.update(u,r,d))}function l(c,u,d){if(d===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,u,0,d);let g=0;for(let h=0;h<d;h++)g+=u[h];i.update(g,r,1)}this.setMode=a,this.render=o,this.renderInstances=s,this.renderMultiDraw=l}function R3(e,n,i,r){let a;function o(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let v=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(v){return!(v!==f.RGBAFormat&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let T=v===f.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(v!==f.UnsignedByteType&&v!==f.FloatType&&!T&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=i.precision!==void 0?i.precision:"highp",d=c(u);d!==u&&((0,f.warn)("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let p=i.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=i.logarithmicDepthBuffer===!0&&p===!1;i.reversedDepthBuffer===!0&&p===!1&&(0,f.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&p===!0&&(0,f.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),b=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:b,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,maxSamples:E,samples:A}}function D3(e){let n=this,i=null,r=0,a=!1,o=!1,s=new f.Plane,l=new f.Matrix3,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){let h=p.length!==0||g||r!==0||a;return a=g,r=p.length,h},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,g){i=d(p,g,0)},this.setState=function(p,g,h){let y=p.clippingPlanes,M=p.clipIntersection,b=p.clipShadows,m=e.get(p);if(!a||y===null||y.length===0||o&&!b)o?d(null):u();else{let _=o?0:r,S=_*4,x=m.clippingState||null;c.value=x,x=d(y,g,S,h);for(let E=0;E!==S;++E)x[E]=i[E];m.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function u(){c.value!==i&&(c.value=i,c.needsUpdate=r>0),n.numPlanes=r,n.numIntersection=0}function d(p,g,h,y){let M=p!==null?p.length:0,b=null;if(M!==0){if(b=c.value,y!==!0||b===null){let m=h+M*4,_=g.matrixWorldInverse;l.getNormalMatrix(_),(b===null||b.length<m)&&(b=new Float32Array(m));for(let S=0,x=h;S!==M;++S,x+=4)s.copy(p[S]).applyMatrix4(_,l),s.normal.toArray(b,x),b[x+3]=s.constant}c.value=b,c.needsUpdate=!0}return n.numPlanes=M,n.numIntersection=0,b}}var Ns=class extends f.WebGLRenderTarget{constructor(n=1,i={}){super(n,n,i),this.isWebGLCubeRenderTarget=!0;let r={width:n,height:n,depth:1},a=[r,r,r,r,r,r];this.texture=new f.CubeTexture(a),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new f.BoxGeometry(5,5,5),o=new f.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,f.cloneUniforms)(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:f.BackSide,blending:f.NoBlending});o.uniforms.tEquirect.value=i;let s=new f.Mesh(a,o),l=i.minFilter;return i.minFilter===f.LinearMipmapLinearFilter&&(i.minFilter=f.LinearFilter),new f.CubeCamera(1,10,this).update(n,s),i.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(n,i=!0,r=!0,a=!0){let o=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(i,r,a);n.setRenderTarget(o)}},a_=256,O3=3,P3=20,C_=256,R_=16,L3=3,N3=new f.Vector3,U3=new f.Color,Dc=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new f.CubeCamera(1,10,null),this._boxMesh=new f.Mesh(new f.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,i=0,r=.1,a=100,o={}){let{size:s=256,position:l=N3}=o,c=this._renderer;this._setSize(s);let u=this._allocateTarget(),d=this._getSourceTarget(!0);i>0&&(d.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,g=c.autoClearColor,h=c.autoClearDepth,y=c.autoClearStencil,M=n.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(n.background=c.getClearColor(U3));let b=new f.CubeCamera(r,a,d);return b.position.copy(l),b.update(c,n),c.autoClear=p,c.autoClearColor=g,c.autoClearDepth=h,c.autoClearStencil=y,n.background=M,i>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,i)),this._applyPMREM(u),u}fromEquirectangular(n,i=null){return this._fromTexture(n,i)}fromCubemap(n,i=null){return this._fromTexture(n,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,i){return i>0?1-Math.sqrt(1-n/i):0}_setSize(n){this._cubeSize=Math.max(a_,(0,f.floorPowerOfTwo)(n))}_fromTexture(n,i){n.mapping===f.CubeReflectionMapping||n.mapping===f.CubeRefractionMapping?this._setSize(n.image.length===0?a_:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(r),r}_allocateTarget(){let n=this._cubeSize,i=o_(n,!1,!1),r=Math.log2(n)-O3;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:n>>a,height:n>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(n=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||n&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=o_(i,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,i,r){let a=this._boxMesh,o=this._cubeCamera;a.material=r,o.renderTarget=n,o.activeMipmapLevel=i;let s=n.width>>i;n.viewport.set(0,0,s,s),o.update(this._renderer,a),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let i;n.mapping===f.CubeReflectionMapping||n.mapping===f.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=l_()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=s_()),i=this._equirectMaterial),i.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=I3(),this._integrationMaterial=z3());let i=this._cubeSize,r=n.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(i/R_);for(let s=0;s<=r;s++){let l=e.lodToRoughness(s,r);if(s>r-L3)o.roughness.value=l,this._renderCube(n,s,this._integrationMaterial);else{let c=l>0?Math.log2(i)+.5*Math.log2(6/(C_*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=c,this._renderCube(n,s,this._ggxMaterial)}}}_blur(n,i){this._blurMaterial===null&&(this._blurMaterial=F3());let r=this._blurMaterial,a=r.uniforms,o=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=o.texture,this._renderCube(n,0,r),a.envMap.value=n.texture,this._renderCube(o,0,r)}};function o_(e,n,i){return new Ns(e,{minFilter:f.LinearMipmapLinearFilter,generateMipmaps:n,type:f.HalfFloatType,colorSpace:f.LinearSRGBColorSpace,depthBuffer:i})}function Us(e,n,i){return new f.ShaderMaterial({name:e,uniforms:n,vertexShader:Je.cube_vert,fragmentShader:i,side:f.BackSide,blending:f.NoBlending,depthTest:!1,depthWrite:!1})}function I3(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C_}u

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
	`)}function z3(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:R_}},`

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
	`)}function F3(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P3}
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
	`)}function s_(){return Us("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function l_(){return Us("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function B3(e){let n=new WeakMap,i=new WeakMap,r=null;function a(g,h=!1){return g==null?null:h?s(g):o(g)}function o(g){if(g&&g.isTexture){let h=g.mapping;if(h===f.EquirectangularReflectionMapping||h===f.EquirectangularRefractionMapping)if(n.has(g)){let y=n.get(g).texture;return l(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let M=new Ns(y.height);return M.fromEquirectangularTexture(e,g),n.set(g,M),g.addEventListener("dispose",u),l(M.texture,g.mapping)}else return null}}return g}function s(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let h=g.mapping,y=h===f.EquirectangularReflectionMapping||h===f.EquirectangularRefractionMapping,M=h===f.CubeReflectionMapping||h===f.CubeRefractionMapping;if(y||M){let b=i.get(g),m=b!==void 0?b.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==m)return r===null&&(r=new Dc(e)),b=y?r.fromEquirectangular(g,b):r.fromCubemap(g,b),b.texture.pmremVersion=g.pmremVersion,i.set(g,b),b.texture;if(b!==void 0)return b.texture;{let _=g.image;return y&&_&&_.height>0||M&&_&&c(_)?(r===null&&(r=new Dc(e)),b=y?r.fromEquirectangular(g):r.fromCubemap(g),b.texture.pmremVersion=g.pmremVersion,i.set(g,b),g.addEventListener("dispose",d),b.texture):null}}}return g}function l(g,h){return h===f.EquirectangularReflectionMapping?g.mapping=f.CubeReflectionMapping:h===f.EquirectangularRefractionMapping&&(g.mapping=f.CubeRefractionMapping),g}function c(g){let h=0,y=6;for(let M=0;M<y;M++)g[M]!==void 0&&h++;return h===y}function u(g){let h=g.target;h.removeEventListener("dispose",u);let y=n.get(h);y!==void 0&&(n.delete(h),y.dispose())}function d(g){let h=g.target;h.removeEventListener("dispose",d);let y=i.get(h);y!==void 0&&(i.delete(h),y.dispose())}function p(){n=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:p}}function k3(e){let n={};function i(r){if(n[r]!==void 0)return n[r];let a=e.getExtension(r);return n[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&(0,f.warnOnce)("WebGLRenderer: "+r+" extension not supported."),a}}}function G3(e,n,i,r){let a={},o=new WeakMap,s=new FinalizationRegistry(y=>delete a[y]);function l(y){c(y.target)}function c(y){y.index!==null&&n.remove(y.index);for(let b in y.attributes)n.remove(y.attributes[b]);y.removeEventListener("dispose",l),delete a[y.id],s.unregister(y);let M=o.get(y);M&&(n.remove(M),o.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function u(y,M){return a[M.id]!==void 0||(M.addEventListener("dispose",l),a[M.id]=new WeakRef(M),s.register(M,M.id,M),i.memory.geometries++),M}function d(y){let M=y.attributes;for(let b in M)n.update(M[b],e.ARRAY_BUFFER)}function p(y){let M=y.index,b=y.attributes.position,m=0;if(b===void 0)return;let _=M!==null?M.array.length:b.array.length/3-1,S=b.count>=65535?f.Uint32BufferAttribute:f.Uint16BufferAttribute,x=new S(Math.ceil(_/3)*6,1),E=x.array;if(M!==null){let v=M.array;m=M.version;for(let T=0,I=0;T<_;T+=3){let O=v[T+0],U=v[T+1],B=v[T+2];E[I++]=O,E[I++]=U,E[I++]=U,E[I++]=B,E[I++]=B,E[I++]=O}}else{m=b.version;for(let v=0,T=0;v<_;v+=3){let I=v+0,O=v+1,U=v+2;E[T++]=I,E[T++]=O,E[T++]=O,E[T++]=U,E[T++]=U,E[T++]=I}}x.version=m;let A=o.get(y);A&&n.remove(A),o.set(y,x)}function g(y){let M=o.get(y);if(M){let b=y.index;b!==null&&M.version<b.version&&p(y)}else p(y);return o.get(y)}function h(){for(let y in a){let M=a[y].deref();M!==void 0&&c(M)}}return{get:u,update:d,getWireframeAttribute:g,dispose:h}}function H3(e,n,i){let r;function a(p){r=p}let o,s;function l(p){o=p.type,s=p.bytesPerElement}function c(p,g){e.drawElements(r,g,o,p*s),i.update(g,r,1)}function u(p,g,h){h!==0&&(e.drawElementsInstanced(r,g,o,p*s,h),i.update(g,r,h))}function d(p,g,h){if(h===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,o,p,0,h);let M=0;for(let b=0;b<h;b++)M+=g[b];i.update(M,r,1)}this.setMode=a,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function V3(e){let n={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,s,l){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=l*(o/3);break;case e.LINES:i.lines+=l*(o/2);break;case e.LINE_STRIP:i.lines+=l*(o-1);break;case e.LINE_LOOP:i.lines+=l*o;break;case e.POINTS:i.points+=l*o;break;default:(0,f.error)("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:n,render:i,programs:null,autoReset:!0,reset:a,update:r}}function j3(e,n,i){let r=new WeakMap,a=new f.Vector4;function o(s,l,c){let u=s.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0,g=r.get(l);if(g===void 0||g.count!==p){let I=function(){v.dispose(),r.delete(l),l.removeEventListener("dispose",I)};g!==void 0&&g.texture.dispose();let h=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,b=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],S=0;h===!0&&(S=1),y===!0&&(S=2),M===!0&&(S=3);let x=l.attributes.position.count*S,E=1;x>n.maxTextureSize&&(E=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);let A=new Float32Array(x*E*4*p),v=new f.DataArrayTexture(A,x,E,p);v.type=f.FloatType,v.needsUpdate=!0;let T=S*4;for(let O=0;O<p;O++){let U=b[O],B=m[O],W=_[O],w=x*E*4*O;for(let L=0;L<U.count;L++){let P=L*T;h===!0&&(a.fromBufferAttribute(U,L),A[w+P+0]=a.x,A[w+P+1]=a.y,A[w+P+2]=a.z,A[w+P+3]=0),y===!0&&(a.fromBufferAttribute(B,L),A[w+P+4]=a.x,A[w+P+5]=a.y,A[w+P+6]=a.z,A[w+P+7]=0),M===!0&&(a.fromBufferAttribute(W,L),A[w+P+8]=a.x,A[w+P+9]=a.y,A[w+P+10]=a.z,A[w+P+11]=W.itemSize===4?a.w:1)}}g={count:p,texture:v,size:new f.Vector2(x,E)},r.set(l,g),l.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let h=0;for(let M=0;M<u.length;M++)h+=u[M];let y=l.morphTargetsRelative?1:1-h;c.getUniforms().setValue(e,"morphTargetBaseInfluence",y),c.getUniforms().setValue(e,"morphTargetInfluences",u)}c.getUniforms().setValue(e,"morphTargetsTexture",g.texture,i),c.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:o}}function q3(e,n,i,r,a){let o=new WeakMap;function s(u){let d=a.render.frame,p=u.geometry,g=n.get(u,p);if(o.get(g)!==d&&(n.update(g),o.set(g,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),o.get(u)!==d&&(i.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&i.update(u.instanceColor,e.ARRAY_BUFFER),o.set(u,d))),u.isSkinnedMesh){let h=u.skeleton;o.get(h)!==d&&(h.update(),o.set(h,d))}return g}function l(){o=new WeakMap}function c(u){let d=u.target;d.removeEventListener("dispose",c),r.releaseStatesOfObject(d),i.remove(d.instanceMatrix),d.instanceColor!==null&&i.remove(d.instanceColor)}return{update:s,dispose:l}}var X3={[f.LinearToneMapping]:"LINEAR_TONE_MAPPING",[f.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[f.CineonToneMapping]:"CINEON_TONE_MAPPING",[f.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[f.AgXToneMapping]:"AGX_TONE_MAPPING",[f.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[f.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function W3(e,n,i,r,a,o){let s=new f.WebGLRenderTarget(n,i,{type:e,depthBuffer:a,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,d=new f.BufferGeometry;d.setAttribute("position",new f.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new f.Float32BufferAttribute([0,2,0,0,2,0],2));let p=new f.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new f.Mesh(d,p),h=new f.OrthographicCamera(-1,1,1,-1,0,1),y=null,M=null,b=!1,m,_=null,S=[],x=!1;this.setSize=function(E,A){s.setSize(E,A),l!==null&&l.setSize(E,A),c!==null&&c.setSize(E,A);for(let v=0;v<S.length;v++){let T=S[v];T.setSize&&T.setSize(E,A)}},this.setEffects=function(E){S=E,x=S.length>0&&S[0].isRenderPass===!0;let A=s.width,v=s.height;S.length>0&&l===null&&(l=new f.WebGLRenderTarget(A,v,{type:f.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),c=new f.WebGLRenderTarget(A,v,{type:f.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let T=a===!0&&S.some(I=>I.needsDepthTexture===!0);T!==(s.depthTexture!==null)&&(T===!0&&u===null&&(u=new f.DepthTexture(A,v),o===!0&&(u.format=f.DepthStencilFormat,u.type=f.UnsignedInt248Type)),s.dispose(),s.depthTexture=T?u:null,s.resolveDepthBuffer=T,s.storeMultisampledDepthBuffer=T);for(let I=0;I<S.length;I++){let O=S[I];O.setSize&&O.setSize(A,v),T&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(u)}},this.begin=function(E,A){if(b||E.toneMapping===f.NoToneMapping&&S.length===0)return!1;if(_=A,A!==null){let v=A.width,T=A.height;(s.width!==v||s.height!==T)&&this.setSize(v,T)}return x===!1&&E.setRenderTarget(s),m=E.toneMapping,E.toneMapping=f.NoToneMapping,!0},this.hasRenderPass=function(){return x},this.end=function(E,A){E.toneMapping=m,b=!0;let v=s,T=l;for(let I=0;I<S.length;I++){let O=S[I];O.enabled!==!1&&(O.render(E,T,v,A),O.needsSwap!==!1&&(v=T,T=T===l?c:l))}if(y!==E.outputColorSpace||M!==E.toneMapping){y=E.outputColorSpace,M=E.toneMapping,p.defines={},f.ColorManagement.getTransfer(y)===f.SRGBTransfer&&(p.defines.SRGB_TRANSFER="");let I=X3[M];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(g,h),_=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var D_=new f.Texture,O_=new f.DepthTexture(1,1),P_=new f.CubeDepthTexture(1),L_=new f.DataArrayTexture,N_=new f.Data3DTexture,U_=new f.CubeTexture,c_=[],u_=[],f_=new Float32Array(16),d_=new Float32Array(9),h_=new Float32Array(4);function yo(e,n,i){let r=e[0];if(r<=0||r>0)return e;let a=n*i,o=c_[a];if(o===void 0&&(o=new Float32Array(a),c_[a]=o),n!==0){r.toArray(o,0);for(let s=1,l=0;s!==n;++s)l+=i,e[s].toArray(o,l)}return o}function tn(e,n){if(e.length!==n.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==n[i])return!1;return!0}function nn(e,n){for(let i=0,r=n.length;i<r;i++)e[i]=n[i]}function Pc(e,n){let i=u_[n];i===void 0&&(i=new Int32Array(n),u_[n]=i);for(let r=0;r!==n;++r)i[r]=e.allocateTextureUnit();return i}function Y3(e,n){let i=this.cache;i[0]!==n&&(e.uniform1f(this.addr,n),i[0]=n)}function Z3(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y);else{if(tn(i,n))return;e.uniform2fv(this.addr,n),nn(i,n)}}function K3(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z);else if(n.r!==void 0)(i[0]!==n.r||i[1]!==n.g||i[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),i[0]=n.r,i[1]=n.g,i[2]=n.b);else{if(tn(i,n))return;e.uniform3fv(this.addr,n),nn(i,n)}}function Q3(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w);else{if(tn(i,n))return;e.uniform4fv(this.addr,n),nn(i,n)}}function $3(e,n){let i=this.cache,r=n.elements;if(r===void 0){if(tn(i,n))return;e.uniformMatrix2fv(this.addr,!1,n),nn(i,n)}else{if(tn(i,r))return;h_.set(r),e.uniformMatrix2fv(this.addr,!1,h_),nn(i,r)}}function J3(e,n){let i=this.cache,r=n.elements;if(r===void 0){if(tn(i,n))return;e.uniformMatrix3fv(this.addr,!1,n),nn(i,n)}else{if(tn(i,r))return;d_.set(r),e.uniformMatrix3fv(this.addr,!1,d_),nn(i,r)}}function eC(e,n){let i=this.cache,r=n.elements;if(r===void 0){if(tn(i,n))return;e.uniformMatrix4fv(this.addr,!1,n),nn(i,n)}else{if(tn(i,r))return;f_.set(r),e.uniformMatrix4fv(this.addr,!1,f_),nn(i,r)}}function tC(e,n){let i=this.cache;i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n)}function nC(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y);else{if(tn(i,n))return;e.uniform2iv(this.addr,n),nn(i,n)}}function iC(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z);else{if(tn(i,n))return;e.uniform3iv(this.addr,n),nn(i,n)}}function rC(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w);else{if(tn(i,n))return;e.uniform4iv(this.addr,n),nn(i,n)}}function aC(e,n){let i=this.cache;i[0]!==n&&(e.uniform1ui(this.addr,n),i[0]=n)}function oC(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y);else{if(tn(i,n))return;e.uniform2uiv(this.addr,n),nn(i,n)}}function sC(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z);else{if(tn(i,n))return;e.uniform3uiv(this.addr,n),nn(i,n)}}function lC(e,n){let i=this.cache;if(n.x!==void 0)(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w);else{if(tn(i,n))return;e.uniform4uiv(this.addr,n),nn(i,n)}}function Lc(e){return e.version===0&&(e.compareFunction=f.AlwaysCompare,e.needsUpdate=!0),e}function cC(e,n,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let o;this.type===e.SAMPLER_2D_SHADOW?o=Lc(O_):o=D_,i.setTexture2D(n||o,a)}function uC(e,n,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(n||N_,a)}function fC(e,n,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Lc(P_):o=U_,i.setTextureCube(n||o,a)}function dC(e,n,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(n||L_,a)}function hC(e){switch(e){case 5126:return Y3;case 35664:return Z3;case 35665:return K3;case 35666:return Q3;case 35674:return $3;case 35675:return J3;case 35676:return eC;case 5124:case 35670:return tC;case 35667:case 35671:return nC;case 35668:case 35672:return iC;case 35669:case 35673:return rC;case 5125:return aC;case 36294:return oC;case 36295:return sC;case 36296:return lC;case 35678:case 36198:case 36298:case 36306:case 35682:return cC;case 35679:case 36299:case 36307:return uC;case 35680:case 36300:case 36308:case 36293:return fC;case 36289:case 36303:case 36311:case 36292:return dC}}function pC(e,n){e.uniform1fv(this.addr,n)}function mC(e,n){let i=yo(n,this.size,2);e.uniform2fv(this.addr,i)}function gC(e,n){let i=yo(n,this.size,3);e.uniform3fv(this.addr,i)}function _C(e,n){let i=yo(n,this.size,4);e.uniform4fv(this.addr,i)}function vC(e,n){let i=yo(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function bC(e,n){let i=yo(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function yC(e,n){let i=yo(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function xC(e,n){e.uniform1iv(this.addr,n)}function SC(e,n){e.uniform2iv(this.addr,n)}function EC(e,n){e.uniform3iv(this.addr,n)}function MC(e,n){e.uniform4iv(this.addr,n)}function TC(e,n){e.uniform1uiv(this.addr,n)}function wC(e,n){e.uniform2uiv(this.addr,n)}function AC(e,n){e.uniform3uiv(this.addr,n)}function CC(e,n){e.uniform4uiv(this.addr,n)}function RC(e,n,i){let r=this.cache,a=n.length,o=Pc(i,a);tn(r,o)||(e.uniform1iv(this.addr,o),nn(r,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=Lc(O_):s=D_;for(let l=0;l!==a;++l)i.setTexture2D(n[l]||s,o[l])}function DC(e,n,i){let r=this.cache,a=n.length,o=Pc(i,a);tn(r,o)||(e.uniform1iv(this.addr,o),nn(r,o));for(let s=0;s!==a;++s)i.setTexture3D(n[s]||N_,o[s])}function OC(e,n,i){let r=this.cache,a=n.length,o=Pc(i,a);tn(r,o)||(e.uniform1iv(this.addr,o),nn(r,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Lc(P_):s=U_;for(let l=0;l!==a;++l)i.setTextureCube(n[l]||s,o[l])}function PC(e,n,i){let r=this.cache,a=n.length,o=Pc(i,a);tn(r,o)||(e.uniform1iv(this.addr,o),nn(r,o));for(let s=0;s!==a;++s)i.setTexture2DArray(n[s]||L_,o[s])}function LC(e){switch(e){case 5126:return pC;case 35664:return mC;case 35665:return gC;case 35666:return _C;case 35674:return vC;case 35675:return bC;case 35676:return yC;case 5124:case 35670:return xC;case 35667:case 35671:return SC;case 35668:case 35672:return EC;case 35669:case 35673:return MC;case 5125:return TC;case 36294:return wC;case 36295:return AC;case 36296:return CC;case 35678:case 36198:case 36298:case 36306:case 35682:return RC;case 35679:case 36299:case 36307:return DC;case 35680:case 36300:case 36308:case 36293:return OC;case 36289:case 36303:case 36311:case 36292:return PC}}var Xd=class{constructor(n,i,r){this.id=n,this.addr=r,this.cache=[],this.type=i.type,this.setValue=hC(i.type)}},Wd=class{constructor(n,i,r){this.id=n,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=LC(i.type)}},Yd=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,i,r){let a=this.seq;for(let o=0,s=a.length;o!==s;++o){let l=a[o];l.setValue(n,i[l.id],r)}}},jd=/(\w+)(\])?(\[|\.)?/g;function p_(e,n){e.seq.push(n),e.map[n.id]=n}function NC(e,n,i){let r=e.name,a=r.length;for(jd.lastIndex=0;;){let o=jd.exec(r),s=jd.lastIndex,l=o[1],c=o[2]==="]",u=o[3];if(c&&(l=l|0),u===void 0||u==="["&&s+2===a){p_(i,u===void 0?new Xd(l,e,n):new Wd(l,e,n));break}else{let p=i.map[l];p===void 0&&(p=new Yd(l),p_(i,p)),i=p}}}var bo=class{constructor(n,i){this.seq=[],this.map={};let r=n.getProgramParameter(i,n.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let l=n.getActiveUniform(i,s),c=n.getUniformLocation(i,l.name);NC(l,c,this)}let a=[],o=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(s):o.push(s);a.length>0&&(this.seq=a.concat(o))}setValue(n,i,r,a){let o=this.map[i];o!==void 0&&o.setValue(n,r,a)}setOptional(n,i,r){let a=i[r];a!==void 0&&this.setValue(n,r,a)}static upload(n,i,r,a){for(let o=0,s=i.length;o!==s;++o){let l=i[o],c=r[l.id];c.needsUpdate!==!1&&l.setValue(n,c.value,a)}}static seqWithValue(n,i){let r=[];for(let a=0,o=n.length;a!==o;++a){let s=n[a];s.id in i&&r.push(s)}return r}};function m_(e,n,i){let r=e.createShader(n);return e.shaderSource(r,i),e.compileShader(r),r}var UC=37297,IC=0;function zC(e,n){let i=e.split(`
`),r=[],a=Math.max(n-6,0),o=Math.min(n+6,i.length);for(let s=a;s<o;s++){let l=s+1;r.push(`${l===n?">":" "} ${l}: ${i[s]}`)}return r.join(`
`)}var g_=new f.Matrix3;function FC(e){f.ColorManagement._getMatrix(g_,f.ColorManagement.workingColorSpace,e);let n=`mat3( ${g_.elements.map(i=>i.toFixed(4))} )`;switch(f.ColorManagement.getTransfer(e)){case f.LinearTransfer:return[n,"LinearTransferOETF"];case f.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,f.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function __(e,n,i){let r=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(r&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let l=parseInt(s[1]);return i.toUpperCase()+`

`+o+`

`+zC(e.getShaderSource(n),l)}else return o}function BC(e,n){let i=FC(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kC={[f.LinearToneMapping]:"Linear",[f.ReinhardToneMapping]:"Reinhard",[f.CineonToneMapping]:"Cineon",[f.ACESFilmicToneMapping]:"ACESFilmic",[f.AgXToneMapping]:"AgX",[f.NeutralToneMapping]:"Neutral",[f.CustomToneMapping]:"Custom"};function GC(e,n){let i=kC[n];return i===void 0?((0,f.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Rc=new f.Vector3;function HC(){f.ColorManagement.getLuminanceCoefficients(Rc);let e=Rc.x.toFixed(4),n=Rc.y.toFixed(4),i=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function jC(e){let n=[];for(let i in e){let r=e[i];r!==!1&&n.push("#define "+i+" "+r)}return n.join(`
`)}function qC(e,n){let i={},r=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let o=e.getActiveAttrib(n,a),s=o.name,l=1;o.type===e.FLOAT_MAT2&&(l=2),o.type===e.FLOAT_MAT3&&(l=3),o.type===e.FLOAT_MAT4&&(l=4),i[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:l}}return i}function Ls(e){return e!==""}function v_(e,n){let i=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function b_(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var XC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(e){return e.replace(XC,WC)}function WC(e,n){let i=Je[n];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Zd(i)}var YC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y_(e){return e.replace(YC,ZC)}function ZC(e,n,i,r){let a="";for(let o=parseInt(n);o<parseInt(i);o++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function x_(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}var KC={[f.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[f.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function QC(e){return KC[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $C={[f.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function JC(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":$C[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eR={[f.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[f.MixOperation]:"ENVMAP_BLENDING_MIX",[f.AddOperation]:"ENVMAP_BLENDING_ADD"};function tR(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":eR[e.combine]||"ENVMAP_BLENDING_NONE"}function nR(e,n,i,r){let a=e.getContext(),o=i.defines,s=i.vertexShader,l=i.fragmentShader,c=QC(i),u=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=JC(i),p=tR(i),g=VC(i),h=jC(o),y=a.createProgram(),M,b,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,h].filter(Ls).join(`
`),M.length>0&&(M+=`
`),b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,h].filter(Ls).join(`
`),b.length>0&&(b+=`
`)):(M=[x_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,h,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),b=[x_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,h,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+d:"",i.envMap?"#define "+p:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==f.NoToneMapping?"#define TONE_MAPPING":"",i.toneMapping!==f.NoToneMapping?Je.tonemapping_pars_fragment:"",i.toneMapping!==f.NoToneMapping?GC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,BC("linearToOutputTexel",i.outputColorSpace),HC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ls).join(`
`)),s=Zd(s),s=v_(s,i),s=b_(s,i),l=Zd(l),l=v_(l,i),l=b_(l,i),s=y_(s),l=y_(l),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,b=["#define varying in",i.glslVersion===f.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===f.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let _=m+M+s,S=m+b+l,x=m_(a,a.VERTEX_SHADER,_),E=m_(a,a.FRAGMENT_SHADER,S);a.attachShader(y,x),a.attachShader(y,E),i.index0AttributeName!==void 0?a.bindAttribLocation(y,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function A(O){if(e.debug.checkShaderErrors){let U=a.getProgramInfoLog(y)||"",B=a.getShaderInfoLog(x)||"",W=a.getShaderInfoLog(E)||"",w=U.trim(),L=B.trim(),P=W.trim(),F=!0,te=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,y,x,E);else{let X=__(a,x,"vertex"),ee=__(a,E,"fragment");(0,f.error)("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+w+`
`+X+`
`+ee)}else w!==""?(0,f.warn)("WebGLProgram: Program Info Log:",w):(L===""||P==="")&&(te=!1);te&&(O.diagnostics={runnable:F,programLog:w,vertexShader:{log:L,prefix:M},fragmentShader:{log:P,prefix:b}})}a.deleteShader(x),a.deleteShader(E),v=new bo(a,y),T=qC(a,y)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let I=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(y,UC)),I},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=IC++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=E,this}var iR=0,Kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,i,r){let a=this._getShaderCacheForMaterial(n);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){let i=this.materialCache.get(n);for(let r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let i=this.materialCache,r=i.get(n);return r===void 0&&(r=new Set,i.set(n,r)),r}_getShaderStage(n){let i=this.shaderCache,r=i.get(n);return r===void 0&&(r=new Qd(n),i.set(n,r)),r}},Qd=class{constructor(n){this.id=iR++,this.code=n,this.usedTimes=0}};function rR(e){return e===f.RGFormat||e===f.RG11_EAC_Format||e===f.RED_GREEN_RGTC2_Format}function aR(e,n,i,r,a,o){let s=new f.Layers,l=new Kd,c=new Set,u=[],d=new Map,p=r.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,T,I,O,U,B){let W=O.fog,w=U.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,P=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=n.get(v.envMap||L,P),te=g[v.type],X=r.precision;v.precision!==null&&(X=r.getMaxPrecision(v.precision),X!==v.precision&&(0,f.warn)("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let ee=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,q=ee!==void 0?ee.length:0,ne=0;w.morphAttributes.position!==void 0&&(ne=1),w.morphAttributes.normal!==void 0&&(ne=2),w.morphAttributes.color!==void 0&&(ne=3);let de,Y,ce,ue;if(te){let Te=qi[te];de=Te.vertexShader,Y=Te.fragmentShader}else{de=v.vertexShader,Y=v.fragmentShader;let Te=l.getVertexShaderStage(v),mt=l.getFragmentShaderStage(v);l.update(v,Te,mt),ce=Te.id,ue=mt.id}let Me=e.getRenderTarget(),V=e.state.buffers.depth.getReversed(),$=U.isInstancedMesh===!0,Ge=U.isBatchedMesh===!0,Re=!!v.map,je=!!v.matcap,Be=!!F,Ve=Be&&F.isPMREMTexture===!0,ht=!!v.aoMap,Tt=!!v.lightMap,Ht=!!v.bumpMap&&v.wireframe===!1,Dt=!!v.normalMap,Vi=!!v.displacementMap,sn=!!v.emissiveMap,si=!!v.metalnessMap,li=!!v.roughnessMap,ci=v.anisotropy>0,j=v.clearcoat>0,ui=v.diffuseRoughness>0,Ut=v.dispersion>0,It=v.retroreflectivity>0,Ee=v.iridescence>0,en=v.sheen>0,Fe=v.transmission>0,qe=ci&&!!v.anisotropyMap,N=j&&!!v.clearcoatMap,R=j&&!!v.clearcoatNormalMap,K=j&&!!v.clearcoatRoughnessMap,fe=ui&&!!v.diffuseRoughnessMap,se=Ee&&!!v.iridescenceMap,ge=Ee&&!!v.iridescenceThicknessMap,xe=en&&!!v.sheenColorMap,re=en&&!!v.sheenRoughnessMap,ae=!!v.specularMap,ve=!!v.specularColorMap,z=!!v.specularIntensityMap,oe=Fe&&!!v.transmissionMap,ie=Fe&&!!v.thicknessMap,be=!!v.gradientMap,me=!!v.alphaMap,_e=v.alphaTest>0,Ue=!!v.alphaHash,$e=!!v.extensions,he=f.NoToneMapping;v.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(he=e.toneMapping);let ze=Ve?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Qe={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:de,fragmentShader:Y,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ge,batchingColor:Ge&&U._colorsTexture!==null,instancing:$,instancingColor:$&&U.instanceColor!==null,instancingMorph:$&&U.morphTexture!==null,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:f.ColorManagement.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Re,matcap:je,envMap:Be,envMapMode:Be&&F.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?ze.length-1:null,envMapSize:Ve?ze[0].width:null,aoMap:ht,lightMap:Tt,bumpMap:Ht,normalMap:Dt,displacementMap:Vi,emissiveMap:sn,normalMapObjectSpace:Dt&&v.normalMapType===f.ObjectSpaceNormalMap,normalMapTangentSpace:Dt&&v.normalMapType===f.TangentSpaceNormalMap,packedNormalMap:Dt&&v.normalMapType===f.TangentSpaceNormalMap&&rR(v.normalMap.format),metalnessMap:si,roughnessMap:li,anisotropy:ci,anisotropyMap:qe,clearcoat:j,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:ui,diffuseRoughnessMap:fe,dispersion:Ut,retroreflection:It,iridescence:Ee,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:en,sheenColorMap:xe,sheenRoughnessMap:re,specularMap:ae,specularColorMap:ve,specularIntensityMap:z,transmission:Fe,transmissionMap:oe,thicknessMap:ie,gradientMap:be,opaque:v.transparent===!1&&v.blending===f.NormalBlending&&v.alphaToCoverage===!1,alphaMap:me,alphaTest:_e,alphaHash:Ue,combine:v.combine,mapUv:Re&&h(v.map.channel),aoMapUv:ht&&h(v.aoMap.channel),lightMapUv:Tt&&h(v.lightMap.channel),bumpMapUv:Ht&&h(v.bumpMap.channel),normalMapUv:Dt&&h(v.normalMap.channel),displacementMapUv:Vi&&h(v.displacementMap.channel),emissiveMapUv:sn&&h(v.emissiveMap.channel),metalnessMapUv:si&&h(v.metalnessMap.channel),roughnessMapUv:li&&h(v.roughnessMap.channel),anisotropyMapUv:qe&&h(v.anisotropyMap.channel),clearcoatMapUv:N&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&h(v.sheenRoughnessMap.channel),specularMapUv:ae&&h(v.specularMap.channel),specularColorMapUv:ve&&h(v.specularColorMap.channel),specularIntensityMapUv:z&&h(v.specularIntensityMap.channel),transmissionMapUv:oe&&h(v.transmissionMap.channel),thicknessMapUv:ie&&h(v.thicknessMap.channel),alphaMapUv:me&&h(v.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Dt||ci),vertexNormals:!!w.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!w.attributes.uv&&(Re||me),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||w.attributes.normal===void 0&&Dt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:V,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ne,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:B.filter(Te=>Te.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:he,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&f.ColorManagement.getTransfer(v.map.colorSpace)===f.SRGBTransfer,decodeVideoTextureEmissive:sn&&v.emissiveMap.isVideoTexture===!0&&f.ColorManagement.getTransfer(v.emissiveMap.colorSpace)===f.SRGBTransfer,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===f.DoubleSide,flipSided:v.side===f.BackSide,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$e&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&v.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function M(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)T.push(I),T.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(b(T,v),m(T,v),T.push(e.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function b(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function m(v,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.diffuseRoughness&&s.enable(25),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function _(v){let T=g[v.type],I;if(T){let O=qi[T];I=f.UniformsUtils.clone(O.uniforms)}else I=v.uniforms;return I}function S(v,T){let I=d.get(T);return I!==void 0?++I.usedTimes:(I=new nR(e,T,v,a),u.push(I),d.set(T,I)),I}function x(v){if(--v.usedTimes===0){let T=u.indexOf(v);u[T]=u[u.length-1],u.pop(),d.delete(v.cacheKey),v.destroy()}}function E(v){l.remove(v)}function A(){l.dispose()}return{getParameters:y,getProgramCacheKey:M,getUniforms:_,acquireProgram:S,releaseProgram:x,releaseShaderCache:E,programs:u,dispose:A}}function oR(){let e=new WeakMap;function n(s){return e.has(s)}function i(s){let l=e.get(s);return l===void 0&&(l={},e.set(s,l)),l}function r(s){e.delete(s)}function a(s,l,c){e.get(s)[l]=c}function o(){e=new WeakMap}return{has:n,get:i,remove:r,update:a,dispose:o}}function sR(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function S_(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function E_(){let e=[],n=0,i=[],r=[],a=[];function o(){n=0,i.length=0,r.length=0,a.length=0}function s(g){let h=0;return g.isInstancedMesh&&(h+=2),g.isSkinnedMesh&&(h+=1),h}function l(g,h,y,M,b,m){let _=e[n];return _===void 0?(_={id:g.id,object:g,geometry:h,material:y,materialVariant:s(g),groupOrder:M,renderOrder:g.renderOrder,z:b,group:m},e[n]=_):(_.id=g.id,_.object=g,_.geometry=h,_.material=y,_.materialVariant=s(g),_.groupOrder=M,_.renderOrder=g.renderOrder,_.z=b,_.group=m),n++,_}function c(g,h,y,M,b,m,_){_.reversedDepth===!0&&(b=-b);let S=l(g,h,y,M,b,m);y.transmission>0?r.push(S):y.transparent===!0?a.push(S):i.push(S)}function u(g,h,y,M,b,m){let _=l(g,h,y,M,b,m);y.transmission>0?r.unshift(_):y.transparent===!0?a.unshift(_):i.unshift(_)}function d(g,h){i.length>1&&i.sort(g||sR),r.length>1&&r.sort(h||S_),a.length>1&&a.sort(h||S_)}function p(){for(let g=n,h=e.length;g<h;g++){let y=e[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:r,transparent:a,init:o,push:c,unshift:u,finish:p,sort:d}}function lR(){let e=new WeakMap;function n(r,a){let o=e.get(r),s;return o===void 0?(s=new E_,e.set(r,[s])):a>=o.length?(s=new E_,o.push(s)):s=o[a],s}function i(){e=new WeakMap}return{get:n,dispose:i}}function cR(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let i;switch(n.type){case"SunLight":case"DirectionalLight":i={direction:new f.Vector3,color:new f.Color};break;case"SpotLight":i={position:new f.Vector3,direction:new f.Vector3,color:new f.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new f.Vector3,color:new f.Color,distance:0,decay:0};break;case"HemisphereLight":i={direction:new f.Vector3,skyColor:new f.Color,groundColor:new f.Color};break;case"RectAreaLight":i={color:new f.Color,position:new f.Vector3,halfWidth:new f.Vector3,halfHeight:new f.Vector3};break}return e[n.id]=i,i}}}function uR(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let i;switch(n.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new f.Vector2};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new f.Vector2};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new f.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=i,i}}}var fR=0;function dR(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function hR(e){let n=new cR,i=uR(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new f.Vector3);let a=new f.Vector3,o=new f.Matrix4,s=new f.Matrix4;function l(u){let d=0,p=0,g=0;for(let B=0;B<9;B++)r.probe[B].set(0,0,0);let h=0,y=0,M=0,b=0,m=0,_=0,S=0,x=0,E=0,A=0,v=0,T=0,I=0,O=0;u.sort(dR);for(let B=0,W=u.length;B<W;B++){let w=u[B],L=w.color,P=w.intensity,F=w.distance,te=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===f.RGFormat?te=w.shadow.map.texture:te=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)d+=L.r*P,p+=L.g*P,g+=L.b*P;else if(w.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(w.sh.coefficients[X],P);O++}else if(w.isSunLight){let X=n.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let ee=w.shadow,q=i.get(w);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),r.sunShadow[y]=q,r.sunShadowMap[y]=te;let ne=ee.getViewportCount();for(let de=0;de<ne;de++)r.sunShadowMatrix[M+de]=ee.getMatrix(de),r.sunShadowCascade[M+de]=ee._cascadeData[de];M+=ne,y++}r.sun[h]=X,h++}else if(w.isDirectionalLight){let X=n.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let ee=w.shadow,q=i.get(w);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,r.directionalShadow[b]=q,r.directionalShadowMap[b]=te,r.directionalShadowMatrix[b]=w.shadow.matrix,E++}r.directional[b]=X,b++}else if(w.isSpotLight){let X=n.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(L).multiplyScalar(P),X.distance=F,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,r.spot[_]=X;let ee=w.shadow;if(w.map&&(r.spotLightMap[T]=w.map,T++,ee.updateMatrices(w),w.castShadow&&I++),r.spotLightMatrix[_]=ee.matrix,w.castShadow){let q=i.get(w);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,r.spotShadow[_]=q,r.spotShadowMap[_]=te,v++}_++}else if(w.isRectAreaLight){let X=n.get(w);X.color.copy(L).multiplyScalar(P),X.halfWidth.set(w.width*.5,0,0),X.halfHeight.set(0,w.height*.5,0),r.rectArea[S]=X,S++}else if(w.isPointLight){let X=n.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){let ee=w.shadow,q=i.get(w);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,q.shadowCameraNear=ee.camera.near,q.shadowCameraFar=ee.camera.far,r.pointShadow[m]=q,r.pointShadowMap[m]=te,r.pointShadowMatrix[m]=w.shadow.matrix,A++}r.point[m]=X,m++}else if(w.isHemisphereLight){let X=n.get(w);X.skyColor.copy(w.color).multiplyScalar(P),X.groundColor.copy(w.groundColor).multiplyScalar(P),r.hemi[x]=X,x++}}S>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=we.LTC_FLOAT_1,r.rectAreaLTC2=we.LTC_FLOAT_2):(r.rectAreaLTC1=we.LTC_HALF_1,r.rectAreaLTC2=we.LTC_HALF_2)),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=g;let U=r.hash;(U.sunLength!==h||U.directionalLength!==b||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==S||U.hemiLength!==x||U.numSunShadows!==y||U.numDirectionalShadows!==E||U.numPointShadows!==A||U.numSpotShadows!==v||U.numSpotMaps!==T||U.numLightProbes!==O)&&(r.sun.length=h,r.directional.length=b,r.spot.length=_,r.rectArea.length=S,r.point.length=m,r.hemi.length=x,r.sunShadow.length=y,r.sunShadowMap.length=y,r.sunShadowMatrix.length=M,r.sunShadowCascade.length=M,r.directionalShadow.length=E,r.directionalShadowMap.length=E,r.directionalShadowMatrix.length=E,r.pointShadow.length=A,r.pointShadowMap.length=A,r.pointShadowMatrix.length=A,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+T-I,r.spotLightMap.length=T,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=O,U.sunLength=h,U.directionalLength=b,U.pointLength=m,U.spotLength=_,U.rectAreaLength=S,U.hemiLength=x,U.numSunShadows=y,U.numDirectionalShadows=E,U.numPointShadows=A,U.numSpotShadows=v,U.numSpotMaps=T,U.numLightProbes=O,r.version=fR++)}function c(u,d){let p=0,g=0,h=0,y=0,M=0,b=0,m=d.matrixWorldInverse;for(let _=0,S=u.length;_<S;_++){let x=u[_];if(x.isSunLight){let E=r.sun[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),p++}else if(x.isDirectionalLight){let E=r.directional[g];E.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(m),g++}else if(x.isSpotLight){let E=r.spot[y];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(m),y++}else if(x.isRectAreaLight){let E=r.rectArea[M];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),s.identity(),o.copy(x.matrixWorld),o.premultiply(m),s.extractRotation(o),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),M++}else if(x.isPointLight){let E=r.point[h];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let E=r.hemi[b];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),b++}}}return{setup:l,setupView:c,state:r}}function M_(e){let n=new hR(e),i=[],r=[],a=[];function o(p){d.camera=p,i.length=0,r.length=0,a.length=0}function s(p){p.isLightProbeGrid?a.push(p):i.push(p)}function l(p){r.push(p)}function c(){n.setup(i),a.sort((p,g)=>p.priority-g.priority||p.id-g.id)}function u(p){n.setupView(i,p)}let d={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:d,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:l}}function pR(e){let n=new WeakMap;function i(a,o=0){let s=n.get(a),l;return s===void 0?(l=new M_(e),n.set(a,[l])):o>=s.length?(l=new M_(e),s.push(l)):l=s[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}var mR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gR=`uniform sampler2D shadow_pass;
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
}`,_R=[new f.Vector3(1,0,0),new f.Vector3(-1,0,0),new f.Vector3(0,1,0),new f.Vector3(0,-1,0),new f.Vector3(0,0,1),new f.Vector3(0,0,-1)],vR=[new f.Vector3(0,-1,0),new f.Vector3(0,-1,0),new f.Vector3(0,0,1),new f.Vector3(0,0,-1),new f.Vector3(0,-1,0),new f.Vector3(0,-1,0)],T_=new f.Matrix4,Ps=new f.Vector3,qd=new f.Vector3;function bR(e,n,i){let r=new f.Frustum,a=new f.Vector2,o=new f.Vector2,s=new f.Vector4,l=new f.MeshDepthMaterial,c=new f.MeshDistanceMaterial,u={},d=i.maxTextureSize,p={[f.FrontSide]:f.BackSide,[f.BackSide]:f.FrontSide,[f.DoubleSide]:f.DoubleSide},g=new f.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new f.Vector2},radius:{value:4}},vertexShader:mR,fragmentShader:gR}),h=g.clone();h.defines.HORIZONTAL_PASS=1;let y=new f.BufferGeometry;y.setAttribute("position",new f.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new f.Mesh(y,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=f.PCFShadowMap;let m=this.type;this.render=function(A,v,T){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||A.length===0)return;this.type===f.PCFSoftShadowMap&&((0,f.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=f.PCFShadowMap);let I=e.getRenderTarget(),O=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),B=e.state;B.setBlending(f.NoBlending),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=m!==this.type;W&&v.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(L=>L.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,L=A.length;w<L;w++){let P=A[w],F=P.shadow;if(F===void 0){(0,f.warn)("WebGLShadowMap:",P,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);let te=F.getFrameExtents();a.multiply(te),o.copy(F.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/te.x),a.x=o.x*te.x,F.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/te.y),a.y=o.y*te.y,F.mapSize.y=o.y));let X=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||W===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===f.VSMShadowMap){if(P.isPointLight){(0,f.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new f.WebGLRenderTarget(a.x,a.y,{format:f.RGFormat,type:f.HalfFloatType,minFilter:f.LinearFilter,magFilter:f.LinearFilter,generateMipmaps:!1}),F.map.texture.name=P.name+".shadowMap",F.map.depthTexture=new f.DepthTexture(a.x,a.y,f.FloatType),F.map.depthTexture.name=P.name+".shadowMapDepth",F.map.depthTexture.format=f.DepthFormat,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=f.NearestFilter,F.map.depthTexture.magFilter=f.NearestFilter}else P.isPointLight?(F.map=new Ns(a.x),F.map.depthTexture=new f.CubeDepthTexture(a.x,f.UnsignedIntType)):(F.map=new f.WebGLRenderTarget(a.x,a.y),F.map.depthTexture=new f.DepthTexture(a.x,a.y,f.UnsignedIntType)),F.map.depthTexture.name=P.name+".shadowMap",F.map.depthTexture.format=f.DepthFormat,this.type===f.PCFShadowMap?(F.map.depthTexture.compareFunction=X?f.GreaterEqualCompare:f.LessEqualCompare,F.map.depthTexture.minFilter=f.LinearFilter,F.map.depthTexture.magFilter=f.LinearFilter):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=f.NearestFilter,F.map.depthTexture.magFilter=f.NearestFilter);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==a.x||F.map.height!==a.y)&&F.map.setSize(a.x,a.y);let ee=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();P.isPointLight!==!0&&F.updateMatrices(P,T);let q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:T.layers;for(let ne=0;ne<ee;ne++){let de=F.getCamera(ne);if(P.isPointLight){let Y=F.camera,ce=F.matrix,ue=P.distance||Y.far;ue!==Y.far&&(Y.far=ue,Y.updateProjectionMatrix()),Ps.setFromMatrixPosition(P.matrixWorld),Y.position.copy(Ps),qd.copy(Y.position),qd.add(_R[ne]),Y.up.copy(vR[ne]),Y.lookAt(qd),Y.updateMatrixWorld(),ce.makeTranslation(-Ps.x,-Ps.y,-Ps.z),T_.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(T_,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,ne),e.clear();else{ne===0&&(e.setRenderTarget(F.map),e.clear());let Y=F.getViewport(ne);s.set(o.x*Y.x,o.y*Y.y,o.x*Y.z,o.y*Y.w),B.viewport(s)}r=F.getFrustum(ne),x(v,T,de,P,q,this.type)}F.isPointLightShadow!==!0&&this.type===f.VSMShadowMap&&_(F,T),F.needsUpdate=!1}m=this.type,b.needsUpdate=!1,e.setRenderTarget(I,O,U)};function _(A,v){let T=n.update(M);g.defines.VSM_SAMPLES!==A.blurSamples&&(g.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,g.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new f.WebGLRenderTarget(a.x,a.y,{format:f.RGFormat,type:f.HalfFloatType}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),g.uniforms.shadow_pass.value=A.map.depthTexture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,T,g,M,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,T,h,M,null)}function S(A,v,T,I){let O=null,U=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)O=U;else if(O=T.isPointLight===!0?c:l,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=O.uuid,W=v.uuid,w=u[B];w===void 0&&(w={},u[B]=w);let L=w[W];L===void 0&&(L=O.clone(),w[W]=L,v.addEventListener("dispose",E)),O=L}if(O.visible=v.visible,O.wireframe=v.wireframe,I===f.VSMShadowMap?O.side=v.shadowSide!==null?v.shadowSide:v.side:O.side=v.shadowSide!==null?v.shadowSide:p[v.side],O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,T.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let B=e.properties.get(O);B.light=T}return O}function x(A,v,T,I,O,U){if(A.visible===!1)return;if(A.layers.test(O)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===f.VSMShadowMap)&&(!A.frustumCulled||A.intersectsFrustum(r))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let w=n.update(A),L=A.material;if(Array.isArray(L)){let P=w.groups;for(let F=0,te=P.length;F<te;F++){let X=P[F],ee=L[X.materialIndex];if(ee&&ee.visible){let q=S(A,ee,I,U);A.onBeforeShadow(e,A,v,T,w,q,X),e.renderBufferDirect(T,null,w,q,A,X),A.onAfterShadow(e,A,v,T,w,q,X)}}}else if(L.visible){let P=S(A,L,I,U);A.onBeforeShadow(e,A,v,T,w,P,null),e.renderBufferDirect(T,null,w,P,A,null),A.onAfterShadow(e,A,v,T,w,P,null)}}let W=A.children;for(let w=0,L=W.length;w<L;w++)x(W[w],v,T,I,O,U)}function E(A){A.target.removeEventListener("dispose",E);for(let T in u){let I=u[T],O=A.target.uuid;O in I&&(I[O].dispose(),delete I[O])}}}function yR(e,n){function i(){let z=!1,oe=new f.Vector4,ie=null,be=new f.Vector4(0,0,0,0);return{setMask:function(me){ie!==me&&!z&&(e.colorMask(me,me,me,me),ie=me)},setLocked:function(me){z=me},setClear:function(me,_e,Ue,$e,he){he===!0&&(me*=$e,_e*=$e,Ue*=$e),oe.set(me,_e,Ue,$e),be.equals(oe)===!1&&(e.clearColor(me,_e,Ue,$e),be.copy(oe))},reset:function(){z=!1,ie=null,be.set(-1,0,0,0)}}}function r(){let z=!1,oe=!1,ie=null,be=null,me=null;return{setReversed:function(_e){if(oe!==_e){let Ue=n.get("EXT_clip_control");_e?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),oe=_e;let $e=me;me=null,this.setClear($e)}},getReversed:function(){return oe},setTest:function(_e){_e?V(e.DEPTH_TEST):$(e.DEPTH_TEST)},setMask:function(_e){ie!==_e&&!z&&(e.depthMask(_e),ie=_e)},setFunc:function(_e){if(oe&&(_e=f.ReversedDepthFuncs[_e]),be!==_e){switch(_e){case f.NeverDepth:e.depthFunc(e.NEVER);break;case f.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case f.LessDepth:e.depthFunc(e.LESS);break;case f.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case f.EqualDepth:e.depthFunc(e.EQUAL);break;case f.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case f.GreaterDepth:e.depthFunc(e.GREATER);break;case f.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}be=_e}},setLocked:function(_e){z=_e},setClear:function(_e){me!==_e&&(me=_e,oe&&(_e=1-_e),e.clearDepth(_e))},reset:function(){z=!1,ie=null,be=null,me=null,oe=!1}}}function a(){let z=!1,oe=null,ie=null,be=null,me=null,_e=null,Ue=null,$e=null,he=null;return{setTest:function(ze){z||(ze?V(e.STENCIL_TEST):$(e.STENCIL_TEST))},setMask:function(ze){oe!==ze&&!z&&(e.stencilMask(ze),oe=ze)},setFunc:function(ze,Qe,Te){(ie!==ze||be!==Qe||me!==Te)&&(e.stencilFunc(ze,Qe,Te),ie=ze,be=Qe,me=Te)},setOp:function(ze,Qe,Te){(_e!==ze||Ue!==Qe||$e!==Te)&&(e.stencilOp(ze,Qe,Te),_e=ze,Ue=Qe,$e=Te)},setLocked:function(ze){z=ze},setClear:function(ze){he!==ze&&(e.clearStencil(ze),he=ze)},reset:function(){z=!1,oe=null,ie=null,be=null,me=null,_e=null,Ue=null,$e=null,he=null}}}let o=new i,s=new r,l=new a,c={},u=new WeakMap,d={},p={},g={},h=new WeakMap,y=[],M=null,b=!1,m=null,_=null,S=null,x=null,E=null,A=null,v=null,T=new f.Color(0,0,0),I=0,O=!1,U=null,B=null,W=null,w=null,L=null,P=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,te=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=te>=2);let ee=null,q={},ne=e.getParameter(e.SCISSOR_BOX),de=e.getParameter(e.VIEWPORT),Y=new f.Vector4().fromArray(ne),ce=new f.Vector4().fromArray(de);function ue(z,oe,ie,be){let me=new Uint8Array(4),_e=e.createTexture();e.bindTexture(z,_e),e.texParameteri(z,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(z,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ue=0;Ue<ie;Ue++)z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?e.texImage3D(oe,0,e.RGBA,1,1,be,0,e.RGBA,e.UNSIGNED_BYTE,me):e.texImage2D(oe+Ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,me);return _e}let Me={};Me[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),Me[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Me[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),l.setClear(0),V(e.DEPTH_TEST),s.setFunc(f.LessEqualDepth),Ht(!1),Dt(f.CullFaceBack),V(e.CULL_FACE),ht(f.NoBlending);function V(z){d[z]!==!0&&(e.enable(z),d[z]=!0)}function $(z){d[z]!==!1&&(e.disable(z),d[z]=!1)}function Ge(z,oe){return g[z]!==oe?(e.bindFramebuffer(z,oe),g[z]=oe,z===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=oe),z===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=oe),!0):!1}function Re(z,oe){let ie=y,be=!1;if(z){ie=h.get(oe),ie===void 0&&(ie=[],h.set(oe,ie));let me=z.textures;if(ie.length!==me.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,Ue=me.length;_e<Ue;_e++)ie[_e]=e.COLOR_ATTACHMENT0+_e;ie.length=me.length,be=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,be=!0);be&&e.drawBuffers(ie)}function je(z){return M!==z?(e.useProgram(z),M=z,!0):!1}let Be={[f.AddEquation]:e.FUNC_ADD,[f.SubtractEquation]:e.FUNC_SUBTRACT,[f.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};Be[f.MinEquation]=e.MIN,Be[f.MaxEquation]=e.MAX;let Ve={[f.ZeroFactor]:e.ZERO,[f.OneFactor]:e.ONE,[f.SrcColorFactor]:e.SRC_COLOR,[f.SrcAlphaFactor]:e.SRC_ALPHA,[f.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[f.DstColorFactor]:e.DST_COLOR,[f.DstAlphaFactor]:e.DST_ALPHA,[f.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[f.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[f.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[f.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[f.ConstantColorFactor]:e.CONSTANT_COLOR,[f.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[f.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[f.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function ht(z,oe,ie,be,me,_e,Ue,$e,he,ze){if(z===f.NoBlending){b===!0&&($(e.BLEND),b=!1);return}if(b===!1&&(V(e.BLEND),b=!0),z!==f.CustomBlending){if(z!==m||ze!==O){if((_!==f.AddEquation||E!==f.AddEquation)&&(e.blendEquation(e.FUNC_ADD),_=f.AddEquation,E=f.AddEquation),ze)switch(z){case f.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case f.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case f.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case f.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,f.error)("WebGLState: Invalid blending: ",z);break}else switch(z){case f.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case f.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case f.SubtractiveBlending:(0,f.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f.MultiplyBlending:(0,f.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,f.error)("WebGLState: Invalid blending: ",z);break}S=null,x=null,A=null,v=null,T.set(0,0,0),I=0,m=z,O=ze}return}me=me||oe,_e=_e||ie,Ue=Ue||be,(oe!==_||me!==E)&&(e.blendEquationSeparate(Be[oe],Be[me]),_=oe,E=me),(ie!==S||be!==x||_e!==A||Ue!==v)&&(e.blendFuncSeparate(Ve[ie],Ve[be],Ve[_e],Ve[Ue]),S=ie,x=be,A=_e,v=Ue),($e.equals(T)===!1||he!==I)&&(e.blendColor($e.r,$e.g,$e.b,he),T.copy($e),I=he),m=z,O=!1}function Tt(z,oe){z.side===f.DoubleSide?$(e.CULL_FACE):V(e.CULL_FACE);let ie=z.side===f.BackSide;oe&&(ie=!ie),Ht(ie),z.blending===f.NormalBlending&&z.transparent===!1?ht(f.NoBlending):ht(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),o.setMask(z.colorWrite);let be=z.stencilWrite;l.setTest(be),be&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),sn(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):$(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(z){U!==z&&(z?e.frontFace(e.CW):e.frontFace(e.CCW),U=z)}function Dt(z){z!==f.CullFaceNone?(V(e.CULL_FACE),z!==B&&(z===f.CullFaceBack?e.cullFace(e.BACK):z===f.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):$(e.CULL_FACE),B=z}function Vi(z){z!==W&&(F&&e.lineWidth(z),W=z)}function sn(z,oe,ie){z?(V(e.POLYGON_OFFSET_FILL),(w!==oe||L!==ie)&&(w=oe,L=ie,s.getReversed()&&(oe=-oe,ie=-ie),e.polygonOffset(oe,ie))):$(e.POLYGON_OFFSET_FILL)}function si(z){z?V(e.SCISSOR_TEST):$(e.SCISSOR_TEST)}function li(z){z===void 0&&(z=e.TEXTURE0+P-1),ee!==z&&(e.activeTexture(z),ee=z)}function ci(z,oe,ie){ie===void 0&&(ee===null?ie=e.TEXTURE0+P-1:ie=ee);let be=q[ie];be===void 0&&(be={type:void 0,texture:void 0},q[ie]=be),(be.type!==z||be.texture!==oe)&&(ee!==ie&&(e.activeTexture(ie),ee=ie),e.bindTexture(z,oe||Me[z]),be.type=z,be.texture=oe)}function j(){let z=q[ee];z!==void 0&&z.type!==void 0&&(e.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ui(){try{e.compressedTexImage2D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function Ut(){try{e.compressedTexImage3D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function It(){try{e.texSubImage2D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function en(){try{e.compressedTexSubImage2D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function Fe(){try{e.compressedTexSubImage3D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function qe(){try{e.texStorage2D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function N(){try{e.texStorage3D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function R(){try{e.texImage2D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function K(){try{e.texImage3D(...arguments)}catch(z){(0,f.error)("WebGLState:",z)}}function fe(z){return p[z]!==void 0?p[z]:e.getParameter(z)}function se(z,oe){p[z]!==oe&&(e.pixelStorei(z,oe),p[z]=oe)}function ge(z){Y.equals(z)===!1&&(e.scissor(z.x,z.y,z.z,z.w),Y.copy(z))}function xe(z){ce.equals(z)===!1&&(e.viewport(z.x,z.y,z.z,z.w),ce.copy(z))}function re(z,oe){let ie=u.get(oe);ie===void 0&&(ie=new WeakMap,u.set(oe,ie));let be=ie.get(z);be===void 0&&(be=e.getUniformBlockIndex(oe,z.name),e.uniformBlockBinding(oe,be,be),ie.set(z,be))}function ae(z,oe,ie){let me=u.get(oe).get(z);c[me]!==ie&&(e.bindBufferBase(e.UNIFORM_BUFFER,me,ie),c[me]=ie)}function ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},p={},ee=null,q={},g={},c={},h=new WeakMap,y=[],M=null,b=!1,m=null,_=null,S=null,x=null,E=null,A=null,v=null,T=new f.Color(0,0,0),I=0,O=!1,U=null,B=null,W=null,w=null,L=null,Y.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),l.reset()}return{buffers:{color:o,depth:s,stencil:l},enable:V,disable:$,bindFramebuffer:Ge,drawBuffers:Re,useProgram:je,setBlending:ht,setMaterial:Tt,setFlipSided:Ht,setCullFace:Dt,setLineWidth:Vi,setPolygonOffset:sn,setScissorTest:si,activeTexture:li,bindTexture:ci,unbindTexture:j,compressedTexImage2D:ui,compressedTexImage3D:Ut,texImage2D:R,texImage3D:K,pixelStorei:se,getParameter:fe,updateUBOMapping:re,uniformBlockBinding:ae,texStorage2D:qe,texStorage3D:N,texSubImage2D:It,texSubImage3D:Ee,compressedTexSubImage2D:en,compressedTexSubImage3D:Fe,scissor:ge,viewport:xe,reset:ve}}function xR(e,n,i,r,a,o,s){let l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new f.Vector2,d=new WeakMap,p=new Set,g,h=new WeakMap,y=new Set,M=new FinalizationRegistry(N=>y.delete(N)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,R){return b?new OffscreenCanvas(N,R):(0,f.createElementNS)("canvas")}function _(N,R,K){let fe=1,se=qe(N);if((se.width>K||se.height>K)&&(fe=K/Math.max(se.width,se.height)),fe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ge=Math.floor(fe*se.width),xe=Math.floor(fe*se.height);g===void 0&&(g=m(ge,xe));let re=R?m(ge,xe):g;return re.width=ge,re.height=xe,re.getContext("2d").drawImage(N,0,0,ge,xe),(0,f.warn)("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+xe+")."),re}else return"data"in N&&(0,f.warn)("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),N;return N}function S(N){return N.generateMipmaps}function x(N){e.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?e.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(N,R,K,fe,se,ge=!1){if(N!==null){if(e[N]!==void 0)return e[N];(0,f.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xe;fe&&(xe=n.get("EXT_texture_norm16"),xe||(0,f.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=R;if(R===e.RED&&(K===e.FLOAT&&(re=e.R32F),K===e.HALF_FLOAT&&(re=e.R16F),K===e.UNSIGNED_BYTE&&(re=e.R8),K===e.UNSIGNED_SHORT&&xe&&(re=xe.R16_EXT),K===e.SHORT&&xe&&(re=xe.R16_SNORM_EXT)),R===e.RED_INTEGER&&(K===e.UNSIGNED_BYTE&&(re=e.R8UI),K===e.UNSIGNED_SHORT&&(re=e.R16UI),K===e.UNSIGNED_INT&&(re=e.R32UI),K===e.BYTE&&(re=e.R8I),K===e.SHORT&&(re=e.R16I),K===e.INT&&(re=e.R32I)),R===e.RG&&(K===e.FLOAT&&(re=e.RG32F),K===e.HALF_FLOAT&&(re=e.RG16F),K===e.UNSIGNED_BYTE&&(re=e.RG8),K===e.UNSIGNED_SHORT&&xe&&(re=xe.RG16_EXT),K===e.SHORT&&xe&&(re=xe.RG16_SNORM_EXT)),R===e.RG_INTEGER&&(K===e.UNSIGNED_BYTE&&(re=e.RG8UI),K===e.UNSIGNED_SHORT&&(re=e.RG16UI),K===e.UNSIGNED_INT&&(re=e.RG32UI),K===e.BYTE&&(re=e.RG8I),K===e.SHORT&&(re=e.RG16I),K===e.INT&&(re=e.RG32I)),R===e.RGB_INTEGER&&(K===e.UNSIGNED_BYTE&&(re=e.RGB8UI),K===e.UNSIGNED_SHORT&&(re=e.RGB16UI),K===e.UNSIGNED_INT&&(re=e.RGB32UI),K===e.BYTE&&(re=e.RGB8I),K===e.SHORT&&(re=e.RGB16I),K===e.INT&&(re=e.RGB32I)),R===e.RGBA_INTEGER&&(K===e.UNSIGNED_BYTE&&(re=e.RGBA8UI),K===e.UNSIGNED_SHORT&&(re=e.RGBA16UI),K===e.UNSIGNED_INT&&(re=e.RGBA32UI),K===e.BYTE&&(re=e.RGBA8I),K===e.SHORT&&(re=e.RGBA16I),K===e.INT&&(re=e.RGBA32I)),R===e.RGB&&(K===e.UNSIGNED_SHORT&&xe&&(re=xe.RGB16_EXT),K===e.SHORT&&xe&&(re=xe.RGB16_SNORM_EXT),K===e.UNSIGNED_INT_5_9_9_9_REV&&(re=e.RGB9_E5),K===e.UNSIGNED_INT_10F_11F_11F_REV&&(re=e.R11F_G11F_B10F)),R===e.RGBA){let ae=ge?f.LinearTransfer:f.ColorManagement.getTransfer(se);K===e.FLOAT&&(re=e.RGBA32F),K===e.HALF_FLOAT&&(re=e.RGBA16F),K===e.UNSIGNED_BYTE&&(re=ae===f.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),K===e.UNSIGNED_SHORT&&xe&&(re=xe.RGBA16_EXT),K===e.SHORT&&xe&&(re=xe.RGBA16_SNORM_EXT),K===e.UNSIGNED_SHORT_4_4_4_4&&(re=e.RGBA4),K===e.UNSIGNED_SHORT_5_5_5_1&&(re=e.RGB5_A1)}return(re===e.R16F||re===e.R32F||re===e.RG16F||re===e.RG32F||re===e.RGBA16F||re===e.RGBA32F)&&n.get("EXT_color_buffer_float"),re}function v(N,R){let K;return N?R===null||R===f.UnsignedIntType||R===f.UnsignedInt248Type?K=e.DEPTH24_STENCIL8:R===f.FloatType?K=e.DEPTH32F_STENCIL8:R===f.UnsignedShortType&&(K=e.DEPTH24_STENCIL8,(0,f.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===f.UnsignedIntType||R===f.UnsignedInt248Type?K=e.DEPTH_COMPONENT24:R===f.FloatType?K=e.DEPTH_COMPONENT32F:R===f.UnsignedShortType&&(K=e.DEPTH_COMPONENT16),K}function T(N,R){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==f.NearestFilter&&N.minFilter!==f.LinearFilter?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function I(N){let R=new WeakRef(N);r.get(N).__ref=R,y.add(R),M.register(N,R,R)}function O(N){let R=r.get(N).__ref;R!==void 0&&(y.delete(R),M.unregister(R))}function U(N){W(N.target)}function B(N){w(N.target)}function W(N){N.removeEventListener("dispose",U),O(N),P(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&p.delete(N)}function w(N){N.removeEventListener("dispose",B),O(N),te(N)}function L(){for(let N of y){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?w(R):W(R))}y.clear(),p.clear()}function P(N){let R=r.get(N);if(R.__webglInit===void 0)return;let K=N.source,fe=h.get(K);if(fe){let se=fe[R.__cacheKey];se.usedTimes--,se.usedTimes===0&&F(N),Object.keys(fe).length===0&&h.delete(K)}r.remove(N)}function F(N){let R=r.get(N);e.deleteTexture(R.__webglTexture);let K=N.source,fe=h.get(K);delete fe[R.__cacheKey],s.memory.textures--}function te(N){let R=r.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&W(K),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(R.__webglFramebuffer[se]))for(let ge=0;ge<R.__webglFramebuffer[se].length;ge++)e.deleteFramebuffer(R.__webglFramebuffer[se][ge]);else e.deleteFramebuffer(R.__webglFramebuffer[se]);R.__webglDepthbuffer&&e.deleteRenderbuffer(R.__webglDepthbuffer[se])}else{if(Array.isArray(R.__webglFramebuffer))for(let se=0;se<R.__webglFramebuffer.length;se++)e.deleteFramebuffer(R.__webglFramebuffer[se]);else e.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&e.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&e.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let se=0;se<R.__webglColorRenderbuffer.length;se++)R.__webglColorRenderbuffer[se]&&e.deleteRenderbuffer(R.__webglColorRenderbuffer[se]);R.__webglDepthRenderbuffer&&e.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let fe=N.textures;for(let se=0,ge=fe.length;se<ge;se++){let xe=r.get(fe[se]);xe.__webglTexture&&(e.deleteTexture(xe.__webglTexture),s.memory.textures--),r.remove(fe[se])}r.remove(N)}let X=0;function ee(){X=0}function q(){return X}function ne(N){X=N}function de(){let N=X;return N>=a.maxTextures&&(0,f.warn)("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,N}function Y(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function ce(N,R){let K=r.get(N);if(N.isVideoTexture&&en(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let fe=N.image;if(fe===null)(0,f.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)(0,f.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(K,N,R);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,K.__webglTexture,e.TEXTURE0+R)}function ue(N,R){let K=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Tt(K,N,R);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,K.__webglTexture,e.TEXTURE0+R)}function Me(N,R){let K=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Tt(K,N,R);return}i.bindTexture(e.TEXTURE_3D,K.__webglTexture,e.TEXTURE0+R)}function V(N,R){let K=r.get(N);if(N.version>0&&K.__version!==N.version){Ht(K,N,R);return}i.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture,e.TEXTURE0+R)}let $={[f.RepeatWrapping]:e.REPEAT,[f.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[f.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},Ge={[f.NearestFilter]:e.NEAREST,[f.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[f.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[f.LinearFilter]:e.LINEAR,[f.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[f.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},Re={[f.NeverCompare]:e.NEVER,[f.AlwaysCompare]:e.ALWAYS,[f.LessCompare]:e.LESS,[f.LessEqualCompare]:e.LEQUAL,[f.EqualCompare]:e.EQUAL,[f.GreaterEqualCompare]:e.GEQUAL,[f.GreaterCompare]:e.GREATER,[f.NotEqualCompare]:e.NOTEQUAL};function je(N,R){if(R.type===f.FloatType&&n.has("OES_texture_float_linear")===!1&&(R.magFilter===f.LinearFilter||R.magFilter===f.LinearMipmapNearestFilter||R.magFilter===f.NearestMipmapLinearFilter||R.magFilter===f.LinearMipmapLinearFilter||R.minFilter===f.LinearFilter||R.minFilter===f.LinearMipmapNearestFilter||R.minFilter===f.NearestMipmapLinearFilter||R.minFilter===f.LinearMipmapLinearFilter)&&(0,f.warn)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(N,e.TEXTURE_WRAP_S,$[R.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,$[R.wrapT]),(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)&&e.texParameteri(N,e.TEXTURE_WRAP_R,$[R.wrapR]),e.texParameteri(N,e.TEXTURE_MAG_FILTER,Ge[R.magFilter]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,Ge[R.minFilter]),R.compareFunction&&(e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,Re[R.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===f.NearestFilter||R.minFilter!==f.NearestMipmapLinearFilter&&R.minFilter!==f.LinearMipmapLinearFilter||R.type===f.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){let K=n.get("EXT_texture_filter_anisotropic");e.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,a.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function Be(N,R){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",U),I(R));let fe=R.source,se=h.get(fe);se===void 0&&(se={},h.set(fe,se));let ge=Y(R);if(ge!==N.__cacheKey){se[ge]===void 0&&(se[ge]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,K=!0),se[ge].usedTimes++;let xe=se[N.__cacheKey];xe!==void 0&&(se[N.__cacheKey].usedTimes--,xe.usedTimes===0&&F(R)),N.__cacheKey=ge,N.__webglTexture=se[ge].texture}return K}function Ve(N,R,K){return Math.floor(Math.floor(N/K)/R)}function ht(N,R,K,fe){let ge=N.updateRanges;if(ge.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,R.width,R.height,K,fe,R.data);else{ge.sort((z,oe)=>z.start-oe.start);let xe=0;for(let z=1;z<ge.length;z++){let oe=ge[xe],ie=ge[z],be=oe.start+oe.count,me=Ve(ie.start,R.width,4),_e=Ve(oe.start,R.width,4);ie.start<=be+1&&me===_e&&Ve(ie.start+ie.count-1,R.width,4)===me?oe.count=Math.max(oe.count,ie.start+ie.count-oe.start):(++xe,ge[xe]=ie)}ge.length=xe+1;let re=i.getParameter(e.UNPACK_ROW_LENGTH),ae=i.getParameter(e.UNPACK_SKIP_PIXELS),ve=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,R.width);for(let z=0,oe=ge.length;z<oe;z++){let ie=ge[z],be=Math.floor(ie.start/4),me=Math.ceil(ie.count/4),_e=be%R.width,Ue=Math.floor(be/R.width),$e=me,he=1;i.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ue),i.texSubImage2D(e.TEXTURE_2D,0,_e,Ue,$e,he,K,fe,R.data)}N.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,re),i.pixelStorei(e.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(e.UNPACK_SKIP_ROWS,ve)}}function Tt(N,R,K){let fe=e.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(fe=e.TEXTURE_2D_ARRAY),R.isData3DTexture&&(fe=e.TEXTURE_3D);let se=Be(N,R),ge=R.source;i.bindTexture(fe,N.__webglTexture,e.TEXTURE0+K);let xe=r.get(ge);if(ge.version!==xe.__version||se===!0){if(i.activeTexture(e.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let he=f.ColorManagement.getPrimaries(f.ColorManagement.workingColorSpace),ze=R.colorSpace===f.NoColorSpace?null:f.ColorManagement.getPrimaries(R.colorSpace),Qe=R.colorSpace===f.NoColorSpace||he===ze?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}i.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment);let ae=_(R.image,!1,a.maxTextureSize);ae=Fe(R,ae);let ve=o.convert(R.format,R.colorSpace),z=o.convert(R.type),oe=A(R.internalFormat,ve,z,R.normalized,R.colorSpace,R.isVideoTexture);je(fe,R);let ie,be=R.mipmaps,me=R.isVideoTexture!==!0,_e=xe.__version===void 0||se===!0,Ue=ge.dataReady,$e=T(R,ae);if(R.isDepthTexture)oe=v(R.format===f.DepthStencilFormat,R.type),_e&&(me?i.texStorage2D(e.TEXTURE_2D,1,oe,ae.width,ae.height):i.texImage2D(e.TEXTURE_2D,0,oe,ae.width,ae.height,0,ve,z,null));else if(R.isDataTexture)if(be.length>0){me&&_e&&i.texStorage2D(e.TEXTURE_2D,$e,oe,be[0].width,be[0].height);for(let he=0,ze=be.length;he<ze;he++)ie=be[he],me?Ue&&i.texSubImage2D(e.TEXTURE_2D,he,0,0,ie.width,ie.height,ve,z,ie.data):i.texImage2D(e.TEXTURE_2D,he,oe,ie.width,ie.height,0,ve,z,ie.data);R.generateMipmaps=!1}else me?(_e&&i.texStorage2D(e.TEXTURE_2D,$e,oe,ae.width,ae.height),Ue&&ht(R,ae,ve,z)):i.texImage2D(e.TEXTURE_2D,0,oe,ae.width,ae.height,0,ve,z,ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){me&&_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,$e,oe,be[0].width,be[0].height,ae.depth);for(let he=0,ze=be.length;he<ze;he++)if(ie=be[he],R.format!==f.RGBAFormat)if(ve!==null)if(me){if(Ue)if(R.layerUpdates.size>0){let Qe=(0,f.getByteLength)(ie.width,ie.height,R.format,R.type);for(let Te of R.layerUpdates){let mt=ie.data.subarray(Te*Qe/ie.data.BYTES_PER_ELEMENT,(Te+1)*Qe/ie.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,Te,ie.width,ie.height,1,ve,mt)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,0,ie.width,ie.height,ae.depth,ve,ie.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,he,oe,ie.width,ie.height,ae.depth,0,ie.data,0,0);else(0,f.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ue&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,0,ie.width,ie.height,ae.depth,ve,z,ie.data):i.texImage3D(e.TEXTURE_2D_ARRAY,he,oe,ie.width,ie.height,ae.depth,0,ve,z,ie.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{me&&_e&&i.texStorage2D(e.TEXTURE_2D,$e,oe,be[0].width,be[0].height);for(let he=0,ze=be.length;he<ze;he++)ie=be[he],R.format!==f.RGBAFormat?ve!==null?me?Ue&&i.compressedTexSubImage2D(e.TEXTURE_2D,he,0,0,ie.width,ie.height,ve,ie.data):i.compressedTexImage2D(e.TEXTURE_2D,he,oe,ie.width,ie.height,0,ie.data):(0,f.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ue&&i.texSubImage2D(e.TEXTURE_2D,he,0,0,ie.width,ie.height,ve,z,ie.data):i.texImage2D(e.TEXTURE_2D,he,oe,ie.width,ie.height,0,ve,z,ie.data)}else if(R.isDataArrayTexture)if(me){if(_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,$e,oe,ae.width,ae.height,ae.depth),Ue)if(R.layerUpdates.size>0){let he=(0,f.getByteLength)(ae.width,ae.height,R.format,R.type);for(let ze of R.layerUpdates){let Qe=ae.data.subarray(ze*he/ae.data.BYTES_PER_ELEMENT,(ze+1)*he/ae.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ze,ae.width,ae.height,1,ve,z,Qe)}R.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,z,ae.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,oe,ae.width,ae.height,ae.depth,0,ve,z,ae.data);else if(R.isData3DTexture)me?(_e&&i.texStorage3D(e.TEXTURE_3D,$e,oe,ae.width,ae.height,ae.depth),Ue&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,z,ae.data)):i.texImage3D(e.TEXTURE_3D,0,oe,ae.width,ae.height,ae.depth,0,ve,z,ae.data);else if(R.isFramebufferTexture){if(_e)if(me)i.texStorage2D(e.TEXTURE_2D,$e,oe,ae.width,ae.height);else{let he=ae.width,ze=ae.height;for(let Qe=0;Qe<$e;Qe++)i.texImage2D(e.TEXTURE_2D,Qe,oe,he,ze,0,ve,z,null),he>>=1,ze>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in e){let he=e.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ae.parentNode!==he){he.appendChild(ae),p.add(R),he.onpaint=ze=>{let Qe=ze.changedElements;for(let Te of p)Qe.includes(Te.image)&&(Te.needsUpdate=!0)},he.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,ae);else{let Qe=e.RGBA,Te=e.RGBA,mt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Qe,Te,mt,ae)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(be.length>0){if(me&&_e){let he=qe(be[0]);i.texStorage2D(e.TEXTURE_2D,$e,oe,he.width,he.height)}for(let he=0,ze=be.length;he<ze;he++)ie=be[he],me?Ue&&i.texSubImage2D(e.TEXTURE_2D,he,0,0,ve,z,ie):i.texImage2D(e.TEXTURE_2D,he,oe,ve,z,ie);R.generateMipmaps=!1}else if(me){if(_e){let he=qe(ae);i.texStorage2D(e.TEXTURE_2D,$e,oe,he.width,he.height)}Ue&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ve,z,ae)}else i.texImage2D(e.TEXTURE_2D,0,oe,ve,z,ae);S(R)&&R.mipmapsAutoUpdate===!0&&x(fe),xe.__version=ge.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Ht(N,R,K){if(R.image.length!==6)return;let fe=Be(N,R),se=R.source;i.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+K);let ge=r.get(se);if(se.version!==ge.__version||fe===!0){i.activeTexture(e.TEXTURE0+K);let xe=f.ColorManagement.getPrimaries(f.ColorManagement.workingColorSpace),re=R.colorSpace===f.NoColorSpace?null:f.ColorManagement.getPrimaries(R.colorSpace),ae=R.colorSpace===f.NoColorSpace||xe===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ve=R.isCompressedTexture||R.image[0].isCompressedTexture,z=R.image[0]&&R.image[0].isDataTexture,oe=[];for(let Te=0;Te<6;Te++)!ve&&!z?oe[Te]=_(R.image[Te],!0,a.maxCubemapSize):oe[Te]=z?R.image[Te].image:R.image[Te],oe[Te]=Fe(R,oe[Te]);let ie=oe[0],be=o.convert(R.format,R.colorSpace),me=o.convert(R.type),_e=A(R.internalFormat,be,me,R.normalized,R.colorSpace),Ue=R.isVideoTexture!==!0,$e=ge.__version===void 0||fe===!0,he=se.dataReady,ze=T(R,ie);je(e.TEXTURE_CUBE_MAP,R);let Qe;if(R.isDepthTexture){if(_e=v(R.format===f.DepthStencilFormat,R.type),$e)if(Ue)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,_e,ie.width,ie.height);else for(let Te=0;Te<6;Te++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,_e,ie.width,ie.height,0,be,me,null)}else if(ve){Ue&&$e&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ze,_e,ie.width,ie.height);for(let Te=0;Te<6;Te++){Qe=oe[Te].mipmaps;for(let mt=0;mt<Qe.length;mt++){let ln=Qe[mt];R.format!==f.RGBAFormat?be!==null?Ue?he&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt,0,0,ln.width,ln.height,be,ln.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt,_e,ln.width,ln.height,0,ln.data):(0,f.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt,0,0,ln.width,ln.height,be,me,ln.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt,_e,ln.width,ln.height,0,be,me,ln.data)}}}else{if(Qe=R.mipmaps,Ue&&$e){Qe.length>0&&ze++;let Te=qe(oe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ze,_e,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(z){Ue?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,oe[Te].width,oe[Te].height,be,me,oe[Te].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,_e,oe[Te].width,oe[Te].height,0,be,me,oe[Te].data);for(let mt=0;mt<Qe.length;mt++){let Br=Qe[mt].image[Te].image;Ue?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt+1,0,0,Br.width,Br.height,be,me,Br.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt+1,_e,Br.width,Br.height,0,be,me,Br.data)}}else{Ue?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,be,me,oe[Te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,_e,be,me,oe[Te]);for(let mt=0;mt<Qe.length;mt++){let ln=Qe[mt];Ue?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt+1,0,0,be,me,ln.image[Te]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,mt+1,_e,be,me,ln.image[Te])}}}S(R)&&R.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),ge.__version=se.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Dt(N,R,K,fe,se,ge){let xe=o.convert(K.format,K.colorSpace),re=o.convert(K.type),ae=A(K.internalFormat,xe,re,K.normalized,K.colorSpace),ve=r.get(R),z=r.get(K);if(z.__renderTarget=R,!ve.__hasExternalTextures){let oe=Math.max(1,R.width>>ge),ie=Math.max(1,R.height>>ge);se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY?i.texImage3D(se,ge,ae,oe,ie,R.depth,0,xe,re,null):i.texImage2D(se,ge,ae,oe,ie,0,xe,re,null)}i.bindFramebuffer(e.FRAMEBUFFER,N),Ee(R)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,se,z.__webglTexture,0,It(R)):(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,fe,se,z.__webglTexture,ge),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Vi(N,R,K){if(e.bindRenderbuffer(e.RENDERBUFFER,N),R.depthBuffer){let fe=R.depthTexture,se=fe&&fe.isDepthTexture?fe.type:null,ge=v(R.stencilBuffer,se),xe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(R)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,It(R),ge,R.width,R.height):K?e.renderbufferStorageMultisample(e.RENDERBUFFER,It(R),ge,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,ge,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,N)}else{let fe=R.textures;for(let se=0;se<fe.length;se++){let ge=fe[se],xe=o.convert(ge.format,ge.colorSpace),re=o.convert(ge.type),ae=A(ge.internalFormat,xe,re,ge.normalized,ge.colorSpace);Ee(R)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,It(R),ae,R.width,R.height):K?e.renderbufferStorageMultisample(e.RENDERBUFFER,It(R),ae,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,ae,R.width,R.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function sn(N,R,K){let fe=R.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=r.get(R.depthTexture);se.__renderTarget=R;let ge=fe?R.depthTexture.image[0]:R.depthTexture.image;(!se.__webglTexture||ge.width!==R.width||ge.height!==R.height)&&(ge.width=R.width,ge.height=R.height,R.depthTexture.needsUpdate=!0),fe?V(R.depthTexture,0):ce(R.depthTexture,0);let xe=se.__webglTexture,re=It(R),ae=fe?e.TEXTURE_CUBE_MAP_POSITIVE_X+K:e.TEXTURE_2D,ve=R.depthTexture.format===f.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(R.depthTexture.format===f.DepthFormat)Ee(R)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,ae,xe,0,re):e.framebufferTexture2D(e.FRAMEBUFFER,ve,ae,xe,0);else if(R.depthTexture.format===f.DepthStencilFormat)Ee(R)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,ae,xe,0,re):e.framebufferTexture2D(e.FRAMEBUFFER,ve,ae,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function si(N){let R=r.get(N),K=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let fe=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),fe){let se=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,fe.removeEventListener("dispose",se)};fe.addEventListener("dispose",se),R.__depthDisposeCallback=se}R.__boundDepthTexture=fe}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let fe=0;fe<6;fe++)sn(R.__webglFramebuffer[fe],N,fe);else N.texture.mipmaps.length>0?sn(R.__webglFramebuffer[0],N,0):sn(R.__webglFramebuffer,N,0);else if(K){R.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(i.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[fe]),R.__webglDepthbuffer[fe]===void 0)R.__webglDepthbuffer[fe]=e.createRenderbuffer(),Vi(R.__webglDepthbuffer[fe],N,!1);else{let se=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=R.__webglDepthbuffer[fe];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,ge)}}else if(N.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=e.createRenderbuffer(),Vi(R.__webglDepthbuffer,N,!1);else{let se=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=R.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,ge)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function li(N,R,K){let fe=r.get(N);R!==void 0&&Dt(fe.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),K!==void 0&&si(N)}function ci(N){let R=N.texture,K=r.get(N),fe=r.get(R);N.addEventListener("dispose",B),I(N);let se=N.textures,ge=N.isWebGLCubeRenderTarget===!0,xe=se.length>1;if(xe||(fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture()),fe.__version=R.version,s.memory.textures++),ge){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(R.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let ae=0;ae<R.mipmaps.length;ae++)K.__webglFramebuffer[re][ae]=e.createFramebuffer()}else K.__webglFramebuffer[re]=e.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<R.mipmaps.length;re++)K.__webglFramebuffer[re]=e.createFramebuffer()}else K.__webglFramebuffer=e.createFramebuffer();if(xe)for(let re=0,ae=se.length;re<ae;re++){let ve=r.get(se[re]);ve.__webglTexture===void 0&&(ve.__webglTexture=e.createTexture(),s.memory.textures++)}if(N.samples>0&&Ee(N)===!1){K.__webglMultisampledFramebuffer=e.createFramebuffer(),K.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<se.length;re++){let ae=se[re];K.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,K.__webglColorRenderbuffer[re]);let ve=o.convert(ae.format,ae.colorSpace),z=o.convert(ae.type),oe=A(ae.internalFormat,ve,z,ae.normalized,ae.colorSpace,N.isXRRenderTarget===!0),ie=It(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,oe,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,K.__webglColorRenderbuffer[re])}e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=e.createRenderbuffer(),Vi(K.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){i.bindTexture(e.TEXTURE_CUBE_MAP,fe.__webglTexture),je(e.TEXTURE_CUBE_MAP,R);for(let re=0;re<6;re++)if(R.mipmaps.length>0)for(let ae=0;ae<R.mipmaps.length;ae++)Dt(K.__webglFramebuffer[re][ae],N,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else Dt(K.__webglFramebuffer[re],N,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);S(R)?x(e.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}else if(xe){for(let re=0,ae=se.length;re<ae;re++){let ve=se[re],z=r.get(ve),oe=e.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(oe,z.__webglTexture),je(oe,ve),Dt(K.__webglFramebuffer,N,ve,e.COLOR_ATTACHMENT0+re,oe,0),S(ve)&&x(oe)}i.unbindTexture()}else{let re=e.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(re=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(re,fe.__webglTexture),je(re,R),R.mipmaps.length>0)for(let ae=0;ae<R.mipmaps.length;ae++)Dt(K.__webglFramebuffer[ae],N,R,e.COLOR_ATTACHMENT0,re,ae);else Dt(K.__webglFramebuffer,N,R,e.COLOR_ATTACHMENT0,re,0);S(R)?x(re):R.mipmaps.length>0&&e.texParameteri(re,e.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}N.depthBuffer&&si(N)}function j(N){let R=N.textures;for(let K=0,fe=R.length;K<fe;K++){let se=R[K];if(S(se)&&se.mipmapsAutoUpdate===!0){let ge=E(N),xe=r.get(se).__webglTexture;i.bindTexture(ge,xe),x(ge),i.unbindTexture()}}}let ui=[];function Ut(N){if(N.samples>0){if(Ee(N)===!1){let R=N.textures,K=N.width,fe=N.height,se=e.COLOR_BUFFER_BIT,ge=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=r.get(N),re=R.length>1;if(re)for(let ve=0;ve<R.length;ve++)i.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ve=0;ve<R.length;ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(se|=e.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(se|=e.STENCIL_BUFFER_BIT)),re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);let z=r.get(R[ve]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,z,0)}e.blitFramebuffer(0,0,K,fe,0,0,K,fe,se,e.NEAREST),c===!0&&(ui.length=0,ui.push(e.COLOR_ATTACHMENT0+ve),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ui.push(ge),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ui))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let ve=0;ve<R.length;ve++){i.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);let z=r.get(R[ve]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,z,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let R=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[R])}}}function It(N){return Math.min(a.maxSamples,N.samples)}function Ee(N){let R=r.get(N);return N.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function en(N){let R=s.render.frame;d.get(N)!==R&&(d.set(N,R),N.update())}function Fe(N,R){let K=N.colorSpace,fe=N.format,se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==f.LinearSRGBColorSpace&&K!==f.NoColorSpace&&(f.ColorManagement.getTransfer(K)===f.SRGBTransfer?(fe!==f.RGBAFormat||se!==f.UnsignedByteType)&&(0,f.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,f.error)("WebGLTextures: Unsupported texture color space:",K)),R}function qe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=de,this.resetTextureUnits=ee,this.getTextureUnits=q,this.setTextureUnits=ne,this.setTexture2D=ce,this.setTexture2DArray=ue,this.setTexture3D=Me,this.setTextureCube=V,this.rebindTextures=li,this.setupRenderTarget=ci,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=si,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ee,this.dispose=L}function SR(e,n){function i(r,a=f.NoColorSpace){let o,s=f.ColorManagement.getTransfer(a);if(r===f.UnsignedByteType)return e.UNSIGNED_BYTE;if(r===f.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(r===f.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(r===f.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===f.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===f.ByteType)return e.BYTE;if(r===f.ShortType)return e.SHORT;if(r===f.UnsignedShortType)return e.UNSIGNED_SHORT;if(r===f.IntType)return e.INT;if(r===f.UnsignedIntType)return e.UNSIGNED_INT;if(r===f.FloatType)return e.FLOAT;if(r===f.HalfFloatType)return e.HALF_FLOAT;if(r===f.AlphaFormat)return e.ALPHA;if(r===f.RGBFormat)return e.RGB;if(r===f.RGBAFormat)return e.RGBA;if(r===f.DepthFormat)return e.DEPTH_COMPONENT;if(r===f.DepthStencilFormat)return e.DEPTH_STENCIL;if(r===f.RedFormat)return e.RED;if(r===f.RedIntegerFormat)return e.RED_INTEGER;if(r===f.RGFormat)return e.RG;if(r===f.RGIntegerFormat)return e.RG_INTEGER;if(r===f.RGBAIntegerFormat)return e.RGBA_INTEGER;if(r===f.RGB_S3TC_DXT1_Format||r===f.RGBA_S3TC_DXT1_Format||r===f.RGBA_S3TC_DXT3_Format||r===f.RGBA_S3TC_DXT5_Format)if(s===f.SRGBTransfer)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===f.RGB_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===f.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===f.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===f.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===f.RGB_S3TC_DXT1_Format)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===f.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===f.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===f.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===f.RGB_PVRTC_4BPPV1_Format||r===f.RGB_PVRTC_2BPPV1_Format||r===f.RGBA_PVRTC_4BPPV1_Format||r===f.RGBA_PVRTC_2BPPV1_Format)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===f.RGB_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===f.RGB_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===f.RGBA_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===f.RGBA_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===f.RGB_ETC1_Format||r===f.RGB_ETC2_Format||r===f.RGBA_ETC2_EAC_Format||r===f.R11_EAC_Format||r===f.SIGNED_R11_EAC_Format||r===f.RG11_EAC_Format||r===f.SIGNED_RG11_EAC_Format)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(r===f.RGB_ETC1_Format||r===f.RGB_ETC2_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===f.RGBA_ETC2_EAC_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(r===f.R11_EAC_Format)return o.COMPRESSED_R11_EAC;if(r===f.SIGNED_R11_EAC_Format)return o.COMPRESSED_SIGNED_R11_EAC;if(r===f.RG11_EAC_Format)return o.COMPRESSED_RG11_EAC;if(r===f.SIGNED_RG11_EAC_Format)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===f.RGBA_ASTC_4x4_Format||r===f.RGBA_ASTC_5x4_Format||r===f.RGBA_ASTC_5x5_Format||r===f.RGBA_ASTC_6x5_Format||r===f.RGBA_ASTC_6x6_Format||r===f.RGBA_ASTC_8x5_Format||r===f.RGBA_ASTC_8x6_Format||r===f.RGBA_ASTC_8x8_Format||r===f.RGBA_ASTC_10x5_Format||r===f.RGBA_ASTC_10x6_Format||r===f.RGBA_ASTC_10x8_Format||r===f.RGBA_ASTC_10x10_Format||r===f.RGBA_ASTC_12x10_Format||r===f.RGBA_ASTC_12x12_Format)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(r===f.RGBA_ASTC_4x4_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===f.RGBA_ASTC_5x4_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===f.RGBA_ASTC_5x5_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===f.RGBA_ASTC_6x5_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===f.RGBA_ASTC_6x6_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===f.RGBA_ASTC_8x5_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===f.RGBA_ASTC_8x6_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===f.RGBA_ASTC_8x8_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===f.RGBA_ASTC_10x5_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===f.RGBA_ASTC_10x6_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===f.RGBA_ASTC_10x8_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===f.RGBA_ASTC_10x10_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===f.RGBA_ASTC_12x10_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===f.RGBA_ASTC_12x12_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===f.RGBA_BPTC_Format||r===f.RGB_BPTC_SIGNED_Format||r===f.RGB_BPTC_UNSIGNED_Format)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(r===f.RGBA_BPTC_Format)return s===f.SRGBTransfer?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===f.RGB_BPTC_SIGNED_Format)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===f.RGB_BPTC_UNSIGNED_Format)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===f.RED_RGTC1_Format||r===f.SIGNED_RED_RGTC1_Format||r===f.RED_GREEN_RGTC2_Format||r===f.SIGNED_RED_GREEN_RGTC2_Format)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(r===f.RED_RGTC1_Format)return o.COMPRESSED_RED_RGTC1_EXT;if(r===f.SIGNED_RED_RGTC1_Format)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===f.RED_GREEN_RGTC2_Format)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===f.SIGNED_RED_GREEN_RGTC2_Format)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===f.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var ER=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MR=`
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

}`,$d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,i){if(this.texture===null){let r=new f.ExternalTexture(n.texture);(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(n){if(this.texture!==null&&this.mesh===null){let i=n.cameras[0].viewport,r=new f.ShaderMaterial({vertexShader:ER,fragmentShader:MR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new f.Mesh(new f.PlaneGeometry(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends f.EventDispatcher{constructor(n,i){super();let r=this,a=null,o=1,s=null,l="local-floor",c=1,u=null,d=null,p=null,g=null,h=null,y=null,M=typeof XRWebGLBinding<"u",b=new $d,m={},_=i.getContextAttributes(),S=null,x=null,E=[],A=[],v=new f.Vector2,T=null,I=null,O=new f.PerspectiveCamera;O.viewport=new f.Vector4;let U=new f.PerspectiveCamera;U.viewport=new f.Vector4;let B=[O,U],W=new f.ArrayCamera,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=E[Y];return ce===void 0&&(ce=new f.WebXRController,E[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=E[Y];return ce===void 0&&(ce=new f.WebXRController,E[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=E[Y];return ce===void 0&&(ce=new f.WebXRController,E[Y]=ce),ce.getHandSpace()};function P(Y){let ce=A.indexOf(Y.inputSource);if(ce===-1)return;let ue=E[ce];ue!==void 0&&(ue.update(Y.inputSource,Y.frame,u||s),ue.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){a.removeEventListener("select",P),a.removeEventListener("selectstart",P),a.removeEventListener("selectend",P),a.removeEventListener("squeeze",P),a.removeEventListener("squeezestart",P),a.removeEventListener("squeezeend",P),a.removeEventListener("end",F),a.removeEventListener("inputsourceschange",te);for(let Y=0;Y<E.length;Y++){let ce=A[Y];ce!==null&&(A[Y]=null,E[Y].disconnect(ce))}w=null,L=null,b.reset();for(let Y in m)delete m[Y];if(n.setRenderTarget(S),h=null,g=null,p=null,a=null,x=null,de.stop(),r.isPresenting=!1,n.setPixelRatio(T),n.setSize(v.width,v.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,r.isPresenting===!0&&(0,f.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,r.isPresenting===!0&&(0,f.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return g!==null?g:h},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(a,i)),p},this.getFrame=function(){return y},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(S=n.getRenderTarget(),a.addEventListener("select",P),a.addEventListener("selectstart",P),a.addEventListener("selectend",P),a.addEventListener("squeeze",P),a.addEventListener("squeezestart",P),a.addEventListener("squeezeend",P),a.addEventListener("end",F),a.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await i.makeXRCompatible(),T=n.getPixelRatio(),n.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Me=null,V=null;_.depth&&(V=_.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ue=_.stencil?f.DepthStencilFormat:f.DepthFormat,Me=_.stencil?f.UnsignedInt248Type:f.UnsignedIntType);let $={colorFormat:i.RGBA8,depthFormat:V,scaleFactor:o};p=this.getBinding(),g=p.createProjectionLayer($),a.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),x=new f.WebGLRenderTarget(g.textureWidth,g.textureHeight,{format:f.RGBAFormat,type:f.UnsignedByteType,depthTexture:new f.DepthTexture(g.textureWidth,g.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:n.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(a,i,ue),a.updateRenderState({baseLayer:h}),n.setPixelRatio(1),n.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new f.WebGLRenderTarget(h.framebufferWidth,h.framebufferHeight,{format:f.RGBAFormat,type:f.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),u=null,s=await a.requestReferenceSpace(l),de.setContext(a),de.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function te(Y){for(let ce=0;ce<Y.removed.length;ce++){let ue=Y.removed[ce],Me=A.indexOf(ue);Me>=0&&(A[Me]=null,E[Me].disconnect(ue))}for(let ce=0;ce<Y.added.length;ce++){let ue=Y.added[ce],Me=A.indexOf(ue);if(Me===-1){for(let $=0;$<E.length;$++)if($>=A.length){A.push(ue),Me=$;break}else if(A[$]===null){A[$]=ue,Me=$;break}if(Me===-1)break}let V=E[Me];V&&V.connect(ue)}}function X(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let ce=Y.near,ue=Y.far;b.texture!==null&&(b.depthNear>0&&(ce=b.depthNear),b.depthFar>0&&(ue=b.depthFar)),W.near=U.near=O.near=ce,W.far=U.far=O.far=ue,(w!==W.near||L!==W.far)&&(a.updateRenderState({depthNear:W.near,depthFar:W.far}),w=W.near,L=W.far),W.layers.mask=Y.layers.mask|6,O.layers.mask=W.layers.mask&-5,U.layers.mask=W.layers.mask&-3;let Me=Y.parent,V=W.cameras;X(W,Me);for(let $=0;$<V.length;$++)X(V[$],Me);W.projectionMatrix.copy(O.projectionMatrix),W.projectionMatrixInverse.copy(O.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,W,Me)};function ee(Y,ce,ue){ue===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(ue.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=f.RAD2DEG*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(g===null&&h===null))return c},this.setFoveation=function(Y){c=Y,g!==null&&(g.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(W)},this.getCameraTexture=function(Y){return m[Y]};let q=null;function ne(Y,ce){if(d=ce.getViewerPose(u||s),y=ce,d!==null){let ue=d.views;h!==null&&(n.setRenderTargetFramebuffer(x,h.framebuffer),n.setRenderTarget(x));let Me=!1;ue.length!==W.cameras.length&&(W.cameras.length=0,Me=!0);for(let Re=0;Re<ue.length;Re++){let je=ue[Re],Be=null;if(h!==null)Be=h.getViewport(je);else{let ht=p.getViewSubImage(g,je);Be=ht.viewport,Re===0&&(n.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),n.setRenderTarget(x))}let Ve=B[Re];Ve===void 0&&(Ve=new f.PerspectiveCamera,Ve.layers.enable(Re),Ve.viewport=new f.Vector4,B[Re]=Ve),Ve.matrix.fromArray(je.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(je.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Be.x,Be.y,Be.width,Be.height),Re===0&&(W.matrix.copy(Ve.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Me===!0&&W.cameras.push(Ve)}let V=a.enabledFeatures;if(V&&V.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){p=r.getBinding();let Re=p.getDepthInformation(ue[0]);Re&&Re.isValid&&Re.texture&&b.init(Re,a.renderState)}if(V&&V.includes("camera-access")&&M){n.state.unbindTexture(),p=r.getBinding();for(let Re=0;Re<ue.length;Re++){let je=ue[Re].camera;if(je){let Be=m[je];Be||(Be=new f.ExternalTexture,m[je]=Be);let Ve=p.getCameraImage(je);Be.sourceTexture=Ve}}}}for(let ue=0;ue<E.length;ue++){let Me=A[ue],V=E[ue];Me!==null&&V!==void 0&&V.update(Me,ce,u||s)}q&&q(Y,ce),ce.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ce}),y=null}let de=new w_;de.setAnimationLoop(ne),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},TR=new f.Matrix4,I_=new f.Matrix3;I_.set(-1,0,0,0,1,0,0,0,1);function wR(e,n){function i(b,m){b.matrixAutoUpdate===!0&&b.updateMatrix(),m.value.copy(b.matrix)}function r(b,m){m.color.getRGB(b.fogColor.value,(0,f.getUnlitUniformColorSpace)(e)),m.isFog?(b.fogNear.value=m.near,b.fogFar.value=m.far):m.isFogExp2&&(b.fogDensity.value=m.density)}function a(b,m,_,S,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(b,m):m.isMeshLambertMaterial?(o(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(b,m),p(b,m)):m.isMeshPhongMaterial?(o(b,m),d(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(b,m),g(b,m),m.isMeshPhysicalMaterial&&h(b,m,x)):m.isMeshMatcapMaterial?(o(b,m),y(b,m)):m.isMeshDepthMaterial?o(b,m):m.isMeshDistanceMaterial?(o(b,m),M(b,m)):m.isMeshNormalMaterial?o(b,m):m.isLineBasicMaterial?(s(b,m),m.isLineDashedMaterial&&l(b,m)):m.isPointsMaterial?c(b,m,_,S):m.isSpriteMaterial?u(b,m):m.isShadowMaterial?(b.color.value.copy(m.color),b.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(b,m){b.opacity.value=m.opacity,m.color&&b.diffuse.value.copy(m.color),m.emissive&&b.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(b.map.value=m.map,i(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,i(m.alphaMap,b.alphaMapTransform)),m.bumpMap&&(b.bumpMap.value=m.bumpMap,i(m.bumpMap,b.bumpMapTransform),b.bumpScale.value=m.bumpScale,m.side===f.BackSide&&(b.bumpScale.value*=-1)),m.normalMap&&(b.normalMap.value=m.normalMap,i(m.normalMap,b.normalMapTransform),b.normalScale.value.copy(m.normalScale),m.side===f.BackSide&&b.normalScale.value.negate()),m.displacementMap&&(b.displacementMap.value=m.displacementMap,i(m.displacementMap,b.displacementMapTransform),b.displacementScale.value=m.displacementScale,b.displacementBias.value=m.displacementBias),m.emissiveMap&&(b.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,b.emissiveMapTransform)),m.specularMap&&(b.specularMap.value=m.specularMap,i(m.specularMap,b.specularMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest);let _=n.get(m),S=_.envMap,x=_.envMapRotation;S&&(b.envMap.value=S,b.envMapRotation.value.setFromMatrix4(TR.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(I_),b.reflectivity.value=m.reflectivity,b.ior.value=m.ior,b.refractionRatio.value=m.refractionRatio),m.lightMap&&(b.lightMap.value=m.lightMap,b.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,b.lightMapTransform)),m.aoMap&&(b.aoMap.value=m.aoMap,b.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,b.aoMapTransform))}function s(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,m.map&&(b.map.value=m.map,i(m.map,b.mapTransform))}function l(b,m){b.dashSize.value=m.dashSize,b.totalSize.value=m.dashSize+m.gapSize,b.scale.value=m.scale}function c(b,m,_,S){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.size.value=m.size*_,b.scale.value=S*.5,m.map&&(b.map.value=m.map,i(m.map,b.uvTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,i(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function u(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.rotation.value=m.rotation,m.map&&(b.map.value=m.map,i(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,i(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function d(b,m){b.specular.value.copy(m.specular),b.shininess.value=Math.max(m.shininess,1e-4)}function p(b,m){m.gradientMap&&(b.gradientMap.value=m.gradientMap)}function g(b,m){b.metalness.value=m.metalness,m.metalnessMap&&(b.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,b.metalnessMapTransform)),b.roughness.value=m.roughness,m.roughnessMap&&(b.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,b.roughnessMapTransform)),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)}function h(b,m,_){b.ior.value=m.ior,m.diffuseRoughness>0&&(b.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=m.diffuseRoughnessMap,i(m.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),m.sheen>0&&(b.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),b.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(b.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,b.sheenColorMapTransform)),m.sheenRoughnessMap&&(b.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,b.sheenRoughnessMapTransform))),m.clearcoat>0&&(b.clearcoat.value=m.clearcoat,b.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(b.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,b.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(b.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===f.BackSide&&b.clearcoatNormalScale.value.negate())),m.dispersion>0&&(b.dispersion.value=m.dispersion),m.retroreflectivity>0&&(b.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(b.iridescence.value=m.iridescence,b.iridescenceIOR.value=m.iridescenceIOR,b.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(b.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,b.iridescenceMapTransform)),m.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),m.transmission>0&&(b.transmission.value=m.transmission,b.transmissionSamplerMap.value=_.texture,b.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(b.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,b.transmissionMapTransform)),b.thickness.value=m.thickness,m.thicknessMap&&(b.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=m.attenuationDistance,b.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(b.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(b.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=m.specularIntensity,b.specularColor.value.copy(m.specularColor),m.specularColorMap&&(b.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,b.specularColorMapTransform)),m.specularIntensityMap&&(b.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,b.specularIntensityMapTransform))}function y(b,m){m.matcap&&(b.matcap.value=m.matcap)}function M(b,m){let _=n.get(m).light;b.referencePosition.value.setFromMatrixPosition(_.matrixWorld),b.nearDistance.value=_.shadow.camera.near,b.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function AR(e,n,i,r){let a={},o={};function s(_,S){let x=S.program;r.uniformBlockBinding(_,x,a[_.id])}function l(_,S){let x=a[_.id];x===void 0&&(y(_),x=c(_),a[_.id]=x,_.addEventListener("dispose",b));let E=S.program;r.updateUBOMapping(_,E);let A=n.render.frame;o[_.id]!==A&&(u(_),o[_.id]=A)}function c(_){let S=e.createBuffer(),x=_.__size,E=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,x,E),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function u(_){let S=a[_.id],x=_.uniforms,E=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let A=0,v=x.length;A<v;A++){let T=x[A];if(Array.isArray(T))for(let I=0,O=T.length;I<O;I++)d(T[I],A,I,E);else d(T,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(_,S,x,E){if(g(_,S,x,E)===!0){let A=_.__offset,v=_.value;if(Array.isArray(v)){let T=0;for(let I=0;I<v.length;I++){let O=v[I],U=M(O,!0);p(O,_.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,_.__data)}}function p(_,S,x){typeof _=="number"||typeof _=="boolean"?S[x]=_:_.isMatrix3?(S[x]=_.elements[0],S[x+1]=_.elements[1],S[x+2]=_.elements[2],S[x+3]=0,S[x+4]=_.elements[3],S[x+5]=_.elements[4],S[x+6]=_.elements[5],S[x+7]=0,S[x+8]=_.elements[6],S[x+9]=_.elements[7],S[x+10]=_.elements[8],S[x+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-x),x):_.toArray(S,x)}function g(_,S,x,E){let A=_.value,v=S+"_"+x;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);let T=E[v],I=!1;for(let O=0;O<A.length;O++)h(A[O],T,O)===!0&&(I=!0);return I}return h(A,E,v)}function h(_,S,x){if(S[x]===void 0)return typeof _=="number"||typeof _=="boolean"?S[x]=_:ArrayBuffer.isView(_)?S[x]=_.slice():S[x]=_.clone(),!0;{let E=S[x];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function y(_){let S=_.uniforms,x=0,E=16;for(let v=0,T=S.length;v<T;v++){let I=Array.isArray(S[v])?S[v]:[S[v]];for(let O=0,U=I.length;O<U;O++){let B=I[O],W=Array.isArray(B.value)?B.value:[B.value],w=Array.isArray(S[v])||Array.isArray(B.value),L=x;for(let F=0,te=W.length;F<te;F++){let X=W[F],ee=M(X,w),q=x%E,ne=q%ee.boundary,de=q+ne;x+=ne,de!==0&&E-de<ee.storage&&(x+=E-de),F===0&&(L=x),x+=ee.storage}let P=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new P((x-L)/Float32Array.BYTES_PER_ELEMENT),B.__offset=L}}let A=x%E;return A>0&&(x+=E-A),_.__size=x,_.__cache={},this}function M(_,S){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?(0,f.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):(0,f.warn)("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function b(_){let S=_.target;S.removeEventListener("dispose",b),e.deleteBuffer(a[S.id]),delete a[S.id],delete o[S.id]}function m(){for(let _ in a)e.deleteBuffer(a[_]);a={},o={}}return{bind:s,update:l,dispose:m}}var CR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function RR(){return ji===null&&(ji=new f.DataTexture(CR,16,16,f.RGFormat,f.HalfFloatType),ji.name="DFG_LUT",ji.minFilter=f.LinearFilter,ji.magFilter=f.LinearFilter,ji.wrapS=f.ClampToEdgeWrapping,ji.wrapT=f.ClampToEdgeWrapping,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Oc=class{constructor(n={}){let{canvas:i=(0,f.createCanvasElement)(),context:r=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:g=!1,outputBufferType:h=f.UnsignedByteType}=n;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=s;let M=h,b=new Set([f.RGBAIntegerFormat,f.RGIntegerFormat,f.RedIntegerFormat]),m=new Set([f.UnsignedByteType,f.UnsignedIntType,f.UnsignedShortType,f.UnsignedInt248Type,f.UnsignedShort4444Type,f.UnsignedShort5551Type]),_=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,A=null,v=[],T=[],I=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=f.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,U=!1,B=null,W=null,w=null,L=null;this._outputColorSpace=f.SRGBColorSpace;let P=0,F=0,te=null,X=-1,ee=null,q=new f.Vector4,ne=new f.Vector4,de=null,Y=new f.Color(0),ce=0,ue=i.width,Me=i.height,V=1,$=null,Ge=null,Re=new f.Vector4(0,0,ue,Me),je=new f.Vector4(0,0,ue,Me),Be=!1,Ve=new f.Frustum,ht=new f.FrustumArray,Tt=!1,Ht=!1,Dt=new f.Matrix4,Vi=new f.Vector3,sn=new f.Vector4,si={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},li=!1;function ci(){return te===null?V:1}let j=r;function ui(D,k){return i.getContext(D,k)}let Ut,It,Ee,en,Fe,qe,N,R,K,fe,se,ge,xe,re,ae,ve,z,oe,ie,be,me,_e,Ue;try{let D={alpha:!0,depth:a,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${f.REVISION}`),i.addEventListener("webglcontextlost",ze,!1),i.addEventListener("webglcontextrestored",Qe,!1),i.addEventListener("webglcontextcreationerror",Te,!1),j===null){let k="webgl2";if(j=ui(k,D),j===null)throw ui(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(D){throw i.removeEventListener("webglcontextlost",ze,!1),i.removeEventListener("webglcontextrestored",Qe,!1),i.removeEventListener("webglcontextcreationerror",Te,!1),(0,f.error)("WebGLRenderer: "+D.message),D}function $e(){Ut=new k3(j),Ut.init(),me=new SR(j,Ut),It=new R3(j,Ut,n,me),Ee=new yR(j,Ut),It.reversedDepthBuffer&&g&&Ee.buffers.depth.setReversed(!0),W=j.createFramebuffer(),w=j.createFramebuffer(),L=j.createFramebuffer(),en=new V3(j),Fe=new oR,qe=new xR(j,Ut,Ee,Fe,It,me,en),N=new B3(O),R=new qT(j),_e=new A3(j,R),K=new G3(j,R,en,_e),fe=new q3(j,K,R,_e,en),oe=new j3(j,It,qe),ae=new D3(Fe),se=new aR(O,N,Ut,It,_e,ae),ge=new wR(O,Fe),xe=new lR,re=new pR(Ut),z=new w3(O,N,Ee,fe,y,c),ve=new bR(O,fe,It),Ue=new AR(j,en,It,Ee),ie=new C3(j,Ut,en),be=new H3(j,Ut,en),en.programs=se.programs,O.capabilities=It,O.extensions=Ut,O.properties=Fe,O.renderLists=xe,O.shadowMap=ve,O.state=Ee,O.info=en}M!==f.UnsignedByteType&&(I=new W3(M,i.width,i.height,l,a,o));let he=new Jd(O,j);this.xr=he,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let D=Ut.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ut.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(D){D!==void 0&&(V=D,this.setSize(ue,Me,!1))},this.getSize=function(D){return D.set(ue,Me)},this.setSize=function(D,k,J=!0){if(he.isPresenting){(0,f.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=D,Me=k,i.width=Math.floor(D*V),i.height=Math.floor(k*V),J===!0&&(i.style.width=D+"px",i.style.height=k+"px"),I!==null&&I.setSize(i.width,i.height),this.setViewport(0,0,D,k)},this.getDrawingBufferSize=function(D){return D.set(ue*V,Me*V).floor()},this.setDrawingBufferSize=function(D,k,J){ue=D,Me=k,V=J,i.width=Math.floor(D*J),i.height=Math.floor(k*J),this.setViewport(0,0,D,k)},this.setEffects=function(D){if(M===f.UnsignedByteType){(0,f.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let k=0;k<D.length;k++)if(D[k].isOutputPass===!0){(0,f.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(q)},this.getViewport=function(D){return D.copy(Re)},this.setViewport=function(D,k,J,Z){D.isVector4?Re.set(D.x,D.y,D.z,D.w):Re.set(D,k,J,Z),Ee.viewport(q.copy(Re).multiplyScalar(ci()).round())},this.getScissor=function(D){return D.copy(je)},this.setScissor=function(D,k,J,Z){D.isVector4?je.set(D.x,D.y,D.z,D.w):je.set(D,k,J,Z),Ee.scissor(ne.copy(je).multiplyScalar(ci()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(D){Ee.setScissorTest(Be=D)},this.setOpaqueSort=function(D){$=D},this.setTransparentSort=function(D){Ge=D},this.getClearColor=function(D){return D.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(D=!0,k=!0,J=!0){let Z=0;if(D){let Q=!1;if(te!==null){let Se=te.texture.format;Q=b.has(Se)}if(Q){let Se=te.texture.type,De=m.has(Se),ye=z.getClearColor(),Ae=z.getClearAlpha(),Ne=ye.r,Xe=ye.g,nt=ye.b;De?(_[0]=Ne,_[1]=Xe,_[2]=nt,_[3]=Ae,j.clearBufferuiv(j.COLOR,0,_)):(S[0]=Ne,S[1]=Xe,S[2]=nt,S[3]=Ae,j.clearBufferiv(j.COLOR,0,S))}else Z|=j.COLOR_BUFFER_BIT}k&&(Z|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Z|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&j.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),B=D},this.dispose=function(){i.removeEventListener("webglcontextlost",ze,!1),i.removeEventListener("webglcontextrestored",Qe,!1),i.removeEventListener("webglcontextcreationerror",Te,!1),z.dispose(),xe.dispose(),re.dispose(),qe.dispose(),Fe.dispose(),N.dispose(),fe.dispose(),K.dispose(),_e.dispose(),Ue.dispose(),se.dispose(),he.dispose(),he.removeEventListener("sessionstart",O0),he.removeEventListener("sessionend",P0),Da.stop()};function ze(D){D.preventDefault(),(0,f.log)("WebGLRenderer: Context Lost."),U=!0}function Qe(){(0,f.log)("WebGLRenderer: Context Restored."),U=!1;let D=en.autoReset,k=ve.enabled,J=ve.autoUpdate,Z=ve.needsUpdate,Q=ve.type;$e(),en.autoReset=D,ve.enabled=k,ve.autoUpdate=J,ve.needsUpdate=Z,ve.type=Q}function Te(D){(0,f.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function mt(D){let k=D.target;k.removeEventListener("dispose",mt),ln(k)}function ln(D){Br(D),Fe.remove(D)}function Br(D){let k=Fe.get(D).programs;k!==void 0&&(k.forEach(function(J){se.releaseProgram(J)}),D.isShaderMaterial&&se.releaseShaderCache(D))}this.renderBufferDirect=function(D,k,J,Z,Q,Se){k===null&&(k=si);let De=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,ye=uT(D,k,J,Z,Q);Ee.setMaterial(Z,De);let Ae=J.index,Ne=1;if(Z.wireframe===!0){if(Ae=K.getWireframeAttribute(J),Ae===void 0)return;Ne=2}let Xe=J.drawRange,nt=J.attributes.position,Oe=Xe.start*Ne,it=(Xe.start+Xe.count)*Ne;Se!==null&&(Oe=Math.max(Oe,Se.start*Ne),it=Math.min(it,(Se.start+Se.count)*Ne)),Ae!==null?(Oe=Math.max(Oe,0),it=Math.min(it,Ae.count)):nt!=null&&(Oe=Math.max(Oe,0),it=Math.min(it,nt.count));let Yt=it-Oe;if(Yt<0||Yt===1/0)return;_e.setup(Q,Z,ye,J,Ae);let wt,St=ie;if(Ae!==null&&(wt=R.get(Ae),St=be,St.setIndex(wt)),Q.isMesh)Z.wireframe===!0?(Ee.setLineWidth(Z.wireframeLinewidth*ci()),St.setMode(j.LINES)):St.setMode(j.TRIANGLES);else if(Q.isLine){let Sn=Z.linewidth;Sn===void 0&&(Sn=1),Ee.setLineWidth(Sn*ci()),Q.isLineSegments?St.setMode(j.LINES):Q.isLineLoop?St.setMode(j.LINE_LOOP):St.setMode(j.LINE_STRIP)}else Q.isPoints?St.setMode(j.POINTS):Q.isSprite&&St.setMode(j.TRIANGLES);if(Q.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))St.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Sn=Q._multiDrawStarts,Pe=Q._multiDrawCounts,Cn=Q._multiDrawCount,lt=Ae?R.get(Ae).bytesPerElement:1,Oa=Fe.get(Z).currentProgram.getUniforms();for(let En=0;En<Cn;En++)Oa.setValue(j,"_gl_DrawID",En),St.render(Sn[En]/lt,Pe[En])}else if(Q.isInstancedMesh)St.renderInstances(Oe,Yt,Q.count);else if(J.isInstancedBufferGeometry){let Sn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pe=Math.min(J.instanceCount,Sn);St.renderInstances(Oe,Yt,Pe)}else St.render(Oe,Yt)};function D0(D,k,J,Z){B!==null&&D.isNodeMaterial&&B.setObject(Z,D),Tt===!0&&ae.setState(D,J,!1),D.transparent===!0&&D.side===f.DoubleSide&&D.forceSinglePass===!1?(D.side=f.BackSide,D.needsUpdate=!0,Ds(D,k,Z),D.side=f.FrontSide,D.needsUpdate=!0,Ds(D,k,Z),D.side=f.DoubleSide):Ds(D,k,Z)}this.compile=function(D,k,J=null){J===null&&(J=D),B!==null&&B.renderStart(D,k,J),A=re.get(J),A.init(k),T.push(A),J.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),D!==J&&D.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),Ht=this.localClippingEnabled,Tt=ae.init(this.clippingPlanes,Ht),Tt===!0&&ae.setGlobalState(this.clippingPlanes,k),B!==null&&ve.render(A.state.shadowsArray,J,k);let Z=new Set;return D.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Se=Q.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let ye=Se[De];D0(ye,J,k,Q),Z.add(ye)}else D0(Se,J,k,Q),Z.add(Se)}),A=T.pop(),B!==null&&B.renderEnd(),Z},this.compileAsync=function(D,k,J=null){let Z=this.compile(D,k,J);return new Promise(Q=>{function Se(){if(Z.forEach(function(De){let Ae=Fe.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&Z.delete(De)}),Z.size===0){Q(D);return}setTimeout(Se,10)}Ut.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ld=null;function lT(D){Ld&&Ld(D)}function O0(){Da.stop()}function P0(){Da.start()}let Da=new w_;Da.setAnimationLoop(lT),typeof self<"u"&&Da.setContext(self),this.setAnimationLoop=function(D){Ld=D,he.setAnimationLoop(D),D===null?Da.stop():Da.start()},he.addEventListener("sessionstart",O0),he.addEventListener("sessionend",P0),this.render=function(D,k){if(k!==void 0&&k.isCamera!==!0){(0,f.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(D,k);let J=he.enabled===!0&&he.isPresenting===!0,Z=I!==null&&(te===null||J)&&I.begin(O,te);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(k),k=he.getCamera()),D.isScene===!0&&D.onBeforeRender(O,D,k,te),A=re.get(D,T.length),A.init(k),A.state.textureUnits=qe.getTextureUnits(),T.push(A),Dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ht.setFromArrayCamera(k):Ve.setFromProjectionMatrix(Dt,f.WebGLCoordinateSystem,k.reversedDepth),Ht=this.localClippingEnabled,Tt=ae.init(this.clippingPlanes,Ht),E=xe.get(D,v.length),E.init(),v.push(E),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let De=O.xr.getDepthSensingMesh();De!==null&&Nd(De,k,-1/0,O.sortObjects)}Nd(D,k,0,O.sortObjects),E.finish(),B!==null&&B.updateLights(A.state.lightsArray),O.sortObjects===!0&&E.sort($,Ge),li=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,li&&z.addToRenderList(E,D),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&ae.beginShadows();let Q=A.state.shadowsArray;if(ve.render(Q,D,k),Tt===!0&&ae.endShadows(),(Z&&I.hasRenderPass())===!1){let De=E.opaque,ye=E.transmissive;if(A.setupLights(),k.isArrayCamera){let Ae=k.cameras;if(ye.length>0)for(let Ne=0,Xe=Ae.length;Ne<Xe;Ne++){let nt=Ae[Ne];N0(De,ye,D,nt)}li&&z.render(D);for(let Ne=0,Xe=Ae.length;Ne<Xe;Ne++){let nt=Ae[Ne];L0(E,D,nt,nt.viewport)}}else ye.length>0&&N0(De,ye,D,k),li&&z.render(D),L0(E,D,k)}te!==null&&F===0&&(qe.updateMultisampleRenderTarget(te),qe.updateRenderTargetMipmap(te)),Z&&I.end(O),D.isScene===!0&&D.onAfterRender(O,D,k),_e.resetDefaultState(),X=-1,ee=null,T.pop(),T.length>0?(A=T[T.length-1],qe.setTextureUnits(A.state.textureUnits),Tt===!0&&ae.setGlobalState(O.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,B!==null&&B.renderEnd()};function Nd(D,k,J,Z){if(D.visible===!1)return;if(D.layers.test(k.layers)){if(D.isGroup)J=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(k);else if(D.isLight)A.pushLight(D),D.castShadow&&A.pushShadow(D);else if(D.isSprite){let De=k.isArrayCamera?ht:Ve;if(!D.frustumCulled||D.intersectsFrustum(De)){Z&&sn.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Dt);let ye=fe.update(D),Ae=D.material;Ae.visible&&E.push(D,ye,Ae,J,sn.z,null,k)}}else if(D.isMesh||D.isLine||D.isPoints){let De=k.isArrayCamera?ht:Ve;if(!D.frustumCulled||D.intersectsFrustum(De)){let ye=fe.update(D),Ae=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),sn.copy(D.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),sn.copy(ye.boundingSphere.center)),sn.applyMatrix4(D.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ae)){let Ne=ye.groups;for(let Xe=0,nt=Ne.length;Xe<nt;Xe++){let Oe=Ne[Xe],it=Ae[Oe.materialIndex];it&&it.visible&&E.push(D,ye,it,J,sn.z,Oe,k)}}else Ae.visible&&E.push(D,ye,Ae,J,sn.z,null,k)}}}let Se=D.children;for(let De=0,ye=Se.length;De<ye;De++)Nd(Se[De],k,J,Z)}function L0(D,k,J,Z){let{opaque:Q,transmissive:Se,transparent:De}=D;A.setupLightsView(J),Tt===!0&&ae.setGlobalState(O.clippingPlanes,J),Z&&Ee.viewport(q.copy(Z)),Q.length>0&&Mc(Q,k,J),Se.length>0&&Mc(Se,k,J),De.length>0&&Mc(De,k,J),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function N0(D,k,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Z.id]===void 0){let Oe=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Z.id]=new f.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:Oe?f.HalfFloatType:f.UnsignedByteType,minFilter:f.LinearMipmapLinearFilter,samples:Math.max(4,It.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:f.ColorManagement.workingColorSpace})}let Se=A.state.transmissionRenderTarget[Z.id],De=Z.viewport||q;Se.setSize(De.z*O.transmissionResolutionScale,De.w*O.transmissionResolutionScale);let ye=O.getRenderTarget(),Ae=O.getActiveCubeFace(),Ne=O.getActiveMipmapLevel();O.setRenderTarget(Se),O.getClearColor(Y),ce=O.getClearAlpha(),ce<1&&O.setClearColor(16777215,.5),O.clear(),li&&z.render(J);let Xe=O.toneMapping;O.toneMapping=f.NoToneMapping;let nt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),A.setupLightsView(Z),Tt===!0&&ae.setGlobalState(O.clippingPlanes,Z),Mc(D,J,Z),qe.updateMultisampleRenderTarget(Se),qe.updateRenderTargetMipmap(Se),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let it=0,Yt=k.length;it<Yt;it++){let wt=k[it],{object:St,geometry:Sn,material:Pe,group:Cn}=wt;if(Pe.side===f.DoubleSide&&St.layers.test(Z.layers)){let lt=Pe.side;Pe.side=f.BackSide,Pe.needsUpdate=!0,U0(St,J,Z,Sn,Pe,Cn),Pe.side=lt,Pe.needsUpdate=!0,Oe=!0}}Oe===!0&&(qe.updateMultisampleRenderTarget(Se),qe.updateRenderTargetMipmap(Se))}O.setRenderTarget(ye,Ae,Ne),O.setClearColor(Y,ce),nt!==void 0&&(Z.viewport=nt),O.toneMapping=Xe}function Mc(D,k,J){let Z=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,Se=D.length;Q<Se;Q++){let De=D[Q],{object:ye,geometry:Ae,group:Ne}=De,Xe=De.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),ye.layers.test(J.layers)&&U0(ye,k,J,Ae,Xe,Ne)}}function U0(D,k,J,Z,Q,Se){B!==null&&Q.isNodeMaterial&&B.setObject(D,Q),D.onBeforeRender(O,k,J,Z,Q,Se),D.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Q.onBeforeRender(O,k,J,Z,D,Se),Q.transparent===!0&&Q.side===f.DoubleSide&&Q.forceSinglePass===!1?(Q.side=f.BackSide,Q.needsUpdate=!0,O.renderBufferDirect(J,k,Z,Q,D,Se),Q.side=f.FrontSide,Q.needsUpdate=!0,O.renderBufferDirect(J,k,Z,Q,D,Se),Q.side=f.DoubleSide):O.renderBufferDirect(J,k,Z,Q,D,Se),D.onAfterRender(O,k,J,Z,Q,Se)}function I0(D){let k=0;for(let J of D)J.texture!==null&&k++;return k}function Ds(D,k,J){k.isScene!==!0&&(k=si);let Z=Fe.get(D),Q=A.state.lights,Se=A.state.shadowsArray,De=Q.state.version,ye=se.getParameters(D,Q.state,Se,k,J,A.state.lightProbeGridArray),Ae=se.getProgramCacheKey(ye),Ne=Z.programs;Z.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let Xe=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Z.envMap=N.get(D.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&D.envMap===null?k.environmentRotation:D.envMapRotation,Ne===void 0&&(D.addEventListener("dispose",mt),Ne=new Map,Z.programs=Ne,Z.programVariants=new Map);let nt=Ne.get(Ae);if(nt!==void 0){if(Z.currentProgram===nt&&Z.lightsStateVersion===De)return F0(D,ye),nt}else ye.uniforms=se.getUniforms(D),B!==null&&D.isNodeMaterial&&B.build(D,J,ye),D.onBeforeCompile(ye,O),nt=se.acquireProgram(ye,Ae),Ne.set(Ae,nt),Z.uniforms=ye.uniforms;let Oe=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Oe.clippingPlanes=ae.uniform),F0(D,ye),Z.needsLights=dT(D),Z.lightsStateVersion=De,Z.needsLights&&(Oe.ambientLightColor.value=Q.state.ambient,Oe.lightProbe.value=Q.state.probe,Oe.sunLights.value=Q.state.sun,Oe.sunLightShadows.value=Q.state.sunShadow,Oe.directionalLights.value=Q.state.directional,Oe.directionalLightShadows.value=Q.state.directionalShadow,Oe.spotLights.value=Q.state.spot,Oe.spotLightShadows.value=Q.state.spotShadow,Oe.rectAreaLights.value=Q.state.rectArea,Oe.ltc_1.value=Q.state.rectAreaLTC1,Oe.ltc_2.value=Q.state.rectAreaLTC2,Oe.pointLights.value=Q.state.point,Oe.pointLightShadows.value=Q.state.pointShadow,Oe.hemisphereLights.value=Q.state.hemi,Oe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Oe.sunShadowCascade.value=Q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Q.state.spotLightMatrix,Oe.spotLightMap.value=Q.state.spotLightMap,Oe.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=I0(A.state.lightProbeGridArray),Z.currentProgram=nt,Z.uniformsList=null,nt}function cT(D,k,J,Z,Q){let Se=Fe.get(D),De=Se.currentProgram.id+","+Z+","+Q,ye=Se.programVariants.get(De);return ye===void 0?(ye=Ds(D,k,J),Se.programVariants.set(De,ye)):(Se.currentProgram=ye,Se.uniformsList=null,Se.outputColorSpace=Z,Se.toneMapping=Q),ye}function z0(D){if(D.uniformsList===null){let k=D.currentProgram.getUniforms();D.uniformsList=bo.seqWithValue(k.seq,D.uniforms)}return D.uniformsList}function F0(D,k){let J=Fe.get(D);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function uT(D,k,J,Z,Q){k.isScene!==!0&&(k=si),qe.resetTextureUnits();let Se=k.fog,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,ye=te===null?O.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:f.ColorManagement.workingColorSpace,Ae=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ne=N.get(Z.envMap||De,Ae),Xe=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,nt=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,Yt=!!J.morphAttributes.color,wt=f.NoToneMapping;Z.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(wt=O.toneMapping);let St=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Sn=St!==void 0?St.length:0,Pe=Fe.get(Z),Cn=A.state.lights;if(Tt===!0&&(Ht===!0||D!==ee)){let Gt=D===ee&&Z.id===X;ae.setState(Z,D,Gt)}let lt=!1,Oa=!1;Z.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Cn.state.version||Q.isBatchedMesh&&Pe.batching===!1||!Q.isBatchedMesh&&Pe.batching===!0||Q.isBatchedMesh&&Pe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Pe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Pe.instancing===!1||!Q.isInstancedMesh&&Pe.instancing===!0||Q.isSkinnedMesh&&Pe.skinning===!1||!Q.isSkinnedMesh&&Pe.skinning===!0||Q.isInstancedMesh&&Pe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Pe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Pe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Pe.instancingMorph===!1&&Q.morphTexture!==null||Pe.envMap!==Ne||Z.fog===!0&&Pe.fog!==Se||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ae.numPlanes||Pe.numIntersection!==ae.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==nt||Pe.morphTargets!==Oe||Pe.morphNormals!==it||Pe.morphColors!==Yt||Pe.morphTargetsCount!==Sn||Pe.numLightProbeGrids!==I0(A.state.lightProbeGridArray)?lt=!0:(Pe.outputColorSpace!==ye||Pe.toneMapping!==wt)&&(Oa=!0):(lt=!0,Pe.__version=Z.version);let En=Pe.currentProgram;(lt===!0||Oa===!0)&&(En=Oa===!0?cT(Z,k,Q,ye,wt):Ds(Z,k,Q),B&&Z.isNodeMaterial&&B.onUpdateProgram(Z,En,Pe));let Tc=!1,kr=!1,Pa=!1,st=En.getUniforms(),pn=Pe.uniforms;if(Ee.useProgram(En.program)&&(Tc=!0,kr=!0,Pa=!0),Z.id!==X&&(X=Z.id,kr=!0),Tc||ee!==D){Ee.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),st.setValue(j,"projectionMatrix",D.projectionMatrix),st.setValue(j,"viewMatrix",D.matrixWorldInverse);let cn=st.map.cameraPosition;cn!==void 0&&cn.setValue(j,Vi.setFromMatrixPosition(D.matrixWorld)),It.logarithmicDepthBuffer&&st.setValue(j,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&st.setValue(j,"isOrthographic",D.isOrthographicCamera===!0),ee!==D&&(ee=D,kr=!0,Pa=!0)}if(Pe.needsLights&&(Cn.state.sunShadowMap.length>0&&st.setValue(j,"sunShadowMap",Cn.state.sunShadowMap,qe),Cn.state.directionalShadowMap.length>0&&st.setValue(j,"directionalShadowMap",Cn.state.directionalShadowMap,qe),Cn.state.spotShadowMap.length>0&&st.setValue(j,"spotShadowMap",Cn.state.spotShadowMap,qe),Cn.state.pointShadowMap.length>0&&st.setValue(j,"pointShadowMap",Cn.state.pointShadowMap,qe)),Q.isSkinnedMesh){st.setOptional(j,Q,"bindMatrix"),st.setOptional(j,Q,"bindMatrixInverse");let Gt=Q.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),st.setValue(j,"boneTexture",Gt.boneTexture,qe))}Q.isBatchedMesh&&(st.setOptional(j,Q,"batchingTexture"),st.setValue(j,"batchingTexture",Q._matricesTexture,qe),st.setOptional(j,Q,"batchingIdTexture"),st.setValue(j,"batchingIdTexture",Q._indirectTexture,qe),st.setOptional(j,Q,"batchingColorTexture"),Q._colorsTexture!==null&&st.setValue(j,"batchingColorTexture",Q._colorsTexture,qe));let Ri=J.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&oe.update(Q,J,En),(kr||Pe.receiveShadow!==Q.receiveShadow)&&(Pe.receiveShadow=Q.receiveShadow,st.setValue(j,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(pn.envMapIntensity.value=k.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=RR()),kr){if(st.setValue(j,"toneMappingExposure",O.toneMappingExposure),Pe.needsLights&&fT(pn,Pa),Se&&Z.fog===!0&&ge.refreshFogUniforms(pn,Se),ge.refreshMaterialUniforms(pn,Z,V,Me,A.state.transmissionRenderTarget[D.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Gt=x,cn=0;for(let rr of A.state.lightProbeGridArray)rr.texture!==null&&(Gt.textures[cn]=rr.texture,Gt.min[cn]=rr.boundingBox.min,Gt.max[cn]=rr.boundingBox.max,Gt.resolution[cn]=rr.resolution,cn++);for(let rr in Gt)Gt[rr].length=cn;pn.probesSH.value=Gt.textures,pn.probesMin.value=Gt.min,pn.probesMax.value=Gt.max,pn.probesResolution.value=Gt.resolution}bo.upload(j,z0(Pe),pn,qe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(bo.upload(j,z0(Pe),pn,qe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&st.setValue(j,"center",Q.center),st.setValue(j,"modelViewMatrix",Q.modelViewMatrix),st.setValue(j,"normalMatrix",Q.normalMatrix),st.setValue(j,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let Gt=Z.uniformsGroups;for(let cn=0,rr=Gt.length;cn<rr;cn++){let k0=Gt[cn];Ue.update(k0,En),Ue.bind(k0,En)}}return En}function fT(D,k){D.ambientLightColor.needsUpdate=k,D.lightProbe.needsUpdate=k,D.sunLights.needsUpdate=k,D.sunLightShadows.needsUpdate=k,D.directionalLights.needsUpdate=k,D.directionalLightShadows.needsUpdate=k,D.pointLights.needsUpdate=k,D.pointLightShadows.needsUpdate=k,D.spotLights.needsUpdate=k,D.spotLightShadows.needsUpdate=k,D.rectAreaLights.needsUpdate=k,D.hemisphereLights.needsUpdate=k}function dT(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(D,k,J){let Z=Fe.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Fe.get(D.texture).__webglTexture=k,Fe.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,k){let J=Fe.get(D);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(D,k=0,J=0){te=D,P=k,F=J;let Z=null,Q=!1,Se=!1;if(D){let ye=Fe.get(D);if(ye.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(j.FRAMEBUFFER,ye.__webglFramebuffer),q.copy(D.viewport),ne.copy(D.scissor),de=D.scissorTest,Ee.viewport(q),Ee.scissor(ne),Ee.setScissorTest(de),X=-1;return}else if(ye.__webglFramebuffer===void 0)qe.setupRenderTarget(D);else if(ye.__hasExternalTextures)qe.rebindTextures(D,Fe.get(D.texture).__webglTexture,Fe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Xe=D.depthTexture;if(ye.__boundDepthTexture!==Xe){if(Xe!==null&&Fe.has(Xe)&&(D.width!==Xe.image.width||D.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(D)}}let Ae=D.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);let Ne=Fe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?Z=Ne[k][J]:Z=Ne[k],Q=!0):D.samples>0&&qe.useMultisampledRTT(D)===!1?Z=Fe.get(D).__webglMultisampledFramebuffer:Array.isArray(Ne)?Z=Ne[J]:Z=Ne,q.copy(D.viewport),ne.copy(D.scissor),de=D.scissorTest}else q.copy(Re).multiplyScalar(V).floor(),ne.copy(je).multiplyScalar(V).floor(),de=Be;if(J!==0&&(Z=W),Ee.bindFramebuffer(j.FRAMEBUFFER,Z)&&Ee.drawBuffers(D,Z),Ee.viewport(q),Ee.scissor(ne),Ee.setScissorTest(de),Q){let ye=Fe.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,J)}else if(Se){let ye=k;for(let Ae=0;Ae<D.textures.length;Ae++){let Ne=Fe.get(D.textures[Ae]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,J,ye)}}else if(D!==null&&J!==0){let ye=Fe.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ye.__webglTexture,J)}X=-1};function B0(D){let k=Fe.get(D);return(k.__readFormat!==D.format||k.__readType!==D.type)&&(k.__readFormat=D.format,k.__readType=D.type,k.__formatReadable=It.textureFormatReadable(D.format),k.__typeReadable=It.textureTypeReadable(D.type)),k}this.readRenderTargetPixels=function(D,k,J,Z,Q,Se,De,ye=0){if(!(D&&D.isWebGLRenderTarget)){(0,f.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Fe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){Ee.bindFramebuffer(j.FRAMEBUFFER,Ae);try{let Ne=D.textures[ye],Xe=Ne.format,nt=Ne.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ye);let Oe=B0(Ne);if(Oe.__formatReadable===!1){(0,f.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){(0,f.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=D.width-Z&&J>=0&&J<=D.height-Q&&j.readPixels(k,J,Z,Q,me.convert(Xe),me.convert(nt),Se)}finally{let Ne=te!==null?Fe.get(te).__webglFramebuffer:null;Ee.bindFramebuffer(j.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(D,k,J,Z,Q,Se,De,ye=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Fe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(k>=0&&k<=D.width-Z&&J>=0&&J<=D.height-Q){Ee.bindFramebuffer(j.FRAMEBUFFER,Ae);let Ne=D.textures[ye],Xe=Ne.format,nt=Ne.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ye);let Oe=B0(Ne);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,it),j.bufferData(j.PIXEL_PACK_BUFFER,Se.byteLength,j.STREAM_READ),j.readPixels(k,J,Z,Q,me.convert(Xe),me.convert(nt),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let Yt=te!==null?Fe.get(te).__webglFramebuffer:null;Ee.bindFramebuffer(j.FRAMEBUFFER,Yt);let wt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await(0,f.probeAsync)(j,wt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,it),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Se),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(it),j.deleteSync(wt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,k=null,J=0){let Z=Math.pow(2,-J),Q=Math.floor(D.image.width*Z),Se=Math.floor(D.image.height*Z),De=k!==null?k.x:0,ye=k!==null?k.y:0;qe.setTexture2D(D,0),j.copyTexSubImage2D(j.TEXTURE_2D,J,0,0,De,ye,Q,Se),Ee.unbindTexture()},this.copyTextureToTexture=function(D,k,J=null,Z=null,Q=0,Se=0){let De,ye,Ae,Ne,Xe,nt,Oe,it,Yt,wt=D.isCompressedTexture?D.mipmaps[Se]:D.image;if(J!==null)De=J.max.x-J.min.x,ye=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,Ne=J.min.x,Xe=J.min.y,nt=J.isBox3?J.min.z:0;else{let st=Math.pow(2,-Q);De=Math.floor(wt.width*st),ye=Math.floor(wt.height*st),D.isDataArrayTexture?Ae=wt.depth:D.isData3DTexture?Ae=Math.floor(wt.depth*st):Ae=1,Ne=0,Xe=0,nt=0}Z!==null?(Oe=Z.x,it=Z.y,Yt=Z.z):(Oe=0,it=0,Yt=0);let St=me.convert(k.format),Sn=me.convert(k.type),Pe;k.isData3DTexture?(qe.setTexture3D(k,0),Pe=j.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(qe.setTexture2DArray(k,0),Pe=j.TEXTURE_2D_ARRAY):(qe.setTexture2D(k,0),Pe=j.TEXTURE_2D),Ee.activeTexture(j.TEXTURE0),Ee.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,k.flipY),Ee.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ee.pixelStorei(j.UNPACK_ALIGNMENT,k.unpackAlignment);let Cn=Ee.getParameter(j.UNPACK_ROW_LENGTH),lt=Ee.getParameter(j.UNPACK_IMAGE_HEIGHT),Oa=Ee.getParameter(j.UNPACK_SKIP_PIXELS),En=Ee.getParameter(j.UNPACK_SKIP_ROWS),Tc=Ee.getParameter(j.UNPACK_SKIP_IMAGES);Ee.pixelStorei(j.UNPACK_ROW_LENGTH,wt.width),Ee.pixelStorei(j.UNPACK_IMAGE_HEIGHT,wt.height),Ee.pixelStorei(j.UNPACK_SKIP_PIXELS,Ne),Ee.pixelStorei(j.UNPACK_SKIP_ROWS,Xe),Ee.pixelStorei(j.UNPACK_SKIP_IMAGES,nt);let kr=D.isDataArrayTexture||D.isData3DTexture,Pa=k.isDataArrayTexture||k.isData3DTexture;if(D.isDepthTexture){let st=Fe.get(D),pn=Fe.get(k),Ri=Fe.get(st.__renderTarget),Gt=Fe.get(pn.__renderTarget);Ee.bindFramebuffer(j.READ_FRAMEBUFFER,Ri.__webglFramebuffer),Ee.bindFramebuffer(j.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let cn=0;cn<Ae;cn++)kr&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Fe.get(D).__webglTexture,Q,nt+cn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Fe.get(k).__webglTexture,Se,Yt+cn)),j.blitFramebuffer(Ne,Xe,Ne+De,Xe+ye,Oe,it,Oe+De,it+ye,j.DEPTH_BUFFER_BIT,j.NEAREST);Ee.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(Q!==0||D.isRenderTargetTexture||Fe.has(D)){let st=Fe.get(D),pn=Fe.get(k);Ee.bindFramebuffer(j.READ_FRAMEBUFFER,w),Ee.bindFramebuffer(j.DRAW_FRAMEBUFFER,L);for(let Ri=0;Ri<Ae;Ri++)kr?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,st.__webglTexture,Q,nt+Ri):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,st.__webglTexture,Q),Pa?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,pn.__webglTexture,Se,Yt+Ri):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,pn.__webglTexture,Se),Q!==0?j.blitFramebuffer(Ne,Xe,Ne+De,Xe+ye,Oe,it,Oe+De,it+ye,j.COLOR_BUFFER_BIT,j.NEAREST):Pa?j.copyTexSubImage3D(Pe,Se,Oe,it,Yt+Ri,Ne,Xe,De,ye):j.copyTexSubImage2D(Pe,Se,Oe,it,Ne,Xe,De,ye);Ee.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Pa?D.isDataTexture||D.isData3DTexture?j.texSubImage3D(Pe,Se,Oe,it,Yt,De,ye,Ae,St,Sn,wt.data):k.isCompressedArrayTexture?j.compressedTexSubImage3D(Pe,Se,Oe,it,Yt,De,ye,Ae,St,wt.data):j.texSubImage3D(Pe,Se,Oe,it,Yt,De,ye,Ae,St,Sn,wt):D.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Se,Oe,it,De,ye,St,Sn,wt.data):D.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Se,Oe,it,wt.width,wt.height,St,wt.data):j.texSubImage2D(j.TEXTURE_2D,Se,Oe,it,De,ye,St,Sn,wt);Ee.pixelStorei(j.UNPACK_ROW_LENGTH,Cn),Ee.pixelStorei(j.UNPACK_IMAGE_HEIGHT,lt),Ee.pixelStorei(j.UNPACK_SKIP_PIXELS,Oa),Ee.pixelStorei(j.UNPACK_SKIP_ROWS,En),Ee.pixelStorei(j.UNPACK_SKIP_IMAGES,Tc),Se===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&j.generateMipmap(Pe),Ee.unbindTexture()},this.initRenderTarget=function(D){Fe.get(D).__webglFramebuffer===void 0&&qe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?qe.setTextureCube(D,0):D.isData3DTexture?qe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?qe.setTexture2DArray(D,0):qe.setTexture2D(D,0),Ee.unbindTexture()},this.resetState=function(){P=0,F=0,te=null,Ee.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return f.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let i=this.getContext();i.drawingBufferColorSpace=f.ColorManagement._getDrawingBufferColorSpace(n),i.unpackColorSpace=f.ColorManagement._getUnpackColorSpace()}};var xo=new f.Plane,ar=new f.Vector2,z_=new f.Vector3,eh=new f.Vector2,Nc=new f.Vector2,Uc=new f.Vector3,th=new f.Vector3,F_=new f.Matrix4,B_=new f.Vector3,k_=new f.Vector3,Mn=null,Xi=null,or=[],Gr={NONE:-1,PAN:0,ROTATE:1},Ic=class extends C.Controls{constructor(n,i,r=null){super(i,r),this.objects=n,this.recursive=!0,this.transformGroup=!1,this.rotateSpeed=1,this.raycaster=new C.Raycaster,this.mouseButtons={LEFT:C.MOUSE.PAN,MIDDLE:C.MOUSE.PAN,RIGHT:C.MOUSE.ROTATE},this.touches={ONE:C.TOUCH.PAN},this._onPointerMove=DR.bind(this),this._onPointerDown=OR.bind(this),this._onPointerCancel=PR.bind(this),this._onContextMenu=LR.bind(this),r!==null&&this.connect(r)}connect(n){super.connect(n),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointerup",this._onPointerCancel),this.domElement.addEventListener("pointerleave",this._onPointerCancel),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointerup",this._onPointerCancel),this.domElement.removeEventListener("pointerleave",this._onPointerCancel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="",this.domElement.style.cursor=""}dispose(){this.disconnect()}_updatePointer(n){let i=this.domElement.getBoundingClientRect();ar.x=(n.clientX-i.left)/i.width*2-1,ar.y=-(n.clientY-i.top)/i.height*2+1}_updateState(n){let i;if(n.pointerType==="touch")i=this.touches.ONE;else switch(n.button){case 0:i=this.mouseButtons.LEFT;break;case 1:i=this.mouseButtons.MIDDLE;break;case 2:i=this.mouseButtons.RIGHT;break;default:i=null}switch(i){case C.MOUSE.PAN:case C.TOUCH.PAN:this.state=Gr.PAN;break;case C.MOUSE.ROTATE:case C.TOUCH.ROTATE:this.state=Gr.ROTATE;break;default:this.state=Gr.NONE}}};function DR(e){let n=this.object,i=this.domElement,r=this.raycaster;if(this.enabled!==!1){if(this._updatePointer(e),r.setFromCamera(ar,n),Mn)this.state===Gr.PAN?r.ray.intersectPlane(xo,Uc)&&(Mn.position.copy(Uc.sub(z_).applyMatrix4(F_)),this.dispatchEvent({type:"drag",object:Mn})):this.state===Gr.ROTATE&&(eh.subVectors(ar,Nc).multiplyScalar(this.rotateSpeed),Mn.rotateOnWorldAxis(B_,eh.x),Mn.rotateOnWorldAxis(k_.normalize(),-eh.y),this.dispatchEvent({type:"drag",object:Mn})),Nc.copy(ar);else if(e.pointerType==="mouse"||e.pointerType==="pen")if(or.length=0,r.setFromCamera(ar,n),r.intersectObjects(this.objects,this.recursive,or),or.length>0){let a=or[0].object;xo.setFromNormalAndCoplanarPoint(n.getWorldDirection(xo.normal),th.setFromMatrixPosition(a.matrixWorld)),Xi!==a&&Xi!==null&&(this.dispatchEvent({type:"hoveroff",object:Xi}),i.style.cursor="auto",Xi=null),Xi!==a&&(this.dispatchEvent({type:"hoveron",object:a}),i.style.cursor="pointer",Xi=a)}else Xi!==null&&(this.dispatchEvent({type:"hoveroff",object:Xi}),i.style.cursor="auto",Xi=null);Nc.copy(ar)}}function OR(e){let n=this.object,i=this.domElement,r=this.raycaster;this.enabled!==!1&&(this._updatePointer(e),this._updateState(e),or.length=0,r.setFromCamera(ar,n),r.intersectObjects(this.objects,this.recursive,or),or.length>0&&(this.transformGroup===!0?Mn=G_(or[0].object):Mn=or[0].object,xo.setFromNormalAndCoplanarPoint(n.getWorldDirection(xo.normal),th.setFromMatrixPosition(Mn.matrixWorld)),r.ray.intersectPlane(xo,Uc)&&(this.state===Gr.PAN?(F_.copy(Mn.parent.matrixWorld).invert(),z_.copy(Uc).sub(th.setFromMatrixPosition(Mn.matrixWorld)),i.style.cursor="move",this.dispatchEvent({type:"dragstart",object:Mn})):this.state===Gr.ROTATE&&(B_.set(0,1,0).applyQuaternion(n.quaternion).normalize(),k_.set(1,0,0).applyQuaternion(n.quaternion).normalize(),i.style.cursor="move",this.dispatchEvent({type:"dragstart",object:Mn})))),Nc.copy(ar))}function PR(){this.enabled!==!1&&(Mn&&(this.dispatchEvent({type:"dragend",object:Mn}),Mn=null),this.domElement.style.cursor=Xi?"pointer":"auto",this.state=Gr.NONE)}function LR(e){this.enabled!==!1&&e.preventDefault()}function G_(e,n=null){return e.isGroup&&(n=e),e.parent===null?n:G_(e.parent,n)}function Is(e,n,i){var r,a=1;e==null&&(e=0),n==null&&(n=0),i==null&&(i=0);function o(){var s,l=r.length,c,u=0,d=0,p=0;for(s=0;s<l;++s)c=r[s],u+=c.x||0,d+=c.y||0,p+=c.z||0;for(u=(u/l-e)*a,d=(d/l-n)*a,p=(p/l-i)*a,s=0;s<l;++s)c=r[s],u&&(c.x-=u),d&&(c.y-=d),p&&(c.z-=p)}return o.initialize=function(s){r=s},o.x=function(s){return arguments.length?(e=+s,o):e},o.y=function(s){return arguments.length?(n=+s,o):n},o.z=function(s){return arguments.length?(i=+s,o):i},o.strength=function(s){return arguments.length?(a=+s,o):a},o}function H_(e){let n=+this._x.call(null,e);return V_(this.cover(n),n,e)}function V_(e,n,i){if(isNaN(n))return e;var r,a=e._root,o={data:i},s=e._x0,l=e._x1,c,u,d,p,g;if(!a)return e._root=o,e;for(;a.length;)if((d=n>=(c=(s+l)/2))?s=c:l=c,r=a,!(a=a[p=+d]))return r[p]=o,e;if(u=+e._x.call(null,a.data),n===u)return o.next=a,r?r[p]=o:e._root=o,e;do r=r?r[p]=new Array(2):e._root=new Array(2),(d=n>=(c=(s+l)/2))?s=c:l=c;while((p=+d)==(g=+(u>=c)));return r[g]=a,r[p]=o,e}function j_(e){Array.isArray(e)||(e=Array.from(e));let n=e.length,i=new Float64Array(n),r=1/0,a=-1/0;for(let o=0,s;o<n;++o)isNaN(s=+this._x.call(null,e[o]))||(i[o]=s,s<r&&(r=s),s>a&&(a=s));if(r>a)return this;this.cover(r).cover(a);for(let o=0;o<n;++o)V_(this,i[o],e[o]);return this}function q_(e){if(isNaN(e=+e))return this;var n=this._x0,i=this._x1;if(isNaN(n))i=(n=Math.floor(e))+1;else{for(var r=i-n||1,a=this._root,o,s;n>e||e>=i;)switch(s=+(e<n),o=new Array(2),o[s]=a,a=o,r*=2,s){case 0:i=n+r;break;case 1:n=i-r;break}this._root&&this._root.length&&(this._root=a)}return this._x0=n,this._x1=i,this}function X_(){var e=[];return this.visit(function(n){if(!n.length)do e.push(n.data);while(n=n.next)}),e}function W_(e){return arguments.length?this.cover(+e[0][0]).cover(+e[1][0]):isNaN(this._x0)?void 0:[[this._x0],[this._x1]]}function di(e,n,i){this.node=e,this.x0=n,this.x1=i}function Y_(e,n){var i,r=this._x0,a,o,s=this._x1,l=[],c=this._root,u,d;for(c&&l.push(new di(c,r,s)),n==null?n=1/0:(r=e-n,s=e+n);u=l.pop();)if(!(!(c=u.node)||(a=u.x0)>s||(o=u.x1)<r))if(c.length){var p=(a+o)/2;l.push(new di(c[1],p,o),new di(c[0],a,p)),(d=+(e>=p))&&(u=l[l.length-1],l[l.length-1]=l[l.length-1-d],l[l.length-1-d]=u)}else{var g=Math.abs(e-+this._x.call(null,c.data));g<n&&(n=g,r=e-g,s=e+g,i=c.data)}return i}function Z_(e){if(isNaN(c=+this._x.call(null,e)))return this;var n,i=this._root,r,a,o,s=this._x0,l=this._x1,c,u,d,p,g;if(!i)return this;if(i.length)for(;;){if((d=c>=(u=(s+l)/2))?s=u:l=u,n=i,!(i=i[p=+d]))return this;if(!i.length)break;n[p+1&1]&&(r=n,g=p)}for(;i.data!==e;)if(a=i,!(i=i.next))return this;return(o=i.next)&&delete i.next,a?(o?a.next=o:delete a.next,this):n?(o?n[p]=o:delete n[p],(i=n[0]||n[1])&&i===(n[1]||n[0])&&!i.length&&(r?r[g]=i:this._root=i),this):(this._root=o,this)}function K_(e){for(var n=0,i=e.length;n<i;++n)this.remove(e[n]);return this}function Q_(){return this._root}function $_(){var e=0;return this.visit(function(n){if(!n.length)do++e;while(n=n.next)}),e}function J_(e){var n=[],i,r=this._root,a,o,s;for(r&&n.push(new di(r,this._x0,this._x1));i=n.pop();)if(!e(r=i.node,o=i.x0,s=i.x1)&&r.length){var l=(o+s)/2;(a=r[1])&&n.push(new di(a,l,s)),(a=r[0])&&n.push(new di(a,o,l))}return this}function ev(e){var n=[],i=[],r;for(this._root&&n.push(new di(this._root,this._x0,this._x1));r=n.pop();){var a=r.node;if(a.length){var o,s=r.x0,l=r.x1,c=(s+l)/2;(o=a[0])&&n.push(new di(o,s,c)),(o=a[1])&&n.push(new di(o,c,l))}i.push(r)}for(;r=i.pop();)e(r.node,r.x0,r.x1);return this}function tv(e){return e[0]}function nv(e){return arguments.length?(this._x=e,this):this._x}function zs(e,n){var i=new nh(n??tv,NaN,NaN);return e==null?i:i.addAll(e)}function nh(e,n,i){this._x=e,this._x0=n,this._x1=i,this._root=void 0}function iv(e){for(var n={data:e.data},i=n;e=e.next;)i=i.next={data:e.data};return n}var Un=zs.prototype=nh.prototype;Un.copy=function(){var e=new nh(this._x,this._x0,this._x1),n=this._root,i,r;if(!n)return e;if(!n.length)return e._root=iv(n),e;for(i=[{source:n,target:e._root=new Array(2)}];n=i.pop();)for(var a=0;a<2;++a)(r=n.source[a])&&(r.length?i.push({source:r,target:n.target[a]=new Array(2)}):n.target[a]=iv(r));return e};Un.add=H_;Un.addAll=j_;Un.cover=q_;Un.data=X_;Un.extent=W_;Un.find=Y_;Un.remove=Z_;Un.removeAll=K_;Un.root=Q_;Un.size=$_;Un.visit=J_;Un.visitAfter=ev;Un.x=nv;function NR(e){let n=+this._x.call(null,e),i=+this._y.call(null,e);return av(this.cover(n,i),n,i,e)}function av(e,n,i,r){if(isNaN(n)||isNaN(i))return e;var a,o=e._root,s={data:r},l=e._x0,c=e._y0,u=e._x1,d=e._y1,p,g,h,y,M,b,m,_;if(!o)return e._root=s,e;for(;o.length;)if((M=n>=(p=(l+u)/2))?l=p:u=p,(b=i>=(g=(c+d)/2))?c=g:d=g,a=o,!(o=o[m=b<<1|M]))return a[m]=s,e;if(h=+e._x.call(null,o.data),y=+e._y.call(null,o.data),n===h&&i===y)return s.next=o,a?a[m]=s:e._root=s,e;do a=a?a[m]=new Array(4):e._root=new Array(4),(M=n>=(p=(l+u)/2))?l=p:u=p,(b=i>=(g=(c+d)/2))?c=g:d=g;while((m=b<<1|M)===(_=(y>=g)<<1|h>=p));return a[_]=o,a[m]=s,e}function UR(e){Array.isArray(e)||(e=Array.from(e));let n=e.length,i=new Float64Array(n),r=new Float64Array(n),a=1/0,o=a,s=-a,l=s;for(let c=0,u,d,p;c<n;++c){if(isNaN(d=+this._x.call(null,u=e[c]))||isNaN(p=+this._y.call(null,u))){i[c]=NaN;continue}i[c]=d,r[c]=p,d<a&&(a=d),d>s&&(s=d),p<o&&(o=p),p>l&&(l=p)}if(a>s||o>l)return this;this.cover(a,o).cover(s,l);for(let c=0;c<n;++c)av(this,i[c],r[c],e[c]);return this}function IR(e,n){if(isNaN(e=+e)||isNaN(n=+n))return this;var i=this._x0,r=this._y0,a=this._x1,o=this._y1;if(isNaN(i))a=(i=Math.floor(e))+1,o=(r=Math.floor(n))+1;else{for(var s=a-i||1,l=this._root,c,u;i>e||e>=a||r>n||n>=o;)switch(u=(n<r)<<1|e<i,c=new Array(4),c[u]=l,l=c,s*=2,u){case 0:a=i+s,o=r+s;break;case 1:i=a-s,o=r+s;break;case 2:a=i+s,r=o-s;break;case 3:i=a-s,r=o-s;break}this._root&&this._root.length&&(this._root=l)}return this._x0=i,this._y0=r,this._x1=a,this._y1=o,this}function zR(){var e=[];return this.visit(function(n){if(!n.length)do e.push(n.data);while(n=n.next)}),e}function FR(e){return arguments.length?this.cover(+e[0][0],+e[0][1]).cover(+e[1][0],+e[1][1]):isNaN(this._x0)?void 0:[[this._x0,this._y0],[this._x1,this._y1]]}function Rn(e,n,i,r,a){this.node=e,this.x0=n,this.y0=i,this.x1=r,this.y1=a}function BR(e,n,i){var r,a=this._x0,o=this._y0,s,l,c,u,d=this._x1,p=this._y1,g=[],h=this._root,y,M;for(h&&g.push(new Rn(h,a,o,d,p)),i==null?i=1/0:(a=e-i,o=n-i,d=e+i,p=n+i,i*=i);y=g.pop();)if(!(!(h=y.node)||(s=y.x0)>d||(l=y.y0)>p||(c=y.x1)<a||(u=y.y1)<o))if(h.length){var b=(s+c)/2,m=(l+u)/2;g.push(new Rn(h[3],b,m,c,u),new Rn(h[2],s,m,b,u),new Rn(h[1],b,l,c,m),new Rn(h[0],s,l,b,m)),(M=(n>=m)<<1|e>=b)&&(y=g[g.length-1],g[g.length-1]=g[g.length-1-M],g[g.length-1-M]=y)}else{var _=e-+this._x.call(null,h.data),S=n-+this._y.call(null,h.data),x=_*_+S*S;if(x<i){var E=Math.sqrt(i=x);a=e-E,o=n-E,d=e+E,p=n+E,r=h.data}}return r}function kR(e){if(isNaN(d=+this._x.call(null,e))||isNaN(p=+this._y.call(null,e)))return this;var n,i=this._root,r,a,o,s=this._x0,l=this._y0,c=this._x1,u=this._y1,d,p,g,h,y,M,b,m;if(!i)return this;if(i.length)for(;;){if((y=d>=(g=(s+c)/2))?s=g:c=g,(M=p>=(h=(l+u)/2))?l=h:u=h,n=i,!(i=i[b=M<<1|y]))return this;if(!i.length)break;(n[b+1&3]||n[b+2&3]||n[b+3&3])&&(r=n,m=b)}for(;i.data!==e;)if(a=i,!(i=i.next))return this;return(o=i.next)&&delete i.next,a?(o?a.next=o:delete a.next,this):n?(o?n[b]=o:delete n[b],(i=n[0]||n[1]||n[2]||n[3])&&i===(n[3]||n[2]||n[1]||n[0])&&!i.length&&(r?r[m]=i:this._root=i),this):(this._root=o,this)}function GR(e){for(var n=0,i=e.length;n<i;++n)this.remove(e[n]);return this}function HR(){return this._root}function VR(){var e=0;return this.visit(function(n){if(!n.length)do++e;while(n=n.next)}),e}function jR(e){var n=[],i,r=this._root,a,o,s,l,c;for(r&&n.push(new Rn(r,this._x0,this._y0,this._x1,this._y1));i=n.pop();)if(!e(r=i.node,o=i.x0,s=i.y0,l=i.x1,c=i.y1)&&r.length){var u=(o+l)/2,d=(s+c)/2;(a=r[3])&&n.push(new Rn(a,u,d,l,c)),(a=r[2])&&n.push(new Rn(a,o,d,u,c)),(a=r[1])&&n.push(new Rn(a,u,s,l,d)),(a=r[0])&&n.push(new Rn(a,o,s,u,d))}return this}function qR(e){var n=[],i=[],r;for(this._root&&n.push(new Rn(this._root,this._x0,this._y0,this._x1,this._y1));r=n.pop();){var a=r.node;if(a.length){var o,s=r.x0,l=r.y0,c=r.x1,u=r.y1,d=(s+c)/2,p=(l+u)/2;(o=a[0])&&n.push(new Rn(o,s,l,d,p)),(o=a[1])&&n.push(new Rn(o,d,l,c,p)),(o=a[2])&&n.push(new Rn(o,s,p,d,u)),(o=a[3])&&n.push(new Rn(o,d,p,c,u))}i.push(r)}for(;r=i.pop();)e(r.node,r.x0,r.y0,r.x1,r.y1);return this}function XR(e){return e[0]}function WR(e){return arguments.length?(this._x=e,this):this._x}function YR(e){return e[1]}function ZR(e){return arguments.length?(this._y=e,this):this._y}function ih(e,n,i){var r=new rh(n??XR,i??YR,NaN,NaN,NaN,NaN);return e==null?r:r.addAll(e)}function rh(e,n,i,r,a,o){this._x=e,this._y=n,this._x0=i,this._y0=r,this._x1=a,this._y1=o,this._root=void 0}function rv(e){for(var n={data:e.data},i=n;e=e.next;)i=i.next={data:e.data};return n}var Dn=ih.prototype=rh.prototype;Dn.copy=function(){var e=new rh(this._x,this._y,this._x0,this._y0,this._x1,this._y1),n=this._root,i,r;if(!n)return e;if(!n.length)return e._root=rv(n),e;for(i=[{source:n,target:e._root=new Array(4)}];n=i.pop();)for(var a=0;a<4;++a)(r=n.source[a])&&(r.length?i.push({source:r,target:n.target[a]=new Array(4)}):n.target[a]=rv(r));return e};Dn.add=NR;Dn.addAll=UR;Dn.cover=IR;Dn.data=zR;Dn.extent=FR;Dn.find=BR;Dn.remove=kR;Dn.removeAll=GR;Dn.root=HR;Dn.size=VR;Dn.visit=jR;Dn.visitAfter=qR;Dn.x=WR;Dn.y=ZR;function ov(e){let n=+this._x.call(null,e),i=+this._y.call(null,e),r=+this._z.call(null,e);return sv(this.cover(n,i,r),n,i,r,e)}function sv(e,n,i,r,a){if(isNaN(n)||isNaN(i)||isNaN(r))return e;var o,s=e._root,l={data:a},c=e._x0,u=e._y0,d=e._z0,p=e._x1,g=e._y1,h=e._z1,y,M,b,m,_,S,x,E,A,v,T;if(!s)return e._root=l,e;for(;s.length;)if((x=n>=(y=(c+p)/2))?c=y:p=y,(E=i>=(M=(u+g)/2))?u=M:g=M,(A=r>=(b=(d+h)/2))?d=b:h=b,o=s,!(s=s[v=A<<2|E<<1|x]))return o[v]=l,e;if(m=+e._x.call(null,s.data),_=+e._y.call(null,s.data),S=+e._z.call(null,s.data),n===m&&i===_&&r===S)return l.next=s,o?o[v]=l:e._root=l,e;do o=o?o[v]=new Array(8):e._root=new Array(8),(x=n>=(y=(c+p)/2))?c=y:p=y,(E=i>=(M=(u+g)/2))?u=M:g=M,(A=r>=(b=(d+h)/2))?d=b:h=b;while((v=A<<2|E<<1|x)===(T=(S>=b)<<2|(_>=M)<<1|m>=y));return o[T]=s,o[v]=l,e}function lv(e){Array.isArray(e)||(e=Array.from(e));let n=e.length,i=new Float64Array(n),r=new Float64Array(n),a=new Float64Array(n),o=1/0,s=1/0,l=1/0,c=-1/0,u=-1/0,d=-1/0;for(let p=0,g,h,y,M;p<n;++p)isNaN(h=+this._x.call(null,g=e[p]))||isNaN(y=+this._y.call(null,g))||isNaN(M=+this._z.call(null,g))||(i[p]=h,r[p]=y,a[p]=M,h<o&&(o=h),h>c&&(c=h),y<s&&(s=y),y>u&&(u=y),M<l&&(l=M),M>d&&(d=M));if(o>c||s>u||l>d)return this;this.cover(o,s,l).cover(c,u,d);for(let p=0;p<n;++p)sv(this,i[p],r[p],a[p],e[p]);return this}function cv(e,n,i){if(isNaN(e=+e)||isNaN(n=+n)||isNaN(i=+i))return this;var r=this._x0,a=this._y0,o=this._z0,s=this._x1,l=this._y1,c=this._z1;if(isNaN(r))s=(r=Math.floor(e))+1,l=(a=Math.floor(n))+1,c=(o=Math.floor(i))+1;else{for(var u=s-r||1,d=this._root,p,g;r>e||e>=s||a>n||n>=l||o>i||i>=c;)switch(g=(i<o)<<2|(n<a)<<1|e<r,p=new Array(8),p[g]=d,d=p,u*=2,g){case 0:s=r+u,l=a+u,c=o+u;break;case 1:r=s-u,l=a+u,c=o+u;break;case 2:s=r+u,a=l-u,c=o+u;break;case 3:r=s-u,a=l-u,c=o+u;break;case 4:s=r+u,l=a+u,o=c-u;break;case 5:r=s-u,l=a+u,o=c-u;break;case 6:s=r+u,a=l-u,o=c-u;break;case 7:r=s-u,a=l-u,o=c-u;break}this._root&&this._root.length&&(this._root=d)}return this._x0=r,this._y0=a,this._z0=o,this._x1=s,this._y1=l,this._z1=c,this}function uv(){var e=[];return this.visit(function(n){if(!n.length)do e.push(n.data);while(n=n.next)}),e}function fv(e){return arguments.length?this.cover(+e[0][0],+e[0][1],+e[0][2]).cover(+e[1][0],+e[1][1],+e[1][2]):isNaN(this._x0)?void 0:[[this._x0,this._y0,this._z0],[this._x1,this._y1,this._z1]]}function pt(e,n,i,r,a,o,s){this.node=e,this.x0=n,this.y0=i,this.z0=r,this.x1=a,this.y1=o,this.z1=s}function dv(e,n,i,r){var a,o=this._x0,s=this._y0,l=this._z0,c,u,d,p,g,h,y=this._x1,M=this._y1,b=this._z1,m=[],_=this._root,S,x;for(_&&m.push(new pt(_,o,s,l,y,M,b)),r==null?r=1/0:(o=e-r,s=n-r,l=i-r,y=e+r,M=n+r,b=i+r,r*=r);S=m.pop();)if(!(!(_=S.node)||(c=S.x0)>y||(u=S.y0)>M||(d=S.z0)>b||(p=S.x1)<o||(g=S.y1)<s||(h=S.z1)<l))if(_.length){var E=(c+p)/2,A=(u+g)/2,v=(d+h)/2;m.push(new pt(_[7],E,A,v,p,g,h),new pt(_[6],c,A,v,E,g,h),new pt(_[5],E,u,v,p,A,h),new pt(_[4],c,u,v,E,A,h),new pt(_[3],E,A,d,p,g,v),new pt(_[2],c,A,d,E,g,v),new pt(_[1],E,u,d,p,A,v),new pt(_[0],c,u,d,E,A,v)),(x=(i>=v)<<2|(n>=A)<<1|e>=E)&&(S=m[m.length-1],m[m.length-1]=m[m.length-1-x],m[m.length-1-x]=S)}else{var T=e-+this._x.call(null,_.data),I=n-+this._y.call(null,_.data),O=i-+this._z.call(null,_.data),U=T*T+I*I+O*O;if(U<r){var B=Math.sqrt(r=U);o=e-B,s=n-B,l=i-B,y=e+B,M=n+B,b=i+B,a=_.data}}return a}var KR=(e,n,i,r,a,o)=>Math.sqrt((e-r)**2+(n-a)**2+(i-o)**2);function hv(e,n,i,r){let a=[],o=e-r,s=n-r,l=i-r,c=e+r,u=n+r,d=i+r;return this.visit((p,g,h,y,M,b,m)=>{if(!p.length)do{let _=p.data;KR(e,n,i,this._x(_),this._y(_),this._z(_))<=r&&a.push(_)}while(p=p.next);return g>c||h>u||y>d||M<o||b<s||m<l}),a}function pv(e){if(isNaN(g=+this._x.call(null,e))||isNaN(h=+this._y.call(null,e))||isNaN(y=+this._z.call(null,e)))return this;var n,i=this._root,r,a,o,s=this._x0,l=this._y0,c=this._z0,u=this._x1,d=this._y1,p=this._z1,g,h,y,M,b,m,_,S,x,E,A;if(!i)return this;if(i.length)for(;;){if((_=g>=(M=(s+u)/2))?s=M:u=M,(S=h>=(b=(l+d)/2))?l=b:d=b,(x=y>=(m=(c+p)/2))?c=m:p=m,n=i,!(i=i[E=x<<2|S<<1|_]))return this;if(!i.length)break;(n[E+1&7]||n[E+2&7]||n[E+3&7]||n[E+4&7]||n[E+5&7]||n[E+6&7]||n[E+7&7])&&(r=n,A=E)}for(;i.data!==e;)if(a=i,!(i=i.next))return this;return(o=i.next)&&delete i.next,a?(o?a.next=o:delete a.next,this):n?(o?n[E]=o:delete n[E],(i=n[0]||n[1]||n[2]||n[3]||n[4]||n[5]||n[6]||n[7])&&i===(n[7]||n[6]||n[5]||n[4]||n[3]||n[2]||n[1]||n[0])&&!i.length&&(r?r[A]=i:this._root=i),this):(this._root=o,this)}function mv(e){for(var n=0,i=e.length;n<i;++n)this.remove(e[n]);return this}function gv(){return this._root}function _v(){var e=0;return this.visit(function(n){if(!n.length)do++e;while(n=n.next)}),e}function vv(e){var n=[],i,r=this._root,a,o,s,l,c,u,d;for(r&&n.push(new pt(r,this._x0,this._y0,this._z0,this._x1,this._y1,this._z1));i=n.pop();)if(!e(r=i.node,o=i.x0,s=i.y0,l=i.z0,c=i.x1,u=i.y1,d=i.z1)&&r.length){var p=(o+c)/2,g=(s+u)/2,h=(l+d)/2;(a=r[7])&&n.push(new pt(a,p,g,h,c,u,d)),(a=r[6])&&n.push(new pt(a,o,g,h,p,u,d)),(a=r[5])&&n.push(new pt(a,p,s,h,c,g,d)),(a=r[4])&&n.push(new pt(a,o,s,h,p,g,d)),(a=r[3])&&n.push(new pt(a,p,g,l,c,u,h)),(a=r[2])&&n.push(new pt(a,o,g,l,p,u,h)),(a=r[1])&&n.push(new pt(a,p,s,l,c,g,h)),(a=r[0])&&n.push(new pt(a,o,s,l,p,g,h))}return this}function bv(e){var n=[],i=[],r;for(this._root&&n.push(new pt(this._root,this._x0,this._y0,this._z0,this._x1,this._y1,this._z1));r=n.pop();){var a=r.node;if(a.length){var o,s=r.x0,l=r.y0,c=r.z0,u=r.x1,d=r.y1,p=r.z1,g=(s+u)/2,h=(l+d)/2,y=(c+p)/2;(o=a[0])&&n.push(new pt(o,s,l,c,g,h,y)),(o=a[1])&&n.push(new pt(o,g,l,c,u,h,y)),(o=a[2])&&n.push(new pt(o,s,h,c,g,d,y)),(o=a[3])&&n.push(new pt(o,g,h,c,u,d,y)),(o=a[4])&&n.push(new pt(o,s,l,y,g,h,p)),(o=a[5])&&n.push(new pt(o,g,l,y,u,h,p)),(o=a[6])&&n.push(new pt(o,s,h,y,g,d,p)),(o=a[7])&&n.push(new pt(o,g,h,y,u,d,p))}i.push(r)}for(;r=i.pop();)e(r.node,r.x0,r.y0,r.z0,r.x1,r.y1,r.z1);return this}function yv(e){return e[0]}function xv(e){return arguments.length?(this._x=e,this):this._x}function Sv(e){return e[1]}function Ev(e){return arguments.length?(this._y=e,this):this._y}function Mv(e){return e[2]}function Tv(e){return arguments.length?(this._z=e,this):this._z}function Fs(e,n,i,r){var a=new ah(n??yv,i??Sv,r??Mv,NaN,NaN,NaN,NaN,NaN,NaN);return e==null?a:a.addAll(e)}function ah(e,n,i,r,a,o,s,l,c){this._x=e,this._y=n,this._z=i,this._x0=r,this._y0=a,this._z0=o,this._x1=s,this._y1=l,this._z1=c,this._root=void 0}function wv(e){for(var n={data:e.data},i=n;e=e.next;)i=i.next={data:e.data};return n}var mn=Fs.prototype=ah.prototype;mn.copy=function(){var e=new ah(this._x,this._y,this._z,this._x0,this._y0,this._z0,this._x1,this._y1,this._z1),n=this._root,i,r;if(!n)return e;if(!n.length)return e._root=wv(n),e;for(i=[{source:n,target:e._root=new Array(8)}];n=i.pop();)for(var a=0;a<8;++a)(r=n.source[a])&&(r.length?i.push({source:r,target:n.target[a]=new Array(8)}):n.target[a]=wv(r));return e};mn.add=ov;mn.addAll=lv;mn.cover=cv;mn.data=uv;mn.extent=fv;mn.find=dv;mn.findAllWithinRadius=hv;mn.remove=pv;mn.removeAll=mv;mn.root=gv;mn.size=_v;mn.visit=vv;mn.visitAfter=bv;mn.x=xv;mn.y=Ev;mn.z=Tv;function hi(e){return function(){return e}}function Di(e){return(e()-.5)*1e-6}function QR(e){return e.index}function Av(e,n){var i=e.get(n);if(!i)throw new Error("node not found: "+n);return i}function Bs(e){var n=QR,i=g,r,a=hi(30),o,s,l,c,u,d,p=1;e==null&&(e=[]);function g(m){return 1/Math.min(c[m.source.index],c[m.target.index])}function h(m){for(var _=0,S=e.length;_<p;++_)for(var x=0,E,A,v,T=0,I=0,O=0,U,B;x<S;++x)E=e[x],A=E.source,v=E.target,T=v.x+v.vx-A.x-A.vx||Di(d),l>1&&(I=v.y+v.vy-A.y-A.vy||Di(d)),l>2&&(O=v.z+v.vz-A.z-A.vz||Di(d)),U=Math.sqrt(T*T+I*I+O*O),U=(U-o[x])/U*m*r[x],T*=U,I*=U,O*=U,v.vx-=T*(B=u[x]),l>1&&(v.vy-=I*B),l>2&&(v.vz-=O*B),A.vx+=T*(B=1-B),l>1&&(A.vy+=I*B),l>2&&(A.vz+=O*B)}function y(){if(s){var m,_=s.length,S=e.length,x=new Map(s.map((A,v)=>[n(A,v,s),A])),E;for(m=0,c=new Array(_);m<S;++m)E=e[m],E.index=m,typeof E.source!="object"&&(E.source=Av(x,E.source)),typeof E.target!="object"&&(E.target=Av(x,E.target)),c[E.source.index]=(c[E.source.index]||0)+1,c[E.target.index]=(c[E.target.index]||0)+1;for(m=0,u=new Array(S);m<S;++m)E=e[m],u[m]=c[E.source.index]/(c[E.source.index]+c[E.target.index]);r=new Array(S),M(),o=new Array(S),b()}}function M(){if(s)for(var m=0,_=e.length;m<_;++m)r[m]=+i(e[m],m,e)}function b(){if(s)for(var m=0,_=e.length;m<_;++m)o[m]=+a(e[m],m,e)}return h.initialize=function(m,..._){s=m,d=_.find(S=>typeof S=="function")||Math.random,l=_.find(S=>[1,2,3].includes(S))||2,y()},h.links=function(m){return arguments.length?(e=m,y(),h):e},h.id=function(m){return arguments.length?(n=m,h):n},h.iterations=function(m){return arguments.length?(p=+m,h):p},h.strength=function(m){return arguments.length?(i=typeof m=="function"?m:hi(+m),M(),h):i},h.distance=function(m){return arguments.length?(a=typeof m=="function"?m:hi(+m),b(),h):a},h}var $R={value:()=>{}};function sr(){for(var e=0,n=arguments.length,i={},r;e<n;++e){if(!(r=arguments[e]+"")||r in i||/[\s.]/.test(r))throw new Error("illegal type: "+r);i[r]=[]}return new zc(i)}function zc(e){this._=e}function JR(e,n){return e.trim().split(/^|\s+/).map(function(i){var r="",a=i.indexOf(".");if(a>=0&&(r=i.slice(a+1),i=i.slice(0,a)),i&&!n.hasOwnProperty(i))throw new Error("unknown type: "+i);return{type:i,name:r}})}zc.prototype=sr.prototype={constructor:zc,on:function(e,n){var i=this._,r=JR(e+"",i),a,o=-1,s=r.length;if(arguments.length<2){for(;++o<s;)if((a=(e=r[o]).type)&&(a=eD(i[a],e.name)))return a;return}if(n!=null&&typeof n!="function")throw new Error("invalid callback: "+n);for(;++o<s;)if(a=(e=r[o]).type)i[a]=Cv(i[a],e.name,n);else if(n==null)for(a in i)i[a]=Cv(i[a],e.name,null);return this},copy:function(){var e={},n=this._;for(var i in n)e[i]=n[i].slice();return new zc(e)},call:function(e,n){if((a=arguments.length-2)>0)for(var i=new Array(a),r=0,a,o;r<a;++r)i[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(o=this._[e],r=0,a=o.length;r<a;++r)o[r].value.apply(n,i)},apply:function(e,n,i){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],a=0,o=r.length;a<o;++a)r[a].value.apply(n,i)}};function eD(e,n){for(var i=0,r=e.length,a;i<r;++i)if((a=e[i]).name===n)return a.value}function Cv(e,n,i){for(var r=0,a=e.length;r<a;++r)if(e[r].name===n){e[r]=$R,e=e.slice(0,r).concat(e.slice(r+1));break}return i!=null&&e.push({name:n,value:i}),e}var So=0,Gs=0,ks=0,Dv=1e3,Fc,Hs,Bc=0,La=0,Gc=0,Vs=typeof performance=="object"&&performance.now?performance:Date,Ov=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Hc(){return La||(Ov(tD),La=Vs.now()+Gc)}function tD(){La=0}function kc(){this._call=this._time=this._next=null}kc.prototype=js.prototype={constructor:kc,restart:function(e,n,i){if(typeof e!="function")throw new TypeError("callback is not a function");i=(i==null?Hc():+i)+(n==null?0:+n),!this._next&&Hs!==this&&(Hs?Hs._next=this:Fc=this,Hs=this),this._call=e,this._time=i,oh()},stop:function(){this._call&&(this._call=null,this._time=1/0,oh())}};function js(e,n,i){var r=new kc;return r.restart(e,n,i),r}function nD(){Hc(),++So;for(var e=Fc,n;e;)(n=La-e._time)>=0&&e._call.call(void 0,n),e=e._next;--So}function Rv(){La=(Bc=Vs.now())+Gc,So=Gs=0;try{nD()}finally{So=0,rD(),La=0}}function iD(){var e=Vs.now(),n=e-Bc;n>Dv&&(Gc-=n,Bc=e)}function rD(){for(var e,n=Fc,i,r=1/0;n;)n._call?(r>n._time&&(r=n._time),e=n,n=n._next):(i=n._next,n._next=null,n=e?e._next=i:Fc=i);Hs=e,oh(r)}function oh(e){if(!So){Gs&&(Gs=clearTimeout(Gs));var n=e-La;n>24?(e<1/0&&(Gs=setTimeout(Rv,Math.ceil(e-Vs.now()-Gc)+1)),ks&&(ks=clearInterval(ks))):(ks||(Bc=Vs.now(),ks=setInterval(iD,Dv)),So=1,Ov(Rv))}}function sh(e,n,i){var r=new kc;return n=n==null?0:+n,r.restart(a=>{r.stop(),e(a+n)},n,i),r}function Pv(){let e=1;return()=>(e=(1664525*e+1013904223)%4294967296)/4294967296}var Lv=3;function Vc(e){return e.x}function lh(e){return e.y}function Nv(e){return e.z}var aD=10,oD=Math.PI*(3-Math.sqrt(5)),sD=Math.PI*20/(9+Math.sqrt(221));function qs(e,n){n=n||2;var i=Math.min(Lv,Math.max(1,Math.round(n))),r,a=1,o=.001,s=1-Math.pow(o,1/300),l=0,c=.6,u=new Map,d=js(h),p=sr("tick","end"),g=Pv();e==null&&(e=[]);function h(){y(),p.call("tick",r),a<o&&(d.stop(),p.call("end",r))}function y(m){var _,S=e.length,x;m===void 0&&(m=1);for(var E=0;E<m;++E)for(a+=(l-a)*s,u.forEach(function(A){A(a)}),_=0;_<S;++_)x=e[_],x.fx==null?x.x+=x.vx*=c:(x.x=x.fx,x.vx=0),i>1&&(x.fy==null?x.y+=x.vy*=c:(x.y=x.fy,x.vy=0)),i>2&&(x.fz==null?x.z+=x.vz*=c:(x.z=x.fz,x.vz=0));return r}function M(){for(var m=0,_=e.length,S;m<_;++m){if(S=e[m],S.index=m,S.fx!=null&&(S.x=S.fx),S.fy!=null&&(S.y=S.fy),S.fz!=null&&(S.z=S.fz),isNaN(S.x)||i>1&&isNaN(S.y)||i>2&&isNaN(S.z)){var x=aD*(i>2?Math.cbrt(.5+m):i>1?Math.sqrt(.5+m):m),E=m*oD,A=m*sD;i===1?S.x=x:i===2?(S.x=x*Math.cos(E),S.y=x*Math.sin(E)):(S.x=x*Math.sin(E)*Math.cos(A),S.y=x*Math.cos(E),S.z=x*Math.sin(E)*Math.sin(A))}(isNaN(S.vx)||i>1&&isNaN(S.vy)||i>2&&isNaN(S.vz))&&(S.vx=0,i>1&&(S.vy=0),i>2&&(S.vz=0))}}function b(m){return m.initialize&&m.initialize(e,g,i),m}return M(),r={tick:y,restart:function(){return d.restart(h),r},stop:function(){return d.stop(),r},numDimensions:function(m){return arguments.length?(i=Math.min(Lv,Math.max(1,Math.round(m))),u.forEach(b),r):i},nodes:function(m){return arguments.length?(e=m,M(),u.forEach(b),r):e},alpha:function(m){return arguments.length?(a=+m,r):a},alphaMin:function(m){return arguments.length?(o=+m,r):o},alphaDecay:function(m){return arguments.length?(s=+m,r):+s},alphaTarget:function(m){return arguments.length?(l=+m,r):l},velocityDecay:function(m){return arguments.length?(c=1-m,r):1-c},randomSource:function(m){return arguments.length?(g=m,u.forEach(b),r):g},force:function(m,_){return arguments.length>1?(_==null?u.delete(m):u.set(m,b(_)),r):u.get(m)},find:function(){var m=Array.prototype.slice.call(arguments),_=m.shift()||0,S=(i>1?m.shift():null)||0,x=(i>2?m.shift():null)||0,E=m.shift()||1/0,A=0,v=e.length,T,I,O,U,B,W;for(E*=E,A=0;A<v;++A)B=e[A],T=_-B.x,I=S-(B.y||0),O=x-(B.z||0),U=T*T+I*I+O*O,U<E&&(W=B,E=U);return W},on:function(m,_){return arguments.length>1?(p.on(m,_),r):p.on(m)}}}function Xs(){var e,n,i,r,a,o=hi(-30),s,l=1,c=1/0,u=.81;function d(y){var M,b=e.length,m=(n===1?zs(e,Vc):n===2?ih(e,Vc,lh):n===3?Fs(e,Vc,lh,Nv):null).visitAfter(g);for(a=y,M=0;M<b;++M)i=e[M],m.visit(h)}function p(){if(e){var y,M=e.length,b;for(s=new Array(M),y=0;y<M;++y)b=e[y],s[b.index]=+o(b,y,e)}}function g(y){var M=0,b,m,_=0,S,x,E,A,v=y.length;if(v){for(S=x=E=A=0;A<v;++A)(b=y[A])&&(m=Math.abs(b.value))&&(M+=b.value,_+=m,S+=m*(b.x||0),x+=m*(b.y||0),E+=m*(b.z||0));M*=Math.sqrt(4/v),y.x=S/_,n>1&&(y.y=x/_),n>2&&(y.z=E/_)}else{b=y,b.x=b.data.x,n>1&&(b.y=b.data.y),n>2&&(b.z=b.data.z);do M+=s[b.data.index];while(b=b.next)}y.value=M}function h(y,M,b,m,_){if(!y.value)return!0;var S=[b,m,_][n-1],x=y.x-i.x,E=n>1?y.y-i.y:0,A=n>2?y.z-i.z:0,v=S-M,T=x*x+E*E+A*A;if(v*v/u<T)return T<c&&(x===0&&(x=Di(r),T+=x*x),n>1&&E===0&&(E=Di(r),T+=E*E),n>2&&A===0&&(A=Di(r),T+=A*A),T<l&&(T=Math.sqrt(l*T)),i.vx+=x*y.value*a/T,n>1&&(i.vy+=E*y.value*a/T),n>2&&(i.vz+=A*y.value*a/T)),!0;if(y.length||T>=c)return;(y.data!==i||y.next)&&(x===0&&(x=Di(r),T+=x*x),n>1&&E===0&&(E=Di(r),T+=E*E),n>2&&A===0&&(A=Di(r),T+=A*A),T<l&&(T=Math.sqrt(l*T)));do y.data!==i&&(v=s[y.data.index]*a/T,i.vx+=x*v,n>1&&(i.vy+=E*v),n>2&&(i.vz+=A*v));while(y=y.next)}return d.initialize=function(y,...M){e=y,r=M.find(b=>typeof b=="function")||Math.random,n=M.find(b=>[1,2,3].includes(b))||2,p()},d.strength=function(y){return arguments.length?(o=typeof y=="function"?y:hi(+y),p(),d):o},d.distanceMin=function(y){return arguments.length?(l=y*y,d):Math.sqrt(l)},d.distanceMax=function(y){return arguments.length?(c=y*y,d):Math.sqrt(c)},d.theta=function(y){return arguments.length?(u=y*y,d):Math.sqrt(u)},d}function Ws(e,n,i,r){var a,o,s=hi(.1),l,c;typeof e!="function"&&(e=hi(+e)),n==null&&(n=0),i==null&&(i=0),r==null&&(r=0);function u(p){for(var g=0,h=a.length;g<h;++g){var y=a[g],M=y.x-n||1e-6,b=(y.y||0)-i||1e-6,m=(y.z||0)-r||1e-6,_=Math.sqrt(M*M+b*b+m*m),S=(c[g]-_)*l[g]*p/_;y.vx+=M*S,o>1&&(y.vy+=b*S),o>2&&(y.vz+=m*S)}}function d(){if(a){var p,g=a.length;for(l=new Array(g),c=new Array(g),p=0;p<g;++p)c[p]=+e(a[p],p,a),l[p]=isNaN(c[p])?0:+s(a[p],p,a)}}return u.initialize=function(p,...g){a=p,o=g.find(h=>[1,2,3].includes(h))||2,d()},u.strength=function(p){return arguments.length?(s=typeof p=="function"?p:hi(+p),d(),u):s},u.radius=function(p){return arguments.length?(e=typeof p=="function"?p:hi(+p),d(),u):e},u.x=function(p){return arguments.length?(n=+p,u):n},u.y=function(p){return arguments.length?(i=+p,u):i},u.z=function(p){return arguments.length?(r=+p,u):r},u}function ch(e){cD(e);let n=lD(e);return e.on=n.on,e.off=n.off,e.fire=n.fire,e}function lD(e){let n=Object.create(null);return{on:function(i,r,a){if(typeof r!="function")throw new Error("callback is expected to be a function");let o=n[i];return o||(o=n[i]=[]),o.push({callback:r,ctx:a}),e},off:function(i,r){if(typeof i>"u")return n=Object.create(null),e;if(n[i])if(typeof r!="function")delete n[i];else{let s=n[i];for(let l=0;l<s.length;++l)s[l].callback===r&&s.splice(l,1)}return e},fire:function(i){let r=n[i];if(!r)return e;let a;arguments.length>1&&(a=Array.prototype.slice.call(arguments,1));for(let o=0;o<r.length;++o){let s=r[o];s.callback.apply(s.ctx,a)}return e}}}function cD(e){if(!e)throw new Error("Eventify cannot use falsy object as events subject");let n=["on","fire","off"];for(let i=0;i<n.length;++i)if(e.hasOwnProperty(n[i]))throw new Error("Subject cannot be eventified, since it already has property '"+n[i]+"'")}var zv=uD;function uD(e){if(e=e||{},"uniqueLinkId"in e&&(console.warn("ngraph.graph: Starting from version 0.14 `uniqueLinkId` is deprecated.\nUse `multigraph` option instead\n",`
`,`Note: there is also change in default behavior: From now on each graph
is considered to be not a multigraph by default (each edge is unique).`),e.multigraph=e.uniqueLinkId),e.multigraph===void 0&&(e.multigraph=!1),typeof Map!="function")throw new Error("ngraph.graph requires `Map` to be defined. Please polyfill it before using ngraph");var n=new Map,i=new Map,r={},a=0,o=e.multigraph?x:S,s=[],l=F,c=F,u=F,d=F,p={version:20,addNode:M,addLink:_,removeLink:T,removeNode:m,getNode:b,getNodeCount:E,getLinkCount:A,getEdgeCount:A,getLinksCount:A,getNodesCount:E,getLinks:v,forEachNode:ee,forEachLinkedNode:w,forEachLink:W,beginUpdate:u,endUpdate:d,clear:B,hasLink:O,hasNode:b,getLink:O,getLinkById:U};return ch(p),g(),p;function g(){var q=p.on;p.on=ne;function ne(){return p.beginUpdate=u=te,p.endUpdate=d=X,l=h,c=y,p.on=q,q.apply(p,arguments)}}function h(q,ne){s.push({link:q,changeType:ne})}function y(q,ne){s.push({node:q,changeType:ne})}function M(q,ne){if(q===void 0)throw new Error("Invalid node identifier");u();var de=b(q);return de?(de.data=ne,c(de,"update")):(de=new fD(q,ne),c(de,"add")),n.set(q,de),d(),de}function b(q){return n.get(q)}function m(q){var ne=b(q);if(!ne)return!1;u();var de=ne.links;return de&&(de.forEach(I),ne.links=null),n.delete(q),c(ne,"remove"),d(),!0}function _(q,ne,de){u();var Y=b(q)||M(q),ce=b(ne)||M(ne),ue=o(q,ne,de),Me=i.has(ue.id);return i.set(ue.id,ue),Uv(Y,ue),q!==ne&&Uv(ce,ue),l(ue,Me?"update":"add"),d(),ue}function S(q,ne,de){var Y=jc(q,ne),ce=i.get(Y);return ce?(ce.data=de,ce):new Iv(q,ne,de,Y)}function x(q,ne,de){var Y=jc(q,ne),ce=r.hasOwnProperty(Y);if(ce||O(q,ne)){ce||(r[Y]=0);var ue="@"+ ++r[Y];Y=jc(q+ue,ne+ue)}return new Iv(q,ne,de,Y)}function E(){return n.size}function A(){return i.size}function v(q){var ne=b(q);return ne?ne.links:null}function T(q,ne){return ne!==void 0&&(q=O(q,ne)),I(q)}function I(q){if(!q||!i.get(q.id))return!1;u(),i.delete(q.id);var ne=b(q.fromId),de=b(q.toId);return ne&&ne.links.delete(q),de&&de.links.delete(q),l(q,"remove"),d(),!0}function O(q,ne){if(!(q===void 0||ne===void 0))return i.get(jc(q,ne))}function U(q){if(q!==void 0)return i.get(q)}function B(){u(),ee(function(q){m(q.id)}),d()}function W(q){if(typeof q=="function")for(var ne=i.values(),de=ne.next();!de.done;){if(q(de.value))return!0;de=ne.next()}}function w(q,ne,de){var Y=b(q);if(Y&&Y.links&&typeof ne=="function")return de?P(Y.links,q,ne):L(Y.links,q,ne)}function L(q,ne,de){for(var Y,ce=q.values(),ue=ce.next();!ue.done;){var Me=ue.value,V=Me.fromId===ne?Me.toId:Me.fromId;if(Y=de(n.get(V),Me),Y)return!0;ue=ce.next()}}function P(q,ne,de){for(var Y,ce=q.values(),ue=ce.next();!ue.done;){var Me=ue.value;if(Me.fromId===ne&&(Y=de(n.get(Me.toId),Me),Y))return!0;ue=ce.next()}}function F(){}function te(){a+=1}function X(){a-=1,a===0&&s.length>0&&(p.fire("changed",s),s.length=0)}function ee(q){if(typeof q!="function")throw new Error("Function is expected to iterate over graph nodes. You passed "+q);for(var ne=n.values(),de=ne.next();!de.done;){if(q(de.value))return!0;de=ne.next()}}}function fD(e,n){this.id=e,this.links=null,this.data=n}function Uv(e,n){e.links?e.links.add(n):e.links=new Set([n])}function Iv(e,n,i,r){this.fromId=e,this.toId=n,this.data=i,this.id=r}function jc(e,n){return e.toString()+"\u{1F449} "+n.toString()}var Ny=fi(gb(),1);function VD(e){var n=typeof e;return e!=null&&(n=="object"||n=="function")}var Ia=VD;var jD=typeof global=="object"&&global&&global.Object===Object&&global,_b=jD;var qD=typeof self=="object"&&self&&self.Object===Object&&self,XD=_b||qD||Function("return this")(),Xc=XD;var WD=function(){return Xc.Date.now()},Wc=WD;var YD=/\s/;function ZD(e){for(var n=e.length;n--&&YD.test(e.charAt(n)););return n}var vb=ZD;var KD=/^\s+/;function QD(e){return e&&e.slice(0,vb(e)+1).replace(KD,"")}var bb=QD;var $D=Xc.Symbol,Eo=$D;var yb=Object.prototype,JD=yb.hasOwnProperty,eO=yb.toString,Zs=Eo?Eo.toStringTag:void 0;function tO(e){var n=JD.call(e,Zs),i=e[Zs];try{e[Zs]=void 0;var r=!0}catch{}var a=eO.call(e);return r&&(n?e[Zs]=i:delete e[Zs]),a}var xb=tO;var nO=Object.prototype,iO=nO.toString;function rO(e){return iO.call(e)}var Sb=rO;var aO="[object Null]",oO="[object Undefined]",Eb=Eo?Eo.toStringTag:void 0;function sO(e){return e==null?e===void 0?oO:aO:Eb&&Eb in Object(e)?xb(e):Sb(e)}var Mb=sO;function lO(e){return e!=null&&typeof e=="object"}var Tb=lO;var cO="[object Symbol]";function uO(e){return typeof e=="symbol"||Tb(e)&&Mb(e)==cO}var wb=uO;var Ab=NaN,fO=/^[-+]0x[0-9a-f]+$/i,dO=/^0b[01]+$/i,hO=/^0o[0-7]+$/i,pO=parseInt;function mO(e){if(typeof e=="number")return e;if(wb(e))return Ab;if(Ia(e)){var n=typeof e.valueOf=="function"?e.valueOf():e;e=Ia(n)?n+"":n}if(typeof e!="string")return e===0?e:+e;e=bb(e);var i=dO.test(e);return i||hO.test(e)?pO(e.slice(2),i?2:8):fO.test(e)?Ab:+e}var xh=mO;var gO="Expected a function",_O=Math.max,vO=Math.min;function bO(e,n,i){var r,a,o,s,l,c,u=0,d=!1,p=!1,g=!0;if(typeof e!="function")throw new TypeError(gO);n=xh(n)||0,Ia(i)&&(d=!!i.leading,p="maxWait"in i,o=p?_O(xh(i.maxWait)||0,n):o,g="trailing"in i?!!i.trailing:g);function h(A){var v=r,T=a;return r=a=void 0,u=A,s=e.apply(T,v),s}function y(A){return u=A,l=setTimeout(m,n),d?h(A):s}function M(A){var v=A-c,T=A-u,I=n-v;return p?vO(I,o-T):I}function b(A){var v=A-c,T=A-u;return c===void 0||v>=n||v<0||p&&T>=o}function m(){var A=Wc();if(b(A))return _(A);l=setTimeout(m,M(A))}function _(A){return l=void 0,g&&r?h(A):(r=a=void 0,s)}function S(){l!==void 0&&clearTimeout(l),u=0,r=c=a=l=void 0}function x(){return l===void 0?s:_(Wc())}function E(){var A=Wc(),v=b(A);if(r=arguments,a=this,c=A,v){if(l===void 0)return y(c);if(p)return clearTimeout(l),l=setTimeout(m,n),h(c)}return l===void 0&&(l=setTimeout(m,n)),s}return E.cancel=S,E.flush=x,E}var Yc=bO;function Cb(e,n){(n==null||n>e.length)&&(n=e.length);for(var i=0,r=Array(n);i<n;i++)r[i]=e[i];return r}function yO(e){if(Array.isArray(e))return e}function xO(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function SO(e,n,i){return Object.defineProperty(e,"prototype",{writable:!1}),e}function EO(e,n){var i=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(i!=null){var r,a,o,s,l=[],c=!0,u=!1;try{if(o=(i=i.call(e)).next,n!==0)for(;!(c=(r=o.call(i)).done)&&(l.push(r.value),l.length!==n);c=!0);}catch(d){u=!0,a=d}finally{try{if(!c&&i.return!=null&&(s=i.return(),Object(s)!==s))return}finally{if(u)throw a}}return l}}function MO(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function TO(e,n){return yO(e)||EO(e,n)||wO(e,n)||MO()}function wO(e,n){if(e){if(typeof e=="string")return Cb(e,n);var i={}.toString.call(e).slice(8,-1);return i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set"?Array.from(e):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?Cb(e,n):void 0}}var AO=SO(function e(n,i){var r=i.default,a=r===void 0?null:r,o=i.triggerUpdate,s=o===void 0?!0:o,l=i.onChange,c=l===void 0?function(u,d){}:l;xO(this,e),this.name=n,this.defaultVal=a,this.triggerUpdate=s,this.onChange=c});function Oi(e){var n=e.stateInit,i=n===void 0?function(){return{}}:n,r=e.props,a=r===void 0?{}:r,o=e.methods,s=o===void 0?{}:o,l=e.aliases,c=l===void 0?{}:l,u=e.init,d=u===void 0?function(){}:u,p=e.update,g=p===void 0?function(){}:p,h=Object.keys(a).map(function(y){return new AO(y,a[y])});return function y(){for(var M=arguments.length,b=new Array(M),m=0;m<M;m++)b[m]=arguments[m];var _=!!(this instanceof y&&this.constructor),S=_?b.shift():void 0,x=b[0],E=x===void 0?{}:x,A=Object.assign({},i instanceof Function?i(E):i,{initialised:!1}),v={};function T(U){return I(U,E),O(),T}var I=function(B,W){d.call(T,B,A,W),A.initialised=!0},O=Yc(function(){A.initialised&&(g.call(T,A,v),v={})},1);return h.forEach(function(U){T[U.name]=B(U);function B(W){var w=W.name,L=W.triggerUpdate,P=L===void 0?!1:L,F=W.onChange,te=F===void 0?function(q,ne){}:F,X=W.defaultVal,ee=X===void 0?null:X;return function(q){var ne=A[w];if(!arguments.length)return ne;var de=q===void 0?ee:q;return A[w]=de,te.call(T,de,A,ne),!v.hasOwnProperty(w)&&(v[w]=ne),P&&O(),T}}}),Object.keys(s).forEach(function(U){T[U]=function(){for(var B,W=arguments.length,w=new Array(W),L=0;L<W;L++)w[L]=arguments[L];return(B=s[U]).call.apply(B,[T,A].concat(w))}}),Object.entries(c).forEach(function(U){var B=TO(U,2),W=B[0],w=B[1];return T[W]=T[w]}),T.resetProps=function(){return h.forEach(function(U){T[U.name](U.defaultVal)}),T},T.resetProps(),A._rerender=O,_&&S&&T(S),T}}var Ce=(function(e){return typeof e=="function"?e:typeof e=="string"?function(n){return n[e]}:function(n){return e}});function Ks(e,n){return e==null||n==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function CO(e,n){return e==null||n==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function Db(e){let n,i,r;e.length!==2?(n=Ks,i=(l,c)=>Ks(e(l),c),r=(l,c)=>e(l)-c):(n=e===Ks||e===CO?e:RO,i=e,r=e);function a(l,c,u=0,d=l.length){if(u<d){if(n(c,c)!==0)return d;do{let p=u+d>>>1;i(l[p],c)<0?u=p+1:d=p}while(u<d)}return u}function o(l,c,u=0,d=l.length){if(u<d){if(n(c,c)!==0)return d;do{let p=u+d>>>1;i(l[p],c)<=0?u=p+1:d=p}while(u<d)}return u}function s(l,c,u=0,d=l.length){let p=a(l,c,u,d-1);return p>u&&r(l[p-1],c)>-r(l[p],c)?p-1:p}return{left:a,center:s,right:o}}function RO(){return 0}function DO(e){return e===null?NaN:+e}var Ob=Db(Ks),OO=Ob.right,$F=Ob.left,JF=Db(DO).center;var eB=Pb(Lb),tB=Pb(PO);function Pb(e){return function(n,i,r=i){if(!((i=+i)>=0))throw new RangeError("invalid rx");if(!((r=+r)>=0))throw new RangeError("invalid ry");let{data:a,width:o,height:s}=n;if(!((o=Math.floor(o))>=0))throw new RangeError("invalid width");if(!((s=Math.floor(s!==void 0?s:a.length/o))>=0))throw new RangeError("invalid height");if(!o||!s||!i&&!r)return n;let l=i&&e(i),c=r&&e(r),u=a.slice();return l&&c?(Mo(l,u,a,o,s),Mo(l,a,u,o,s),Mo(l,u,a,o,s),To(c,a,u,o,s),To(c,u,a,o,s),To(c,a,u,o,s)):l?(Mo(l,a,u,o,s),Mo(l,u,a,o,s),Mo(l,a,u,o,s)):c&&(To(c,a,u,o,s),To(c,u,a,o,s),To(c,a,u,o,s)),n}}function Mo(e,n,i,r,a){for(let o=0,s=r*a;o<s;)e(n,i,o,o+=r,1)}function To(e,n,i,r,a){for(let o=0,s=r*a;o<r;++o)e(n,i,o,o+s,r)}function PO(e){let n=Lb(e);return(i,r,a,o,s)=>{a<<=2,o<<=2,s<<=2,n(i,r,a+0,o+0,s),n(i,r,a+1,o+1,s),n(i,r,a+2,o+2,s),n(i,r,a+3,o+3,s)}}function Lb(e){let n=Math.floor(e);if(n===e)return LO(e);let i=e-n,r=2*e+1;return(a,o,s,l,c)=>{if(!((l-=c)>=s))return;let u=n*o[s],d=c*n,p=d+c;for(let g=s,h=s+d;g<h;g+=c)u+=o[Math.min(l,g)];for(let g=s,h=l;g<=h;g+=c)u+=o[Math.min(l,g+d)],a[g]=(u+i*(o[Math.max(s,g-p)]+o[Math.min(l,g+p)]))/r,u-=o[Math.max(s,g-d)]}}function LO(e){let n=2*e+1;return(i,r,a,o,s)=>{if(!((o-=s)>=a))return;let l=e*r[a],c=s*e;for(let u=a,d=a+c;u<d;u+=s)l+=r[Math.min(o,u)];for(let u=a,d=o;u<=d;u+=s)l+=r[Math.min(o,u+c)],i[u]=l/n,l-=r[Math.max(a,u-c)]}}var Qs=class extends Map{constructor(n,i=IO){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:i}}),n!=null)for(let[r,a]of n)this.set(r,a)}get(n){return super.get(Rb(this,n))}has(n){return super.has(Rb(this,n))}set(n,i){return super.set(NO(this,n),i)}delete(n){return super.delete(UO(this,n))}};function Rb({_intern:e,_key:n},i){let r=n(i);return e.has(r)?e.get(r):i}function NO({_intern:e,_key:n},i){let r=n(i);return e.has(r)?e.get(r):(e.set(r,i),i)}function UO({_intern:e,_key:n},i){let r=n(i);return e.has(r)&&(i=e.get(r),e.delete(r)),i}function IO(e){return e!==null&&typeof e=="object"?e.valueOf():e}var zO=Array.prototype,nB=zO.slice;var iB=Math.sqrt(50),rB=Math.sqrt(10),aB=Math.sqrt(2);function $s(e,n){let i;if(n===void 0)for(let r of e)r!=null&&(i<r||i===void 0&&r>=r)&&(i=r);else{let r=-1;for(let a of e)(a=n(a,++r,e))!=null&&(i<a||i===void 0&&a>=a)&&(i=a)}return i}function Js(e,n){let i;if(n===void 0)for(let r of e)r!=null&&(i>r||i===void 0&&r>=r)&&(i=r);else{let r=-1;for(let a of e)(a=n(a,++r,e))!=null&&(i>a||i===void 0&&a>=a)&&(i=a)}return i}var oB=FO(Math.random);function FO(e){return function(i,r=0,a=i.length){let o=a-(r=+r);for(;o;){let s=e()*o--|0,l=i[o+r];i[o+r]=i[s+r],i[s+r]=l}return i}}function Nb(e,n){let i=0;if(n===void 0)for(let r of e)(r=+r)&&(i+=r);else{let r=-1;for(let a of e)(a=+n(a,++r,e))&&(i+=a)}return i}function Th(e,n){(n==null||n>e.length)&&(n=e.length);for(var i=0,r=Array(n);i<n;i++)r[i]=e[i];return r}function BO(e){if(Array.isArray(e))return e}function kO(e){if(Array.isArray(e))return Th(e)}function Ub(e,n,i){if(typeof e=="function"?e===n:e.has(n))return arguments.length<3?n:i;throw new TypeError("Private element is not present on this object")}function GO(e,n){if(n.has(e))throw new TypeError("Cannot initialize the same private elements twice on an object")}function HO(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function Tn(e,n){return e.get(Ub(e,n))}function wo(e,n,i){GO(e,n),n.set(e,i)}function Zc(e,n,i){return e.set(Ub(e,n),i),i}function VO(e,n){for(var i=0;i<n.length;i++){var r=n[i];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,$O(r.key),r)}}function jO(e,n,i){return n&&VO(e.prototype,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function qO(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function XO(e,n){var i=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(i!=null){var r,a,o,s,l=[],c=!0,u=!1;try{if(o=(i=i.call(e)).next,n!==0)for(;!(c=(r=o.call(i)).done)&&(l.push(r.value),l.length!==n);c=!0);}catch(d){u=!0,a=d}finally{try{if(!c&&i.return!=null&&(s=i.return(),Object(s)!==s))return}finally{if(u)throw a}}return l}}function WO(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function YO(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ZO(e,n){return BO(e)||XO(e,n)||Ib(e,n)||WO()}function KO(e){return kO(e)||qO(e)||Ib(e)||YO()}function QO(e,n){if(typeof e!="object"||!e)return e;var i=e[Symbol.toPrimitive];if(i!==void 0){var r=i.call(e,n);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}function $O(e){var n=QO(e,"string");return typeof n=="symbol"?n:n+""}function Ib(e,n){if(e){if(typeof e=="string")return Th(e,n);var i={}.toString.call(e).slice(8,-1);return i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set"?Array.from(e):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?Th(e,n):void 0}}var Ao=new WeakMap,el=new WeakMap,Co=new WeakMap,Sh=new WeakMap,Eh=new WeakMap,Mh=new WeakMap,zb=(function(){function e(){HO(this,e),wo(this,Ao,new Map),wo(this,el,new Map),wo(this,Co,function(n){return n}),wo(this,Sh,function(){return{}}),wo(this,Eh,function(){}),wo(this,Mh,function(){})}return jO(e,[{key:"getObj",value:function(i){return Tn(Ao,this).get(Tn(Co,this).call(this,i))}},{key:"getData",value:function(i){return Tn(el,this).get(i)}},{key:"entries",value:function(){return KO(Tn(el,this).entries()).map(function(i){var r=ZO(i,2),a=r[0],o=r[1];return[o,a]})}},{key:"id",value:function(i){return Zc(Co,this,Ce(i)),this}},{key:"onCreateObj",value:function(i){return Zc(Sh,this,i),this}},{key:"onUpdateObj",value:function(i){return Zc(Eh,this,i),this}},{key:"onRemoveObj",value:function(i){return Zc(Mh,this,i),this}},{key:"digest",value:function(i){var r=this;i.filter(function(o){return!Tn(Ao,r).has(Tn(Co,r).call(r,o))}).forEach(function(o){var s=Tn(Sh,r).call(r,o);Tn(Ao,r).set(Tn(Co,r).call(r,o),s),Tn(el,r).set(s,o)});var a=new Map(i.map(function(o){return[Tn(Co,r).call(r,o),o]}));return Tn(Ao,this).forEach(function(o,s){a.has(s)?Tn(Eh,r).call(r,o,a.get(s)):(Tn(Mh,r).call(r,o,s),Tn(Ao,r).delete(s),Tn(el,r).delete(o))}),this}},{key:"clear",value:function(){return this.digest([]),this}}])})();function Po(e,n,i){e.prototype=n.prototype=i,i.constructor=e}function il(e,n){var i=Object.create(e.prototype);for(var r in n)i[r]=n[r];return i}function jr(){}var ka=.7,Oo=1/ka,Ro="\\s*([+-]?\\d+)\\s*",tl="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Wi="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",JO=/^#([0-9a-f]{3,8})$/,eP=new RegExp(`^rgb\\(${Ro},${Ro},${Ro}\\)$`),tP=new RegExp(`^rgb\\(${Wi},${Wi},${Wi}\\)$`),nP=new RegExp(`^rgba\\(${Ro},${Ro},${Ro},${tl}\\)$`),iP=new RegExp(`^rgba\\(${Wi},${Wi},${Wi},${tl}\\)$`),rP=new RegExp(`^hsl\\(${tl},${Wi},${Wi}\\)$`),aP=new RegExp(`^hsla\\(${tl},${Wi},${Wi},${tl}\\)$`),Fb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Po(jr,Ga,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Bb,formatHex:Bb,formatHex8:oP,formatHsl:sP,formatRgb:kb,toString:kb});function Bb(){return this.rgb().formatHex()}function oP(){return this.rgb().formatHex8()}function sP(){return Zb(this).formatHsl()}function kb(){return this.rgb().formatRgb()}function Ga(e){var n,i;return e=(e+"").trim().toLowerCase(),(n=JO.exec(e))?(i=n[1].length,n=parseInt(n[1],16),i===6?Gb(n):i===3?new un(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):i===8?Kc(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):i===4?Kc(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=eP.exec(e))?new un(n[1],n[2],n[3],1):(n=tP.exec(e))?new un(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=nP.exec(e))?Kc(n[1],n[2],n[3],n[4]):(n=iP.exec(e))?Kc(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=rP.exec(e))?jb(n[1],n[2]/100,n[3]/100,1):(n=aP.exec(e))?jb(n[1],n[2]/100,n[3]/100,n[4]):Fb.hasOwnProperty(e)?Gb(Fb[e]):e==="transparent"?new un(NaN,NaN,NaN,0):null}function Gb(e){return new un(e>>16&255,e>>8&255,e&255,1)}function Kc(e,n,i,r){return r<=0&&(e=n=i=NaN),new un(e,n,i,r)}function Oh(e){return e instanceof jr||(e=Ga(e)),e?(e=e.rgb(),new un(e.r,e.g,e.b,e.opacity)):new un}function Ha(e,n,i,r){return arguments.length===1?Oh(e):new un(e,n,i,r??1)}function un(e,n,i,r){this.r=+e,this.g=+n,this.b=+i,this.opacity=+r}Po(un,Ha,il(jr,{brighter(e){return e=e==null?Oo:Math.pow(Oo,e),new un(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?ka:Math.pow(ka,e),new un(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new un(Fa(this.r),Fa(this.g),Fa(this.b),$c(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Hb,formatHex:Hb,formatHex8:lP,formatRgb:Vb,toString:Vb}));function Hb(){return`#${za(this.r)}${za(this.g)}${za(this.b)}`}function lP(){return`#${za(this.r)}${za(this.g)}${za(this.b)}${za((isNaN(this.opacity)?1:this.opacity)*255)}`}function Vb(){let e=$c(this.opacity);return`${e===1?"rgb(":"rgba("}${Fa(this.r)}, ${Fa(this.g)}, ${Fa(this.b)}${e===1?")":`, ${e})`}`}function $c(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Fa(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function za(e){return e=Fa(e),(e<16?"0":"")+e.toString(16)}function jb(e,n,i,r){return r<=0?e=n=i=NaN:i<=0||i>=1?e=n=NaN:n<=0&&(e=NaN),new Pi(e,n,i,r)}function Zb(e){if(e instanceof Pi)return new Pi(e.h,e.s,e.l,e.opacity);if(e instanceof jr||(e=Ga(e)),!e)return new Pi;if(e instanceof Pi)return e;e=e.rgb();var n=e.r/255,i=e.g/255,r=e.b/255,a=Math.min(n,i,r),o=Math.max(n,i,r),s=NaN,l=o-a,c=(o+a)/2;return l?(n===o?s=(i-r)/l+(i<r)*6:i===o?s=(r-n)/l+2:s=(n-i)/l+4,l/=c<.5?o+a:2-o-a,s*=60):l=c>0&&c<1?0:s,new Pi(s,l,c,e.opacity)}function eu(e,n,i,r){return arguments.length===1?Zb(e):new Pi(e,n,i,r??1)}function Pi(e,n,i,r){this.h=+e,this.s=+n,this.l=+i,this.opacity=+r}Po(Pi,eu,il(jr,{brighter(e){return e=e==null?Oo:Math.pow(Oo,e),new Pi(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?ka:Math.pow(ka,e),new Pi(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,n=isNaN(e)||isNaN(this.s)?0:this.s,i=this.l,r=i+(i<.5?i:1-i)*n,a=2*i-r;return new un(wh(e>=240?e-240:e+120,a,r),wh(e,a,r),wh(e<120?e+240:e-120,a,r),this.opacity)},clamp(){return new Pi(qb(this.h),Qc(this.s),Qc(this.l),$c(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=$c(this.opacity);return`${e===1?"hsl(":"hsla("}${qb(this.h)}, ${Qc(this.s)*100}%, ${Qc(this.l)*100}%${e===1?")":`, ${e})`}`}}));function qb(e){return e=(e||0)%360,e<0?e+360:e}function Qc(e){return Math.max(0,Math.min(1,e||0))}function wh(e,n,i){return(e<60?n+(i-n)*e/60:e<180?i:e<240?n+(i-n)*(240-e)/60:n)*255}var Kb=Math.PI/180,Qb=180/Math.PI,Jc=18,$b=.96422,Jb=1,ey=.82521,ty=4/29,Do=6/29,ny=3*Do*Do,cP=Do*Do*Do;function iy(e){if(e instanceof Yi)return new Yi(e.l,e.a,e.b,e.opacity);if(e instanceof lr)return ay(e);e instanceof un||(e=Oh(e));var n=Dh(e.r),i=Dh(e.g),r=Dh(e.b),a=Ah((.2225045*n+.7168786*i+.0606169*r)/Jb),o,s;return n===i&&i===r?o=s=a:(o=Ah((.4360747*n+.3850649*i+.1430804*r)/$b),s=Ah((.0139322*n+.0971045*i+.7141733*r)/ey)),new Yi(116*a-16,500*(o-a),200*(a-s),e.opacity)}function ry(e,n,i,r){return arguments.length===1?iy(e):new Yi(e,n,i,r??1)}function Yi(e,n,i,r){this.l=+e,this.a=+n,this.b=+i,this.opacity=+r}Po(Yi,ry,il(jr,{brighter(e){return new Yi(this.l+Jc*(e??1),this.a,this.b,this.opacity)},darker(e){return new Yi(this.l-Jc*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,n=isNaN(this.a)?e:e+this.a/500,i=isNaN(this.b)?e:e-this.b/200;return n=$b*Ch(n),e=Jb*Ch(e),i=ey*Ch(i),new un(Rh(3.1338561*n-1.6168667*e-.4906146*i),Rh(-.9787684*n+1.9161415*e+.033454*i),Rh(.0719453*n-.2289914*e+1.4052427*i),this.opacity)}}));function Ah(e){return e>cP?Math.pow(e,1/3):e/ny+ty}function Ch(e){return e>Do?e*e*e:ny*(e-ty)}function Rh(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Dh(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function uP(e){if(e instanceof lr)return new lr(e.h,e.c,e.l,e.opacity);if(e instanceof Yi||(e=iy(e)),e.a===0&&e.b===0)return new lr(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var n=Math.atan2(e.b,e.a)*Qb;return new lr(n<0?n+360:n,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function tu(e,n,i,r){return arguments.length===1?uP(e):new lr(e,n,i,r??1)}function lr(e,n,i,r){this.h=+e,this.c=+n,this.l=+i,this.opacity=+r}function ay(e){if(isNaN(e.h))return new Yi(e.l,0,0,e.opacity);var n=e.h*Kb;return new Yi(e.l,Math.cos(n)*e.c,Math.sin(n)*e.c,e.opacity)}Po(lr,tu,il(jr,{brighter(e){return new lr(this.h,this.c,this.l+Jc*(e??1),this.opacity)},darker(e){return new lr(this.h,this.c,this.l-Jc*(e??1),this.opacity)},rgb(){return ay(this).rgb()}}));var oy=-.14861,Ph=1.78277,Lh=-.29227,nu=-.90649,nl=1.97294,Xb=nl*nu,Wb=nl*Ph,Yb=Ph*Lh-nu*oy;function fP(e){if(e instanceof Ba)return new Ba(e.h,e.s,e.l,e.opacity);e instanceof un||(e=Oh(e));var n=e.r/255,i=e.g/255,r=e.b/255,a=(Yb*r+Xb*n-Wb*i)/(Yb+Xb-Wb),o=r-a,s=(nl*(i-a)-Lh*o)/nu,l=Math.sqrt(s*s+o*o)/(nl*a*(1-a)),c=l?Math.atan2(s,o)*Qb-120:NaN;return new Ba(c<0?c+360:c,l,a,e.opacity)}function pi(e,n,i,r){return arguments.length===1?fP(e):new Ba(e,n,i,r??1)}function Ba(e,n,i,r){this.h=+e,this.s=+n,this.l=+i,this.opacity=+r}Po(Ba,pi,il(jr,{brighter(e){return e=e==null?Oo:Math.pow(Oo,e),new Ba(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?ka:Math.pow(ka,e),new Ba(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Kb,n=+this.l,i=isNaN(this.s)?0:this.s*n*(1-n),r=Math.cos(e),a=Math.sin(e);return new un(255*(n+i*(oy*r+Ph*a)),255*(n+i*(Lh*r+nu*a)),255*(n+i*(nl*r)),this.opacity)}}));function cy(e,n,i,r,a){var o=e*e,s=o*e;return((1-3*e+3*o-s)*n+(4-6*o+3*s)*i+(1+3*e+3*o-3*s)*r+s*a)/6}function dP(e){var n=e.length-1;return function(i){var r=i<=0?i=0:i>=1?(i=1,n-1):Math.floor(i*n),a=e[r],o=e[r+1],s=r>0?e[r-1]:2*a-o,l=r<n-1?e[r+2]:2*o-a;return cy((i-r/n)*n,s,a,o,l)}}function hP(e){var n=e.length;return function(i){var r=Math.floor(((i%=1)<0?++i:i)*n),a=e[(r+n-1)%n],o=e[r%n],s=e[(r+1)%n],l=e[(r+2)%n];return cy((i-r/n)*n,a,o,s,l)}}var zh=e=>()=>e;function uy(e,n){return function(i){return e+i*n}}function pP(e,n,i){return e=Math.pow(e,i),n=Math.pow(n,i)-e,i=1/i,function(r){return Math.pow(e+r*n,i)}}function Fh(e,n){var i=n-e;return i?uy(e,i>180||i<-180?i-360*Math.round(i/360):i):zh(isNaN(e)?n:e)}function mP(e){return(e=+e)==1?In:function(n,i){return i-n?pP(n,i,e):zh(isNaN(n)?i:n)}}function In(e,n){var i=n-e;return i?uy(e,i):zh(isNaN(e)?n:e)}var Bh=(function e(n){var i=mP(n);function r(a,o){var s=i((a=Ha(a)).r,(o=Ha(o)).r),l=i(a.g,o.g),c=i(a.b,o.b),u=In(a.opacity,o.opacity);return function(d){return a.r=s(d),a.g=l(d),a.b=c(d),a.opacity=u(d),a+""}}return r.gamma=e,r})(1);function fy(e){return function(n){var i=n.length,r=new Array(i),a=new Array(i),o=new Array(i),s,l;for(s=0;s<i;++s)l=Ha(n[s]),r[s]=l.r||0,a[s]=l.g||0,o[s]=l.b||0;return r=e(r),a=e(a),o=e(o),l.opacity=1,function(c){return l.r=r(c),l.g=a(c),l.b=o(c),l+""}}}var dy=fy(dP),dB=fy(hP);function cr(e,n){return e=+e,n=+n,function(i){return e*(1-i)+n*i}}var Uh=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Nh=new RegExp(Uh.source,"g");function gP(e){return function(){return e}}function _P(e){return function(n){return e(n)+""}}function hy(e,n){var i=Uh.lastIndex=Nh.lastIndex=0,r,a,o,s=-1,l=[],c=[];for(e=e+"",n=n+"";(r=Uh.exec(e))&&(a=Nh.exec(n));)(o=a.index)>i&&(o=n.slice(i,o),l[s]?l[s]+=o:l[++s]=o),(r=r[0])===(a=a[0])?l[s]?l[s]+=a:l[++s]=a:(l[++s]=null,c.push({i:s,x:cr(r,a)})),i=Nh.lastIndex;return i<n.length&&(o=n.slice(i),l[s]?l[s]+=o:l[++s]=o),l.length<2?c[0]?_P(c[0].x):gP(n):(n=c.length,function(u){for(var d=0,p;d<n;++d)l[(p=c[d]).i]=p.x(u);return l.join("")})}var sy=180/Math.PI,Ih={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function py(e,n,i,r,a,o){var s,l,c;return(s=Math.sqrt(e*e+n*n))&&(e/=s,n/=s),(c=e*i+n*r)&&(i-=e*c,r-=n*c),(l=Math.sqrt(i*i+r*r))&&(i/=l,r/=l,c/=l),e*r<n*i&&(e=-e,n=-n,c=-c,s=-s),{translateX:a,translateY:o,rotate:Math.atan2(n,e)*sy,skewX:Math.atan(c)*sy,scaleX:s,scaleY:l}}var iu;function vP(e){let n=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return n.isIdentity?Ih:py(n.a,n.b,n.c,n.d,n.e,n.f)}function bP(e){return e==null||(iu||(iu=document.createElementNS("http://www.w3.org/2000/svg","g")),iu.setAttribute("transform",e),!(e=iu.transform.baseVal.consolidate()))?Ih:(e=e.matrix,py(e.a,e.b,e.c,e.d,e.e,e.f))}function my(e,n,i,r){function a(u){return u.length?u.pop()+" ":""}function o(u,d,p,g,h,y){if(u!==p||d!==g){var M=h.push("translate(",null,n,null,i);y.push({i:M-4,x:cr(u,p)},{i:M-2,x:cr(d,g)})}else(p||g)&&h.push("translate("+p+n+g+i)}function s(u,d,p,g){u!==d?(u-d>180?d+=360:d-u>180&&(u+=360),g.push({i:p.push(a(p)+"rotate(",null,r)-2,x:cr(u,d)})):d&&p.push(a(p)+"rotate("+d+r)}function l(u,d,p,g){u!==d?g.push({i:p.push(a(p)+"skewX(",null,r)-2,x:cr(u,d)}):d&&p.push(a(p)+"skewX("+d+r)}function c(u,d,p,g,h,y){if(u!==p||d!==g){var M=h.push(a(h)+"scale(",null,",",null,")");y.push({i:M-4,x:cr(u,p)},{i:M-2,x:cr(d,g)})}else(p!==1||g!==1)&&h.push(a(h)+"scale("+p+","+g+")")}return function(u,d){var p=[],g=[];return u=e(u),d=e(d),o(u.translateX,u.translateY,d.translateX,d.translateY,p,g),s(u.rotate,d.rotate,p,g),l(u.skewX,d.skewX,p,g),c(u.scaleX,u.scaleY,d.scaleX,d.scaleY,p,g),u=d=null,function(h){for(var y=-1,M=g.length,b;++y<M;)p[(b=g[y]).i]=b.x(h);return p.join("")}}}var gy=my(vP,"px, ","px)","deg)"),_y=my(bP,", ",")",")"),yP=1e-12;function ly(e){return((e=Math.exp(e))+1/e)/2}function xP(e){return((e=Math.exp(e))-1/e)/2}function SP(e){return((e=Math.exp(2*e))-1)/(e+1)}var vy=(function e(n,i,r){function a(o,s){var l=o[0],c=o[1],u=o[2],d=s[0],p=s[1],g=s[2],h=d-l,y=p-c,M=h*h+y*y,b,m;if(M<yP)m=Math.log(g/u)/n,b=function(v){return[l+v*h,c+v*y,u*Math.exp(n*v*m)]};else{var _=Math.sqrt(M),S=(g*g-u*u+r*M)/(2*u*i*_),x=(g*g-u*u-r*M)/(2*g*i*_),E=Math.log(Math.sqrt(S*S+1)-S),A=Math.log(Math.sqrt(x*x+1)-x);m=(A-E)/n,b=function(v){var T=v*m,I=ly(E),O=u/(i*_)*(I*SP(n*T+E)-xP(E));return[l+O*h,c+O*y,u*I/ly(n*T+E)]}}return b.duration=Math.abs(m)*1e3*n/Math.SQRT2,b}return a.rho=function(o){var s=Math.max(.001,+o),l=s*s,c=l*l;return e(s,l,c)},a})(Math.SQRT2,2,4);function by(e){return function(n,i){var r=e((n=eu(n)).h,(i=eu(i)).h),a=In(n.s,i.s),o=In(n.l,i.l),s=In(n.opacity,i.opacity);return function(l){return n.h=r(l),n.s=a(l),n.l=o(l),n.opacity=s(l),n+""}}}var hB=by(Fh),pB=by(In);function yy(e){return function(n,i){var r=e((n=tu(n)).h,(i=tu(i)).h),a=In(n.c,i.c),o=In(n.l,i.l),s=In(n.opacity,i.opacity);return function(l){return n.h=r(l),n.c=a(l),n.l=o(l),n.opacity=s(l),n+""}}}var mB=yy(Fh),gB=yy(In);function xy(e){return(function n(i){i=+i;function r(a,o){var s=e((a=pi(a)).h,(o=pi(o)).h),l=In(a.s,o.s),c=In(a.l,o.l),u=In(a.opacity,o.opacity);return function(d){return a.h=s(d),a.s=l(d),a.l=c(Math.pow(d,i)),a.opacity=u(d),a+""}}return r.gamma=n,r})(1)}var _B=xy(Fh),ru=xy(In);function EP(e,n){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(n).domain(e);break}return this}var Sy=Symbol("implicit");function rl(){var e=new Qs,n=[],i=[],r=Sy;function a(o){let s=e.get(o);if(s===void 0){if(r!==Sy)return r;e.set(o,s=n.push(o)-1)}return i[s%i.length]}return a.domain=function(o){if(!arguments.length)return n.slice();n=[],e=new Qs;for(let s of o)e.has(s)||e.set(s,n.push(s)-1);return a},a.range=function(o){return arguments.length?(i=Array.from(o),a):i.slice()},a.unknown=function(o){return arguments.length?(r=o,a):r},a.copy=function(){return rl(n,i).unknown(r)},EP.apply(a,arguments),a}function Ye(e){for(var n=e.length/6|0,i=new Array(n),r=0;r<n;)i[r]="#"+e.slice(r*6,++r*6);return i}var RB=Ye("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf"),DB=Ye("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666"),OB=Ye("1b9e77d95f027570b3e7298a66a61ee6ab02a6761d666666"),PB=Ye("4269d0efb118ff725c6cc5b03ca951ff8ab7a463f297bbf59c6b4e9498a0"),au=Ye("a6cee31f78b4b2df8a33a02cfb9a99e31a1cfdbf6fff7f00cab2d66a3d9affff99b15928"),LB=Ye("fbb4aeb3cde3ccebc5decbe4fed9a6ffffcce5d8bdfddaecf2f2f2"),NB=Ye("b3e2cdfdcdaccbd5e8f4cae4e6f5c9fff2aef1e2cccccccc"),UB=Ye("e41a1c377eb84daf4a984ea3ff7f00ffff33a65628f781bf999999"),IB=Ye("66c2a5fc8d628da0cbe78ac3a6d854ffd92fe5c494b3b3b3"),zB=Ye("8dd3c7ffffb3bebadafb807280b1d3fdb462b3de69fccde5d9d9d9bc80bdccebc5ffed6f"),FB=Ye("4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab"),Et=e=>dy(e[e.length-1]),MP=new Array(3).concat("d8b365f5f5f55ab4ac","a6611adfc27d80cdc1018571","a6611adfc27df5f5f580cdc1018571","8c510ad8b365f6e8c3c7eae55ab4ac01665e","8c510ad8b365f6e8c3f5f5f5c7eae55ab4ac01665e","8c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e","8c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e","5430058c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e003c30","5430058c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e003c30").map(Ye),BB=Et(MP),TP=new Array(3).concat("af8dc3f7f7f77fbf7b","7b3294c2a5cfa6dba0008837","7b3294c2a5cff7f7f7a6dba0008837","762a83af8dc3e7d4e8d9f0d37fbf7b1b7837","762a83af8dc3e7d4e8f7f7f7d9f0d37fbf7b1b7837","762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b7837","762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b7837","40004b762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b783700441b","40004b762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b783700441b").map(Ye),kB=Et(TP),wP=new Array(3).concat("e9a3c9f7f7f7a1d76a","d01c8bf1b6dab8e1864dac26","d01c8bf1b6daf7f7f7b8e1864dac26","c51b7de9a3c9fde0efe6f5d0a1d76a4d9221","c51b7de9a3c9fde0eff7f7f7e6f5d0a1d76a4d9221","c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221","c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221","8e0152c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221276419","8e0152c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221276419").map(Ye),GB=Et(wP),AP=new Array(3).concat("998ec3f7f7f7f1a340","5e3c99b2abd2fdb863e66101","5e3c99b2abd2f7f7f7fdb863e66101","542788998ec3d8daebfee0b6f1a340b35806","542788998ec3d8daebf7f7f7fee0b6f1a340b35806","5427888073acb2abd2d8daebfee0b6fdb863e08214b35806","5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b35806","2d004b5427888073acb2abd2d8daebfee0b6fdb863e08214b358067f3b08","2d004b5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b358067f3b08").map(Ye),HB=Et(AP),CP=new Array(3).concat("ef8a62f7f7f767a9cf","ca0020f4a58292c5de0571b0","ca0020f4a582f7f7f792c5de0571b0","b2182bef8a62fddbc7d1e5f067a9cf2166ac","b2182bef8a62fddbc7f7f7f7d1e5f067a9cf2166ac","b2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac","b2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac","67001fb2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac053061","67001fb2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac053061").map(Ye),VB=Et(CP),RP=new Array(3).concat("ef8a62ffffff999999","ca0020f4a582bababa404040","ca0020f4a582ffffffbababa404040","b2182bef8a62fddbc7e0e0e09999994d4d4d","b2182bef8a62fddbc7ffffffe0e0e09999994d4d4d","b2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d","b2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d","67001fb2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d1a1a1a","67001fb2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d1a1a1a").map(Ye),jB=Et(RP),DP=new Array(3).concat("fc8d59ffffbf91bfdb","d7191cfdae61abd9e92c7bb6","d7191cfdae61ffffbfabd9e92c7bb6","d73027fc8d59fee090e0f3f891bfdb4575b4","d73027fc8d59fee090ffffbfe0f3f891bfdb4575b4","d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4","d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4","a50026d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4313695","a50026d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4313695").map(Ye),qB=Et(DP),OP=new Array(3).concat("fc8d59ffffbf91cf60","d7191cfdae61a6d96a1a9641","d7191cfdae61ffffbfa6d96a1a9641","d73027fc8d59fee08bd9ef8b91cf601a9850","d73027fc8d59fee08bffffbfd9ef8b91cf601a9850","d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850","d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850","a50026d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850006837","a50026d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850006837").map(Ye),XB=Et(OP),PP=new Array(3).concat("fc8d59ffffbf99d594","d7191cfdae61abdda42b83ba","d7191cfdae61ffffbfabdda42b83ba","d53e4ffc8d59fee08be6f59899d5943288bd","d53e4ffc8d59fee08bffffbfe6f59899d5943288bd","d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd","d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd","9e0142d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd5e4fa2","9e0142d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd5e4fa2").map(Ye),WB=Et(PP),LP=new Array(3).concat("e5f5f999d8c92ca25f","edf8fbb2e2e266c2a4238b45","edf8fbb2e2e266c2a42ca25f006d2c","edf8fbccece699d8c966c2a42ca25f006d2c","edf8fbccece699d8c966c2a441ae76238b45005824","f7fcfde5f5f9ccece699d8c966c2a441ae76238b45005824","f7fcfde5f5f9ccece699d8c966c2a441ae76238b45006d2c00441b").map(Ye),YB=Et(LP),NP=new Array(3).concat("e0ecf49ebcda8856a7","edf8fbb3cde38c96c688419d","edf8fbb3cde38c96c68856a7810f7c","edf8fbbfd3e69ebcda8c96c68856a7810f7c","edf8fbbfd3e69ebcda8c96c68c6bb188419d6e016b","f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d6e016b","f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d810f7c4d004b").map(Ye),ZB=Et(NP),UP=new Array(3).concat("e0f3dba8ddb543a2ca","f0f9e8bae4bc7bccc42b8cbe","f0f9e8bae4bc7bccc443a2ca0868ac","f0f9e8ccebc5a8ddb57bccc443a2ca0868ac","f0f9e8ccebc5a8ddb57bccc44eb3d32b8cbe08589e","f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe08589e","f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe0868ac084081").map(Ye),KB=Et(UP),IP=new Array(3).concat("fee8c8fdbb84e34a33","fef0d9fdcc8afc8d59d7301f","fef0d9fdcc8afc8d59e34a33b30000","fef0d9fdd49efdbb84fc8d59e34a33b30000","fef0d9fdd49efdbb84fc8d59ef6548d7301f990000","fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301f990000","fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301fb300007f0000").map(Ye),QB=Et(IP),zP=new Array(3).concat("ece2f0a6bddb1c9099","f6eff7bdc9e167a9cf02818a","f6eff7bdc9e167a9cf1c9099016c59","f6eff7d0d1e6a6bddb67a9cf1c9099016c59","f6eff7d0d1e6a6bddb67a9cf3690c002818a016450","fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016450","fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016c59014636").map(Ye),$B=Et(zP),FP=new Array(3).concat("ece7f2a6bddb2b8cbe","f1eef6bdc9e174a9cf0570b0","f1eef6bdc9e174a9cf2b8cbe045a8d","f1eef6d0d1e6a6bddb74a9cf2b8cbe045a8d","f1eef6d0d1e6a6bddb74a9cf3690c00570b0034e7b","fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0034e7b","fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0045a8d023858").map(Ye),JB=Et(FP),BP=new Array(3).concat("e7e1efc994c7dd1c77","f1eef6d7b5d8df65b0ce1256","f1eef6d7b5d8df65b0dd1c77980043","f1eef6d4b9dac994c7df65b0dd1c77980043","f1eef6d4b9dac994c7df65b0e7298ace125691003f","f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125691003f","f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125698004367001f").map(Ye),ek=Et(BP),kP=new Array(3).concat("fde0ddfa9fb5c51b8a","feebe2fbb4b9f768a1ae017e","feebe2fbb4b9f768a1c51b8a7a0177","feebe2fcc5c0fa9fb5f768a1c51b8a7a0177","feebe2fcc5c0fa9fb5f768a1dd3497ae017e7a0177","fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a0177","fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a017749006a").map(Ye),tk=Et(kP),GP=new Array(3).concat("edf8b17fcdbb2c7fb8","ffffcca1dab441b6c4225ea8","ffffcca1dab441b6c42c7fb8253494","ffffccc7e9b47fcdbb41b6c42c7fb8253494","ffffccc7e9b47fcdbb41b6c41d91c0225ea80c2c84","ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea80c2c84","ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea8253494081d58").map(Ye),nk=Et(GP),HP=new Array(3).concat("f7fcb9addd8e31a354","ffffccc2e69978c679238443","ffffccc2e69978c67931a354006837","ffffccd9f0a3addd8e78c67931a354006837","ffffccd9f0a3addd8e78c67941ab5d238443005a32","ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443005a32","ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443006837004529").map(Ye),ik=Et(HP),VP=new Array(3).concat("fff7bcfec44fd95f0e","ffffd4fed98efe9929cc4c02","ffffd4fed98efe9929d95f0e993404","ffffd4fee391fec44ffe9929d95f0e993404","ffffd4fee391fec44ffe9929ec7014cc4c028c2d04","ffffe5fff7bcfee391fec44ffe9929ec7014cc4c028c2d04","ffffe5fff7bcfee391fec44ffe9929ec7014cc4c02993404662506").map(Ye),rk=Et(VP),jP=new Array(3).concat("ffeda0feb24cf03b20","ffffb2fecc5cfd8d3ce31a1c","ffffb2fecc5cfd8d3cf03b20bd0026","ffffb2fed976feb24cfd8d3cf03b20bd0026","ffffb2fed976feb24cfd8d3cfc4e2ae31a1cb10026","ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cb10026","ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cbd0026800026").map(Ye),ak=Et(jP),qP=new Array(3).concat("deebf79ecae13182bd","eff3ffbdd7e76baed62171b5","eff3ffbdd7e76baed63182bd08519c","eff3ffc6dbef9ecae16baed63182bd08519c","eff3ffc6dbef9ecae16baed64292c62171b5084594","f7fbffdeebf7c6dbef9ecae16baed64292c62171b5084594","f7fbffdeebf7c6dbef9ecae16baed64292c62171b508519c08306b").map(Ye),ok=Et(qP),XP=new Array(3).concat("e5f5e0a1d99b31a354","edf8e9bae4b374c476238b45","edf8e9bae4b374c47631a354006d2c","edf8e9c7e9c0a1d99b74c47631a354006d2c","edf8e9c7e9c0a1d99b74c47641ab5d238b45005a32","f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45005a32","f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45006d2c00441b").map(Ye),sk=Et(XP),WP=new Array(3).concat("f0f0f0bdbdbd636363","f7f7f7cccccc969696525252","f7f7f7cccccc969696636363252525","f7f7f7d9d9d9bdbdbd969696636363252525","f7f7f7d9d9d9bdbdbd969696737373525252252525","fffffff0f0f0d9d9d9bdbdbd969696737373525252252525","fffffff0f0f0d9d9d9bdbdbd969696737373525252252525000000").map(Ye),lk=Et(WP),YP=new Array(3).concat("efedf5bcbddc756bb1","f2f0f7cbc9e29e9ac86a51a3","f2f0f7cbc9e29e9ac8756bb154278f","f2f0f7dadaebbcbddc9e9ac8756bb154278f","f2f0f7dadaebbcbddc9e9ac8807dba6a51a34a1486","fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a34a1486","fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a354278f3f007d").map(Ye),ck=Et(YP),ZP=new Array(3).concat("fee0d2fc9272de2d26","fee5d9fcae91fb6a4acb181d","fee5d9fcae91fb6a4ade2d26a50f15","fee5d9fcbba1fc9272fb6a4ade2d26a50f15","fee5d9fcbba1fc9272fb6a4aef3b2ccb181d99000d","fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181d99000d","fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181da50f1567000d").map(Ye),uk=Et(ZP),KP=new Array(3).concat("fee6cefdae6be6550d","feeddefdbe85fd8d3cd94701","feeddefdbe85fd8d3ce6550da63603","feeddefdd0a2fdae6bfd8d3ce6550da63603","feeddefdd0a2fdae6bfd8d3cf16913d948018c2d04","fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d948018c2d04","fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d94801a636037f2704").map(Ye),fk=Et(KP);var dk=ru(pi(300,.5,0),pi(-240,.5,1)),hk=ru(pi(-100,.75,.35),pi(80,1.5,.8)),pk=ru(pi(260,.75,.35),pi(80,1.5,.8)),mk=pi();var gk=Ha(),_k=Math.PI/3,vk=Math.PI*2/3;function ou(e){var n=e.length;return function(i){return e[Math.max(0,Math.min(n-1,Math.floor(i*n)))]}}var bk=ou(Ye("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725")),yk=ou(Ye("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf")),xk=ou(Ye("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4")),Sk=ou(Ye("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));function su(e){"@babel/helpers - typeof";return su=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},su(e)}var QP=/^\s+/,$P=/\s+$/;function Le(e,n){if(e=e||"",n=n||{},e instanceof Le)return e;if(!(this instanceof Le))return new Le(e,n);var i=JP(e);this._originalInput=e,this._r=i.r,this._g=i.g,this._b=i.b,this._a=i.a,this._roundA=Math.round(100*this._a)/100,this._format=n.format||i.format,this._gradientType=n.gradientType,this._r<1&&(this._r=Math.round(this._r)),this._g<1&&(this._g=Math.round(this._g)),this._b<1&&(this._b=Math.round(this._b)),this._ok=i.ok}Le.prototype={isDark:function(){return this.getBrightness()<128},isLight:function(){return!this.isDark()},isValid:function(){return this._ok},getOriginalInput:function(){return this._originalInput},getFormat:function(){return this._format},getAlpha:function(){return this._a},getBrightness:function(){var n=this.toRgb();return(n.r*299+n.g*587+n.b*114)/1e3},getLuminance:function(){var n=this.toRgb(),i,r,a,o,s,l;return i=n.r/255,r=n.g/255,a=n.b/255,i<=.03928?o=i/12.92:o=Math.pow((i+.055)/1.055,2.4),r<=.03928?s=r/12.92:s=Math.pow((r+.055)/1.055,2.4),a<=.03928?l=a/12.92:l=Math.pow((a+.055)/1.055,2.4),.2126*o+.7152*s+.0722*l},setAlpha:function(n){return this._a=Ry(n),this._roundA=Math.round(100*this._a)/100,this},toHsv:function(){var n=My(this._r,this._g,this._b);return{h:n.h*360,s:n.s,v:n.v,a:this._a}},toHsvString:function(){var n=My(this._r,this._g,this._b),i=Math.round(n.h*360),r=Math.round(n.s*100),a=Math.round(n.v*100);return this._a==1?"hsv("+i+", "+r+"%, "+a+"%)":"hsva("+i+", "+r+"%, "+a+"%, "+this._roundA+")"},toHsl:function(){var n=Ey(this._r,this._g,this._b);return{h:n.h*360,s:n.s,l:n.l,a:this._a}},toHslString:function(){var n=Ey(this._r,this._g,this._b),i=Math.round(n.h*360),r=Math.round(n.s*100),a=Math.round(n.l*100);return this._a==1?"hsl("+i+", "+r+"%, "+a+"%)":"hsla("+i+", "+r+"%, "+a+"%, "+this._roundA+")"},toHex:function(n){return Ty(this._r,this._g,this._b,n)},toHexString:function(n){return"#"+this.toHex(n)},toHex8:function(n){return iL(this._r,this._g,this._b,this._a,n)},toHex8String:function(n){return"#"+this.toHex8(n)},toRgb:function(){return{r:Math.round(this._r),g:Math.round(this._g),b:Math.round(this._b),a:this._a}},toRgbString:function(){return this._a==1?"rgb("+Math.round(this._r)+", "+Math.round(this._g)+", "+Math.round(this._b)+")":"rgba("+Math.round(this._r)+", "+Math.round(this._g)+", "+Math.round(this._b)+", "+this._roundA+")"},toPercentageRgb:function(){return{r:Math.round(zt(this._r,255)*100)+"%",g:Math.round(zt(this._g,255)*100)+"%",b:Math.round(zt(this._b,255)*100)+"%",a:this._a}},toPercentageRgbString:function(){return this._a==1?"rgb("+Math.round(zt(this._r,255)*100)+"%, "+Math.round(zt(this._g,255)*100)+"%, "+Math.round(zt(this._b,255)*100)+"%)":"rgba("+Math.round(zt(this._r,255)*100)+"%, "+Math.round(zt(this._g,255)*100)+"%, "+Math.round(zt(this._b,255)*100)+"%, "+this._roundA+")"},toName:function(){return this._a===0?"transparent":this._a<1?!1:mL[Ty(this._r,this._g,this._b,!0)]||!1},toFilter:function(n){var i="#"+wy(this._r,this._g,this._b,this._a),r=i,a=this._gradientType?"GradientType = 1, ":"";if(n){var o=Le(n);r="#"+wy(o._r,o._g,o._b,o._a)}return"progid:DXImageTransform.Microsoft.gradient("+a+"startColorstr="+i+",endColorstr="+r+")"},toString:function(n){var i=!!n;n=n||this._format;var r=!1,a=this._a<1&&this._a>=0,o=!i&&a&&(n==="hex"||n==="hex6"||n==="hex3"||n==="hex4"||n==="hex8"||n==="name");return o?n==="name"&&this._a===0?this.toName():this.toRgbString():(n==="rgb"&&(r=this.toRgbString()),n==="prgb"&&(r=this.toPercentageRgbString()),(n==="hex"||n==="hex6")&&(r=this.toHexString()),n==="hex3"&&(r=this.toHexString(!0)),n==="hex4"&&(r=this.toHex8String(!0)),n==="hex8"&&(r=this.toHex8String()),n==="name"&&(r=this.toName()),n==="hsl"&&(r=this.toHslString()),n==="hsv"&&(r=this.toHsvString()),r||this.toHexString())},clone:function(){return Le(this.toString())},_applyModification:function(n,i){var r=n.apply(null,[this].concat([].slice.call(i)));return this._r=r._r,this._g=r._g,this._b=r._b,this.setAlpha(r._a),this},lighten:function(){return this._applyModification(sL,arguments)},brighten:function(){return this._applyModification(lL,arguments)},darken:function(){return this._applyModification(cL,arguments)},desaturate:function(){return this._applyModification(rL,arguments)},saturate:function(){return this._applyModification(aL,arguments)},greyscale:function(){return this._applyModification(oL,arguments)},spin:function(){return this._applyModification(uL,arguments)},_applyCombination:function(n,i){return n.apply(null,[this].concat([].slice.call(i)))},analogous:function(){return this._applyCombination(hL,arguments)},complement:function(){return this._applyCombination(fL,arguments)},monochromatic:function(){return this._applyCombination(pL,arguments)},splitcomplement:function(){return this._applyCombination(dL,arguments)},triad:function(){return this._applyCombination(Ay,[3])},tetrad:function(){return this._applyCombination(Ay,[4])}};Le.fromRatio=function(e,n){if(su(e)=="object"){var i={};for(var r in e)e.hasOwnProperty(r)&&(r==="a"?i[r]=e[r]:i[r]=al(e[r]));e=i}return Le(e,n)};function JP(e){var n={r:0,g:0,b:0},i=1,r=null,a=null,o=null,s=!1,l=!1;return typeof e=="string"&&(e=bL(e)),su(e)=="object"&&(ur(e.r)&&ur(e.g)&&ur(e.b)?(n=eL(e.r,e.g,e.b),s=!0,l=String(e.r).substr(-1)==="%"?"prgb":"rgb"):ur(e.h)&&ur(e.s)&&ur(e.v)?(r=al(e.s),a=al(e.v),n=nL(e.h,r,a),s=!0,l="hsv"):ur(e.h)&&ur(e.s)&&ur(e.l)&&(r=al(e.s),o=al(e.l),n=tL(e.h,r,o),s=!0,l="hsl"),e.hasOwnProperty("a")&&(i=e.a)),i=Ry(i),{ok:s,format:e.format||l,r:Math.min(255,Math.max(n.r,0)),g:Math.min(255,Math.max(n.g,0)),b:Math.min(255,Math.max(n.b,0)),a:i}}function eL(e,n,i){return{r:zt(e,255)*255,g:zt(n,255)*255,b:zt(i,255)*255}}function Ey(e,n,i){e=zt(e,255),n=zt(n,255),i=zt(i,255);var r=Math.max(e,n,i),a=Math.min(e,n,i),o,s,l=(r+a)/2;if(r==a)o=s=0;else{var c=r-a;switch(s=l>.5?c/(2-r-a):c/(r+a),r){case e:o=(n-i)/c+(n<i?6:0);break;case n:o=(i-e)/c+2;break;case i:o=(e-n)/c+4;break}o/=6}return{h:o,s,l}}function tL(e,n,i){var r,a,o;e=zt(e,360),n=zt(n,100),i=zt(i,100);function s(u,d,p){return p<0&&(p+=1),p>1&&(p-=1),p<1/6?u+(d-u)*6*p:p<1/2?d:p<2/3?u+(d-u)*(2/3-p)*6:u}if(n===0)r=a=o=i;else{var l=i<.5?i*(1+n):i+n-i*n,c=2*i-l;r=s(c,l,e+1/3),a=s(c,l,e),o=s(c,l,e-1/3)}return{r:r*255,g:a*255,b:o*255}}function My(e,n,i){e=zt(e,255),n=zt(n,255),i=zt(i,255);var r=Math.max(e,n,i),a=Math.min(e,n,i),o,s,l=r,c=r-a;if(s=r===0?0:c/r,r==a)o=0;else{switch(r){case e:o=(n-i)/c+(n<i?6:0);break;case n:o=(i-e)/c+2;break;case i:o=(e-n)/c+4;break}o/=6}return{h:o,s,v:l}}function nL(e,n,i){e=zt(e,360)*6,n=zt(n,100),i=zt(i,100);var r=Math.floor(e),a=e-r,o=i*(1-n),s=i*(1-a*n),l=i*(1-(1-a)*n),c=r%6,u=[i,s,o,o,l,i][c],d=[l,i,i,s,o,o][c],p=[o,o,l,i,i,s][c];return{r:u*255,g:d*255,b:p*255}}function Ty(e,n,i,r){var a=[Ni(Math.round(e).toString(16)),Ni(Math.round(n).toString(16)),Ni(Math.round(i).toString(16))];return r&&a[0].charAt(0)==a[0].charAt(1)&&a[1].charAt(0)==a[1].charAt(1)&&a[2].charAt(0)==a[2].charAt(1)?a[0].charAt(0)+a[1].charAt(0)+a[2].charAt(0):a.join("")}function iL(e,n,i,r,a){var o=[Ni(Math.round(e).toString(16)),Ni(Math.round(n).toString(16)),Ni(Math.round(i).toString(16)),Ni(Dy(r))];return a&&o[0].charAt(0)==o[0].charAt(1)&&o[1].charAt(0)==o[1].charAt(1)&&o[2].charAt(0)==o[2].charAt(1)&&o[3].charAt(0)==o[3].charAt(1)?o[0].charAt(0)+o[1].charAt(0)+o[2].charAt(0)+o[3].charAt(0):o.join("")}function wy(e,n,i,r){var a=[Ni(Dy(r)),Ni(Math.round(e).toString(16)),Ni(Math.round(n).toString(16)),Ni(Math.round(i).toString(16))];return a.join("")}Le.equals=function(e,n){return!e||!n?!1:Le(e).toRgbString()==Le(n).toRgbString()};Le.random=function(){return Le.fromRatio({r:Math.random(),g:Math.random(),b:Math.random()})};function rL(e,n){n=n===0?0:n||10;var i=Le(e).toHsl();return i.s-=n/100,i.s=lu(i.s),Le(i)}function aL(e,n){n=n===0?0:n||10;var i=Le(e).toHsl();return i.s+=n/100,i.s=lu(i.s),Le(i)}function oL(e){return Le(e).desaturate(100)}function sL(e,n){n=n===0?0:n||10;var i=Le(e).toHsl();return i.l+=n/100,i.l=lu(i.l),Le(i)}function lL(e,n){n=n===0?0:n||10;var i=Le(e).toRgb();return i.r=Math.max(0,Math.min(255,i.r-Math.round(255*-(n/100)))),i.g=Math.max(0,Math.min(255,i.g-Math.round(255*-(n/100)))),i.b=Math.max(0,Math.min(255,i.b-Math.round(255*-(n/100)))),Le(i)}function cL(e,n){n=n===0?0:n||10;var i=Le(e).toHsl();return i.l-=n/100,i.l=lu(i.l),Le(i)}function uL(e,n){var i=Le(e).toHsl(),r=(i.h+n)%360;return i.h=r<0?360+r:r,Le(i)}function fL(e){var n=Le(e).toHsl();return n.h=(n.h+180)%360,Le(n)}function Ay(e,n){if(isNaN(n)||n<=0)throw new Error("Argument to polyad must be a positive number");for(var i=Le(e).toHsl(),r=[Le(e)],a=360/n,o=1;o<n;o++)r.push(Le({h:(i.h+o*a)%360,s:i.s,l:i.l}));return r}function dL(e){var n=Le(e).toHsl(),i=n.h;return[Le(e),Le({h:(i+72)%360,s:n.s,l:n.l}),Le({h:(i+216)%360,s:n.s,l:n.l})]}function hL(e,n,i){n=n||6,i=i||30;var r=Le(e).toHsl(),a=360/i,o=[Le(e)];for(r.h=(r.h-(a*n>>1)+720)%360;--n;)r.h=(r.h+a)%360,o.push(Le(r));return o}function pL(e,n){n=n||6;for(var i=Le(e).toHsv(),r=i.h,a=i.s,o=i.v,s=[],l=1/n;n--;)s.push(Le({h:r,s:a,v:o})),o=(o+l)%1;return s}Le.mix=function(e,n,i){i=i===0?0:i||50;var r=Le(e).toRgb(),a=Le(n).toRgb(),o=i/100,s={r:(a.r-r.r)*o+r.r,g:(a.g-r.g)*o+r.g,b:(a.b-r.b)*o+r.b,a:(a.a-r.a)*o+r.a};return Le(s)};Le.readability=function(e,n){var i=Le(e),r=Le(n);return(Math.max(i.getLuminance(),r.getLuminance())+.05)/(Math.min(i.getLuminance(),r.getLuminance())+.05)};Le.isReadable=function(e,n,i){var r=Le.readability(e,n),a,o;switch(o=!1,a=yL(i),a.level+a.size){case"AAsmall":case"AAAlarge":o=r>=4.5;break;case"AAlarge":o=r>=3;break;case"AAAsmall":o=r>=7;break}return o};Le.mostReadable=function(e,n,i){var r=null,a=0,o,s,l,c;i=i||{},s=i.includeFallbackColors,l=i.level,c=i.size;for(var u=0;u<n.length;u++)o=Le.readability(e,n[u]),o>a&&(a=o,r=Le(n[u]));return Le.isReadable(e,r,{level:l,size:c})||!s?r:(i.includeFallbackColors=!1,Le.mostReadable(e,["#fff","#000"],i))};var kh=Le.names={aliceblue:"f0f8ff",antiquewhite:"faebd7",aqua:"0ff",aquamarine:"7fffd4",azure:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"000",blanchedalmond:"ffebcd",blue:"00f",blueviolet:"8a2be2",brown:"a52a2a",burlywood:"deb887",burntsienna:"ea7e5d",cadetblue:"5f9ea0",chartreuse:"7fff00",chocolate:"d2691e",coral:"ff7f50",cornflowerblue:"6495ed",cornsilk:"fff8dc",crimson:"dc143c",cyan:"0ff",darkblue:"00008b",darkcyan:"008b8b",darkgoldenrod:"b8860b",darkgray:"a9a9a9",darkgreen:"006400",darkgrey:"a9a9a9",darkkhaki:"bdb76b",darkmagenta:"8b008b",darkolivegreen:"556b2f",darkorange:"ff8c00",darkorchid:"9932cc",darkred:"8b0000",darksalmon:"e9967a",darkseagreen:"8fbc8f",darkslateblue:"483d8b",darkslategray:"2f4f4f",darkslategrey:"2f4f4f",darkturquoise:"00ced1",darkviolet:"9400d3",deeppink:"ff1493",deepskyblue:"00bfff",dimgray:"696969",dimgrey:"696969",dodgerblue:"1e90ff",firebrick:"b22222",floralwhite:"fffaf0",forestgreen:"228b22",fuchsia:"f0f",gainsboro:"dcdcdc",ghostwhite:"f8f8ff",gold:"ffd700",goldenrod:"daa520",gray:"808080",green:"008000",greenyellow:"adff2f",grey:"808080",honeydew:"f0fff0",hotpink:"ff69b4",indianred:"cd5c5c",indigo:"4b0082",ivory:"fffff0",khaki:"f0e68c",lavender:"e6e6fa",lavenderblush:"fff0f5",lawngreen:"7cfc00",lemonchiffon:"fffacd",lightblue:"add8e6",lightcoral:"f08080",lightcyan:"e0ffff",lightgoldenrodyellow:"fafad2",lightgray:"d3d3d3",lightgreen:"90ee90",lightgrey:"d3d3d3",lightpink:"ffb6c1",lightsalmon:"ffa07a",lightseagreen:"20b2aa",lightskyblue:"87cefa",lightslategray:"789",lightslategrey:"789",lightsteelblue:"b0c4de",lightyellow:"ffffe0",lime:"0f0",limegreen:"32cd32",linen:"faf0e6",magenta:"f0f",maroon:"800000",mediumaquamarine:"66cdaa",mediumblue:"0000cd",mediumorchid:"ba55d3",mediumpurple:"9370db",mediumseagreen:"3cb371",mediumslateblue:"7b68ee",mediumspringgreen:"00fa9a",mediumturquoise:"48d1cc",mediumvioletred:"c71585",midnightblue:"191970",mintcream:"f5fffa",mistyrose:"ffe4e1",moccasin:"ffe4b5",navajowhite:"ffdead",navy:"000080",oldlace:"fdf5e6",olive:"808000",olivedrab:"6b8e23",orange:"ffa500",orangered:"ff4500",orchid:"da70d6",palegoldenrod:"eee8aa",palegreen:"98fb98",paleturquoise:"afeeee",palevioletred:"db7093",papayawhip:"ffefd5",peachpuff:"ffdab9",peru:"cd853f",pink:"ffc0cb",plum:"dda0dd",powderblue:"b0e0e6",purple:"800080",rebeccapurple:"663399",red:"f00",rosybrown:"bc8f8f",royalblue:"4169e1",saddlebrown:"8b4513",salmon:"fa8072",sandybrown:"f4a460",seagreen:"2e8b57",seashell:"fff5ee",sienna:"a0522d",silver:"c0c0c0",skyblue:"87ceeb",slateblue:"6a5acd",slategray:"708090",slategrey:"708090",snow:"fffafa",springgreen:"00ff7f",steelblue:"4682b4",tan:"d2b48c",teal:"008080",thistle:"d8bfd8",tomato:"ff6347",turquoise:"40e0d0",violet:"ee82ee",wheat:"f5deb3",white:"fff",whitesmoke:"f5f5f5",yellow:"ff0",yellowgreen:"9acd32"},mL=Le.hexNames=gL(kh);function gL(e){var n={};for(var i in e)e.hasOwnProperty(i)&&(n[e[i]]=i);return n}function Ry(e){return e=parseFloat(e),(isNaN(e)||e<0||e>1)&&(e=1),e}function zt(e,n){_L(e)&&(e="100%");var i=vL(e);return e=Math.min(n,Math.max(0,parseFloat(e))),i&&(e=parseInt(e*n,10)/100),Math.abs(e-n)<1e-6?1:e%n/parseFloat(n)}function lu(e){return Math.min(1,Math.max(0,e))}function Xn(e){return parseInt(e,16)}function _L(e){return typeof e=="string"&&e.indexOf(".")!=-1&&parseFloat(e)===1}function vL(e){return typeof e=="string"&&e.indexOf("%")!=-1}function Ni(e){return e.length==1?"0"+e:""+e}function al(e){return e<=1&&(e=e*100+"%"),e}function Dy(e){return Math.round(parseFloat(e)*255).toString(16)}function Cy(e){return Xn(e)/255}var Li=(function(){var e="[-\\+]?\\d+%?",n="[-\\+]?\\d*\\.\\d+%?",i="(?:"+n+")|(?:"+e+")",r="[\\s|\\(]+("+i+")[,|\\s]+("+i+")[,|\\s]+("+i+")\\s*\\)?",a="[\\s|\\(]+("+i+")[,|\\s]+("+i+")[,|\\s]+("+i+")[,|\\s]+("+i+")\\s*\\)?";return{CSS_UNIT:new RegExp(i),rgb:new RegExp("rgb"+r),rgba:new RegExp("rgba"+a),hsl:new RegExp("hsl"+r),hsla:new RegExp("hsla"+a),hsv:new RegExp("hsv"+r),hsva:new RegExp("hsva"+a),hex3:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex6:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,hex4:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex8:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/}})();function ur(e){return!!Li.CSS_UNIT.exec(e)}function bL(e){e=e.replace(QP,"").replace($P,"").toLowerCase();var n=!1;if(kh[e])e=kh[e],n=!0;else if(e=="transparent")return{r:0,g:0,b:0,a:0,format:"name"};var i;return(i=Li.rgb.exec(e))?{r:i[1],g:i[2],b:i[3]}:(i=Li.rgba.exec(e))?{r:i[1],g:i[2],b:i[3],a:i[4]}:(i=Li.hsl.exec(e))?{h:i[1],s:i[2],l:i[3]}:(i=Li.hsla.exec(e))?{h:i[1],s:i[2],l:i[3],a:i[4]}:(i=Li.hsv.exec(e))?{h:i[1],s:i[2],v:i[3]}:(i=Li.hsva.exec(e))?{h:i[1],s:i[2],v:i[3],a:i[4]}:(i=Li.hex8.exec(e))?{r:Xn(i[1]),g:Xn(i[2]),b:Xn(i[3]),a:Cy(i[4]),format:n?"name":"hex8"}:(i=Li.hex6.exec(e))?{r:Xn(i[1]),g:Xn(i[2]),b:Xn(i[3]),format:n?"name":"hex"}:(i=Li.hex4.exec(e))?{r:Xn(i[1]+""+i[1]),g:Xn(i[2]+""+i[2]),b:Xn(i[3]+""+i[3]),a:Cy(i[4]+""+i[4]),format:n?"name":"hex8"}:(i=Li.hex3.exec(e))?{r:Xn(i[1]+""+i[1]),g:Xn(i[2]+""+i[2]),b:Xn(i[3]+""+i[3]),format:n?"name":"hex"}:!1}function yL(e){var n,i;return e=e||{level:"AA",size:"small"},n=(e.level||"AA").toUpperCase(),i=(e.size||"small").toLowerCase(),n!=="AA"&&n!=="AAA"&&(n="AA"),i!=="small"&&i!=="large"&&(i="small"),{level:n,size:i}}var Uy=e=>{e instanceof Array?e.forEach(Uy):(e.map&&e.map.dispose(),e.dispose())},Vh=e=>{e.geometry&&e.geometry.dispose(),e.material&&Uy(e.material),e.texture&&e.texture.dispose(),e.children&&e.children.forEach(Vh)},Oy=e=>{for(;e.children.length;){let n=e.children[0];e.remove(n),Vh(n)}},Va=class extends zb{constructor(n,{dataBindAttr:i="__data",objBindAttr:r="__threeObj"}={}){super(),this.scene=n,this.#t=i,this.#e=r,this.onRemoveObj(()=>{})}onCreateObj(n){return super.onCreateObj(i=>{let r=n(i);return i[this.#e]=r,r[this.#t]=i,this.scene.add(r),r}),this}onRemoveObj(n){return super.onRemoveObj((i,r)=>{let a=super.getData(i);n(i,r),this.scene.remove(i),Vh(i),delete a[this.#e]}),this}scene;#t;#e},ol=e=>isNaN(e)?parseInt(Le(e).toHex(),16):e,Gh=e=>isNaN(e)?Le(e).getAlpha():1,xL=rl(au);function Py(e,n,i){!n||typeof i!="string"||e.filter(r=>!r[i]).forEach(r=>{r[i]=xL(n(r))})}function SL({nodes:e,links:n},i,{nodeFilter:r=()=>!0,onLoopError:a=o=>{throw`Invalid DAG structure! Found cycle in node path: ${o.join(" -> ")}.`}}={}){let o={};e.forEach(u=>o[i(u)]={data:u,out:[],depth:-1,skip:!r(u)}),n.forEach(({source:u,target:d})=>{let p=M(u),g=M(d);if(!o.hasOwnProperty(p))throw`Missing source node with id: ${p}`;if(!o.hasOwnProperty(g))throw`Missing target node with id: ${g}`;let h=o[p],y=o[g];h.out.push(y);function M(b){return typeof b=="object"?i(b):b}});let s=[];return c(Object.values(o)),Object.assign({},...Object.entries(o).filter(([,u])=>!u.skip).map(([u,d])=>({[u]:d.depth})));function c(u,d=[],p=0){for(let g=0,h=u.length;g<h;g++){let y=u[g];if(d.indexOf(y)!==-1){let M=[...d.slice(d.indexOf(y)),y].map(b=>i(b.data));s.some(b=>b.length===M.length&&b.every((m,_)=>m===M[_]))||(s.push(M),a(M));continue}p>y.depth&&(y.depth=p,c(y.out,[...d,y],p+(y.skip?0:1)))}}}var ke=window.THREE?window.THREE:{Group:C.Group,Mesh:f.Mesh,MeshLambertMaterial:C.MeshLambertMaterial,Color:f.Color,BufferGeometry:f.BufferGeometry,BufferAttribute:f.BufferAttribute,Matrix4:f.Matrix4,Vector3:f.Vector3,SphereGeometry:C.SphereGeometry,CylinderGeometry:C.CylinderGeometry,TubeGeometry:C.TubeGeometry,ConeGeometry:C.ConeGeometry,Line:C.Line,LineBasicMaterial:C.LineBasicMaterial,QuadraticBezierCurve3:C.QuadraticBezierCurve3,CubicBezierCurve3:C.CubicBezierCurve3,Box3:C.Box3},Ly={graph:zv,forcelayout:Ny.default},EL=2,Hh=new ke.BufferGeometry().setAttribute?"setAttribute":"addAttribute",cu=new ke.BufferGeometry().applyMatrix4?"applyMatrix4":"applyMatrix",ML=Oi({props:{jsonUrl:{onChange:function(e,n){e&&!n.fetchingJson&&(n.fetchingJson=!0,n.onLoading(),fetch(e).then(i=>i.json()).then(i=>{n.fetchingJson=!1,n.onFinishLoading(i),this.graphData(i)}))},triggerUpdate:!1},graphData:{default:{nodes:[],links:[]},onChange(e,n){n.engineRunning=!1}},numDimensions:{default:3,onChange(e,n){let i=n.d3ForceLayout.force("charge");i&&i.strength(e>2?-60:-30),e<3&&r(n.graphData.nodes,"z"),e<2&&r(n.graphData.nodes,"y");function r(a,o){a.forEach(s=>{delete s[o],delete s[`v${o}`]})}}},dagMode:{onChange(e,n){!e&&n.forceEngine==="d3"&&(n.graphData.nodes||[]).forEach(i=>i.fx=i.fy=i.fz=void 0)}},dagLevelDistance:{},dagNodeFilter:{default:e=>!0},onDagError:{triggerUpdate:!1},nodeRelSize:{default:4},nodeId:{default:"id"},nodeVal:{default:"val"},nodeResolution:{default:8},nodeColor:{default:"color"},nodeAutoColorBy:{},nodeOpacity:{default:.75},nodeVisibility:{default:!0},nodeThreeObject:{},nodeThreeObjectExtend:{default:!1},nodePositionUpdate:{triggerUpdate:!1},linkSource:{default:"source"},linkTarget:{default:"target"},linkVisibility:{default:!0},linkColor:{default:"color"},linkAutoColorBy:{},linkOpacity:{default:.2},linkWidth:{},linkResolution:{default:6},linkCurvature:{default:0,triggerUpdate:!1},linkCurveRotation:{default:0,triggerUpdate:!1},linkMaterial:{},linkThreeObject:{},linkThreeObjectExtend:{default:!1},linkPositionUpdate:{triggerUpdate:!1},linkDirectionalArrowLength:{default:0},linkDirectionalArrowColor:{},linkDirectionalArrowRelPos:{default:.5,triggerUpdate:!1},linkDirectionalArrowResolution:{default:8},linkDirectionalParticles:{default:0},linkDirectionalParticleSpeed:{default:.01,triggerUpdate:!1},linkDirectionalParticleOffset:{default:0,triggerUpdate:!1},linkDirectionalParticleWidth:{default:.5},linkDirectionalParticleColor:{},linkDirectionalParticleResolution:{default:4},linkDirectionalParticleThreeObject:{},forceEngine:{default:"d3"},d3AlphaMin:{default:0},d3AlphaDecay:{default:.0228,triggerUpdate:!1,onChange(e,n){n.d3ForceLayout.alphaDecay(e)}},d3AlphaTarget:{default:0,triggerUpdate:!1,onChange(e,n){n.d3ForceLayout.alphaTarget(e)}},d3VelocityDecay:{default:.4,triggerUpdate:!1,onChange(e,n){n.d3ForceLayout.velocityDecay(e)}},ngraphPhysics:{default:{timeStep:20,gravity:-1.2,theta:.8,springLength:30,springCoefficient:8e-4,dragCoefficient:.02}},warmupTicks:{default:0,triggerUpdate:!1},cooldownTicks:{default:1/0,triggerUpdate:!1},cooldownTime:{default:15e3,triggerUpdate:!1},onLoading:{default:()=>{},triggerUpdate:!1},onFinishLoading:{default:()=>{},triggerUpdate:!1},onUpdate:{default:()=>{},triggerUpdate:!1},onFinishUpdate:{default:()=>{},triggerUpdate:!1},onEngineTick:{default:()=>{},triggerUpdate:!1},onEngineStop:{default:()=>{},triggerUpdate:!1}},methods:{refresh:function(e){return e._flushObjects=!0,e._rerender(),this},d3Force:function(e,n,i){return i===void 0?e.d3ForceLayout.force(n):(e.d3ForceLayout.force(n,i),this)},d3ReheatSimulation:function(e){return e.d3ForceLayout.alpha(1),this.resetCountdown(),this},resetCountdown:function(e){return e.cntTicks=0,e.startTickTime=new Date,e.engineRunning=!0,this},tickFrame:function(e){let n=e.forceEngine!=="ngraph";return e.engineRunning&&e.layout&&i(),r(),a(),this;function i(){++e.cntTicks>e.cooldownTicks||new Date-e.startTickTime>e.cooldownTime||n&&e.d3AlphaMin>0&&e.d3ForceLayout.alpha()<e.d3AlphaMin?(e.engineRunning=!1,e.onEngineStop()):(e.layout[n?"tick":"step"](),e.onEngineTick());let o=Ce(e.nodeThreeObjectExtend);e.nodeDataMapper.entries().forEach(([p,g])=>{if(!g)return;let h=n?p:e.layout.getNodePosition(p[e.nodeId]),y=o(p);(!e.nodePositionUpdate||!e.nodePositionUpdate(y?g.children[0]:g,{x:h.x,y:h.y,z:h.z},p)||y)&&(g.position.x=h.x,g.position.y=h.y||0,g.position.z=h.z||0)});let s=Ce(e.linkWidth),l=Ce(e.linkCurvature),c=Ce(e.linkCurveRotation),u=Ce(e.linkThreeObjectExtend);e.linkDataMapper.entries().forEach(([p,g])=>{if(!g)return;let h=n?p:e.layout.getLinkPosition(e.layout.graph.getLink(p.source,p.target).id),y=h[n?"source":"from"],M=h[n?"target":"to"];if(!y||!M||!y.hasOwnProperty("x")||!M.hasOwnProperty("x"))return;d(p);let b=u(p);if(e.linkPositionUpdate&&e.linkPositionUpdate(b?g.children[1]:g,{start:{x:y.x,y:y.y,z:y.z},end:{x:M.x,y:M.y,z:M.z}},p)&&!b)return;let m=30,_=p.__curve,S=g.children.length?g.children[0]:g;if(S.type==="Line"){if(_){let x=_.getPoints(m);S.geometry.getAttribute("position").array.length!==x.length*3&&S.geometry[Hh]("position",new ke.BufferAttribute(new Float32Array(x.length*3),3)),S.geometry.setFromPoints(x)}else{let x=S.geometry.getAttribute("position");(!x||!x.array||x.array.length!==6)&&S.geometry[Hh]("position",x=new ke.BufferAttribute(new Float32Array(6),3)),x.array[0]=y.x,x.array[1]=y.y||0,x.array[2]=y.z||0,x.array[3]=M.x,x.array[4]=M.y||0,x.array[5]=M.z||0,x.needsUpdate=!0}S.geometry.computeBoundingSphere()}else if(S.type==="Mesh")if(_){S.geometry.type.match(/^Tube(Buffer)?Geometry$/)||(S.position.set(0,0,0),S.rotation.set(0,0,0),S.scale.set(1,1,1));let E=Math.ceil(s(p)*10)/10/2,A=new ke.TubeGeometry(_,m,E,e.linkResolution,!1);S.geometry.dispose(),S.geometry=A}else{if(!S.geometry.type.match(/^Cylinder(Buffer)?Geometry$/)){let T=Math.ceil(s(p)*10)/10/2,I=new ke.CylinderGeometry(T,T,1,e.linkResolution,1,!1);I[cu](new ke.Matrix4().makeTranslation(0,1/2,0)),I[cu](new ke.Matrix4().makeRotationX(Math.PI/2)),S.geometry.dispose(),S.geometry=I}let x=new ke.Vector3(y.x,y.y||0,y.z||0),E=new ke.Vector3(M.x,M.y||0,M.z||0),A=x.distanceTo(E);S.position.x=x.x,S.position.y=x.y,S.position.z=x.z,S.scale.z=A,S.parent.localToWorld(E),S.lookAt(E)}});function d(p){let g=n?p:e.layout.getLinkPosition(e.layout.graph.getLink(p.source,p.target).id),h=g[n?"source":"from"],y=g[n?"target":"to"];if(!h||!y||!h.hasOwnProperty("x")||!y.hasOwnProperty("x"))return;let M=l(p);if(!M)p.__curve=null;else{let b=new ke.Vector3(h.x,h.y||0,h.z||0),m=new ke.Vector3(y.x,y.y||0,y.z||0),_=b.distanceTo(m),S,x=c(p);if(_>0){let E=y.x-h.x,A=y.y-h.y||0,v=new ke.Vector3().subVectors(m,b),T=v.clone().multiplyScalar(M).cross(E!==0||A!==0?new ke.Vector3(0,0,1):new ke.Vector3(0,1,0)).applyAxisAngle(v.normalize(),x).add(new ke.Vector3().addVectors(b,m).divideScalar(2));S=new ke.QuadraticBezierCurve3(b,T,m)}else{let E=M*70,A=-x,v=A+Math.PI/2;S=new ke.CubicBezierCurve3(b,new ke.Vector3(E*Math.cos(v),E*Math.sin(v),0).add(b),new ke.Vector3(E*Math.cos(A),E*Math.sin(A),0).add(b),m)}p.__curve=S}}}function r(){let o=Ce(e.linkDirectionalArrowRelPos),s=Ce(e.linkDirectionalArrowLength),l=Ce(e.nodeVal);e.arrowDataMapper.entries().forEach(([c,u])=>{if(!u)return;let d=n?c:e.layout.getLinkPosition(e.layout.graph.getLink(c.source,c.target).id),p=d[n?"source":"from"],g=d[n?"target":"to"];if(!p||!g||!p.hasOwnProperty("x")||!g.hasOwnProperty("x"))return;let h=Math.cbrt(Math.max(0,l(p)||1))*e.nodeRelSize,y=Math.cbrt(Math.max(0,l(g)||1))*e.nodeRelSize,M=s(c),b=o(c),m=c.__curve?v=>c.__curve.getPoint(v):v=>{let T=(I,O,U,B)=>O[I]+(U[I]-O[I])*B||0;return{x:T("x",p,g,v),y:T("y",p,g,v),z:T("z",p,g,v)}},_=c.__curve?c.__curve.getLength():Math.sqrt(["x","y","z"].map(v=>Math.pow((g[v]||0)-(p[v]||0),2)).reduce((v,T)=>v+T,0)),S=h+M+(_-h-y-M)*b,x=m(S/_),E=m((S-M)/_);["x","y","z"].forEach(v=>u.position[v]=E[v]);let A=new ke.Vector3(...["x","y","z"].map(v=>x[v]));u.parent.localToWorld(A),u.lookAt(A)})}function a(){let o=Ce(e.linkDirectionalParticleSpeed),s=Ce(e.linkDirectionalParticleOffset);e.graphData.links.forEach(l=>{let c=e.particlesDataMapper.getObj(l),u=c&&c.children,d=l.__singleHopPhotonsObj&&l.__singleHopPhotonsObj.children;if((!d||!d.length)&&(!u||!u.length))return;let p=n?l:e.layout.getLinkPosition(e.layout.graph.getLink(l.source,l.target).id),g=p[n?"source":"from"],h=p[n?"target":"to"];if(!g||!h||!g.hasOwnProperty("x")||!h.hasOwnProperty("x"))return;let y=o(l),M=Math.abs(s(l)),b=l.__curve?_=>l.__curve.getPoint(_):_=>{let S=(x,E,A,v)=>E[x]+(A[x]-E[x])*v||0;return{x:S("x",g,h,_),y:S("y",g,h,_),z:S("z",g,h,_)}};[...u||[],...d||[]].forEach((_,S)=>{let x=_.parent.__linkThreeObjType==="singleHopPhotons";if(_.hasOwnProperty("__progressRatio")||(_.__progressRatio=x?y<0?1:0:(S+M)/u.length),_.__progressRatio+=y,_.__progressRatio>=1||_.__progressRatio<0)if(!x)_.__progressRatio=_.__progressRatio%1,_.__progressRatio<0&&_.__progressRatio++;else{_.parent.remove(_),Oy(_);return}let E=_.__progressRatio,A=b(E);_.geometry.type!=="SphereGeometry"&&_.lookAt(A.x,A.y,A.z),["x","y","z"].forEach(v=>_.position[v]=A[v])})})}},emitParticle:function(e,n){if(n&&e.graphData.links.includes(n)){if(!n.__singleHopPhotonsObj){let r=new ke.Group;r.__linkThreeObjType="singleHopPhotons",n.__singleHopPhotonsObj=r,e.graphScene.add(r)}let i=Ce(e.linkDirectionalParticleThreeObject)(n);if(i&&e.linkDirectionalParticleThreeObject===i&&(i=i.clone()),!i){let r=Ce(e.linkDirectionalParticleWidth),a=Math.ceil(r(n)*10)/10/2,o=e.linkDirectionalParticleResolution,s=new ke.SphereGeometry(a,o,o),l=Ce(e.linkColor),u=Ce(e.linkDirectionalParticleColor)(n)||l(n)||"#f0f0f0",d=new ke.Color(ol(u)),p=e.linkOpacity*3,g=new ke.MeshLambertMaterial({color:d,transparent:!0,opacity:p});i=new ke.Mesh(s,g)}n.__singleHopPhotonsObj.add(i)}return this},getGraphBbox:function(e,n=()=>!0){if(!e.initialised)return null;let i=(function r(a){let o=[];if(a.geometry){a.geometry.computeBoundingBox();let s=new ke.Box3;s.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld),o.push(s)}return o.concat(...(a.children||[]).filter(s=>!s.hasOwnProperty("__graphObjType")||s.__graphObjType==="node"&&n(s.__data)).map(r))})(e.graphScene);return i.length?Object.assign(...["x","y","z"].map(r=>({[r]:[Js(i,a=>a.min[r]),$s(i,a=>a.max[r])]}))):null}},stateInit:()=>({d3ForceLayout:qs().force("link",Bs()).force("charge",Xs()).force("center",Is()).force("dagRadial",null).stop(),engineRunning:!1}),init(e,n){n.graphScene=e,n.nodeDataMapper=new Va(e,{objBindAttr:"__threeObj"}),n.linkDataMapper=new Va(e,{objBindAttr:"__lineObj"}),n.arrowDataMapper=new Va(e,{objBindAttr:"__arrowObj"}),n.particlesDataMapper=new Va(e,{objBindAttr:"__photonsObj"})},update(e,n){let i=r=>r.some(a=>n.hasOwnProperty(a));if(e.engineRunning=!1,typeof e.onUpdate=="function"&&e.onUpdate(),e.nodeAutoColorBy!==null&&i(["nodeAutoColorBy","graphData","nodeColor"])&&Py(e.graphData.nodes,Ce(e.nodeAutoColorBy),e.nodeColor),e.linkAutoColorBy!==null&&i(["linkAutoColorBy","graphData","linkColor"])&&Py(e.graphData.links,Ce(e.linkAutoColorBy),e.linkColor),e._flushObjects||i(["graphData","nodeThreeObject","nodeThreeObjectExtend","nodeVal","nodeColor","nodeVisibility","nodeRelSize","nodeResolution","nodeOpacity"])){let r=Ce(e.nodeThreeObject),a=Ce(e.nodeThreeObjectExtend),o=Ce(e.nodeVal),s=Ce(e.nodeColor),l=Ce(e.nodeVisibility),c={},u={};(e._flushObjects||i(["nodeThreeObject","nodeThreeObjectExtend"]))&&e.nodeDataMapper.clear(),e.nodeDataMapper.onCreateObj(d=>{let p=r(d),g=a(d);p&&e.nodeThreeObject===p&&(p=p.clone());let h;return p&&!g?h=p:(h=new ke.Mesh,h.__graphDefaultObj=!0,p&&g&&h.add(p)),h.__graphObjType="node",h}).onUpdateObj((d,p)=>{if(d.__graphDefaultObj){let g=o(p)||1,h=Math.cbrt(g)*e.nodeRelSize,y=e.nodeResolution;(!d.geometry.type.match(/^Sphere(Buffer)?Geometry$/)||d.geometry.parameters.radius!==h||d.geometry.parameters.widthSegments!==y)&&(c.hasOwnProperty(g)||(c[g]=new ke.SphereGeometry(h,y,y)),d.geometry.dispose(),d.geometry=c[g]);let M=s(p),b=new ke.Color(ol(M||"#ffffaa")),m=e.nodeOpacity*Gh(M);(d.material.type!=="MeshLambertMaterial"||!d.material.color.equals(b)||d.material.opacity!==m)&&(u.hasOwnProperty(M)||(u[M]=new ke.MeshLambertMaterial({color:b,transparent:!0,opacity:m})),d.material.dispose(),d.material=u[M])}}).digest(e.graphData.nodes.filter(l))}if(e._flushObjects||i(["graphData","linkThreeObject","linkThreeObjectExtend","linkMaterial","linkColor","linkWidth","linkVisibility","linkResolution","linkOpacity","linkDirectionalArrowLength","linkDirectionalArrowColor","linkDirectionalArrowResolution","linkDirectionalParticles","linkDirectionalParticleWidth","linkDirectionalParticleColor","linkDirectionalParticleResolution","linkDirectionalParticleThreeObject"])){let r=Ce(e.linkThreeObject),a=Ce(e.linkThreeObjectExtend),o=Ce(e.linkMaterial),s=Ce(e.linkVisibility),l=Ce(e.linkColor),c=Ce(e.linkWidth),u={},d={},p={},g=e.graphData.links.filter(s);if((e._flushObjects||i(["linkThreeObject","linkThreeObjectExtend","linkWidth"]))&&e.linkDataMapper.clear(),e.linkDataMapper.onRemoveObj(h=>{let y=h.__data&&h.__data.__singleHopPhotonsObj;y&&(y.parent.remove(y),Oy(y),delete h.__data.__singleHopPhotonsObj)}).onCreateObj(h=>{let y=r(h),M=a(h);y&&e.linkThreeObject===y&&(y=y.clone());let b;if(!y||M)if(!!c(h))b=new ke.Mesh;else{let S=new ke.BufferGeometry;S[Hh]("position",new ke.BufferAttribute(new Float32Array(6),3)),b=new ke.Line(S)}let m;return y?M?(m=new ke.Group,m.__graphDefaultObj=!0,m.add(b),m.add(y)):m=y:(m=b,m.__graphDefaultObj=!0),m.renderOrder=10,m.__graphObjType="link",m}).onUpdateObj((h,y)=>{if(h.__graphDefaultObj){let M=h.children.length?h.children[0]:h,b=Math.ceil(c(y)*10)/10,m=!!b;if(m){let S=b/2,x=e.linkResolution;if(!M.geometry.type.match(/^Cylinder(Buffer)?Geometry$/)||M.geometry.parameters.radiusTop!==S||M.geometry.parameters.radialSegments!==x){if(!u.hasOwnProperty(b)){let E=new ke.CylinderGeometry(S,S,1,x,1,!1);E[cu](new ke.Matrix4().makeTranslation(0,1/2,0)),E[cu](new ke.Matrix4().makeRotationX(Math.PI/2)),u[b]=E}M.geometry.dispose(),M.geometry=u[b]}}let _=o(y);if(_)M.material=_;else{let S=l(y),x=new ke.Color(ol(S||"#f0f0f0")),E=e.linkOpacity*Gh(S),A=m?"MeshLambertMaterial":"LineBasicMaterial";if(M.material.type!==A||!M.material.color.equals(x)||M.material.opacity!==E){let v=m?d:p;v.hasOwnProperty(S)||(v[S]=new ke[A]({color:x,transparent:E<1,opacity:E,depthWrite:E>=1})),M.material.dispose(),M.material=v[S]}}}}).digest(g),e.linkDirectionalArrowLength||n.hasOwnProperty("linkDirectionalArrowLength")){let h=Ce(e.linkDirectionalArrowLength),y=Ce(e.linkDirectionalArrowColor);e.arrowDataMapper.onCreateObj(()=>{let M=new ke.Mesh(void 0,new ke.MeshLambertMaterial({transparent:!0}));return M.__linkThreeObjType="arrow",M}).onUpdateObj((M,b)=>{let m=h(b),_=e.linkDirectionalArrowResolution;if(!M.geometry.type.match(/^Cone(Buffer)?Geometry$/)||M.geometry.parameters.height!==m||M.geometry.parameters.radialSegments!==_){let x=new ke.ConeGeometry(m*.25,m,_);x.translate(0,m/2,0),x.rotateX(Math.PI/2),M.geometry.dispose(),M.geometry=x}let S=y(b)||l(b)||"#f0f0f0";M.material.color=new ke.Color(ol(S)),M.material.opacity=e.linkOpacity*3*Gh(S)}).digest(g.filter(h))}if(e.linkDirectionalParticles||n.hasOwnProperty("linkDirectionalParticles")){let h=Ce(e.linkDirectionalParticles),y=Ce(e.linkDirectionalParticleWidth),M=Ce(e.linkDirectionalParticleColor),b=Ce(e.linkDirectionalParticleThreeObject),m={},_={};e.particlesDataMapper.onCreateObj(()=>{let S=new ke.Group;return S.__linkThreeObjType="photons",S.__photonDataMapper=new Va(S),S}).onUpdateObj((S,x)=>{let E=!!S.children.length&&S.children[0],A=b(x),v,T;if(A)v=A.geometry,T=A.material;else{let O=Math.ceil(y(x)*10)/10/2,U=e.linkDirectionalParticleResolution;E&&E.geometry.parameters.radius===O&&E.geometry.parameters.widthSegments===U?v=E.geometry:(_.hasOwnProperty(O)||(_[O]=new ke.SphereGeometry(O,U,U)),v=_[O]);let B=M(x)||l(x)||"#f0f0f0",W=new ke.Color(ol(B)),w=e.linkOpacity*3;E&&E.material.color.equals(W)&&E.material.opacity===w?T=E.material:(m.hasOwnProperty(B)||(m[B]=new ke.MeshLambertMaterial({color:W,transparent:!0,opacity:w})),T=m[B])}E&&(E.geometry!==v&&E.geometry.dispose(),E.material!==T&&E.material.dispose());let I=Math.round(Math.abs(h(x)));S.__photonDataMapper.id(O=>O.idx).onCreateObj(()=>new ke.Mesh(v,T)).onUpdateObj(O=>{O.geometry=v,O.material=T}).digest([...new Array(I)].map((O,U)=>({idx:U})))}).digest(g.filter(h))}}if(e._flushObjects=!1,i(["graphData","nodeId","linkSource","linkTarget","numDimensions","forceEngine","dagMode","dagNodeFilter","dagLevelDistance"])){e.engineRunning=!1,e.graphData.links.forEach(o=>{o.source=o[e.linkSource],o.target=o[e.linkTarget]});let r=e.forceEngine!=="ngraph",a;if(r){(a=e.d3ForceLayout).stop().alpha(1).numDimensions(e.numDimensions).nodes(e.graphData.nodes);let o=e.d3ForceLayout.force("link");o&&o.id(u=>u[e.nodeId]).links(e.graphData.links);let s=e.dagMode&&SL(e.graphData,u=>u[e.nodeId],{nodeFilter:e.dagNodeFilter,onLoopError:e.onDagError||void 0}),l=Math.max(...Object.values(s||[])),c=e.dagLevelDistance||e.graphData.nodes.length/(l||1)*EL*(["radialin","radialout"].indexOf(e.dagMode)!==-1?.7:1);if(["lr","rl","td","bu","zin","zout"].includes(n.dagMode)){let u=["lr","rl"].includes(n.dagMode)?"fx":["td","bu"].includes(n.dagMode)?"fy":"fz";e.graphData.nodes.filter(e.dagNodeFilter).forEach(d=>delete d[u])}if(["lr","rl","td","bu","zin","zout"].includes(e.dagMode)){let u=["rl","td","zout"].includes(e.dagMode),d=g=>(s[g[e.nodeId]]-l/2)*c*(u?-1:1),p=["lr","rl"].includes(e.dagMode)?"fx":["td","bu"].includes(e.dagMode)?"fy":"fz";e.graphData.nodes.filter(e.dagNodeFilter).forEach(g=>g[p]=d(g))}e.d3ForceLayout.force("dagRadial",["radialin","radialout"].indexOf(e.dagMode)!==-1?Ws(u=>{let d=s[u[e.nodeId]]||-1;return(e.dagMode==="radialin"?l-d:d)*c}).strength(u=>e.dagNodeFilter(u)?1:0):null)}else{let o=Ly.graph();e.graphData.nodes.forEach(s=>{o.addNode(s[e.nodeId])}),e.graphData.links.forEach(s=>{o.addLink(s.source,s.target)}),a=Ly.forcelayout(o,{dimensions:e.numDimensions,...e.ngraphPhysics}),a.graph=o}for(let o=0;o<e.warmupTicks&&!(r&&e.d3AlphaMin>0&&e.d3ForceLayout.alpha()<e.d3AlphaMin);o++)a[r?"tick":"step"]();e.layout=a,this.resetCountdown()}e.engineRunning=!0,e.onFinishUpdate()}});function TL(e,n=Object,i=!1){class r extends n{constructor(...s){super(...s),this.__kapsuleInstance=new e(...i?[this]:[],...s)}}let a=e();return a._destructor?.(),Object.keys(a).forEach(o=>r.prototype[o]=function(...s){let l=this.__kapsuleInstance[o](...s);return l===this.__kapsuleInstance?this:l}),r}var wL=window.THREE?window.THREE:{Group:C.Group},jh=TL(ML,wL.Group,!0);var A1=fi(zy(),1);var qh={type:"change"},Yh={type:"start"},Zh={type:"end"},uu=1e-6,ct={NONE:-1,ROTATE:0,ZOOM:1,PAN:2,TOUCH_ROTATE:3,TOUCH_ZOOM_PAN:4},fu=new f.Vector2,qr=new f.Vector2,AL=new f.Vector3,du=new f.Vector3,Xh=new f.Vector3,Xr=new C.Quaternion,hu=new f.Vector3,pu=new f.Vector3,Wh=new f.Vector3,mu=new f.Vector3,gu=class extends C.Controls{constructor(n,i=null){super(n,i),this.screen={left:0,top:0,width:0,height:0},this.rotateSpeed=1,this.zoomSpeed=1.2,this.panSpeed=.3,this.rollSpeed=1,this.noRotate=!1,this.noZoom=!1,this.noPan=!1,this.multiTouchRoll=!1,this.staticMoving=!1,this.dynamicDampingFactor=.2,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.keys=["KeyA","KeyS","KeyD"],this.mouseButtons={LEFT:C.MOUSE.ROTATE,MIDDLE:C.MOUSE.DOLLY,RIGHT:C.MOUSE.PAN},this.target=new f.Vector3,this.state=ct.NONE,this.keyState=ct.NONE,this._lastPosition=new f.Vector3,this._lastUp=new f.Vector3,this._lastZoom=1,this._touchZoomDistanceStart=0,this._touchZoomDistanceEnd=0,this._touchRollAngle=0,this._touchRollPointerIds="",this._lastAngle=0,this._lastRollAngle=0,this._eye=new f.Vector3,this._movePrev=new f.Vector2,this._moveCurr=new f.Vector2,this._lastAxis=new f.Vector3,this._zoomStart=new f.Vector2,this._zoomEnd=new f.Vector2,this._panStart=new f.Vector2,this._panEnd=new f.Vector2,this._pointers=[],this._pointerPositions={},this._onPointerMove=RL.bind(this),this._onPointerDown=CL.bind(this),this._onPointerUp=DL.bind(this),this._onPointerCancel=OL.bind(this),this._onContextMenu=FL.bind(this),this._onMouseWheel=zL.bind(this),this._onKeyDown=LL.bind(this),this._onKeyUp=PL.bind(this),this._onTouchStart=BL.bind(this),this._onTouchMove=kL.bind(this),this._onTouchEnd=GL.bind(this),this._onMouseDown=NL.bind(this),this._onMouseMove=UL.bind(this),this._onMouseUp=IL.bind(this),this._target0=this.target.clone(),this._position0=this.object.position.clone(),this._up0=this.object.up.clone(),this._zoom0=this.object.zoom,i!==null&&(this.connect(i),this.handleResize()),this.update()}connect(n){super.connect(n),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerCancel),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="none"}disconnect(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerCancel),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction=""}dispose(){this.disconnect()}handleResize(){let n=this.domElement.getBoundingClientRect(),i=this.domElement.ownerDocument.documentElement;this.screen.left=n.left+window.pageXOffset-i.clientLeft,this.screen.top=n.top+window.pageYOffset-i.clientTop,this.screen.width=n.width,this.screen.height=n.height}update(){if(this._eye.subVectors(this.object.position,this.target),this.noRotate||(this._rotateCamera(),this.multiTouchRoll===!0&&this._rollCamera()),this.noZoom||this._zoomCamera(),this.noPan||this._panCamera(),this.object.position.addVectors(this.target,this._eye),this.object.isPerspectiveCamera){this._checkDistances(),this.object.lookAt(this.target);let n=this._lastPosition.distanceToSquared(this.object.position)>uu,i=this._lastUp.distanceToSquared(this.object.up)>uu;(n||i)&&(this.dispatchEvent(qh),this._lastPosition.copy(this.object.position),this._lastUp.copy(this.object.up))}else if(this.object.isOrthographicCamera){this.object.lookAt(this.target);let n=this._lastPosition.distanceToSquared(this.object.position)>uu,i=this._lastUp.distanceToSquared(this.object.up)>uu,r=this._lastZoom!==this.object.zoom;(n||i||r)&&(this.dispatchEvent(qh),this._lastPosition.copy(this.object.position),this._lastUp.copy(this.object.up),this._lastZoom=this.object.zoom)}else console.warn("THREE.TrackballControls: Unsupported camera type.")}reset(){this.state=ct.NONE,this.keyState=ct.NONE,this.target.copy(this._target0),this.object.position.copy(this._position0),this.object.up.copy(this._up0),this.object.zoom=this._zoom0,this.object.updateProjectionMatrix(),this._eye.subVectors(this.object.position,this.target),this.object.lookAt(this.target),this.dispatchEvent(qh),this._lastPosition.copy(this.object.position),this._lastUp.copy(this.object.up),this._lastZoom=this.object.zoom}_panCamera(){if(qr.copy(this._panEnd).sub(this._panStart),qr.lengthSq()){if(this.object.isOrthographicCamera){let n=(this.object.right-this.object.left)/this.object.zoom/this.domElement.clientWidth,i=(this.object.top-this.object.bottom)/this.object.zoom/this.domElement.clientWidth;qr.x*=n,qr.y*=i}qr.multiplyScalar(this._eye.length()*this.panSpeed),du.copy(this._eye).cross(this.object.up).setLength(qr.x),du.add(AL.copy(this.object.up).setLength(qr.y)),this.object.position.add(du),this.target.add(du),this.staticMoving?this._panStart.copy(this._panEnd):this._panStart.add(qr.subVectors(this._panEnd,this._panStart).multiplyScalar(this.dynamicDampingFactor))}}_rotateCamera(){mu.set(this._moveCurr.x-this._movePrev.x,this._moveCurr.y-this._movePrev.y,0);let n=mu.length();n?(this._eye.copy(this.object.position).sub(this.target),hu.copy(this._eye).normalize(),pu.copy(this.object.up).normalize(),Wh.crossVectors(pu,hu).normalize(),pu.setLength(this._moveCurr.y-this._movePrev.y),Wh.setLength(this._moveCurr.x-this._movePrev.x),mu.copy(pu.add(Wh)),Xh.crossVectors(mu,this._eye).normalize(),n*=this.rotateSpeed,Xr.setFromAxisAngle(Xh,n),this._eye.applyQuaternion(Xr),this.object.up.applyQuaternion(Xr),this._lastAxis.copy(Xh),this._lastAngle=n):!this.staticMoving&&this._lastAngle&&(this._lastAngle*=Math.sqrt(1-this.dynamicDampingFactor),this._eye.copy(this.object.position).sub(this.target),Xr.setFromAxisAngle(this._lastAxis,this._lastAngle),this._eye.applyQuaternion(Xr),this.object.up.applyQuaternion(Xr)),this._movePrev.copy(this._moveCurr)}_rollCamera(){let n=this._getTouchRollAngle();if(n)this._lastRollAngle=n*this.rollSpeed;else if(!this.staticMoving&&this._lastRollAngle)this._lastRollAngle*=Math.sqrt(1-this.dynamicDampingFactor);else return;hu.copy(this._eye).normalize(),Xr.setFromAxisAngle(hu,this._lastRollAngle),this.object.up.applyQuaternion(Xr)}_getTouchRollAngle(){let n=this._pointers[0],i=this._pointers[1];if(i===void 0||n.pointerType!=="touch"||i.pointerType!=="touch")return this._touchRollPointerIds="",0;let r=`${n.pointerId},${i.pointerId}`,a=this._pointerPositions[n.pointerId],o=this._pointerPositions[i.pointerId],s=Math.atan2(o.y-a.y,o.x-a.x);if(r!==this._touchRollPointerIds)return this._touchRollPointerIds=r,this._touchRollAngle=s,0;let l=s-this._touchRollAngle;return this._touchRollAngle=s,l>Math.PI?l-=2*Math.PI:l<-Math.PI&&(l+=2*Math.PI),l}_zoomCamera(){let n;this.state===ct.TOUCH_ZOOM_PAN?(n=this._touchZoomDistanceStart/this._touchZoomDistanceEnd,this._touchZoomDistanceStart=this._touchZoomDistanceEnd,this.object.isPerspectiveCamera?this._eye.multiplyScalar(n):this.object.isOrthographicCamera?(this.object.zoom=C.MathUtils.clamp(this.object.zoom/n,this.minZoom,this.maxZoom),this._lastZoom!==this.object.zoom&&this.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")):(n=1+(this._zoomEnd.y-this._zoomStart.y)*this.zoomSpeed,n!==1&&n>0&&(this.object.isPerspectiveCamera?this._eye.multiplyScalar(n):this.object.isOrthographicCamera?(this.object.zoom=C.MathUtils.clamp(this.object.zoom/n,this.minZoom,this.maxZoom),this._lastZoom!==this.object.zoom&&this.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")),this.staticMoving?this._zoomStart.copy(this._zoomEnd):this._zoomStart.y+=(this._zoomEnd.y-this._zoomStart.y)*this.dynamicDampingFactor)}_getMouseOnScreen(n,i){return fu.set((n-this.screen.left)/this.screen.width,(i-this.screen.top)/this.screen.height),fu}_getMouseOnCircle(n,i){return fu.set((n-this.screen.width*.5-this.screen.left)/(this.screen.width*.5),(this.screen.height+2*(this.screen.top-i))/this.screen.width),fu}_addPointer(n){this._pointers.push(n)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i].pointerId==n.pointerId){this._pointers.splice(i,1);return}}_trackPointer(n){let i=this._pointerPositions[n.pointerId];i===void 0&&(i=new f.Vector2,this._pointerPositions[n.pointerId]=i),i.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){let i=n.pointerId===this._pointers[0].pointerId?this._pointers[1]:this._pointers[0];return this._pointerPositions[i.pointerId]}_checkDistances(){(!this.noZoom||!this.noPan)&&(this._eye.lengthSq()>this.maxDistance*this.maxDistance&&(this.object.position.addVectors(this.target,this._eye.setLength(this.maxDistance)),this._zoomStart.copy(this._zoomEnd)),this._eye.lengthSq()<this.minDistance*this.minDistance&&(this.object.position.addVectors(this.target,this._eye.setLength(this.minDistance)),this._zoomStart.copy(this._zoomEnd)))}};function CL(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e))}function RL(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function DL(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchEnd(e):this._onMouseUp(),this._removePointer(e),this._pointers.length===0&&(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp)))}function OL(e){this._removePointer(e)}function PL(){this.enabled!==!1&&(this.keyState=ct.NONE,window.addEventListener("keydown",this._onKeyDown))}function LL(e){this.enabled!==!1&&(window.removeEventListener("keydown",this._onKeyDown),this.keyState===ct.NONE&&(e.code===this.keys[ct.ROTATE]&&!this.noRotate?this.keyState=ct.ROTATE:e.code===this.keys[ct.ZOOM]&&!this.noZoom?this.keyState=ct.ZOOM:e.code===this.keys[ct.PAN]&&!this.noPan&&(this.keyState=ct.PAN)))}function NL(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case C.MOUSE.DOLLY:this.state=ct.ZOOM;break;case C.MOUSE.ROTATE:this.state=ct.ROTATE;break;case C.MOUSE.PAN:this.state=ct.PAN;break;default:this.state=ct.NONE}let i=this.keyState!==ct.NONE?this.keyState:this.state;i===ct.ROTATE&&!this.noRotate?(this._moveCurr.copy(this._getMouseOnCircle(e.pageX,e.pageY)),this._movePrev.copy(this._moveCurr)):i===ct.ZOOM&&!this.noZoom?(this._zoomStart.copy(this._getMouseOnScreen(e.pageX,e.pageY)),this._zoomEnd.copy(this._zoomStart)):i===ct.PAN&&!this.noPan&&(this._panStart.copy(this._getMouseOnScreen(e.pageX,e.pageY)),this._panEnd.copy(this._panStart)),this.dispatchEvent(Yh)}function UL(e){let n=this.keyState!==ct.NONE?this.keyState:this.state;n===ct.ROTATE&&!this.noRotate?this._moveCurr.copy(this._getMouseOnCircle(e.pageX,e.pageY)):n===ct.ZOOM&&!this.noZoom?this._zoomEnd.copy(this._getMouseOnScreen(e.pageX,e.pageY)):n===ct.PAN&&!this.noPan&&this._panEnd.copy(this._getMouseOnScreen(e.pageX,e.pageY))}function IL(){this.state=ct.NONE,this.dispatchEvent(Zh)}function zL(e){if(this.enabled!==!1&&this.noZoom!==!0){switch(e.preventDefault(),e.deltaMode){case 2:this._zoomStart.y-=e.deltaY*.025;break;case 1:this._zoomStart.y-=e.deltaY*.01;break;default:this._zoomStart.y-=e.deltaY*25e-5;break}this.dispatchEvent(Yh),this.dispatchEvent(Zh)}}function FL(e){this.enabled!==!1&&e.preventDefault()}function BL(e){if(this._trackPointer(e),this._pointers.length===1)this.state=ct.TOUCH_ROTATE,this._moveCurr.copy(this._getMouseOnCircle(this._pointers[0].pageX,this._pointers[0].pageY)),this._movePrev.copy(this._moveCurr);else{this.state=ct.TOUCH_ZOOM_PAN;let n=this._pointers[0].pageX-this._pointers[1].pageX,i=this._pointers[0].pageY-this._pointers[1].pageY;this._touchZoomDistanceEnd=this._touchZoomDistanceStart=Math.sqrt(n*n+i*i);let r=(this._pointers[0].pageX+this._pointers[1].pageX)/2,a=(this._pointers[0].pageY+this._pointers[1].pageY)/2;this._panStart.copy(this._getMouseOnScreen(r,a)),this._panEnd.copy(this._panStart)}this.dispatchEvent(Yh)}function kL(e){if(this._trackPointer(e),this._pointers.length===1)this._moveCurr.copy(this._getMouseOnCircle(e.pageX,e.pageY));else{let n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y;this._touchZoomDistanceEnd=Math.sqrt(i*i+r*r);let a=(e.pageX+n.x)/2,o=(e.pageY+n.y)/2;this._panEnd.copy(this._getMouseOnScreen(a,o))}}function GL(e){switch(this._pointers.length){case 0:this.state=ct.NONE;break;case 1:this.state=ct.TOUCH_ROTATE,this._moveCurr.copy(this._getMouseOnCircle(e.pageX,e.pageY)),this._movePrev.copy(this._moveCurr);break;case 2:this.state=ct.TOUCH_ZOOM_PAN;for(let n=0;n<this._pointers.length;n++)if(this._pointers[n].pointerId!==e.pointerId){let i=this._pointerPositions[this._pointers[n].pointerId];this._moveCurr.copy(this._getMouseOnCircle(i.x,i.y)),this._movePrev.copy(this._moveCurr);break}break}this.dispatchEvent(Zh)}var Ie={IDLE:Symbol(),ROTATE:Symbol(),PAN:Symbol(),SCALE:Symbol(),FOV:Symbol(),FOCUS:Symbol(),ZROTATE:Symbol(),TOUCH_MULTI:Symbol(),ANIMATION_FOCUS:Symbol(),ANIMATION_ROTATE:Symbol()},_t={NONE:Symbol(),ONE_FINGER:Symbol(),ONE_FINGER_SWITCHED:Symbol(),TWO_FINGER:Symbol(),MULT_FINGER:Symbol(),CURSOR:Symbol()},Ze={x:0,y:0},Wn={camera:new f.Matrix4,gizmos:new f.Matrix4},At={type:"change"},Ii={type:"start"},mi={type:"end"},HL=new C.Raycaster,Zt=new f.Vector3,Fy=new f.Matrix4,By=new f.Matrix4,Ui=new f.Vector3,_u=1e-6,vu=class extends C.Controls{constructor(n,i=null,r=null){super(n,i),this.scene=r,this.target=new f.Vector3,this._currentTarget=new f.Vector3,this.radiusFactor=.67,this.mouseActions=[],this._mouseOp=null,this._v2_1=new f.Vector2,this._v3_1=new f.Vector3,this._v3_2=new f.Vector3,this._m4_1=new f.Matrix4,this._m4_2=new f.Matrix4,this._quat=new C.Quaternion,this._translationMatrix=new f.Matrix4,this._rotationMatrix=new f.Matrix4,this._scaleMatrix=new f.Matrix4,this._rotationAxis=new f.Vector3,this._cameraMatrixState=new f.Matrix4,this._cameraProjectionState=new f.Matrix4,this._fovState=1,this._upState=new f.Vector3,this._zoomState=1,this._nearPos=0,this._farPos=0,this._gizmoMatrixState=new f.Matrix4,this._up0=new f.Vector3,this._zoom0=1,this._fov0=0,this._initialNear=0,this._nearPos0=0,this._initialFar=0,this._farPos0=0,this._cameraMatrixState0=new f.Matrix4,this._gizmoMatrixState0=new f.Matrix4,this._target0=new f.Vector3,this._button=-1,this._touchStart=[],this._touchCurrent=[],this._input=_t.NONE,this._switchSensibility=32,this._startFingerDistance=0,this._currentFingerDistance=0,this._startFingerRotation=0,this._currentFingerRotation=0,this._devPxRatio=0,this._downValid=!0,this._nclicks=0,this._downEvents=[],this._downStart=0,this._clickStart=0,this._maxDownTime=250,this._maxInterval=300,this._posThreshold=24,this._movementThreshold=24,this._currentCursorPosition=new f.Vector3,this._startCursorPosition=new f.Vector3,this._grid=null,this._gridPosition=new f.Vector3,this._gizmos=new C.Group,this._curvePts=128,this._timeStart=-1,this._animationId=-1,this.focusAnimationTime=500,this._timePrev=0,this._timeCurrent=0,this._anglePrev=0,this._angleCurrent=0,this._cursorPosPrev=new f.Vector3,this._cursorPosCurr=new f.Vector3,this._wPrev=0,this._wCurr=0,this.adjustNearFar=!1,this.scaleFactor=1.1,this.dampingFactor=25,this.wMax=20,this.enableAnimations=!0,this.enableGrid=!1,this.cursorZoom=!1,this.minFov=5,this.maxFov=90,this.rotateSpeed=1,this.enablePan=!0,this.enableRotate=!0,this.enableZoom=!0,this.enableGizmos=!0,this.enableFocus=!0,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this._tbRadius=1,this._state=Ie.IDLE,this.setCamera(n),this.scene!=null&&this.scene.add(this._gizmos),this.initializeMouseActions(),this._onContextMenu=jL.bind(this),this._onWheel=ZL.bind(this),this._onPointerUp=YL.bind(this),this._onPointerMove=WL.bind(this),this._onPointerDown=XL.bind(this),this._onPointerCancel=qL.bind(this),this._onWindowResize=VL.bind(this),i!==null&&this.connect(i)}connect(n){super.connect(n),this._devPxRatio=window.devicePixelRatio,this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onWheel,{passive:!1}),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerCancel),window.addEventListener("resize",this._onWindowResize),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointercancel",this._onPointerCancel),this.domElement.removeEventListener("wheel",this._onWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("resize",this._onWindowResize),this.domElement.style.touchAction=""}onSinglePanStart(n,i){if(this.enabled)switch(this.dispatchEvent(Ii),this.setCenter(n.clientX,n.clientY),i){case"PAN":if(!this.enablePan)return;this._animationId!=-1&&(cancelAnimationFrame(this._animationId),this._animationId=-1,this._timeStart=-1,this.activateGizmos(!1),this.dispatchEvent(At)),this.updateTbState(Ie.PAN,!0),this._startCursorPosition.copy(this.unprojectOnTbPlane(this.object,Ze.x,Ze.y,this.domElement)),this.enableGrid&&(this.drawGrid(),this.dispatchEvent(At));break;case"ROTATE":if(!this.enableRotate)return;this._animationId!=-1&&(cancelAnimationFrame(this._animationId),this._animationId=-1,this._timeStart=-1),this.updateTbState(Ie.ROTATE,!0),this._startCursorPosition.copy(this.unprojectOnTbSurface(this.object,Ze.x,Ze.y,this.domElement,this._tbRadius)),this.activateGizmos(!0),this.enableAnimations&&(this._timePrev=this._timeCurrent=performance.now(),this._angleCurrent=this._anglePrev=0,this._cursorPosPrev.copy(this._startCursorPosition),this._cursorPosCurr.copy(this._cursorPosPrev),this._wCurr=0,this._wPrev=this._wCurr),this.dispatchEvent(At);break;case"FOV":if(!this.object.isPerspectiveCamera||!this.enableZoom)return;this._animationId!=-1&&(cancelAnimationFrame(this._animationId),this._animationId=-1,this._timeStart=-1,this.activateGizmos(!1),this.dispatchEvent(At)),this.updateTbState(Ie.FOV,!0),this._startCursorPosition.setY(this.getCursorNDC(Ze.x,Ze.y,this.domElement).y*.5),this._currentCursorPosition.copy(this._startCursorPosition);break;case"ZOOM":if(!this.enableZoom)return;this._animationId!=-1&&(cancelAnimationFrame(this._animationId),this._animationId=-1,this._timeStart=-1,this.activateGizmos(!1),this.dispatchEvent(At)),this.updateTbState(Ie.SCALE,!0),this._startCursorPosition.setY(this.getCursorNDC(Ze.x,Ze.y,this.domElement).y*.5),this._currentCursorPosition.copy(this._startCursorPosition);break}}onSinglePanMove(n,i){if(this.enabled){let r=i!=this._state;switch(this.setCenter(n.clientX,n.clientY),i){case Ie.PAN:this.enablePan&&(r?(this.dispatchEvent(mi),this.dispatchEvent(Ii),this.updateTbState(i,!0),this._startCursorPosition.copy(this.unprojectOnTbPlane(this.object,Ze.x,Ze.y,this.domElement)),this.enableGrid&&this.drawGrid(),this.activateGizmos(!1)):(this._currentCursorPosition.copy(this.unprojectOnTbPlane(this.object,Ze.x,Ze.y,this.domElement)),this.applyTransformMatrix(this.pan(this._startCursorPosition,this._currentCursorPosition))));break;case Ie.ROTATE:if(this.enableRotate)if(r)this.dispatchEvent(mi),this.dispatchEvent(Ii),this.updateTbState(i,!0),this._startCursorPosition.copy(this.unprojectOnTbSurface(this.object,Ze.x,Ze.y,this.domElement,this._tbRadius)),this.enableGrid&&this.disposeGrid(),this.activateGizmos(!0);else{this._currentCursorPosition.copy(this.unprojectOnTbSurface(this.object,Ze.x,Ze.y,this.domElement,this._tbRadius));let a=this._startCursorPosition.distanceTo(this._currentCursorPosition),o=this._startCursorPosition.angleTo(this._currentCursorPosition),s=Math.max(a/this._tbRadius,o)*this.rotateSpeed;this.applyTransformMatrix(this.rotate(this.calculateRotationAxis(this._startCursorPosition,this._currentCursorPosition),s)),this.enableAnimations&&(this._timePrev=this._timeCurrent,this._timeCurrent=performance.now(),this._anglePrev=this._angleCurrent,this._angleCurrent=s,this._cursorPosPrev.copy(this._cursorPosCurr),this._cursorPosCurr.copy(this._currentCursorPosition),this._wPrev=this._wCurr,this._wCurr=this.calculateAngularSpeed(this._anglePrev,this._angleCurrent,this._timePrev,this._timeCurrent))}break;case Ie.SCALE:if(this.enableZoom)if(r)this.dispatchEvent(mi),this.dispatchEvent(Ii),this.updateTbState(i,!0),this._startCursorPosition.setY(this.getCursorNDC(Ze.x,Ze.y,this.domElement).y*.5),this._currentCursorPosition.copy(this._startCursorPosition),this.enableGrid&&this.disposeGrid(),this.activateGizmos(!1);else{this._currentCursorPosition.setY(this.getCursorNDC(Ze.x,Ze.y,this.domElement).y*.5);let o=this._currentCursorPosition.y-this._startCursorPosition.y,s=1;o<0?s=1/Math.pow(this.scaleFactor,-o*8):o>0&&(s=Math.pow(this.scaleFactor,o*8)),this._v3_1.setFromMatrixPosition(this._gizmoMatrixState),this.applyTransformMatrix(this.scale(s,this._v3_1))}break;case Ie.FOV:if(this.enableZoom&&this.object.isPerspectiveCamera)if(r)this.dispatchEvent(mi),this.dispatchEvent(Ii),this.updateTbState(i,!0),this._startCursorPosition.setY(this.getCursorNDC(Ze.x,Ze.y,this.domElement).y*.5),this._currentCursorPosition.copy(this._startCursorPosition),this.enableGrid&&this.disposeGrid(),this.activateGizmos(!1);else{this._currentCursorPosition.setY(this.getCursorNDC(Ze.x,Ze.y,this.domElement).y*.5);let o=this._currentCursorPosition.y-this._startCursorPosition.y,s=1;o<0?s=1/Math.pow(this.scaleFactor,-o*8):o>0&&(s=Math.pow(this.scaleFactor,o*8)),this._v3_1.setFromMatrixPosition(this._cameraMatrixState);let l=this._v3_1.distanceTo(this._gizmos.position),c=l/s;c=C.MathUtils.clamp(c,this.minDistance,this.maxDistance);let u=l*Math.tan(C.MathUtils.DEG2RAD*this._fovState*.5),d=C.MathUtils.RAD2DEG*(Math.atan(u/c)*2);d=C.MathUtils.clamp(d,this.minFov,this.maxFov);let p=u/Math.tan(C.MathUtils.DEG2RAD*(d/2));s=l/p,this._v3_2.setFromMatrixPosition(this._gizmoMatrixState),this.setFov(d),this.applyTransformMatrix(this.scale(s,this._v3_2,!1)),Zt.copy(this._gizmos.position).sub(this.object.position).normalize().multiplyScalar(p/l),this._m4_1.makeTranslation(Zt.x,Zt.y,Zt.z)}break}this.dispatchEvent(At)}}onSinglePanEnd(){if(this._state==Ie.ROTATE){if(!this.enableRotate)return;if(this.enableAnimations)if(performance.now()-this._timeCurrent<120){let i=Math.abs((this._wPrev+this._wCurr)/2),r=this;this._animationId=window.requestAnimationFrame(function(a){r.updateTbState(Ie.ANIMATION_ROTATE,!0);let o=r.calculateRotationAxis(r._cursorPosPrev,r._cursorPosCurr);r.onRotationAnim(a,o,Math.min(i,r.wMax))})}else this.updateTbState(Ie.IDLE,!1),this.activateGizmos(!1),this.dispatchEvent(At);else this.updateTbState(Ie.IDLE,!1),this.activateGizmos(!1),this.dispatchEvent(At)}else(this._state==Ie.PAN||this._state==Ie.IDLE)&&(this.updateTbState(Ie.IDLE,!1),this.enableGrid&&this.disposeGrid(),this.activateGizmos(!1),this.dispatchEvent(At));this.dispatchEvent(mi)}onDoubleTap(n){if(this.enabled&&this.enablePan&&this.enableFocus&&this.scene!=null){this.dispatchEvent(Ii),this.setCenter(n.clientX,n.clientY);let i=this.unprojectOnObj(this.getCursorNDC(Ze.x,Ze.y,this.domElement),this.object);if(i!=null&&this.enableAnimations){let r=this;this._animationId!=-1&&window.cancelAnimationFrame(this._animationId),this._timeStart=-1,this._animationId=window.requestAnimationFrame(function(a){r.updateTbState(Ie.ANIMATION_FOCUS,!0),r.onFocusAnim(a,i,r._cameraMatrixState,r._gizmoMatrixState)})}else i!=null&&!this.enableAnimations&&(this.updateTbState(Ie.FOCUS,!0),this.focus(i,this.scaleFactor),this.updateTbState(Ie.IDLE,!1),this.dispatchEvent(At))}this.dispatchEvent(mi)}onDoublePanStart(){this.enabled&&this.enablePan&&(this.dispatchEvent(Ii),this.updateTbState(Ie.PAN,!0),this.setCenter((this._touchCurrent[0].clientX+this._touchCurrent[1].clientX)/2,(this._touchCurrent[0].clientY+this._touchCurrent[1].clientY)/2),this._startCursorPosition.copy(this.unprojectOnTbPlane(this.object,Ze.x,Ze.y,this.domElement,!0)),this._currentCursorPosition.copy(this._startCursorPosition),this.activateGizmos(!1))}onDoublePanMove(){this.enabled&&this.enablePan&&(this.setCenter((this._touchCurrent[0].clientX+this._touchCurrent[1].clientX)/2,(this._touchCurrent[0].clientY+this._touchCurrent[1].clientY)/2),this._state!=Ie.PAN&&(this.updateTbState(Ie.PAN,!0),this._startCursorPosition.copy(this._currentCursorPosition)),this._currentCursorPosition.copy(this.unprojectOnTbPlane(this.object,Ze.x,Ze.y,this.domElement,!0)),this.applyTransformMatrix(this.pan(this._startCursorPosition,this._currentCursorPosition,!0)),this.dispatchEvent(At))}onDoublePanEnd(){this.updateTbState(Ie.IDLE,!1),this.dispatchEvent(mi)}onRotateStart(){this.enabled&&this.enableRotate&&(this.dispatchEvent(Ii),this.updateTbState(Ie.ZROTATE,!0),this._startFingerRotation=this.getAngle(this._touchCurrent[1],this._touchCurrent[0])+this.getAngle(this._touchStart[1],this._touchStart[0]),this._currentFingerRotation=this._startFingerRotation,this.object.getWorldDirection(this._rotationAxis),!this.enablePan&&!this.enableZoom&&this.activateGizmos(!0))}onRotateMove(){if(this.enabled&&this.enableRotate){this.setCenter((this._touchCurrent[0].clientX+this._touchCurrent[1].clientX)/2,(this._touchCurrent[0].clientY+this._touchCurrent[1].clientY)/2);let n;this._state!=Ie.ZROTATE&&(this.updateTbState(Ie.ZROTATE,!0),this._startFingerRotation=this._currentFingerRotation),this._currentFingerRotation=this.getAngle(this._touchCurrent[1],this._touchCurrent[0])+this.getAngle(this._touchStart[1],this._touchStart[0]),this.enablePan?(this._v3_2.setFromMatrixPosition(this._gizmoMatrixState),n=this.unprojectOnTbPlane(this.object,Ze.x,Ze.y,this.domElement).applyQuaternion(this.object.quaternion).multiplyScalar(1/this.object.zoom).add(this._v3_2)):n=new f.Vector3().setFromMatrixPosition(this._gizmoMatrixState);let i=C.MathUtils.DEG2RAD*(this._startFingerRotation-this._currentFingerRotation);this.applyTransformMatrix(this.zRotate(n,i)),this.dispatchEvent(At)}}onRotateEnd(){this.updateTbState(Ie.IDLE,!1),this.activateGizmos(!1),this.dispatchEvent(mi)}onPinchStart(){this.enabled&&this.enableZoom&&(this.dispatchEvent(Ii),this.updateTbState(Ie.SCALE,!0),this._startFingerDistance=this.calculatePointersDistance(this._touchCurrent[0],this._touchCurrent[1]),this._currentFingerDistance=this._startFingerDistance,this.activateGizmos(!1))}onPinchMove(){if(this.enabled&&this.enableZoom){this.setCenter((this._touchCurrent[0].clientX+this._touchCurrent[1].clientX)/2,(this._touchCurrent[0].clientY+this._touchCurrent[1].clientY)/2);let n=12;this._state!=Ie.SCALE&&(this._startFingerDistance=this._currentFingerDistance,this.updateTbState(Ie.SCALE,!0)),this._currentFingerDistance=Math.max(this.calculatePointersDistance(this._touchCurrent[0],this._touchCurrent[1]),n*this._devPxRatio);let i=this._currentFingerDistance/this._startFingerDistance,r;this.enablePan?this.object.isOrthographicCamera?r=this.unprojectOnTbPlane(this.object,Ze.x,Ze.y,this.domElement).applyQuaternion(this.object.quaternion).multiplyScalar(1/this.object.zoom).add(this._gizmos.position):this.object.isPerspectiveCamera&&(r=this.unprojectOnTbPlane(this.object,Ze.x,Ze.y,this.domElement).applyQuaternion(this.object.quaternion).add(this._gizmos.position)):r=this._gizmos.position,this.applyTransformMatrix(this.scale(i,r)),this.dispatchEvent(At)}}onPinchEnd(){this.updateTbState(Ie.IDLE,!1),this.dispatchEvent(mi)}onTriplePanStart(){if(this.enabled&&this.enableZoom){this.dispatchEvent(Ii),this.updateTbState(Ie.SCALE,!0);let n=0,i=0,r=this._touchCurrent.length;for(let a=0;a<r;a++)n+=this._touchCurrent[a].clientX,i+=this._touchCurrent[a].clientY;this.setCenter(n/r,i/r),this._startCursorPosition.setY(this.getCursorNDC(Ze.x,Ze.y,this.domElement).y*.5),this._currentCursorPosition.copy(this._startCursorPosition)}}onTriplePanMove(){if(this.enabled&&this.enableZoom){let n=0,i=0,r=this._touchCurrent.length;for(let g=0;g<r;g++)n+=this._touchCurrent[g].clientX,i+=this._touchCurrent[g].clientY;this.setCenter(n/r,i/r);let a=8;this._currentCursorPosition.setY(this.getCursorNDC(Ze.x,Ze.y,this.domElement).y*.5);let o=this._currentCursorPosition.y-this._startCursorPosition.y,s=1;o<0?s=1/Math.pow(this.scaleFactor,-o*a):o>0&&(s=Math.pow(this.scaleFactor,o*a)),this._v3_1.setFromMatrixPosition(this._cameraMatrixState);let l=this._v3_1.distanceTo(this._gizmos.position),c=l/s;c=C.MathUtils.clamp(c,this.minDistance,this.maxDistance);let u=l*Math.tan(C.MathUtils.DEG2RAD*this._fovState*.5),d=C.MathUtils.RAD2DEG*(Math.atan(u/c)*2);d=C.MathUtils.clamp(d,this.minFov,this.maxFov);let p=u/Math.tan(C.MathUtils.DEG2RAD*(d/2));s=l/p,this._v3_2.setFromMatrixPosition(this._gizmoMatrixState),this.setFov(d),this.applyTransformMatrix(this.scale(s,this._v3_2,!1)),Zt.copy(this._gizmos.position).sub(this.object.position).normalize().multiplyScalar(p/l),this._m4_1.makeTranslation(Zt.x,Zt.y,Zt.z),this.dispatchEvent(At)}}onTriplePanEnd(){this.updateTbState(Ie.IDLE,!1),this.dispatchEvent(mi)}setCenter(n,i){Ze.x=n,Ze.y=i}initializeMouseActions(){this.setMouseAction("PAN",0,"CTRL"),this.setMouseAction("PAN",2),this.setMouseAction("ROTATE",0),this.setMouseAction("ZOOM","WHEEL"),this.setMouseAction("ZOOM",1),this.setMouseAction("FOV","WHEEL","SHIFT"),this.setMouseAction("FOV",1,"SHIFT")}compareMouseAction(n,i){return n.operation==i.operation?n.mouse==i.mouse&&n.key==i.key:!1}setMouseAction(n,i,r=null){let a=["PAN","ROTATE","ZOOM","FOV"],o=[0,1,2,"WHEEL"],s=["CTRL","SHIFT",null],l;if(!a.includes(n)||!o.includes(i)||!s.includes(r)||i=="WHEEL"&&n!="ZOOM"&&n!="FOV")return!1;switch(n){case"PAN":l=Ie.PAN;break;case"ROTATE":l=Ie.ROTATE;break;case"ZOOM":l=Ie.SCALE;break;case"FOV":l=Ie.FOV;break}let c={operation:n,mouse:i,key:r,state:l};for(let u=0;u<this.mouseActions.length;u++)if(this.mouseActions[u].mouse==c.mouse&&this.mouseActions[u].key==c.key)return this.mouseActions.splice(u,1,c),!0;return this.mouseActions.push(c),!0}unsetMouseAction(n,i=null){for(let r=0;r<this.mouseActions.length;r++)if(this.mouseActions[r].mouse==n&&this.mouseActions[r].key==i)return this.mouseActions.splice(r,1),!0;return!1}getOpFromAction(n,i){let r;for(let a=0;a<this.mouseActions.length;a++)if(r=this.mouseActions[a],r.mouse==n&&r.key==i)return r.operation;if(i!=null){for(let a=0;a<this.mouseActions.length;a++)if(r=this.mouseActions[a],r.mouse==n&&r.key==null)return r.operation}return null}getOpStateFromAction(n,i){let r;for(let a=0;a<this.mouseActions.length;a++)if(r=this.mouseActions[a],r.mouse==n&&r.key==i)return r.state;if(i!=null){for(let a=0;a<this.mouseActions.length;a++)if(r=this.mouseActions[a],r.mouse==n&&r.key==null)return r.state}return null}getAngle(n,i){return Math.atan2(i.clientY-n.clientY,i.clientX-n.clientX)*180/Math.PI}updateTouchEvent(n){for(let i=0;i<this._touchCurrent.length;i++)if(this._touchCurrent[i].pointerId==n.pointerId){this._touchCurrent.splice(i,1,n);break}}applyTransformMatrix(n){if(n.camera!=null&&(this._m4_1.copy(this._cameraMatrixState).premultiply(n.camera),this._m4_1.decompose(this.object.position,this.object.quaternion,this.object.scale),this.object.updateMatrix(),(this._state==Ie.ROTATE||this._state==Ie.ZROTATE||this._state==Ie.ANIMATION_ROTATE)&&this.object.up.copy(this._upState).applyQuaternion(this.object.quaternion)),n.gizmos!=null&&(this._m4_1.copy(this._gizmoMatrixState).premultiply(n.gizmos),this._m4_1.decompose(this._gizmos.position,this._gizmos.quaternion,this._gizmos.scale),this._gizmos.updateMatrix()),this._state==Ie.SCALE||this._state==Ie.FOCUS||this._state==Ie.ANIMATION_FOCUS)if(this._tbRadius=this.calculateTbRadius(this.object),this.adjustNearFar){let i=this.object.position.distanceTo(this._gizmos.position),r=new C.Box3;r.setFromObject(this._gizmos);let a=new C.Sphere;r.getBoundingSphere(a);let o=Math.max(this._nearPos0,a.radius+a.center.length()),s=i-this._initialNear,l=Math.min(o,s);this.object.near=i-l;let c=Math.min(this._farPos0,-a.radius+a.center.length()),u=i-this._initialFar,d=Math.min(c,u);this.object.far=i-d,this.object.updateProjectionMatrix()}else{let i=!1;this.object.near!=this._initialNear&&(this.object.near=this._initialNear,i=!0),this.object.far!=this._initialFar&&(this.object.far=this._initialFar,i=!0),i&&this.object.updateProjectionMatrix()}}calculateAngularSpeed(n,i,r,a){let o=i-n,s=(a-r)/1e3;return s==0?0:o/s}calculatePointersDistance(n,i){return Math.sqrt(Math.pow(i.clientX-n.clientX,2)+Math.pow(i.clientY-n.clientY,2))}calculateRotationAxis(n,i){return this._rotationMatrix.extractRotation(this._cameraMatrixState),this._quat.setFromRotationMatrix(this._rotationMatrix),this._rotationAxis.crossVectors(n,i).applyQuaternion(this._quat),this._rotationAxis.normalize().clone()}calculateTbRadius(n){let i=n.position.distanceTo(this._gizmos.position);if(n.type=="PerspectiveCamera"){let r=C.MathUtils.DEG2RAD*n.fov*.5,a=Math.atan(n.aspect*Math.tan(r));return Math.tan(Math.min(r,a))*i*this.radiusFactor}else if(n.type=="OrthographicCamera")return Math.min(n.top,n.right)*this.radiusFactor}focus(n,i,r=1){Zt.copy(n).sub(this._gizmos.position).multiplyScalar(r),this._translationMatrix.makeTranslation(Zt.x,Zt.y,Zt.z),Fy.copy(this._gizmoMatrixState),this._gizmoMatrixState.premultiply(this._translationMatrix),this._gizmoMatrixState.decompose(this._gizmos.position,this._gizmos.quaternion,this._gizmos.scale),By.copy(this._cameraMatrixState),this._cameraMatrixState.premultiply(this._translationMatrix),this._cameraMatrixState.decompose(this.object.position,this.object.quaternion,this.object.scale),this.enableZoom&&this.applyTransformMatrix(this.scale(i,this._gizmos.position)),this._gizmoMatrixState.copy(Fy),this._cameraMatrixState.copy(By)}drawGrid(){if(this.scene!=null){let r,a,o,s;if(this.object.isOrthographicCamera){let l=this.object.right-this.object.left,c=this.object.bottom-this.object.top;o=Math.max(l,c),s=o/20,r=o/this.object.zoom*3,a=r/s*this.object.zoom}else if(this.object.isPerspectiveCamera){let l=this.object.position.distanceTo(this._gizmos.position),c=C.MathUtils.DEG2RAD*this.object.fov*.5,u=Math.atan(this.object.aspect*Math.tan(c));o=Math.tan(Math.max(c,u))*l*2,s=o/20,r=o*3,a=r/s}this._grid==null&&(this._grid=new C.GridHelper(r,a,8947848,8947848),this._grid.position.copy(this._gizmos.position),this._gridPosition.copy(this._grid.position),this._grid.quaternion.copy(this.object.quaternion),this._grid.rotateX(Math.PI*.5),this.scene.add(this._grid))}}dispose(){this._animationId!=-1&&window.cancelAnimationFrame(this._animationId),this.disconnect(),this.scene!==null&&this.scene.remove(this._gizmos),this.disposeGrid()}disposeGrid(){this._grid!=null&&this.scene!=null&&(this.scene.remove(this._grid),this._grid=null)}easeOutCubic(n){return 1-Math.pow(1-n,3)}activateGizmos(n){let i=this._gizmos.children[0],r=this._gizmos.children[1],a=this._gizmos.children[2];n?(i.material.setValues({opacity:1}),r.material.setValues({opacity:1}),a.material.setValues({opacity:1})):(i.material.setValues({opacity:.6}),r.material.setValues({opacity:.6}),a.material.setValues({opacity:.6}))}getCursorNDC(n,i,r){let a=r.getBoundingClientRect();return this._v2_1.setX((n-a.left)/a.width*2-1),this._v2_1.setY((a.bottom-i)/a.height*2-1),this._v2_1.clone()}getCursorPosition(n,i,r){return this._v2_1.copy(this.getCursorNDC(n,i,r)),this._v2_1.x*=(this.object.right-this.object.left)*.5,this._v2_1.y*=(this.object.top-this.object.bottom)*.5,this._v2_1.clone()}setCamera(n){n.lookAt(this.target),n.updateMatrix(),n.type=="PerspectiveCamera"&&(this._fov0=n.fov,this._fovState=n.fov),this._cameraMatrixState0.copy(n.matrix),this._cameraMatrixState.copy(this._cameraMatrixState0),this._cameraProjectionState.copy(n.projectionMatrix),this._zoom0=n.zoom,this._zoomState=this._zoom0,this._initialNear=n.near,this._nearPos0=n.position.distanceTo(this.target)-n.near,this._nearPos=this._initialNear,this._initialFar=n.far,this._farPos0=n.position.distanceTo(this.target)-n.far,this._farPos=this._initialFar,this._up0.copy(n.up),this._upState.copy(n.up),this.object=n,this.object.updateProjectionMatrix(),this._tbRadius=this.calculateTbRadius(n),this.makeGizmos(this.target,this._tbRadius)}setGizmosVisible(n){this._gizmos.visible=n,this.dispatchEvent(At)}setTbRadius(n){this.radiusFactor=n,this._tbRadius=this.calculateTbRadius(this.object);let r=new C.EllipseCurve(0,0,this._tbRadius,this._tbRadius).getPoints(this._curvePts),a=new f.BufferGeometry().setFromPoints(r);for(let o in this._gizmos.children)this._gizmos.children[o].geometry=a;this.dispatchEvent(At)}makeGizmos(n,i){let a=new C.EllipseCurve(0,0,i,i).getPoints(this._curvePts),o=new f.BufferGeometry().setFromPoints(a),s=new C.LineBasicMaterial({color:16744576,fog:!1,transparent:!0,opacity:.6}),l=new C.LineBasicMaterial({color:8454016,fog:!1,transparent:!0,opacity:.6}),c=new C.LineBasicMaterial({color:8421631,fog:!1,transparent:!0,opacity:.6}),u=new C.Line(o,s),d=new C.Line(o,l),p=new C.Line(o,c),g=Math.PI*.5;if(u.rotation.y=g,d.rotation.x=g,this._gizmoMatrixState0.identity().setPosition(n),this._gizmoMatrixState.copy(this._gizmoMatrixState0),this.object.zoom!==1){let h=1/this.object.zoom;this._scaleMatrix.makeScale(h,h,h),this._translationMatrix.makeTranslation(-n.x,-n.y,-n.z),this._gizmoMatrixState.premultiply(this._translationMatrix).premultiply(this._scaleMatrix),this._translationMatrix.makeTranslation(n.x,n.y,n.z),this._gizmoMatrixState.premultiply(this._translationMatrix)}this._gizmoMatrixState.decompose(this._gizmos.position,this._gizmos.quaternion,this._gizmos.scale),this._gizmos.traverse(function(h){h.isLine&&(h.geometry.dispose(),h.material.dispose())}),this._gizmos.clear(),this._gizmos.add(u),this._gizmos.add(d),this._gizmos.add(p)}onFocusAnim(n,i,r,a){if(this._timeStart==-1&&(this._timeStart=n),this._state==Ie.ANIMATION_FOCUS){let s=(n-this._timeStart)/this.focusAnimationTime;if(this._gizmoMatrixState.copy(a),s>=1)this._gizmoMatrixState.decompose(this._gizmos.position,this._gizmos.quaternion,this._gizmos.scale),this.focus(i,this.scaleFactor),this._timeStart=-1,this.updateTbState(Ie.IDLE,!1),this.activateGizmos(!1),this.dispatchEvent(At);else{let l=this.easeOutCubic(s),c=1-l+this.scaleFactor*l;this._gizmoMatrixState.decompose(this._gizmos.position,this._gizmos.quaternion,this._gizmos.scale),this.focus(i,c,l),this.dispatchEvent(At);let u=this;this._animationId=window.requestAnimationFrame(function(d){u.onFocusAnim(d,i,r,a.clone())})}}else this._animationId=-1,this._timeStart=-1}onRotationAnim(n,i,r){if(this._timeStart==-1&&(this._anglePrev=0,this._angleCurrent=0,this._timeStart=n),this._state==Ie.ANIMATION_ROTATE){let a=(n-this._timeStart)/1e3;if(r+-this.dampingFactor*a>0){this._angleCurrent=.5*-this.dampingFactor*Math.pow(a,2)+r*a+0,this.applyTransformMatrix(this.rotate(i,this._angleCurrent)),this.dispatchEvent(At);let s=this;this._animationId=window.requestAnimationFrame(function(l){s.onRotationAnim(l,i,r)})}else this._animationId=-1,this._timeStart=-1,this.updateTbState(Ie.IDLE,!1),this.activateGizmos(!1),this.dispatchEvent(At)}else this._animationId=-1,this._timeStart=-1,this._state!=Ie.ROTATE&&(this.activateGizmos(!1),this.dispatchEvent(At))}pan(n,i,r=!1){let a=n.clone().sub(i);if(this.object.isOrthographicCamera)a.multiplyScalar(1/this.object.zoom);else if(this.object.isPerspectiveCamera&&r){this._v3_1.setFromMatrixPosition(this._cameraMatrixState0),this._v3_2.setFromMatrixPosition(this._gizmoMatrixState0);let o=this._v3_1.distanceTo(this._v3_2)/this.object.position.distanceTo(this._gizmos.position);a.multiplyScalar(1/o)}return this._v3_1.set(a.x,a.y,0).applyQuaternion(this.object.quaternion),this._m4_1.makeTranslation(this._v3_1.x,this._v3_1.y,this._v3_1.z),this.setTransformationMatrices(this._m4_1,this._m4_1),Wn}reset(){this.target.copy(this._target0),this.object.zoom=this._zoom0,this.object.isPerspectiveCamera&&(this.object.fov=this._fov0),this.object.near=this._nearPos,this.object.far=this._farPos,this._cameraMatrixState.copy(this._cameraMatrixState0),this._cameraMatrixState.decompose(this.object.position,this.object.quaternion,this.object.scale),this.object.up.copy(this._up0),this.object.updateMatrix(),this.object.updateProjectionMatrix(),this._gizmoMatrixState.copy(this._gizmoMatrixState0),this._gizmoMatrixState0.decompose(this._gizmos.position,this._gizmos.quaternion,this._gizmos.scale),this._gizmos.updateMatrix(),this._tbRadius=this.calculateTbRadius(this.object),this.makeGizmos(this._gizmos.position,this._tbRadius),this.object.lookAt(this._gizmos.position),this.updateTbState(Ie.IDLE,!1),this.dispatchEvent(At)}rotate(n,i){let r=this._gizmos.position;return this._translationMatrix.makeTranslation(-r.x,-r.y,-r.z),this._rotationMatrix.makeRotationAxis(n,-i),this._m4_1.makeTranslation(r.x,r.y,r.z),this._m4_1.multiply(this._rotationMatrix),this._m4_1.multiply(this._translationMatrix),this.setTransformationMatrices(this._m4_1),Wn}copyState(){let n;this.object.isOrthographicCamera?n=JSON.stringify({arcballState:{cameraFar:this.object.far,cameraMatrix:this.object.matrix,cameraNear:this.object.near,cameraUp:this.object.up,cameraZoom:this.object.zoom,gizmoMatrix:this._gizmos.matrix,target:this.target}}):this.object.isPerspectiveCamera&&(n=JSON.stringify({arcballState:{cameraFar:this.object.far,cameraFov:this.object.fov,cameraMatrix:this.object.matrix,cameraNear:this.object.near,cameraUp:this.object.up,cameraZoom:this.object.zoom,gizmoMatrix:this._gizmos.matrix,target:this.target}})),navigator.clipboard.writeText(n)}pasteState(){let n=this;navigator.clipboard.readText().then(function(r){n.setStateFromJSON(r)})}saveState(){this.object.updateMatrix(),this._gizmos.updateMatrix(),this._target0.copy(this.target),this._cameraMatrixState0.copy(this.object.matrix),this._gizmoMatrixState0.copy(this._gizmos.matrix),this._nearPos=this.object.near,this._farPos=this.object.far,this._zoom0=this.object.zoom,this._up0.copy(this.object.up),this.object.isPerspectiveCamera&&(this._fov0=this.object.fov)}scale(n,i,r=!0){Ui.copy(i);let a=1/n;if(this.object.isOrthographicCamera){this.object.zoom=this._zoomState,this.object.zoom*=n,this.object.zoom>this.maxZoom?(this.object.zoom=this.maxZoom,a=this._zoomState/this.maxZoom):this.object.zoom<this.minZoom&&(this.object.zoom=this.minZoom,a=this._zoomState/this.minZoom),this.object.updateProjectionMatrix(),this._v3_1.setFromMatrixPosition(this._gizmoMatrixState),this._scaleMatrix.makeScale(a,a,a),this._translationMatrix.makeTranslation(-this._v3_1.x,-this._v3_1.y,-this._v3_1.z),this._m4_2.makeTranslation(this._v3_1.x,this._v3_1.y,this._v3_1.z).multiply(this._scaleMatrix),this._m4_2.multiply(this._translationMatrix),Ui.sub(this._v3_1);let o=Ui.clone().multiplyScalar(a);return Ui.sub(o),this._m4_1.makeTranslation(Ui.x,Ui.y,Ui.z),this._m4_2.premultiply(this._m4_1),this.setTransformationMatrices(this._m4_1,this._m4_2),Wn}else if(this.object.isPerspectiveCamera){this._v3_1.setFromMatrixPosition(this._cameraMatrixState),this._v3_2.setFromMatrixPosition(this._gizmoMatrixState);let o=this._v3_1.distanceTo(Ui),s=o-o*a,l=o-s;if(l<this.minDistance?(a=this.minDistance/o,s=o-o*a):l>this.maxDistance&&(a=this.maxDistance/o,s=o-o*a),Zt.copy(Ui).sub(this._v3_1).normalize().multiplyScalar(s),this._m4_1.makeTranslation(Zt.x,Zt.y,Zt.z),r){let c=this._v3_2;o=c.distanceTo(Ui),s=o-o*a,Zt.copy(Ui).sub(this._v3_2).normalize().multiplyScalar(s),this._translationMatrix.makeTranslation(c.x,c.y,c.z),this._scaleMatrix.makeScale(a,a,a),this._m4_2.makeTranslation(Zt.x,Zt.y,Zt.z).multiply(this._translationMatrix),this._m4_2.multiply(this._scaleMatrix),this._translationMatrix.makeTranslation(-c.x,-c.y,-c.z),this._m4_2.multiply(this._translationMatrix),this.setTransformationMatrices(this._m4_1,this._m4_2)}else this.setTransformationMatrices(this._m4_1);return Wn}}setFov(n){this.object.isPerspectiveCamera&&(this.object.fov=C.MathUtils.clamp(n,this.minFov,this.maxFov),this.object.updateProjectionMatrix())}setTransformationMatrices(n=null,i=null){n!=null?Wn.camera!=null?Wn.camera.copy(n):Wn.camera=n.clone():Wn.camera=null,i!=null?Wn.gizmos!=null?Wn.gizmos.copy(i):Wn.gizmos=i.clone():Wn.gizmos=null}zRotate(n,i){return this._rotationMatrix.makeRotationAxis(this._rotationAxis,i),this._translationMatrix.makeTranslation(-n.x,-n.y,-n.z),this._m4_1.makeTranslation(n.x,n.y,n.z),this._m4_1.multiply(this._rotationMatrix),this._m4_1.multiply(this._translationMatrix),this._v3_1.setFromMatrixPosition(this._gizmoMatrixState).sub(n),this._v3_2.copy(this._v3_1).applyAxisAngle(this._rotationAxis,i),this._v3_2.sub(this._v3_1),this._m4_2.makeTranslation(this._v3_2.x,this._v3_2.y,this._v3_2.z),this.setTransformationMatrices(this._m4_1,this._m4_2),Wn}getRaycaster(){return HL}unprojectOnObj(n,i){let r=this.getRaycaster();r.near=i.near,r.far=i.far,r.setFromCamera(n,i);let a=r.intersectObjects(this.scene.children,!0);for(let o=0;o<a.length;o++)if(a[o].object.uuid!=this._gizmos.uuid&&a[o].face!=null)return a[o].point.clone();return null}unprojectOnTbSurface(n,i,r,a,o){if(n.type=="OrthographicCamera"){this._v2_1.copy(this.getCursorPosition(i,r,a)),this._v3_1.set(this._v2_1.x,this._v2_1.y,0);let s=Math.pow(this._v2_1.x,2),l=Math.pow(this._v2_1.y,2),c=Math.pow(this._tbRadius,2);return s+l<=c*.5?this._v3_1.setZ(Math.sqrt(c-(s+l))):this._v3_1.setZ(c*.5/Math.sqrt(s+l)),this._v3_1}else if(n.type=="PerspectiveCamera"){this._v2_1.copy(this.getCursorNDC(i,r,a)),this._v3_1.set(this._v2_1.x,this._v2_1.y,-1),this._v3_1.applyMatrix4(n.projectionMatrixInverse);let s=this._v3_1.clone().normalize(),l=n.position.distanceTo(this._gizmos.position),c=Math.pow(o,2),u=this._v3_1.z,d=Math.sqrt(Math.pow(this._v3_1.x,2)+Math.pow(this._v3_1.y,2));if(d==0)return s.set(this._v3_1.x,this._v3_1.y,o),s;let p=u/d,g=l,h=Math.pow(p,2)+1,y=2*p*g,M=Math.pow(g,2)-c,b=Math.pow(y,2)-4*h*M;if(b>=0&&(this._v2_1.setX((-y-Math.sqrt(b))/(2*h)),this._v2_1.setY(p*this._v2_1.x+g),C.MathUtils.RAD2DEG*this._v2_1.angle()>=45)){let S=Math.sqrt(Math.pow(this._v2_1.x,2)+Math.pow(l-this._v2_1.y,2));return s.multiplyScalar(S),s.z+=l,s}h=p,y=g,M=-c*.5,b=Math.pow(y,2)-4*h*M,this._v2_1.setX((-y-Math.sqrt(b))/(2*h)),this._v2_1.setY(p*this._v2_1.x+g);let m=Math.sqrt(Math.pow(this._v2_1.x,2)+Math.pow(l-this._v2_1.y,2));return s.multiplyScalar(m),s.z+=l,s}}unprojectOnTbPlane(n,i,r,a,o=!1){if(n.type=="OrthographicCamera")return this._v2_1.copy(this.getCursorPosition(i,r,a)),this._v3_1.set(this._v2_1.x,this._v2_1.y,0),this._v3_1.clone();if(n.type=="PerspectiveCamera"){this._v2_1.copy(this.getCursorNDC(i,r,a)),this._v3_1.set(this._v2_1.x,this._v2_1.y,-1),this._v3_1.applyMatrix4(n.projectionMatrixInverse);let s=this._v3_1.clone().normalize(),l=this._v3_1.z,c=Math.sqrt(Math.pow(this._v3_1.x,2)+Math.pow(this._v3_1.y,2)),u;if(o?u=this._v3_1.setFromMatrixPosition(this._cameraMatrixState0).distanceTo(this._v3_2.setFromMatrixPosition(this._gizmoMatrixState0)):u=n.position.distanceTo(this._gizmos.position),c==0)return s.set(0,0,0),s;let d=l/c,p=u,g=-p/d,h=Math.sqrt(Math.pow(p,2)+Math.pow(g,2));return s.multiplyScalar(h),s.z=0,s}}updateMatrixState(){this._cameraMatrixState.copy(this.object.matrix),this._gizmoMatrixState.copy(this._gizmos.matrix),this.object.isOrthographicCamera?(this._cameraProjectionState.copy(this.object.projectionMatrix),this.object.updateProjectionMatrix(),this._zoomState=this.object.zoom):this.object.isPerspectiveCamera&&(this._fovState=this.object.fov)}updateTbState(n,i){this._state=n,i&&this.updateMatrixState()}update(){if(this.target.equals(this._currentTarget)===!1&&(this._gizmos.position.copy(this.target),this._tbRadius=this.calculateTbRadius(this.object),this.makeGizmos(this.target,this._tbRadius),this._currentTarget.copy(this.target)),this.object.isOrthographicCamera){if(this.object.zoom>this.maxZoom||this.object.zoom<this.minZoom){let n=C.MathUtils.clamp(this.object.zoom,this.minZoom,this.maxZoom);this.applyTransformMatrix(this.scale(n/this.object.zoom,this._gizmos.position,!0))}}else if(this.object.isPerspectiveCamera){let n=this.object.position.distanceTo(this._gizmos.position);if(n>this.maxDistance+_u||n<this.minDistance-_u){let r=C.MathUtils.clamp(n,this.minDistance,this.maxDistance);this.applyTransformMatrix(this.scale(r/n,this._gizmos.position)),this.updateMatrixState()}(this.object.fov<this.minFov||this.object.fov>this.maxFov)&&(this.object.fov=C.MathUtils.clamp(this.object.fov,this.minFov,this.maxFov),this.object.updateProjectionMatrix());let i=this._tbRadius;if(this._tbRadius=this.calculateTbRadius(this.object),i<this._tbRadius-_u||i>this._tbRadius+_u){let r=(this._gizmos.scale.x+this._gizmos.scale.y+this._gizmos.scale.z)/3,a=this._tbRadius/r,s=new C.EllipseCurve(0,0,a,a).getPoints(this._curvePts),l=new f.BufferGeometry().setFromPoints(s);for(let c in this._gizmos.children)this._gizmos.children[c].geometry=l}}this.object.lookAt(this._gizmos.position)}setStateFromJSON(n){let i=JSON.parse(n);if(i.arcballState!=null){this.target.fromArray(i.arcballState.target),this._cameraMatrixState.fromArray(i.arcballState.cameraMatrix.elements),this._cameraMatrixState.decompose(this.object.position,this.object.quaternion,this.object.scale),this.object.up.copy(i.arcballState.cameraUp),this.object.near=i.arcballState.cameraNear,this.object.far=i.arcballState.cameraFar,this.object.zoom=i.arcballState.cameraZoom,this.object.isPerspectiveCamera&&(this.object.fov=i.arcballState.cameraFov),this._gizmoMatrixState.fromArray(i.arcballState.gizmoMatrix.elements),this._gizmoMatrixState.decompose(this._gizmos.position,this._gizmos.quaternion,this._gizmos.scale),this.object.updateMatrix(),this.object.updateProjectionMatrix(),this._gizmos.updateMatrix(),this._tbRadius=this.calculateTbRadius(this.object);let r=new f.Matrix4().copy(this._gizmoMatrixState0);this.makeGizmos(this._gizmos.position,this._tbRadius),this._gizmoMatrixState0.copy(r),this.object.lookAt(this._gizmos.position),this.updateTbState(Ie.IDLE,!1),this.dispatchEvent(At)}}};function VL(){let e=(this._gizmos.scale.x+this._gizmos.scale.y+this._gizmos.scale.z)/3;this._tbRadius=this.calculateTbRadius(this.object);let n=this._tbRadius/e,r=new C.EllipseCurve(0,0,n,n).getPoints(this._curvePts),a=new f.BufferGeometry().setFromPoints(r);for(let o in this._gizmos.children)this._gizmos.children[o].geometry=a;this.dispatchEvent(At)}function jL(e){if(this.enabled){for(let n=0;n<this.mouseActions.length;n++)if(this.mouseActions[n].mouse==2){e.preventDefault();break}}}function qL(){this._touchStart.splice(0,this._touchStart.length),this._touchCurrent.splice(0,this._touchCurrent.length),this._input=_t.NONE}function XL(e){if(e.button==0&&e.isPrimary?(this._downValid=!0,this._downEvents.push(e),this._downStart=performance.now()):this._downValid=!1,e.pointerType=="touch"&&this._input!=_t.CURSOR)switch(this._touchStart.push(e),this._touchCurrent.push(e),this._input){case _t.NONE:this._input=_t.ONE_FINGER,this.onSinglePanStart(e,"ROTATE"),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp);break;case _t.ONE_FINGER:case _t.ONE_FINGER_SWITCHED:this._input=_t.TWO_FINGER,this.onRotateStart(),this.onPinchStart(),this.onDoublePanStart();break;case _t.TWO_FINGER:this._input=_t.MULT_FINGER,this.onTriplePanStart(e);break}else if(e.pointerType!="touch"&&this._input==_t.NONE){let n=null;e.ctrlKey||e.metaKey?n="CTRL":e.shiftKey&&(n="SHIFT"),this._mouseOp=this.getOpFromAction(e.button,n),this._mouseOp!=null&&(window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),this._input=_t.CURSOR,this._button=e.button,this.onSinglePanStart(e,this._mouseOp))}}function WL(e){if(e.pointerType=="touch"&&this._input!=_t.CURSOR)switch(this._input){case _t.ONE_FINGER:this.updateTouchEvent(e),this.onSinglePanMove(e,Ie.ROTATE);break;case _t.ONE_FINGER_SWITCHED:if(this.calculatePointersDistance(this._touchCurrent[0],e)*this._devPxRatio>=this._switchSensibility){this._input=_t.ONE_FINGER,this.updateTouchEvent(e),this.onSinglePanStart(e,"ROTATE");break}break;case _t.TWO_FINGER:this.updateTouchEvent(e),this.onRotateMove(),this.onPinchMove(),this.onDoublePanMove();break;case _t.MULT_FINGER:this.updateTouchEvent(e),this.onTriplePanMove(e);break}else if(e.pointerType!="touch"&&this._input==_t.CURSOR){let n=null;e.ctrlKey||e.metaKey?n="CTRL":e.shiftKey&&(n="SHIFT");let i=this.getOpStateFromAction(this._button,n);i!=null&&this.onSinglePanMove(e,i)}this._downValid&&this.calculatePointersDistance(this._downEvents[this._downEvents.length-1],e)*this._devPxRatio>this._movementThreshold&&(this._downValid=!1)}function YL(e){if(e.pointerType=="touch"&&this._input!=_t.CURSOR){let n=this._touchCurrent.length;for(let i=0;i<n;i++)if(this._touchCurrent[i].pointerId==e.pointerId){this._touchCurrent.splice(i,1),this._touchStart.splice(i,1);break}switch(this._input){case _t.ONE_FINGER:case _t.ONE_FINGER_SWITCHED:window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),this._input=_t.NONE,this.onSinglePanEnd();break;case _t.TWO_FINGER:this.onDoublePanEnd(e),this.onPinchEnd(e),this.onRotateEnd(e),this._input=_t.ONE_FINGER_SWITCHED;break;case _t.MULT_FINGER:this._touchCurrent.length==0&&(window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),this._input=_t.NONE,this.onTriplePanEnd());break}}else e.pointerType!="touch"&&this._input==_t.CURSOR&&(window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),this._input=_t.NONE,this.onSinglePanEnd(),this._button=-1);if(e.isPrimary)if(this._downValid)if(e.timeStamp-this._downEvents[this._downEvents.length-1].timeStamp<=this._maxDownTime)if(this._nclicks==0)this._nclicks=1,this._clickStart=performance.now();else{let i=e.timeStamp-this._clickStart,r=this.calculatePointersDistance(this._downEvents[1],this._downEvents[0])*this._devPxRatio;i<=this._maxInterval&&r<=this._posThreshold?(this._nclicks=0,this._downEvents.splice(0,this._downEvents.length),this.onDoubleTap(e)):(this._nclicks=1,this._downEvents.shift(),this._clickStart=performance.now())}else this._downValid=!1,this._nclicks=0,this._downEvents.splice(0,this._downEvents.length);else this._nclicks=0,this._downEvents.splice(0,this._downEvents.length)}function ZL(e){if(this.enabled&&this.enableZoom){let n=null;e.ctrlKey||e.metaKey?n="CTRL":e.shiftKey&&(n="SHIFT");let i=this.getOpFromAction("WHEEL",n);if(i!=null){e.preventDefault(),this.dispatchEvent(Ii);let r=125,a=e.deltaY/r,o=1;switch(a>0?o=1/this.scaleFactor:a<0&&(o=this.scaleFactor),i){case"ZOOM":if(this.updateTbState(Ie.SCALE,!0),a>0?o=1/Math.pow(this.scaleFactor,a):a<0&&(o=Math.pow(this.scaleFactor,-a)),this.cursorZoom&&this.enablePan){let s;this.object.isOrthographicCamera?s=this.unprojectOnTbPlane(this.object,e.clientX,e.clientY,this.domElement).applyQuaternion(this.object.quaternion).multiplyScalar(1/this.object.zoom).add(this._gizmos.position):this.object.isPerspectiveCamera&&(s=this.unprojectOnTbPlane(this.object,e.clientX,e.clientY,this.domElement).applyQuaternion(this.object.quaternion).add(this._gizmos.position)),this.applyTransformMatrix(this.scale(o,s))}else this.applyTransformMatrix(this.scale(o,this._gizmos.position));this._grid!=null&&(this.disposeGrid(),this.drawGrid()),this.updateTbState(Ie.IDLE,!1),this.dispatchEvent(At),this.dispatchEvent(mi);break;case"FOV":if(this.object.isPerspectiveCamera){this.updateTbState(Ie.FOV,!0),e.deltaX!=0&&(a=e.deltaX/r,o=1,a>0?o=1/Math.pow(this.scaleFactor,a):a<0&&(o=Math.pow(this.scaleFactor,-a))),this._v3_1.setFromMatrixPosition(this._cameraMatrixState);let s=this._v3_1.distanceTo(this._gizmos.position),l=s/o;l=C.MathUtils.clamp(l,this.minDistance,this.maxDistance);let c=s*Math.tan(C.MathUtils.DEG2RAD*this.object.fov*.5),u=C.MathUtils.RAD2DEG*(Math.atan(c/l)*2);u>this.maxFov?u=this.maxFov:u<this.minFov&&(u=this.minFov);let d=c/Math.tan(C.MathUtils.DEG2RAD*(u/2));o=s/d,this.setFov(u),this.applyTransformMatrix(this.scale(o,this._gizmos.position,!1))}this._grid!=null&&(this.disposeGrid(),this.drawGrid()),this.updateTbState(Ie.IDLE,!1),this.dispatchEvent(At),this.dispatchEvent(mi);break}}}}var ky={type:"change"},Qh={type:"start"},Hy={type:"end"},bu=new C.Ray,Gy=new f.Plane,KL=Math.cos(70*C.MathUtils.DEG2RAD),rn=new f.Vector3,zn=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6,yu=class extends C.Controls{constructor(n,i=null){super(n,i),this.state=ut.NONE,this.target=new f.Vector3,this.cursor=new f.Vector3,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:C.MOUSE.ROTATE,MIDDLE:C.MOUSE.DOLLY,RIGHT:C.MOUSE.PAN},this.touches={ONE:C.TOUCH.ROTATE,TWO:C.TOUCH.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new f.Vector3,this._lastQuaternion=new C.Quaternion,this._lastTargetPosition=new f.Vector3,this._quat=new C.Quaternion().setFromUnitVectors(n.up,new f.Vector3(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new C.Spherical,this._sphericalDelta=new C.Spherical,this._scale=1,this._panOffset=new f.Vector3,this._rotateStart=new f.Vector2,this._rotateEnd=new f.Vector2,this._rotateDelta=new f.Vector2,this._panStart=new f.Vector2,this._panEnd=new f.Vector2,this._panDelta=new f.Vector2,this._dollyStart=new f.Vector2,this._dollyEnd=new f.Vector2,this._dollyDelta=new f.Vector2,this._dollyDirection=new f.Vector3,this._mouse=new f.Vector2,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$L.bind(this),this._onPointerDown=QL.bind(this),this._onPointerUp=JL.bind(this),this._onContextMenu=oN.bind(this),this._onMouseWheel=nN.bind(this),this._onKeyDown=iN.bind(this),this._onTouchStart=rN.bind(this),this._onTouchMove=aN.bind(this),this._onMouseDown=eN.bind(this),this._onMouseMove=tN.bind(this),this._interceptControlDown=sN.bind(this),this._interceptControlUp=lN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(n){this._cursorStyle=n,n==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ut.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ky),this.update(),this.state=ut.NONE}pan(n,i){this._pan(n,i),this.update()}dollyIn(n){this._dollyIn(n),this.update()}dollyOut(n){this._dollyOut(n),this.update()}rotateLeft(n){this._rotateLeft(n),this.update()}rotateUp(n){this._rotateUp(n),this.update()}update(n=null){let i=this.object.position;rn.copy(i).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=zn:r>Math.PI&&(r-=zn),a<-Math.PI?a+=zn:a>Math.PI&&(a-=zn),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=s!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),i.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let l=rn.length();s=this._clampDistance(l*this._scale);let c=l-s;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){let l=new f.Vector3(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;let u=new f.Vector3(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),s=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(bu.origin.copy(this.object.position),bu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bu.direction))<KL?this.object.lookAt(this.target):(Gy.setFromNormalAndCoplanarPoint(this.object.up,this.target),bu.intersectPlane(Gy,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(ky),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?zn/60*this.autoRotateSpeed*n:zn/60/60*this.autoRotateSpeed}_getZoomScale(n){let i=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,i){rn.setFromMatrixColumn(i,0),rn.multiplyScalar(-n),this._panOffset.add(rn)}_panUp(n,i){this.screenSpacePanning===!0?rn.setFromMatrixColumn(i,1):(rn.setFromMatrixColumn(i,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(n),this._panOffset.add(rn)}_pan(n,i){let r=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;rn.copy(a).sub(this.target);let o=rn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*o/r.clientHeight,this.object.matrix),this._panUp(2*i*o/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let r=this.domElement.getBoundingClientRect(),a=n-r.left,o=i-r.top,s=r.width,l=r.height;this._mouse.x=a/s*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientY),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let i=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/i.clientHeight),this._rotateUp(zn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let i=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{let i=this._getSecondPointerPosition(n),r=.5*(n.pageX+i.x),a=.5*(n.pageY+i.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{let i=this._getSecondPointerPosition(n),r=.5*(n.pageX+i.x),a=.5*(n.pageY+i.y);this._panStart.set(r,a)}}_handleTouchStartDolly(n){let i=this._getSecondPointerPosition(n),r=n.pageX-i.x,a=n.pageY-i.y,o=Math.sqrt(r*r+a*a);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{let r=this._getSecondPointerPosition(n),a=.5*(n.pageX+r.x),o=.5*(n.pageY+r.y);this._rotateEnd.set(a,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let i=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/i.clientHeight),this._rotateUp(zn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{let i=this._getSecondPointerPosition(n),r=.5*(n.pageX+i.x),a=.5*(n.pageY+i.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){let i=this._getSecondPointerPosition(n),r=n.pageX-i.x,a=n.pageY-i.y,o=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(n.pageX+i.x)*.5,l=(n.pageY+i.y)*.5;this._updateZoomParameters(s,l)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==n.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(n){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==n.pointerId)return!0;return!1}_trackPointer(n){let i=this._pointerPositions[n.pointerId];i===void 0&&(i=new f.Vector2,this._pointerPositions[n.pointerId]=i),i.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){let i=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(n){let i=n.deltaMode,r={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}};function QL(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $L(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function JL(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hy),this.state=ut.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let n=this._pointers[0],i=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:i.x,pageY:i.y});break}}function eN(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case C.MOUSE.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ut.DOLLY;break;case C.MOUSE.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ut.ROTATE}break;case C.MOUSE.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Qh)}function tN(e){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function nN(e){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(e.preventDefault(),this.dispatchEvent(Qh),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Hy))}function iN(e){this.enabled!==!1&&this._handleKeyDown(e)}function rN(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case C.TOUCH.ROTATE:if(this.enableRotate===!1){this.state=ut.NONE;break}this._handleTouchStartRotate(e),this.state=ut.TOUCH_ROTATE;break;case C.TOUCH.PAN:if(this.enablePan===!1){this.state=ut.NONE;break}this._handleTouchStartPan(e),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case C.TOUCH.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ut.TOUCH_DOLLY_PAN;break;case C.TOUCH.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Qh)}function aN(e){switch(this._trackPointer(e),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ut.NONE}}function oN(e){this.enabled!==!1&&e.preventDefault()}function sN(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lN(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var cN={type:"change"},Vy=1e-6,jy=new C.Quaternion,xu=class extends C.Controls{constructor(n,i=null){super(n,i),this.movementSpeed=1,this.rollSpeed=.005,this.dragToLook=!1,this.autoForward=!1,this._moveState={up:0,down:0,left:0,right:0,forward:0,back:0,pitchUp:0,pitchDown:0,yawLeft:0,yawRight:0,rollLeft:0,rollRight:0},this._moveVector=new f.Vector3(0,0,0),this._rotationVector=new f.Vector3(0,0,0),this._lastQuaternion=new C.Quaternion,this._lastPosition=new f.Vector3,this._status=0,this._onKeyDown=uN.bind(this),this._onKeyUp=fN.bind(this),this._onPointerMove=hN.bind(this),this._onPointerDown=dN.bind(this),this._onPointerUp=pN.bind(this),this._onPointerCancel=mN.bind(this),this._onContextMenu=gN.bind(this),i!==null&&this.connect(i)}connect(n){super.connect(n),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.addEventListener("pointercancel",this._onPointerCancel),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction="none"}disconnect(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerCancel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.domElement.style.touchAction=""}dispose(){this.disconnect()}update(n){if(this.enabled===!1)return;let i=this.object,r=n*this.movementSpeed,a=n*this.rollSpeed;i.translateX(this._moveVector.x*r),i.translateY(this._moveVector.y*r),i.translateZ(this._moveVector.z*r),jy.set(this._rotationVector.x*a,this._rotationVector.y*a,this._rotationVector.z*a,1).normalize(),i.quaternion.multiply(jy),(this._lastPosition.distanceToSquared(i.position)>Vy||8*(1-this._lastQuaternion.dot(i.quaternion))>Vy)&&(this.dispatchEvent(cN),this._lastQuaternion.copy(i.quaternion),this._lastPosition.copy(i.position))}_updateMovementVector(){let n=this._moveState.forward||this.autoForward&&!this._moveState.back?1:0;this._moveVector.x=-this._moveState.left+this._moveState.right,this._moveVector.y=-this._moveState.down+this._moveState.up,this._moveVector.z=-n+this._moveState.back}_updateRotationVector(){this._rotationVector.x=-this._moveState.pitchDown+this._moveState.pitchUp,this._rotationVector.y=-this._moveState.yawRight+this._moveState.yawLeft,this._rotationVector.z=-this._moveState.rollRight+this._moveState.rollLeft}_getContainerDimensions(){return this.domElement!=document?{size:[this.domElement.offsetWidth,this.domElement.offsetHeight],offset:[this.domElement.offsetLeft,this.domElement.offsetTop]}:{size:[window.innerWidth,window.innerHeight],offset:[0,0]}}};function uN(e){if(!(e.altKey||this.enabled===!1)){switch(e.code){case"ShiftLeft":case"ShiftRight":this.movementSpeedMultiplier=.1;break;case"KeyW":this._moveState.forward=1;break;case"KeyS":this._moveState.back=1;break;case"KeyA":this._moveState.left=1;break;case"KeyD":this._moveState.right=1;break;case"KeyR":this._moveState.up=1;break;case"KeyF":this._moveState.down=1;break;case"ArrowUp":this._moveState.pitchUp=1;break;case"ArrowDown":this._moveState.pitchDown=1;break;case"ArrowLeft":this._moveState.yawLeft=1;break;case"ArrowRight":this._moveState.yawRight=1;break;case"KeyQ":this._moveState.rollLeft=1;break;case"KeyE":this._moveState.rollRight=1;break}this._updateMovementVector(),this._updateRotationVector()}}function fN(e){if(this.enabled!==!1){switch(e.code){case"ShiftLeft":case"ShiftRight":this.movementSpeedMultiplier=1;break;case"KeyW":this._moveState.forward=0;break;case"KeyS":this._moveState.back=0;break;case"KeyA":this._moveState.left=0;break;case"KeyD":this._moveState.right=0;break;case"KeyR":this._moveState.up=0;break;case"KeyF":this._moveState.down=0;break;case"ArrowUp":this._moveState.pitchUp=0;break;case"ArrowDown":this._moveState.pitchDown=0;break;case"ArrowLeft":this._moveState.yawLeft=0;break;case"ArrowRight":this._moveState.yawRight=0;break;case"KeyQ":this._moveState.rollLeft=0;break;case"KeyE":this._moveState.rollRight=0;break}this._updateMovementVector(),this._updateRotationVector()}}function dN(e){if(this.enabled!==!1)if(this.dragToLook)this._status++;else{switch(e.button){case 0:this._moveState.forward=1;break;case 2:this._moveState.back=1;break}this._updateMovementVector()}}function hN(e){if(this.enabled!==!1&&(!this.dragToLook||this._status>0)){let n=this._getContainerDimensions(),i=n.size[0]/2,r=n.size[1]/2;this._moveState.yawLeft=-(e.pageX-n.offset[0]-i)/i,this._moveState.pitchDown=(e.pageY-n.offset[1]-r)/r,this._updateRotationVector()}}function pN(e){if(this.enabled!==!1){if(this.dragToLook)this._status--,this._moveState.yawLeft=this._moveState.pitchDown=0;else{switch(e.button){case 0:this._moveState.forward=0;break;case 2:this._moveState.back=0;break}this._updateMovementVector()}this._updateRotationVector()}}function mN(){this.enabled!==!1&&(this.dragToLook?(this._status=0,this._moveState.yawLeft=this._moveState.pitchDown=0):(this._moveState.forward=0,this._moveState.back=0,this._updateMovementVector()),this._updateRotationVector())}function gN(e){this.enabled!==!1&&e.preventDefault()}var qy={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_N=new f.OrthographicCamera(-1,1,1,-1,0,1),$h=class extends f.BufferGeometry{constructor(){super(),this.setAttribute("position",new f.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new f.Float32BufferAttribute([0,2,0,0,2,0],2))}},vN=new $h,Su=class{constructor(n){this._mesh=new f.Mesh(vN,n)}dispose(){this._mesh.geometry.dispose()}render(n){n.render(this._mesh,_N)}get material(){return this._mesh.material}set material(n){this._mesh.material=n}};var Eu=class extends fr{constructor(n,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,n instanceof f.ShaderMaterial?(this.uniforms=n.uniforms,this.material=n):n&&(this.uniforms=f.UniformsUtils.clone(n.uniforms),this.material=new f.ShaderMaterial({name:n.name!==void 0?n.name:"unspecified",defines:Object.assign({},n.defines),uniforms:this.uniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader})),this._fsQuad=new Su(this.material)}render(n,i,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(n.setRenderTarget(null),this._fsQuad.render(n)):(n.setRenderTarget(i),this.clear&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),this._fsQuad.render(n))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var sl=class extends fr{constructor(n,i){super(),this.scene=n,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(n,i,r){let a=n.getContext(),o=n.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let s,l;this.inverse?(s=0,l=1):(s=1,l=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),o.buffers.stencil.setFunc(a.ALWAYS,s,4294967295),o.buffers.stencil.setClear(l),o.buffers.stencil.setLocked(!0),n.setRenderTarget(r),this.clear&&n.clear(),n.render(this.scene,this.camera),n.setRenderTarget(i),this.clear&&n.clear(),n.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(a.EQUAL,1,4294967295),o.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),o.buffers.stencil.setLocked(!0)}},Mu=class extends fr{constructor(){super(),this.needsSwap=!1}render(n){n.state.buffers.stencil.setLocked(!1),n.state.buffers.stencil.setTest(!1)}};var Tu=class{constructor(n,i){if(this.renderer=n,this._pixelRatio=n.getPixelRatio(),i===void 0){let r=n.getSize(new f.Vector2);this._width=r.width,this._height=r.height,i=new f.WebGLRenderTarget(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:f.HalfFloatType}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Eu(qy),this.copyPass.material.blending=f.NoBlending,this.timer=new C.Timer}swapBuffers(){let n=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=n}addPass(n){this.passes.push(n),n.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(n,i){this.passes.splice(i,0,n),n.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(n){let i=this.passes.indexOf(n);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(n){for(let i=n+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(n){this.timer.update(),n===void 0&&(n=this.timer.getDelta());let i=this.renderer.getRenderTarget(),r=!1;for(let a=0,o=this.passes.length;a<o;a++){let s=this.passes[a];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),s.render(this.renderer,this.writeBuffer,this.readBuffer,n,r),s.needsSwap){if(r){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,n),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}sl!==void 0&&(s instanceof sl?r=!0:s instanceof Mu&&(r=!1))}}this.renderer.setRenderTarget(i)}reset(n){if(n===void 0){let i=this.renderer.getSize(new f.Vector2);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,n=this.renderTarget1.clone(),n.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=n,this.renderTarget2=n.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(n,i){this._width=n,this._height=i;let r=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(r,a),this.renderTarget2.setSize(r,a);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(r,a)}setPixelRatio(n){this._pixelRatio=n,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wu=class extends fr{constructor(n,i,r=null,a=null,o=null){super(),this.scene=n,this.camera=i,this.overrideMaterial=r,this.clearColor=a,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new f.Color}render(n,i,r){let a=n.autoClear;n.autoClear=!1;let o,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(n.getClearColor(this._oldClearColor),n.setClearColor(this.clearColor,n.getClearAlpha())),this.clearAlpha!==null&&(o=n.getClearAlpha(),n.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&n.clearDepth(),n.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),n.render(this.scene,this.camera),this.clearColor!==null&&n.setClearColor(this._oldClearColor),this.clearAlpha!==null&&n.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),n.autoClear=a}};function On(){return On=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var i=arguments[n];for(var r in i)({}).hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e},On.apply(null,arguments)}function Xy(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Wr(e,n){return Wr=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(i,r){return i.__proto__=r,i},Wr(e,n)}function Wy(e,n){e.prototype=Object.create(n.prototype),e.prototype.constructor=e,Wr(e,n)}function Au(e){return Au=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},Au(e)}function Yy(e){try{return Function.toString.call(e).indexOf("[native code]")!==-1}catch{return typeof e=="function"}}function Jh(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Jh=function(){return!!e})()}function Zy(e,n,i){if(Jh())return Reflect.construct.apply(null,arguments);var r=[null];r.push.apply(r,n);var a=new(e.bind.apply(e,r));return i&&Wr(a,i.prototype),a}function Cu(e){var n=typeof Map=="function"?new Map:void 0;return Cu=function(r){if(r===null||!Yy(r))return r;if(typeof r!="function")throw new TypeError("Super expression must either be null or a function");if(n!==void 0){if(n.has(r))return n.get(r);n.set(r,a)}function a(){return Zy(r,arguments,Au(this).constructor)}return a.prototype=Object.create(r.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),Wr(a,r)},Cu(e)}var Fn=(function(e){Wy(n,e);function n(i){var r;if(1)r=e.call(this,"An error occurred. See https://github.com/styled-components/polished/blob/main/src/internalHelpers/errors.md#"+i+" for more information.")||this;else for(var a,o,s;s<a;s++);return Xy(r)}return n})(Cu(Error));function Ky(e,n){return e.substr(-n.length)===n}var bN=/^([+-]?(?:\d+|\d*\.\d+))([a-z]*|%)$/;function Qy(e){if(typeof e!="string")return e;var n=e.match(bN);return n?parseFloat(e):e}var yN=function(n){return function(i,r){r===void 0&&(r="16px");var a=i,o=r;if(typeof i=="string"){if(!Ky(i,"px"))throw new Fn(69,n,i);a=Qy(i)}if(typeof r=="string"){if(!Ky(r,"px"))throw new Fn(70,n,r);o=Qy(r)}if(typeof a=="string")throw new Fn(71,i,n);if(typeof o=="string")throw new Fn(72,r,n);return""+a/o+n}},Jy=yN,DG=Jy("em");var OG=Jy("rem");function ep(e){return Math.round(e*255)}function xN(e,n,i){return ep(e)+","+ep(n)+","+ep(i)}function ll(e,n,i,r){if(r===void 0&&(r=xN),n===0)return r(i,i,i);var a=(e%360+360)%360/60,o=(1-Math.abs(2*i-1))*n,s=o*(1-Math.abs(a%2-1)),l=0,c=0,u=0;a>=0&&a<1?(l=o,c=s):a>=1&&a<2?(l=s,c=o):a>=2&&a<3?(c=o,u=s):a>=3&&a<4?(c=s,u=o):a>=4&&a<5?(l=s,u=o):a>=5&&a<6&&(l=o,u=s);var d=i-o/2,p=l+d,g=c+d,h=u+d;return r(p,g,h)}var $y={aliceblue:"f0f8ff",antiquewhite:"faebd7",aqua:"00ffff",aquamarine:"7fffd4",azure:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"000",blanchedalmond:"ffebcd",blue:"0000ff",blueviolet:"8a2be2",brown:"a52a2a",burlywood:"deb887",cadetblue:"5f9ea0",chartreuse:"7fff00",chocolate:"d2691e",coral:"ff7f50",cornflowerblue:"6495ed",cornsilk:"fff8dc",crimson:"dc143c",cyan:"00ffff",darkblue:"00008b",darkcyan:"008b8b",darkgoldenrod:"b8860b",darkgray:"a9a9a9",darkgreen:"006400",darkgrey:"a9a9a9",darkkhaki:"bdb76b",darkmagenta:"8b008b",darkolivegreen:"556b2f",darkorange:"ff8c00",darkorchid:"9932cc",darkred:"8b0000",darksalmon:"e9967a",darkseagreen:"8fbc8f",darkslateblue:"483d8b",darkslategray:"2f4f4f",darkslategrey:"2f4f4f",darkturquoise:"00ced1",darkviolet:"9400d3",deeppink:"ff1493",deepskyblue:"00bfff",dimgray:"696969",dimgrey:"696969",dodgerblue:"1e90ff",firebrick:"b22222",floralwhite:"fffaf0",forestgreen:"228b22",fuchsia:"ff00ff",gainsboro:"dcdcdc",ghostwhite:"f8f8ff",gold:"ffd700",goldenrod:"daa520",gray:"808080",green:"008000",greenyellow:"adff2f",grey:"808080",honeydew:"f0fff0",hotpink:"ff69b4",indianred:"cd5c5c",indigo:"4b0082",ivory:"fffff0",khaki:"f0e68c",lavender:"e6e6fa",lavenderblush:"fff0f5",lawngreen:"7cfc00",lemonchiffon:"fffacd",lightblue:"add8e6",lightcoral:"f08080",lightcyan:"e0ffff",lightgoldenrodyellow:"fafad2",lightgray:"d3d3d3",lightgreen:"90ee90",lightgrey:"d3d3d3",lightpink:"ffb6c1",lightsalmon:"ffa07a",lightseagreen:"20b2aa",lightskyblue:"87cefa",lightslategray:"789",lightslategrey:"789",lightsteelblue:"b0c4de",lightyellow:"ffffe0",lime:"0f0",limegreen:"32cd32",linen:"faf0e6",magenta:"f0f",maroon:"800000",mediumaquamarine:"66cdaa",mediumblue:"0000cd",mediumorchid:"ba55d3",mediumpurple:"9370db",mediumseagreen:"3cb371",mediumslateblue:"7b68ee",mediumspringgreen:"00fa9a",mediumturquoise:"48d1cc",mediumvioletred:"c71585",midnightblue:"191970",mintcream:"f5fffa",mistyrose:"ffe4e1",moccasin:"ffe4b5",navajowhite:"ffdead",navy:"000080",oldlace:"fdf5e6",olive:"808000",olivedrab:"6b8e23",orange:"ffa500",orangered:"ff4500",orchid:"da70d6",palegoldenrod:"eee8aa",palegreen:"98fb98",paleturquoise:"afeeee",palevioletred:"db7093",papayawhip:"ffefd5",peachpuff:"ffdab9",peru:"cd853f",pink:"ffc0cb",plum:"dda0dd",powderblue:"b0e0e6",purple:"800080",rebeccapurple:"639",red:"f00",rosybrown:"bc8f8f",royalblue:"4169e1",saddlebrown:"8b4513",salmon:"fa8072",sandybrown:"f4a460",seagreen:"2e8b57",seashell:"fff5ee",sienna:"a0522d",silver:"c0c0c0",skyblue:"87ceeb",slateblue:"6a5acd",slategray:"708090",slategrey:"708090",snow:"fffafa",springgreen:"00ff7f",steelblue:"4682b4",tan:"d2b48c",teal:"008080",thistle:"d8bfd8",tomato:"ff6347",turquoise:"40e0d0",violet:"ee82ee",wheat:"f5deb3",white:"fff",whitesmoke:"f5f5f5",yellow:"ff0",yellowgreen:"9acd32"};function SN(e){if(typeof e!="string")return e;var n=e.toLowerCase();return $y[n]?"#"+$y[n]:e}var EN=/^#[a-fA-F0-9]{6}$/,MN=/^#[a-fA-F0-9]{8}$/,TN=/^#[a-fA-F0-9]{3}$/,wN=/^#[a-fA-F0-9]{4}$/,tp=/^rgb\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*\)$/i,AN=/^rgb(?:a)?\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i,CN=/^hsl\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*\)$/i,RN=/^hsl(?:a)?\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i;function Yr(e){if(typeof e!="string")throw new Fn(3);var n=SN(e);if(n.match(EN))return{red:parseInt(""+n[1]+n[2],16),green:parseInt(""+n[3]+n[4],16),blue:parseInt(""+n[5]+n[6],16)};if(n.match(MN)){var i=parseFloat((parseInt(""+n[7]+n[8],16)/255).toFixed(2));return{red:parseInt(""+n[1]+n[2],16),green:parseInt(""+n[3]+n[4],16),blue:parseInt(""+n[5]+n[6],16),alpha:i}}if(n.match(TN))return{red:parseInt(""+n[1]+n[1],16),green:parseInt(""+n[2]+n[2],16),blue:parseInt(""+n[3]+n[3],16)};if(n.match(wN)){var r=parseFloat((parseInt(""+n[4]+n[4],16)/255).toFixed(2));return{red:parseInt(""+n[1]+n[1],16),green:parseInt(""+n[2]+n[2],16),blue:parseInt(""+n[3]+n[3],16),alpha:r}}var a=tp.exec(n);if(a)return{red:parseInt(""+a[1],10),green:parseInt(""+a[2],10),blue:parseInt(""+a[3],10)};var o=AN.exec(n.substring(0,50));if(o)return{red:parseInt(""+o[1],10),green:parseInt(""+o[2],10),blue:parseInt(""+o[3],10),alpha:parseFloat(""+o[4])>1?parseFloat(""+o[4])/100:parseFloat(""+o[4])};var s=CN.exec(n);if(s){var l=parseInt(""+s[1],10),c=parseInt(""+s[2],10)/100,u=parseInt(""+s[3],10)/100,d="rgb("+ll(l,c,u)+")",p=tp.exec(d);if(!p)throw new Fn(4,n,d);return{red:parseInt(""+p[1],10),green:parseInt(""+p[2],10),blue:parseInt(""+p[3],10)}}var g=RN.exec(n.substring(0,50));if(g){var h=parseInt(""+g[1],10),y=parseInt(""+g[2],10)/100,M=parseInt(""+g[3],10)/100,b="rgb("+ll(h,y,M)+")",m=tp.exec(b);if(!m)throw new Fn(4,n,b);return{red:parseInt(""+m[1],10),green:parseInt(""+m[2],10),blue:parseInt(""+m[3],10),alpha:parseFloat(""+g[4])>1?parseFloat(""+g[4])/100:parseFloat(""+g[4])}}throw new Fn(5)}function DN(e){var n=e.red/255,i=e.green/255,r=e.blue/255,a=Math.max(n,i,r),o=Math.min(n,i,r),s=(a+o)/2;if(a===o)return e.alpha!==void 0?{hue:0,saturation:0,lightness:s,alpha:e.alpha}:{hue:0,saturation:0,lightness:s};var l,c=a-o,u=s>.5?c/(2-a-o):c/(a+o);switch(a){case n:l=(i-r)/c+(i<r?6:0);break;case i:l=(r-n)/c+2;break;default:l=(n-i)/c+4;break}return l*=60,e.alpha!==void 0?{hue:l,saturation:u,lightness:s,alpha:e.alpha}:{hue:l,saturation:u,lightness:s}}function Zr(e){return DN(Yr(e))}var ON=function(n){return n.length===7&&n[1]===n[2]&&n[3]===n[4]&&n[5]===n[6]?"#"+n[1]+n[3]+n[5]:n},ip=ON;function ja(e){var n=e.toString(16);return n.length===1?"0"+n:n}function np(e){return ja(Math.round(e*255))}function PN(e,n,i){return ip("#"+np(e)+np(n)+np(i))}function Ru(e,n,i){return ll(e,n,i,PN)}function LN(e,n,i){if(typeof e=="number"&&typeof n=="number"&&typeof i=="number")return Ru(e,n,i);if(typeof e=="object"&&n===void 0&&i===void 0)return Ru(e.hue,e.saturation,e.lightness);throw new Fn(1)}function NN(e,n,i,r){if(typeof e=="number"&&typeof n=="number"&&typeof i=="number"&&typeof r=="number")return r>=1?Ru(e,n,i):"rgba("+ll(e,n,i)+","+r+")";if(typeof e=="object"&&n===void 0&&i===void 0&&r===void 0)return e.alpha>=1?Ru(e.hue,e.saturation,e.lightness):"rgba("+ll(e.hue,e.saturation,e.lightness)+","+e.alpha+")";throw new Fn(2)}function rp(e,n,i){if(typeof e=="number"&&typeof n=="number"&&typeof i=="number")return ip("#"+ja(e)+ja(n)+ja(i));if(typeof e=="object"&&n===void 0&&i===void 0)return ip("#"+ja(e.red)+ja(e.green)+ja(e.blue));throw new Fn(6)}function Du(e,n,i,r){if(typeof e=="string"&&typeof n=="number"){var a=Yr(e);return"rgba("+a.red+","+a.green+","+a.blue+","+n+")"}else{if(typeof e=="number"&&typeof n=="number"&&typeof i=="number"&&typeof r=="number")return r>=1?rp(e,n,i):"rgba("+e+","+n+","+i+","+r+")";if(typeof e=="object"&&n===void 0&&i===void 0&&r===void 0)return e.alpha>=1?rp(e.red,e.green,e.blue):"rgba("+e.red+","+e.green+","+e.blue+","+e.alpha+")"}throw new Fn(7)}var UN=function(n){return typeof n.red=="number"&&typeof n.green=="number"&&typeof n.blue=="number"&&(typeof n.alpha!="number"||typeof n.alpha>"u")},IN=function(n){return typeof n.red=="number"&&typeof n.green=="number"&&typeof n.blue=="number"&&typeof n.alpha=="number"},zN=function(n){return typeof n.hue=="number"&&typeof n.saturation=="number"&&typeof n.lightness=="number"&&(typeof n.alpha!="number"||typeof n.alpha>"u")},FN=function(n){return typeof n.hue=="number"&&typeof n.saturation=="number"&&typeof n.lightness=="number"&&typeof n.alpha=="number"};function Kr(e){if(typeof e!="object")throw new Fn(8);if(IN(e))return Du(e);if(UN(e))return rp(e);if(FN(e))return NN(e);if(zN(e))return LN(e);throw new Fn(8)}function e1(e,n,i){return function(){var a=i.concat(Array.prototype.slice.call(arguments));return a.length>=n?e.apply(this,a):e1(e,n,a)}}function Yn(e){return e1(e,e.length,[])}function BN(e,n){if(n==="transparent")return n;var i=Zr(n);return Kr(On({},i,{hue:i.hue+parseFloat(e)}))}var PG=Yn(BN);function Lo(e,n,i){return Math.max(e,Math.min(n,i))}function kN(e,n){if(n==="transparent")return n;var i=Zr(n);return Kr(On({},i,{lightness:Lo(0,1,i.lightness-parseFloat(e))}))}var LG=Yn(kN);function GN(e,n){if(n==="transparent")return n;var i=Zr(n);return Kr(On({},i,{saturation:Lo(0,1,i.saturation-parseFloat(e))}))}var NG=Yn(GN);function HN(e,n){if(n==="transparent")return n;var i=Zr(n);return Kr(On({},i,{lightness:Lo(0,1,i.lightness+parseFloat(e))}))}var UG=Yn(HN);function VN(e,n,i){if(n==="transparent")return i;if(i==="transparent")return n;if(e===0)return i;var r=Yr(n),a=On({},r,{alpha:typeof r.alpha=="number"?r.alpha:1}),o=Yr(i),s=On({},o,{alpha:typeof o.alpha=="number"?o.alpha:1}),l=a.alpha-s.alpha,c=parseFloat(e)*2-1,u=c*l===-1?c:c+l,d=1+c*l,p=(u/d+1)/2,g=1-p,h={red:Math.floor(a.red*p+s.red*g),green:Math.floor(a.green*p+s.green*g),blue:Math.floor(a.blue*p+s.blue*g),alpha:a.alpha*parseFloat(e)+s.alpha*(1-parseFloat(e))};return Du(h)}var jN=Yn(VN),t1=jN;function qN(e,n){if(n==="transparent")return n;var i=Yr(n),r=typeof i.alpha=="number"?i.alpha:1,a=On({},i,{alpha:Lo(0,1,(r*100+parseFloat(e)*100)/100)});return Du(a)}var XN=Yn(qN),n1=XN;function WN(e,n){if(n==="transparent")return n;var i=Zr(n);return Kr(On({},i,{saturation:Lo(0,1,i.saturation+parseFloat(e))}))}var IG=Yn(WN);function YN(e,n){return n==="transparent"?n:Kr(On({},Zr(n),{hue:parseFloat(e)}))}var zG=Yn(YN);function ZN(e,n){return n==="transparent"?n:Kr(On({},Zr(n),{lightness:parseFloat(e)}))}var FG=Yn(ZN);function KN(e,n){return n==="transparent"?n:Kr(On({},Zr(n),{saturation:parseFloat(e)}))}var BG=Yn(KN);function QN(e,n){return n==="transparent"?n:t1(parseFloat(e),"rgb(0, 0, 0)",n)}var kG=Yn(QN);function $N(e,n){return n==="transparent"?n:t1(parseFloat(e),"rgb(255, 255, 255)",n)}var GG=Yn($N);function JN(e,n){if(n==="transparent")return n;var i=Yr(n),r=typeof i.alpha=="number"?i.alpha:1,a=On({},i,{alpha:Lo(0,1,+(r*100-parseFloat(e)*100).toFixed(2)/100)});return Du(a)}var HG=Yn(JN);var zi=Object.freeze({Linear:Object.freeze({None:function(e){return e},In:function(e){return e},Out:function(e){return e},InOut:function(e){return e}}),Quadratic:Object.freeze({In:function(e){return e*e},Out:function(e){return e*(2-e)},InOut:function(e){return(e*=2)<1?.5*e*e:-.5*(--e*(e-2)-1)}}),Cubic:Object.freeze({In:function(e){return e*e*e},Out:function(e){return--e*e*e+1},InOut:function(e){return(e*=2)<1?.5*e*e*e:.5*((e-=2)*e*e+2)}}),Quartic:Object.freeze({In:function(e){return e*e*e*e},Out:function(e){return 1- --e*e*e*e},InOut:function(e){return(e*=2)<1?.5*e*e*e*e:-.5*((e-=2)*e*e*e-2)}}),Quintic:Object.freeze({In:function(e){return e*e*e*e*e},Out:function(e){return--e*e*e*e*e+1},InOut:function(e){return(e*=2)<1?.5*e*e*e*e*e:.5*((e-=2)*e*e*e*e+2)}}),Sinusoidal:Object.freeze({In:function(e){return 1-Math.sin((1-e)*Math.PI/2)},Out:function(e){return Math.sin(e*Math.PI/2)},InOut:function(e){return .5*(1-Math.sin(Math.PI*(.5-e)))}}),Exponential:Object.freeze({In:function(e){return e===0?0:Math.pow(1024,e-1)},Out:function(e){return e===1?1:1-Math.pow(2,-10*e)},InOut:function(e){return e===0?0:e===1?1:(e*=2)<1?.5*Math.pow(1024,e-1):.5*(-Math.pow(2,-10*(e-1))+2)}}),Circular:Object.freeze({In:function(e){return 1-Math.sqrt(1-e*e)},Out:function(e){return Math.sqrt(1- --e*e)},InOut:function(e){return(e*=2)<1?-.5*(Math.sqrt(1-e*e)-1):.5*(Math.sqrt(1-(e-=2)*e)+1)}}),Elastic:Object.freeze({In:function(e){return e===0?0:e===1?1:-Math.pow(2,10*(e-1))*Math.sin((e-1.1)*5*Math.PI)},Out:function(e){return e===0?0:e===1?1:Math.pow(2,-10*e)*Math.sin((e-.1)*5*Math.PI)+1},InOut:function(e){return e===0?0:e===1?1:(e*=2,e<1?-.5*Math.pow(2,10*(e-1))*Math.sin((e-1.1)*5*Math.PI):.5*Math.pow(2,-10*(e-1))*Math.sin((e-1.1)*5*Math.PI)+1)}}),Back:Object.freeze({In:function(e){var n=1.70158;return e===1?1:e*e*((n+1)*e-n)},Out:function(e){var n=1.70158;return e===0?0:--e*e*((n+1)*e+n)+1},InOut:function(e){var n=2.5949095;return(e*=2)<1?.5*(e*e*((n+1)*e-n)):.5*((e-=2)*e*((n+1)*e+n)+2)}}),Bounce:Object.freeze({In:function(e){return 1-zi.Bounce.Out(1-e)},Out:function(e){return e<.36363636363636365?7.5625*e*e:e<.7272727272727273?7.5625*(e-=.5454545454545454)*e+.75:e<.9090909090909091?7.5625*(e-=.8181818181818182)*e+.9375:7.5625*(e-=.9545454545454546)*e+.984375},InOut:function(e){return e<.5?zi.Bounce.In(e*2)*.5:zi.Bounce.Out(e*2-1)*.5+.5}}),generatePow:function(e){return e===void 0&&(e=4),e=e<Number.EPSILON?Number.EPSILON:e,e=e>1e4?1e4:e,{In:function(n){return Math.pow(n,e)},Out:function(n){return 1-Math.pow(1-n,e)},InOut:function(n){return n<.5?Math.pow(n*2,e)/2:(1-Math.pow(2-n*2,e))/2+.5}}}}),cl=function(){return performance.now()},ul=(function(){function e(){for(var n=[],i=0;i<arguments.length;i++)n[i]=arguments[i];this._tweens={},this._tweensAddedDuringUpdate={},this.add.apply(this,n)}return e.prototype.getAll=function(){var n=this;return Object.keys(this._tweens).map(function(i){return n._tweens[i]})},e.prototype.removeAll=function(){this._tweens={}},e.prototype.add=function(){for(var n,i=[],r=0;r<arguments.length;r++)i[r]=arguments[r];for(var a=0,o=i;a<o.length;a++){var s=o[a];(n=s._group)===null||n===void 0||n.remove(s),s._group=this,this._tweens[s.getId()]=s,this._tweensAddedDuringUpdate[s.getId()]=s}},e.prototype.remove=function(){for(var n=[],i=0;i<arguments.length;i++)n[i]=arguments[i];for(var r=0,a=n;r<a.length;r++){var o=a[r];o._group=void 0,delete this._tweens[o.getId()],delete this._tweensAddedDuringUpdate[o.getId()]}},e.prototype.allStopped=function(){return this.getAll().every(function(n){return!n.isPlaying()})},e.prototype.update=function(n,i){n===void 0&&(n=cl()),i===void 0&&(i=!0);var r=Object.keys(this._tweens);if(r.length!==0)for(;r.length>0;){this._tweensAddedDuringUpdate={};for(var a=0;a<r.length;a++){var o=this._tweens[r[a]],s=!i;o&&o.update(n,s)===!1&&!i&&this.remove(o)}r=Object.keys(this._tweensAddedDuringUpdate)}},e})(),No={Linear:function(e,n){var i=e.length-1,r=i*n,a=Math.floor(r),o=No.Utils.Linear;return n<0?o(e[0],e[1],r):n>1?o(e[i],e[i-1],i-r):o(e[a],e[a+1>i?i:a+1],r-a)},Bezier:function(e,n){for(var i=0,r=e.length-1,a=Math.pow,o=No.Utils.Bernstein,s=0;s<=r;s++)i+=a(1-n,r-s)*a(n,s)*e[s]*o(r,s);return i},CatmullRom:function(e,n){var i=e.length-1,r=i*n,a=Math.floor(r),o=No.Utils.CatmullRom;return e[0]===e[i]?(n<0&&(a=Math.floor(r=i*(1+n))),o(e[(a-1+i)%i],e[a],e[(a+1)%i],e[(a+2)%i],r-a)):n<0?e[0]-(o(e[0],e[0],e[1],e[1],-r)-e[0]):n>1?e[i]-(o(e[i],e[i],e[i-1],e[i-1],r-i)-e[i]):o(e[a?a-1:0],e[a],e[i<a+1?i:a+1],e[i<a+2?i:a+2],r-a)},Utils:{Linear:function(e,n,i){return(n-e)*i+e},Bernstein:function(e,n){var i=No.Utils.Factorial;return i(e)/i(n)/i(e-n)},Factorial:(function(){var e=[1];return function(n){var i=1;if(e[n])return e[n];for(var r=n;r>1;r--)i*=r;return e[n]=i,i}})(),CatmullRom:function(e,n,i,r,a){var o=(i-e)*.5,s=(r-n)*.5,l=a*a,c=a*l;return(2*n-2*i+o+s)*c+(-3*n+3*i-2*o-s)*l+o*a+n}}},i1=(function(){function e(){}return e.nextId=function(){return e._nextId++},e._nextId=0,e})(),ap=new ul,Uo=(function(){function e(n,i){this._isPaused=!1,this._pauseStart=0,this._valuesStart={},this._valuesEnd={},this._valuesStartRepeat={},this._duration=1e3,this._isDynamic=!1,this._initialRepeat=0,this._repeat=0,this._yoyo=!1,this._isPlaying=!1,this._reversed=!1,this._delayTime=0,this._startTime=0,this._easingFunction=zi.Linear.None,this._interpolationFunction=No.Linear,this._chainedTweens=[],this._onStartCallbackFired=!1,this._onEveryStartCallbackFired=!1,this._id=i1.nextId(),this._isChainStopped=!1,this._propertiesAreSetUp=!1,this._goToEnd=!1,this._object=n,typeof i=="object"?(this._group=i,i.add(this)):i===!0&&(this._group=ap,ap.add(this))}return e.prototype.getId=function(){return this._id},e.prototype.isPlaying=function(){return this._isPlaying},e.prototype.isPaused=function(){return this._isPaused},e.prototype.getDuration=function(){return this._duration},e.prototype.to=function(n,i){if(i===void 0&&(i=1e3),this._isPlaying)throw new Error("Can not call Tween.to() while Tween is already started or paused. Stop the Tween first.");return this._valuesEnd=n,this._propertiesAreSetUp=!1,this._duration=i<0?0:i,this},e.prototype.duration=function(n){return n===void 0&&(n=1e3),this._duration=n<0?0:n,this},e.prototype.dynamic=function(n){return n===void 0&&(n=!1),this._isDynamic=n,this},e.prototype.start=function(n,i){if(n===void 0&&(n=cl()),i===void 0&&(i=!1),this._isPlaying)return this;if(this._repeat=this._initialRepeat,this._reversed){this._reversed=!1;for(var r in this._valuesStartRepeat)this._swapEndStartRepeatValues(r),this._valuesStart[r]=this._valuesStartRepeat[r]}if(this._isPlaying=!0,this._isPaused=!1,this._onStartCallbackFired=!1,this._onEveryStartCallbackFired=!1,this._isChainStopped=!1,this._startTime=n,this._startTime+=this._delayTime,!this._propertiesAreSetUp||i){if(this._propertiesAreSetUp=!0,!this._isDynamic){var a={};for(var o in this._valuesEnd)a[o]=this._valuesEnd[o];this._valuesEnd=a}this._setupProperties(this._object,this._valuesStart,this._valuesEnd,this._valuesStartRepeat,i)}return this},e.prototype.startFromCurrentValues=function(n){return this.start(n,!0)},e.prototype._setupProperties=function(n,i,r,a,o){for(var s in r){var l=n[s],c=Array.isArray(l),u=c?"array":typeof l,d=!c&&Array.isArray(r[s]);if(!(u==="undefined"||u==="function")){if(d){var p=r[s];if(p.length===0)continue;for(var g=[l],h=0,y=p.length;h<y;h+=1){var M=this._handleRelativeValue(l,p[h]);if(isNaN(M)){d=!1,console.warn("Found invalid interpolation list. Skipping.");break}g.push(M)}d&&(r[s]=g)}if((u==="object"||c)&&l&&!d){i[s]=c?[]:{};var b=l;for(var m in b)i[s][m]=b[m];a[s]=c?[]:{};var p=r[s];if(!this._isDynamic){var _={};for(var m in p)_[m]=p[m];r[s]=p=_}this._setupProperties(b,i[s],p,a[s],o)}else(typeof i[s]>"u"||o)&&(i[s]=l),c||(i[s]*=1),d?a[s]=r[s].slice().reverse():a[s]=i[s]||0}}},e.prototype.stop=function(){return this._isChainStopped||(this._isChainStopped=!0,this.stopChainedTweens()),this._isPlaying?(this._isPlaying=!1,this._isPaused=!1,this._onStopCallback&&this._onStopCallback(this._object),this):this},e.prototype.end=function(){return this._goToEnd=!0,this.update(this._startTime+this._duration),this},e.prototype.pause=function(n){return n===void 0&&(n=cl()),this._isPaused||!this._isPlaying?this:(this._isPaused=!0,this._pauseStart=n,this)},e.prototype.resume=function(n){return n===void 0&&(n=cl()),!this._isPaused||!this._isPlaying?this:(this._isPaused=!1,this._startTime+=n-this._pauseStart,this._pauseStart=0,this)},e.prototype.stopChainedTweens=function(){for(var n=0,i=this._chainedTweens.length;n<i;n++)this._chainedTweens[n].stop();return this},e.prototype.group=function(n){return n?(n.add(this),this):(console.warn("tween.group() without args has been removed, use group.add(tween) instead."),this)},e.prototype.remove=function(){var n;return(n=this._group)===null||n===void 0||n.remove(this),this},e.prototype.delay=function(n){return n===void 0&&(n=0),this._delayTime=n,this},e.prototype.repeat=function(n){return n===void 0&&(n=0),this._initialRepeat=n,this._repeat=n,this},e.prototype.repeatDelay=function(n){return this._repeatDelayTime=n,this},e.prototype.yoyo=function(n){return n===void 0&&(n=!1),this._yoyo=n,this},e.prototype.easing=function(n){return n===void 0&&(n=zi.Linear.None),this._easingFunction=n,this},e.prototype.interpolation=function(n){return n===void 0&&(n=No.Linear),this._interpolationFunction=n,this},e.prototype.chain=function(){for(var n=[],i=0;i<arguments.length;i++)n[i]=arguments[i];return this._chainedTweens=n,this},e.prototype.onStart=function(n){return this._onStartCallback=n,this},e.prototype.onEveryStart=function(n){return this._onEveryStartCallback=n,this},e.prototype.onUpdate=function(n){return this._onUpdateCallback=n,this},e.prototype.onRepeat=function(n){return this._onRepeatCallback=n,this},e.prototype.onComplete=function(n){return this._onCompleteCallback=n,this},e.prototype.onStop=function(n){return this._onStopCallback=n,this},e.prototype.update=function(n,i){var r=this,a;if(n===void 0&&(n=cl()),i===void 0&&(i=e.autoStartOnUpdate),this._isPaused)return!0;var o;if(!this._goToEnd&&!this._isPlaying)if(i)this.start(n,!0);else return!1;if(this._goToEnd=!1,n<this._startTime)return!0;this._onStartCallbackFired===!1&&(this._onStartCallback&&this._onStartCallback(this._object),this._onStartCallbackFired=!0),this._onEveryStartCallbackFired===!1&&(this._onEveryStartCallback&&this._onEveryStartCallback(this._object),this._onEveryStartCallbackFired=!0);var s=n-this._startTime,l=this._duration+((a=this._repeatDelayTime)!==null&&a!==void 0?a:this._delayTime),c=this._duration+this._repeat*l,u=function(){if(r._duration===0||s>c)return 1;var M=Math.trunc(s/l),b=s-M*l,m=Math.min(b/r._duration,1);return m===0&&s===r._duration?1:m},d=u(),p=this._easingFunction(d);if(this._updateProperties(this._object,this._valuesStart,this._valuesEnd,p),this._onUpdateCallback&&this._onUpdateCallback(this._object,d),this._duration===0||s>=this._duration)if(this._repeat>0){var g=Math.min(Math.trunc((s-this._duration)/l)+1,this._repeat);isFinite(this._repeat)&&(this._repeat-=g);for(o in this._valuesStartRepeat)!this._yoyo&&typeof this._valuesEnd[o]=="string"&&(this._valuesStartRepeat[o]=this._valuesStartRepeat[o]+parseFloat(this._valuesEnd[o])),this._yoyo&&this._swapEndStartRepeatValues(o),this._valuesStart[o]=this._valuesStartRepeat[o];return this._yoyo&&(this._reversed=!this._reversed),this._startTime+=l*g,this._onRepeatCallback&&this._onRepeatCallback(this._object),this._onEveryStartCallbackFired=!1,!0}else{this._onCompleteCallback&&this._onCompleteCallback(this._object);for(var h=0,y=this._chainedTweens.length;h<y;h++)this._chainedTweens[h].start(this._startTime+this._duration,!1);return this._isPlaying=!1,!1}return!0},e.prototype._updateProperties=function(n,i,r,a){for(var o in r)if(i[o]!==void 0){var s=i[o]||0,l=r[o],c=Array.isArray(n[o]),u=Array.isArray(l),d=!c&&u;d?n[o]=this._interpolationFunction(l,a):typeof l=="object"&&l?this._updateProperties(n[o],s,l,a):(l=this._handleRelativeValue(s,l),typeof l=="number"&&(n[o]=s+(l-s)*a))}},e.prototype._handleRelativeValue=function(n,i){return typeof i!="string"?i:i.charAt(0)==="+"||i.charAt(0)==="-"?n+parseFloat(i):parseFloat(i)},e.prototype._swapEndStartRepeatValues=function(n){var i=this._valuesStartRepeat[n],r=this._valuesEnd[n];typeof r=="string"?this._valuesStartRepeat[n]=this._valuesStartRepeat[n]+parseFloat(r):this._valuesStartRepeat[n]=this._valuesEnd[n],this._valuesEnd[n]=i},e.autoStartOnUpdate=!1,e})();var jG=i1.nextId,Zi=ap,qG=Zi.getAll.bind(Zi),XG=Zi.removeAll.bind(Zi),WG=Zi.add.bind(Zi),YG=Zi.remove.bind(Zi),ZG=Zi.update.bind(Zi);var op="http://www.w3.org/1999/xhtml",r1={svg:"http://www.w3.org/2000/svg",xhtml:op,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function fl(e){var n=e+="",i=n.indexOf(":");return i>=0&&(n=e.slice(0,i))!=="xmlns"&&(e=e.slice(i+1)),r1.hasOwnProperty(n)?{space:r1[n],local:e}:e}function e5(e){return function(){var n=this.ownerDocument,i=this.namespaceURI;return i===op&&n.documentElement.namespaceURI===op?n.createElement(e):n.createElementNS(i,e)}}function t5(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function a1(e){var n=fl(e);return(n.local?t5:e5)(n)}function n5(){}function Pu(e){return e==null?n5:function(){return this.querySelector(e)}}function i5(e){typeof e!="function"&&(e=Pu(e));for(var n=this._groups,i=n.length,r=new Array(i),a=0;a<i;++a)for(var o=n[a],s=o.length,l=r[a]=new Array(s),c,u,d=0;d<s;++d)(c=o[d])&&(u=e.call(c,c.__data__,d,o))&&("__data__"in c&&(u.__data__=c.__data__),l[d]=u);return new Zn(r,this._parents)}function r5(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function a5(){return[]}function lp(e){return e==null?a5:function(){return this.querySelectorAll(e)}}function o5(e){return function(){return r5(e.apply(this,arguments))}}function s5(e){typeof e=="function"?e=o5(e):e=lp(e);for(var n=this._groups,i=n.length,r=[],a=[],o=0;o<i;++o)for(var s=n[o],l=s.length,c,u=0;u<l;++u)(c=s[u])&&(r.push(e.call(c,c.__data__,u,s)),a.push(c));return new Zn(r,a)}function cp(e){return function(){return this.matches(e)}}function o1(e){return function(n){return n.matches(e)}}var l5=Array.prototype.find;function c5(e){return function(){return l5.call(this.children,e)}}function u5(){return this.firstElementChild}function f5(e){return this.select(e==null?u5:c5(typeof e=="function"?e:o1(e)))}var d5=Array.prototype.filter;function h5(){return Array.from(this.children)}function p5(e){return function(){return d5.call(this.children,e)}}function m5(e){return this.selectAll(e==null?h5:p5(typeof e=="function"?e:o1(e)))}function g5(e){typeof e!="function"&&(e=cp(e));for(var n=this._groups,i=n.length,r=new Array(i),a=0;a<i;++a)for(var o=n[a],s=o.length,l=r[a]=[],c,u=0;u<s;++u)(c=o[u])&&e.call(c,c.__data__,u,o)&&l.push(c);return new Zn(r,this._parents)}function s1(e){return new Array(e.length)}function _5(){return new Zn(this._enter||this._groups.map(s1),this._parents)}function Ou(e,n){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=n}Ou.prototype={constructor:Ou,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,n){return this._parent.insertBefore(e,n)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function v5(e){return function(){return e}}function b5(e,n,i,r,a,o){for(var s=0,l,c=n.length,u=o.length;s<u;++s)(l=n[s])?(l.__data__=o[s],r[s]=l):i[s]=new Ou(e,o[s]);for(;s<c;++s)(l=n[s])&&(a[s]=l)}function y5(e,n,i,r,a,o,s){var l,c,u=new Map,d=n.length,p=o.length,g=new Array(d),h;for(l=0;l<d;++l)(c=n[l])&&(g[l]=h=s.call(c,c.__data__,l,n)+"",u.has(h)?a[l]=c:u.set(h,c));for(l=0;l<p;++l)h=s.call(e,o[l],l,o)+"",(c=u.get(h))?(r[l]=c,c.__data__=o[l],u.delete(h)):i[l]=new Ou(e,o[l]);for(l=0;l<d;++l)(c=n[l])&&u.get(g[l])===c&&(a[l]=c)}function x5(e){return e.__data__}function S5(e,n){if(!arguments.length)return Array.from(this,x5);var i=n?y5:b5,r=this._parents,a=this._groups;typeof e!="function"&&(e=v5(e));for(var o=a.length,s=new Array(o),l=new Array(o),c=new Array(o),u=0;u<o;++u){var d=r[u],p=a[u],g=p.length,h=E5(e.call(d,d&&d.__data__,u,r)),y=h.length,M=l[u]=new Array(y),b=s[u]=new Array(y),m=c[u]=new Array(g);i(d,p,M,b,m,h,n);for(var _=0,S=0,x,E;_<y;++_)if(x=M[_]){for(_>=S&&(S=_+1);!(E=b[S])&&++S<y;);x._next=E||null}}return s=new Zn(s,r),s._enter=l,s._exit=c,s}function E5(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function M5(){return new Zn(this._exit||this._groups.map(s1),this._parents)}function T5(e,n,i){var r=this.enter(),a=this,o=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),n!=null&&(a=n(a),a&&(a=a.selection())),i==null?o.remove():i(o),r&&a?r.merge(a).order():a}function w5(e){for(var n=e.selection?e.selection():e,i=this._groups,r=n._groups,a=i.length,o=r.length,s=Math.min(a,o),l=new Array(a),c=0;c<s;++c)for(var u=i[c],d=r[c],p=u.length,g=l[c]=new Array(p),h,y=0;y<p;++y)(h=u[y]||d[y])&&(g[y]=h);for(;c<a;++c)l[c]=i[c];return new Zn(l,this._parents)}function A5(){for(var e=this._groups,n=-1,i=e.length;++n<i;)for(var r=e[n],a=r.length-1,o=r[a],s;--a>=0;)(s=r[a])&&(o&&s.compareDocumentPosition(o)^4&&o.parentNode.insertBefore(s,o),o=s);return this}function C5(e){e||(e=R5);function n(p,g){return p&&g?e(p.__data__,g.__data__):!p-!g}for(var i=this._groups,r=i.length,a=new Array(r),o=0;o<r;++o){for(var s=i[o],l=s.length,c=a[o]=new Array(l),u,d=0;d<l;++d)(u=s[d])&&(c[d]=u);c.sort(n)}return new Zn(a,this._parents).order()}function R5(e,n){return e<n?-1:e>n?1:e>=n?0:NaN}function D5(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function O5(){return Array.from(this)}function P5(){for(var e=this._groups,n=0,i=e.length;n<i;++n)for(var r=e[n],a=0,o=r.length;a<o;++a){var s=r[a];if(s)return s}return null}function L5(){let e=0;for(let n of this)++e;return e}function N5(){return!this.node()}function U5(e){for(var n=this._groups,i=0,r=n.length;i<r;++i)for(var a=n[i],o=0,s=a.length,l;o<s;++o)(l=a[o])&&e.call(l,l.__data__,o,a);return this}function I5(e){return function(){this.removeAttribute(e)}}function z5(e){return function(){this.removeAttributeNS(e.space,e.local)}}function F5(e,n){return function(){this.setAttribute(e,n)}}function B5(e,n){return function(){this.setAttributeNS(e.space,e.local,n)}}function k5(e,n){return function(){var i=n.apply(this,arguments);i==null?this.removeAttribute(e):this.setAttribute(e,i)}}function G5(e,n){return function(){var i=n.apply(this,arguments);i==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,i)}}function H5(e,n){var i=fl(e);if(arguments.length<2){var r=this.node();return i.local?r.getAttributeNS(i.space,i.local):r.getAttribute(i)}return this.each((n==null?i.local?z5:I5:typeof n=="function"?i.local?G5:k5:i.local?B5:F5)(i,n))}function l1(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function V5(e){return function(){this.style.removeProperty(e)}}function j5(e,n,i){return function(){this.style.setProperty(e,n,i)}}function q5(e,n,i){return function(){var r=n.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,i)}}function X5(e,n,i){return arguments.length>1?this.each((n==null?V5:typeof n=="function"?q5:j5)(e,n,i??"")):qa(this.node(),e)}function qa(e,n){return e.style.getPropertyValue(n)||l1(e).getComputedStyle(e,null).getPropertyValue(n)}function W5(e){return function(){delete this[e]}}function Y5(e,n){return function(){this[e]=n}}function Z5(e,n){return function(){var i=n.apply(this,arguments);i==null?delete this[e]:this[e]=i}}function K5(e,n){return arguments.length>1?this.each((n==null?W5:typeof n=="function"?Z5:Y5)(e,n)):this.node()[e]}function c1(e){return e.trim().split(/^|\s+/)}function up(e){return e.classList||new u1(e)}function u1(e){this._node=e,this._names=c1(e.getAttribute("class")||"")}u1.prototype={add:function(e){var n=this._names.indexOf(e);n<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var n=this._names.indexOf(e);n>=0&&(this._names.splice(n,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function f1(e,n){for(var i=up(e),r=-1,a=n.length;++r<a;)i.add(n[r])}function d1(e,n){for(var i=up(e),r=-1,a=n.length;++r<a;)i.remove(n[r])}function Q5(e){return function(){f1(this,e)}}function $5(e){return function(){d1(this,e)}}function J5(e,n){return function(){(n.apply(this,arguments)?f1:d1)(this,e)}}function eU(e,n){var i=c1(e+"");if(arguments.length<2){for(var r=up(this.node()),a=-1,o=i.length;++a<o;)if(!r.contains(i[a]))return!1;return!0}return this.each((typeof n=="function"?J5:n?Q5:$5)(i,n))}function tU(){this.textContent=""}function nU(e){return function(){this.textContent=e}}function iU(e){return function(){var n=e.apply(this,arguments);this.textContent=n??""}}function rU(e){return arguments.length?this.each(e==null?tU:(typeof e=="function"?iU:nU)(e)):this.node().textContent}function aU(){this.innerHTML=""}function oU(e){return function(){this.innerHTML=e}}function sU(e){return function(){var n=e.apply(this,arguments);this.innerHTML=n??""}}function lU(e){return arguments.length?this.each(e==null?aU:(typeof e=="function"?sU:oU)(e)):this.node().innerHTML}function cU(){this.nextSibling&&this.parentNode.appendChild(this)}function uU(){return this.each(cU)}function fU(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function dU(){return this.each(fU)}function hU(e){var n=typeof e=="function"?e:a1(e);return this.select(function(){return this.appendChild(n.apply(this,arguments))})}function pU(){return null}function mU(e,n){var i=typeof e=="function"?e:a1(e),r=n==null?pU:typeof n=="function"?n:Pu(n);return this.select(function(){return this.insertBefore(i.apply(this,arguments),r.apply(this,arguments)||null)})}function gU(){var e=this.parentNode;e&&e.removeChild(this)}function _U(){return this.each(gU)}function vU(){var e=this.cloneNode(!1),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function bU(){var e=this.cloneNode(!0),n=this.parentNode;return n?n.insertBefore(e,this.nextSibling):e}function yU(e){return this.select(e?bU:vU)}function xU(e){return arguments.length?this.property("__data__",e):this.node().__data__}function SU(e){return function(n){e.call(this,n,this.__data__)}}function EU(e){return e.trim().split(/^|\s+/).map(function(n){var i="",r=n.indexOf(".");return r>=0&&(i=n.slice(r+1),n=n.slice(0,r)),{type:n,name:i}})}function MU(e){return function(){var n=this.__on;if(n){for(var i=0,r=-1,a=n.length,o;i<a;++i)o=n[i],(!e.type||o.type===e.type)&&o.name===e.name?this.removeEventListener(o.type,o.listener,o.options):n[++r]=o;++r?n.length=r:delete this.__on}}}function TU(e,n,i){return function(){var r=this.__on,a,o=SU(n);if(r){for(var s=0,l=r.length;s<l;++s)if((a=r[s]).type===e.type&&a.name===e.name){this.removeEventListener(a.type,a.listener,a.options),this.addEventListener(a.type,a.listener=o,a.options=i),a.value=n;return}}this.addEventListener(e.type,o,i),a={type:e.type,name:e.name,value:n,listener:o,options:i},r?r.push(a):this.__on=[a]}}function wU(e,n,i){var r=EU(e+""),a,o=r.length,s;if(arguments.length<2){var l=this.node().__on;if(l){for(var c=0,u=l.length,d;c<u;++c)for(a=0,d=l[c];a<o;++a)if((s=r[a]).type===d.type&&s.name===d.name)return d.value}return}for(l=n?TU:MU,a=0;a<o;++a)this.each(l(r[a],n,i));return this}function h1(e,n,i){var r=l1(e),a=r.CustomEvent;typeof a=="function"?a=new a(n,i):(a=r.document.createEvent("Event"),i?(a.initEvent(n,i.bubbles,i.cancelable),a.detail=i.detail):a.initEvent(n,!1,!1)),e.dispatchEvent(a)}function AU(e,n){return function(){return h1(this,e,n)}}function CU(e,n){return function(){return h1(this,e,n.apply(this,arguments))}}function RU(e,n){return this.each((typeof n=="function"?CU:AU)(e,n))}function*DU(){for(var e=this._groups,n=0,i=e.length;n<i;++n)for(var r=e[n],a=0,o=r.length,s;a<o;++a)(s=r[a])&&(yield s)}var p1=[null];function Zn(e,n){this._groups=e,this._parents=n}function Xa(){return new Zn([[document.documentElement]],p1)}function OU(){return this}Zn.prototype=Xa.prototype={constructor:Zn,select:i5,selectAll:s5,selectChild:f5,selectChildren:m5,filter:g5,data:S5,enter:_5,exit:M5,join:T5,merge:w5,selection:OU,order:A5,sort:C5,call:D5,nodes:O5,node:P5,size:L5,empty:N5,each:U5,attr:H5,style:X5,property:K5,classed:eU,text:rU,html:lU,raise:uU,lower:dU,append:hU,insert:mU,remove:_U,clone:yU,datum:xU,on:wU,dispatch:RU,[Symbol.iterator]:DU};function wn(e){return typeof e=="string"?new Zn([[document.querySelector(e)]],[document.documentElement]):new Zn([[e]],p1)}var PU=0;function LU(){return new sp}function sp(){this._="@"+(++PU).toString(36)}sp.prototype=LU.prototype={constructor:sp,get:function(e){for(var n=this._;!(n in e);)if(!(e=e.parentNode))return;return e[n]},set:function(e,n){return e[this._]=n},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function NU(e){let n;for(;n=e.sourceEvent;)e=n;return e}function Kn(e,n){if(e=NU(e),n===void 0&&(n=e.currentTarget),n){var i=n.ownerSVGElement||n;if(i.createSVGPoint){var r=i.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(n.getScreenCTM().inverse()),[r.x,r.y]}if(n.getBoundingClientRect){var a=n.getBoundingClientRect();return[e.clientX-a.left-n.clientLeft,e.clientY-a.top-n.clientTop]}}return[e.pageX,e.pageY]}var Ft,_1,hp,Qr,fp,zu,v1,Nu,b1,pp,dp,UU,hl=Symbol.for("pv"),Fu={},Bu=[],IU=/^m(i|n|o|s|text|space)$/,mp=Array.isArray,gp=Bu.slice,$r=Object.assign;function Wa(e){e&&e.parentNode&&e.remove()}function _p(e,n,i){var r,a,o,s=$r({},e.props),l=arguments.length;for(o in n)o=="key"?r=n[o]:o=="ref"&&typeof e.type!="function"?a=n[o]:s[o]=n[o];return l>2&&(s.children=l>3?gp.call(arguments,2):i),dl(e.type,s,r!==void 0?r:e.key,a!==void 0?a:e.ref,null)}function dl(e,n,i,r,a){var o={type:e,props:n,key:i,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:hl,__v:a||++_1,__i:-1,__u:0};return!a&&Ft.vnode&&Ft.vnode(o),o}function ku(e){return e.children}function Uu(e,n){this.props=e,this.context=n,this.__g=0}function Jr(e,n){if(n==null)return e.__&&Jr(e.__,e.__i+1);for(var i;n<e.__k.length;n++)if((i=e.__k[n])&&i.__e)return i.__e;return typeof e.type!="function"||e.props.__P?null:Jr(e)}function zU(e){var n,i=e.__v,r=i.__e,a=[],o=[],s=e.__P;s&&((n=$r({constructor:hl},i)).__v=i.__v+1,Ft.vnode&&Ft.vnode(n),vp(s,n,i,e.__n,s.namespaceURI,32&i.__u?[r]:null,a,r||Jr(i),32&i.__u,o),n.__v=i.__v,n.__.__k[n.__i]=n,T1(a,n,o),i.__=i.__e=null,n.__e!=r&&y1(n))}function y1(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(n){return n&&(e.__e=n.__e)}),y1(e)}function m1(e){(8&e.__g||(e.__g|=8,Qr.push(e),zu++))&&fp==Ft.debounceRendering||((fp=Ft.debounceRendering)||queueMicrotask)(x1)}function x1(){try{for(var e,n=1;Qr.length;)Qr.length>n&&Qr.sort(v1),e=Qr.shift(),n=Qr.length,8&e.__g&&zU(e)}finally{(zu=Qr.length)&&(fp||queueMicrotask)(x1)}}function S1(e,n,i,r,a,o,s,l,c,u,d){var p,g,h,y,M,b,m=r.__k||Bu,_=n.length;for(c=FU(i,n,m,c,_),p=0;p<_;p++)(h=i.__k[p])!=null&&(g=~h.__i&&m[h.__i]||Fu,h.__i=p,b=vp(e,h,g,a,o,s,l,c,u,d),y=h.__e,(g.ref!=h.ref||8&g.__u)&&(g.ref&&bp(g.ref,null,h,g),h.ref&&d.push(h.ref,h.__c||y,h)),M=M||y,4&h.__u?(c=E1(h,c,e,!g.__v),g.__e&&(g.__e=null)):typeof h.type=="function"&&b!==void 0?c=b:y&&(c=y.nextSibling),h.__u&=-21);return i.__e=M,c}function FU(e,n,i,r,a){var o,s,l,c,u,d,p,g,h,y=i.length,M=y,b=0,m=0,_=e.__k=Array(a);for(o=0;o<a;o++)(s=n[o])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=_[o]=dl(null,s):mp(s)?s=_[o]=dl(ku,{children:s}):s.constructor===hl&&s.__b?s=_[o]=dl(s.type,s.props,s.key,s.ref,s.__v):_[o]=s,c=o+b,s.__=e,s.__b=e.__b+1,l=null,~(u=s.__i=BU(s,i,c,M))&&(M--,(l=i[u])&&(l.__u|=2)),l&&l.__v?(s.__u|=16,u==c-1?b--:u==c+1?b++:u!=c&&(u>c?b--:b++,m=1)):(~u||(a>y?b--:a<y&&b++),typeof s.type!="function"&&(s.__u|=4))):_[o]=null;if(m){for(d=[],p=[],o=0;o<a;o++)if((s=_[o])&&16&s.__u){for(b=0,g=d.length;b<g;)d[h=b+g>>1]<s.__i?b=h+1:g=h;d[b]=s.__i,p[o]=b+1}for(b=d.length;o--;)p[o]&&(p[o]==b?b--:_[o].__u|=4)}if(M)for(o=0;o<y;o++)!(l=i[o])||2&l.__u||(l.__e==r&&(r=Jr(l)),yp(l,l));return r}function E1(e,n,i,r){var a,o,s,l;if(typeof e.type=="function"){if(e.props.__P)return n;if(a=e.__k)for(o=0;o<a.length;o++)a[o]&&(a[o].__=e,n=E1(a[o],n,i,!1));return n}for(n&&!n.parentNode&&(n=Jr(e))&&!n.parentNode&&(n=null),s=e.__e,l=n;l&&l.nodeType==8;)l=l.nextSibling;for(s!=l&&(!r&&i.moveBefore&&s.parentNode?i.moveBefore(s,n):i.insertBefore(s,n||null)),n=s;(n=n&&n.nextSibling)&&n.nodeType==8&&!n.data.startsWith("$s"););return n}function BU(e,n,i,r){var a,o=e.key,s=e.type,l=n[i],c=l&&!(2&l.__u);if(l===null&&o==null||c&&o==l.key&&s==l.type)return i;if(r>(c?1:0)){for(a=i-1;a>=0;a--)if((l=n[a])&&!(2&l.__u)&&o==l.key&&s==l.type)return a;for(a=i+1;a<n.length;a++)if((l=n[a])&&!(2&l.__u)&&o==l.key&&s==l.type)return a}return-1}function g1(e,n,i){i==null&&(i=""),n[0]=="-"?e.setProperty(n,i):e[n]=i}function Lu(e,n,i,r,a){var o,s;if(n=="style")if(typeof i=="string")e.style.cssText=i;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(n in r)i&&n in i||g1(e.style,n);if(i)for(n in i)r&&i[n]==r[n]||g1(e.style,n,i[n])}else if(n[0]=="o"&&n[1]=="n")typeof i!="function"&&(i=null),typeof r!="function"&&(r=null),(e.__e||(e.__e={}))[n]=i,i&&r||(s=dp[n]||(dp[n]=kU(n)),(e.__a||(e.__a={}))[n]=pp,o=n!=(n=n.replace(b1,"$1")),(n=n.slice(2))[0]<"a"&&(n=n.toLowerCase()),i?e.addEventListener(n,s,o):e.removeEventListener(n,s,o));else{if(a=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{return void(e[n]=i??"")}catch{}if(typeof i=="function")return;i==null||i===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&i==1?"":i)}}function kU(e){return function(n){var i=this.__e;if(i){if(i=i[e],n[Nu]==null)n[Nu]=pp++;else if(n[Nu]<this.__a[e])return;return i(Ft.event?Ft.event(n):n)}}}function vp(e,n,i,r,a,o,s,l,c,u){var d,p,g,h,y,M,b,m,_,S,x,E,A,v,T,I,O,U,B=n.type;if(n.constructor!==hl)return null;128&i.__u&&(c=32&i.__u,d=i.__c.__z)&&(n.__u|=c,p=o=[],d.nodeType==8?l=Iu(d,o):o.push(d),l=o[0]||l),(d=Ft.__b)&&d(n);e:if(typeof B=="function"){g=s.length;try{if(m=n.props,_=(d=B.prototype)&&d.render,S=(d=B.contextType)&&r[d.__c],x=d?S?S.props.value:d.__:r,(h=i.__c)?(n.__c=h,2&h.__g&&(h.__g|=1)):(_?n.__c=h=new B(m,x):(n.__c=h=new Uu(m,x),h.constructor=B,h.render=HU),S&&S.sub(h),h.state||(h.state={}),h.__n=r,h.__g|=8,h.__h=[],h.__k=[]),_&&(h.__s||(h.__s=h.state),B.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=$r({},h.__s)),$r(h.__s,B.getDerivedStateFromProps(m,h.__s)))),y=h.props,M=h.state,h.__v=n,i.__c){if(m!==y&&_&&!B.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(m,x),n.__v==i.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&h.shouldComponentUpdate(m,h.__s,x)===!1){n.__v!=i.__v&&(h.props=m,h.state=h.__s,h.__g&=-9),n.__e=i.__e,n.__k=i.__k,n.__k.some(function(W){W&&(W.__=n)}),Bu.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&s.push(h),l=Jr(i);break e}h.componentWillUpdate&&h.componentWillUpdate(m,h.__s,x),_&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(y,M,b)})}else _&&!B.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),_&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=x,h.props=m,h.__P=e,h.__g&=-5,E=Ft.__r,A=_?25:0;do h.__g&=-9,E&&E(n),d=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&++A<25);_&&(Bu.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(r=$r({},r,h.getChildContext())),_&&i.__c&&h.getSnapshotBeforeUpdate&&(b=h.getSnapshotBeforeUpdate(y,M)),v=d&&d.type===ku&&d.key==null?d.props.children:d,m.__P&&(d=l,a=(e=m.__P).namespaceURI,c=o=null,i.props&&i.props.__P!=e&&(i.__k.some(function(W){W&&yp(W,W)}),i.__k=null),l=i.__k?Jr(i,0):null),l=S1(e,mp(v)?v:[v],n,i,r,a,o,s,l,c,u),m.__P&&(n.__e=null,l=d),n.__u&=-161,p&&p.some(Wa),h.__h.length&&s.push(h),1&h.__g&&(h.__g&=-4)}catch(W){if(s.length=g,n.__v=null,c||o)if(W&&W.then){if(n.__u|=128|c,o){for(~(O=o.indexOf(l||void 0))||(O=o.length);(U=o[O-1])&&U.nodeType==8;)O--;for(;O<o.length;O++)if(U=o[O])if(o[O]=null,T){if(U==I)break}else{if(U.nodeType!=8)break;U.data.startsWith("$s")&&(I=Iu(T=U))}}if(!T){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;T=l}(d=Iu(T=n.__c.__z||(n.__c.__z=T)))?(n.__e=T,l=d):n.__e=l,l=l&&l.nextSibling}else o&&o.some(Wa);else n.__e=i.__e;n.__k||(n.__k=i.__k||[]),W&&W.then||M1(n),Ft.__e(W,n,i)}}else l=n.__e=GU(i.__e,n,i,r,a,o,s,c,u,e);return(d=Ft.diffed)&&d(n),l}function Iu(e,n){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var i=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))i++;else if(e.data.startsWith("/$s")&&!--i)return e}n&&n.push(e)}}function M1(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(M1))}function T1(e,n,i){for(var r=0;r<i.length;)bp(i[r++],i[r++],i[r++]);Ft.__c&&Ft.__c(n,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(o){o.call(a)})}catch(o){Ft.__e(o,a.__v)}})}function GU(e,n,i,r,a,o,s,l,c,u){var d,p,g,h,y,M,b,m,_=i.props||Fu,S=n.props,x=n.type;if(x=="svg"?a="http://www.w3.org/2000/svg":x=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o){for(d=0;d<o.length;d++)if((y=o[d])&&(x?y.localName==x:y.nodeType==3)){e=y,o[d]=null;break}}if(!e){if(m=u.ownerDocument||document,!x)return m.createTextNode(S);e=m.createElementNS(a,x,S.is?S:u),l&&(Ft.__m&&Ft.__m(n,o),l=!1),o=null}if(x){if(u=x=="template"&&e.content||e,o=x=="textarea"&&S.defaultValue!=null?null:o&&gp.call(u.childNodes),!l&&o)for(_={},d=0;d<e.attributes.length;d++)_[(y=e.attributes[d]).name]=y.value;for(d in _)y=_[d],d=="dangerouslySetInnerHTML"?g=y:d=="children"||d in S||d=="value"&&"defaultValue"in S||d=="checked"&&"defaultChecked"in S||Lu(e,d,null,y,a);for(d in S)y=S[d],d=="children"?h=y:d=="dangerouslySetInnerHTML"?p=y:d=="value"?M=y:d=="checked"?b=y:l&&typeof y!="function"||_[d]===y||Lu(e,d,y,_[d],a);p?(l||g&&(p.__html==g.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),n.__k=[]):(g&&(e.textContent=""),(x=="foreignObject"||a=="http://www.w3.org/1998/Math/MathML"&&IU.test(x))&&(a="http://www.w3.org/1999/xhtml"),S1(u,mp(h)?h:[h],n,i,r,a,o,s,o?o[0]:i.__k&&Jr(i,0),l,c),o&&o.some(Wa)),l&&x!="textarea"||(d="value",x=="progress"&&M==null?e.removeAttribute(d):M==null||M===e[d]&&(x!="progress"||M)||Lu(e,d,M,_[d],a),d="checked",b!=null&&b!=e[d]&&Lu(e,d,b,_[d],a))}else _===S||l&&e.data==S||(e.data=S);return e}function bp(e,n,i,r){try{typeof e=="function"?n?n.__x=e(n)||1:r&&(r=r.__c||r.__e)&&(n=r.__x)&&(r.__x=null,typeof n=="function"?n():e(null)):e.current=n}catch(a){Ft.__e(a,i)}}function yp(e,n,i){var r,a,o,s;if(Ft.unmount&&Ft.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||bp(r,null,n,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(l){Ft.__e(l,n)}r.__P=r.__n=null}if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&yp(r[s],n,typeof e.type!="function"||i&&!e.props.__P);!i&&(r=e.__c)&&(r=r.__z)&&(a=Iu(r,o=[]))&&(r==e.__e&&o.some(Wa),Wa(a),Wa(r)),i||Wa(e.__e),e.__e=e.__c=e.__=null}function HU(e,n,i){return this.constructor(e,i)}function w1(e,n){var i,r,a,o;Ft.__&&Ft.__(e,n),n.nodeType==9&&(n=n.documentElement),r=(i=e&&32&e.__u)?null:n.__k,n.__k=dl(ku,{children:[e]}),a=[],o=[],vp(n,n.__k,r||Fu,Fu,n.namespaceURI,r?null:n.firstChild?gp.call(n.childNodes):null,a,r?r.__e:n.firstChild,i,o),T1(a,n.__k,o),n.__k.props.children=null}Ft={__e:function(e,n,i,r){for(var a,o,s;n=n.__;)if((a=n.__c)&&!(1&a.__g)){a.__g|=4;try{if((s=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,r||{}),s=1),s&&8&a.__g)return void(a.__g|=2)}catch(l){e=l}}throw zu=0,e}},_1=0,hp=function(e){return e!=null&&e.constructor===hl},Uu.prototype.setState=function(e,n){var i=this.__s;i&&i!=this.state||(i=this.__s=$r({},this.state)),typeof e=="function"&&(e=e($r({},i),this.props)),e&&($r(i,e),this.__v&&(n&&this.__k.push(n),m1(this)))},Uu.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),m1(this))},Uu.prototype.render=ku,Qr=[],zu=0,v1=function(e,n){return e.__v.__b-n.__v.__b},Nu=Symbol(),b1=/(PointerCapture)$|Capture$/i,pp=0,dp={},UU=0;var xp=e=>{if(typeof e!="object")return e;let n=_p(e);return n.props&&(n.props={...n.props},n?.props?.children&&(n.props.children=Array.isArray(n.props.children)?n.props.children.map(xp):xp(n.props.children))),n},VU=e=>hp(_p(e)),jU=(e,n)=>{delete n.__k,w1(xp(e),n)};function qU(e,n){n===void 0&&(n={});var i=n.insertAt;if(!(typeof document>"u")){var r=document.head||document.getElementsByTagName("head")[0],a=document.createElement("style");a.type="text/css",i==="top"&&r.firstChild?r.insertBefore(a,r.firstChild):r.appendChild(a),a.styleSheet?a.styleSheet.cssText=e:a.appendChild(document.createTextNode(e))}}var XU=`.float-tooltip-kap {
  position: absolute;
  width: max-content; /* prevent shrinking near right edge */
  max-width: max(50%, 150px);
  padding: 3px 5px;
  border-radius: 3px;
  font: 12px sans-serif;
  color: #eee;
  background: rgba(0,0,0,0.6);
  pointer-events: none;
}
`;qU(XU);var Gu=Oi({props:{content:{default:!1},offsetX:{triggerUpdate:!1},offsetY:{triggerUpdate:!1}},methods:{positionFromEvent(e,n){let i=e.container,r=Kn(n,i),a=i.offsetWidth,o=i.offsetHeight,s=[e.offsetX===null||e.offsetX===void 0?`-${r[0]/a*100}%`:typeof e.offsetX=="number"?`calc(-50% + ${e.offsetX}px)`:e.offsetX,e.offsetY===null||e.offsetY===void 0?o>130&&o-r[1]<100?"calc(-100% - 6px)":"21px":typeof e.offsetY=="number"?e.offsetY<0?`calc(-100% - ${Math.abs(e.offsetY)}px)`:`${e.offsetY}px`:e.offsetY];return e.tooltipEl.style("left",r[0]+"px").style("top",r[1]+"px").style("transform",`translate(${s.join(",")})`),this}},init:function(e,n,{style:i={}}={}){let r=!!e&&typeof e=="object"&&!!e.node&&typeof e.node=="function",a=wn(r?e.node():e);n.container=a.node(),a.style("position")==="static"&&a.style("position","relative"),n.tooltipEl=a.append("div").attr("class","float-tooltip-kap"),Object.entries(i).forEach(([s,l])=>n.tooltipEl.style(s,l)),n.tooltipEl.style("left","-10000px").style("display","none");let o=`tooltip-${Math.round(Math.random()*1e12)}`;n.mouseInside=!1,a.on(`mousemove.${o}`,s=>{n.mouseInside=!0,this.positionFromEvent(s),n.content&&n.tooltipEl.style("display","inline")}),a.on(`mouseover.${o}`,()=>{n.mouseInside=!0,n.content&&n.tooltipEl.style("display","inline")}),a.on(`mouseout.${o}`,()=>{n.mouseInside=!1,n.tooltipEl.style("display","none")})},update:function(e){e.tooltipEl.style("display",e.content&&e.mouseInside?"inline":"none"),e.content?e.content instanceof HTMLElement?(e.tooltipEl.text(""),e.tooltipEl.append(()=>e.content)):typeof e.content=="string"?e.tooltipEl.html(e.content):VU(e.content)?(e.tooltipEl.text(""),jU(e.content,e.tooltipEl.node())):(e.tooltipEl.style("display","none"),console.warn("Tooltip content is invalid, skipping.",e.content,e.content.toString())):e.tooltipEl.text("")}});function WU(e,n){n===void 0&&(n={});var i=n.insertAt;if(!(typeof document>"u")){var r=document.head||document.getElementsByTagName("head")[0],a=document.createElement("style");a.type="text/css",i==="top"&&r.firstChild?r.insertBefore(a,r.firstChild):r.appendChild(a),a.styleSheet?a.styleSheet.cssText=e:a.appendChild(document.createTextNode(e))}}var YU=`.scene-nav-info {
  position: absolute;
  bottom: 5px;
  width: 100%;
  text-align: center;
  color: slategrey;
  opacity: 0.7;
  font-size: 10px;
  font-family: sans-serif;
  pointer-events: none;
  user-select: none;
}

.scene-container canvas:focus {
  outline: none;
}`;WU(YU);var C1=e=>{e instanceof Array?e.forEach(C1):(e.map&&e.map.dispose(),e.dispose())},R1=e=>{e.geometry&&e.geometry.dispose(),e.material&&C1(e.material),e.texture&&e.texture.dispose(),e.children&&e.children.forEach(R1)},ZU=e=>{for(;e.children.length;){let n=e.children[0];e.remove(n),R1(n)}},ot=window.THREE?window.THREE:{WebGLRenderer:Oc,Scene:C.Scene,PerspectiveCamera:f.PerspectiveCamera,Raycaster:C.Raycaster,SRGBColorSpace:f.SRGBColorSpace,TextureLoader:C.TextureLoader,Vector2:f.Vector2,Vector3:f.Vector3,Box3:C.Box3,Color:f.Color,Mesh:f.Mesh,SphereGeometry:C.SphereGeometry,MeshBasicMaterial:C.MeshBasicMaterial,BackSide:f.BackSide,Timer:C.Timer},Sp=Oi({props:{width:{default:window.innerWidth,onChange(e,n,i){isNaN(e)&&(n.width=i)}},height:{default:window.innerHeight,onChange(e,n,i){isNaN(e)&&(n.height=i)}},viewOffset:{default:[0,0]},backgroundColor:{default:"#000011"},backgroundImageUrl:{},onBackgroundImageLoaded:{},showNavInfo:{default:!0},skyRadius:{default:5e4},objects:{default:[]},lights:{default:[]},enablePointerInteraction:{default:!0,onChange(e,n){n.hoverObj=null,n.tooltip&&n.tooltip.content(null)},triggerUpdate:!1},pointerRaycasterThrottleMs:{default:50,triggerUpdate:!1},lineHoverPrecision:{default:1,triggerUpdate:!1},pointsHoverPrecision:{default:1,triggerUpdate:!1},hoverOrderComparator:{triggerUpdate:!1},hoverFilter:{default:()=>!0,triggerUpdate:!1},tooltipContent:{triggerUpdate:!1},hoverDuringDrag:{default:!1,triggerUpdate:!1},clickAfterDrag:{default:!1,triggerUpdate:!1},onHover:{default:()=>{},triggerUpdate:!1},onClick:{default:()=>{},triggerUpdate:!1},onRightClick:{triggerUpdate:!1}},methods:{tick:function(e){if(e.initialised){e.controls.enabled&&e.controls.update?.(Math.min(1,e.timer.update().getDelta())),e.postProcessingComposer?e.postProcessingComposer.render():e.renderer.render(e.scene,e.camera),e.extraRenderers.forEach(i=>i.render(e.scene,e.camera));let n=+new Date;if(e.enablePointerInteraction&&n-e.lastRaycasterCheck>=e.pointerRaycasterThrottleMs){e.lastRaycasterCheck=n;let i=null;if(e.hoverDuringDrag||!e.isPointerDragging){let r=this.intersectingObjects(e.pointerPos.x,e.pointerPos.y);e.hoverOrderComparator&&r.sort((o,s)=>e.hoverOrderComparator(o.object,s.object,o,s));let a=r.find(o=>e.hoverFilter(o.object))||null;i=a?a.object:null,e.intersection=a||null}i!==e.hoverObj&&(e.onHover(i,e.hoverObj,e.intersection),e.tooltip.content(i&&Ce(e.tooltipContent)(i,e.intersection)||null),e.hoverObj=i)}e.tweenGroup.update()}return this},getPointerPos:function(e){let{x:n,y:i}=e.pointerPos;return{x:n,y:i}},cameraPosition:function(e,n,i,r){let a=e.camera;if(n&&e.initialised){let c=n,u=i||{x:0,y:0,z:0};if(e.povPosTween?.end(),e.povTgtTween?.end(),!r)o(c),s(u);else{let d=Object.assign({},a.position),p=l();e.tweenGroup.add(e.povPosTween=new Uo(d).to(c,r).easing(zi.Quadratic.Out).onUpdate(o).onComplete(function(){e.povPosTween=void 0,e.tweenGroup.remove(this)}).start()),e.tweenGroup.add(e.povTgtTween=new Uo(p).to(u,r/3).easing(zi.Quadratic.Out).onUpdate(s).onComplete(function(){e.povTgtTween=void 0,e.tweenGroup.remove(this)}).start())}return this}return Object.assign({},a.position,{lookAt:l()});function o(c){let{x:u,y:d,z:p}=c;u!==void 0&&(a.position.x=u),d!==void 0&&(a.position.y=d),p!==void 0&&(a.position.z=p)}function s(c){let u=new ot.Vector3(c.x,c.y,c.z);e.controls.enabled&&e.controls.target?e.controls.target=u:a.lookAt(u)}function l(){return Object.assign(new ot.Vector3(0,0,-1e3).applyQuaternion(a.quaternion).add(a.position))}},zoomToFit:function(e,n=0,i=10,r,a){return this.fitToBbox(this.getBbox(r),n,i,a)},fitToBbox:function(e,n,i=0,r=10,a=!1){let o=e.camera;if(n){o.updateMatrixWorld();let s=new ot.Vector3,l=new ot.Vector3,c=new ot.Vector3,u=new ot.Vector3;o.getWorldPosition(u),o.getWorldDirection(c),s.crossVectors(c,o.up).normalize(),l.crossVectors(s,c).normalize();let p=(1-r*2/e.height)*o.fov/2*(Math.PI/180),g=Math.atan(Math.tan(p)*o.aspect),h=new ot.Vector3((n.x[0]+n.x[1])/2,(n.y[0]+n.y[1])/2,(n.z[0]+n.z[1])/2),y=a?c.clone().multiplyScalar(u.distanceTo(h)).add(u):h,M=Math.max(0,...[new ot.Vector3(n.x[0],n.y[0],n.z[0]),new ot.Vector3(n.x[0],n.y[0],n.z[1]),new ot.Vector3(n.x[0],n.y[1],n.z[0]),new ot.Vector3(n.x[0],n.y[1],n.z[1]),new ot.Vector3(n.x[1],n.y[0],n.z[0]),new ot.Vector3(n.x[1],n.y[0],n.z[1]),new ot.Vector3(n.x[1],n.y[1],n.z[0]),new ot.Vector3(n.x[1],n.y[1],n.z[1])].map(_=>{let S=_.clone().sub(y);return Math.max(Math.abs(S.dot(l))/Math.tan(p),Math.abs(S.dot(s))/Math.tan(g))-S.dot(c)})),b=c.clone().negate(),m={x:y.x+b.x*M,y:y.y+b.y*M,z:y.z+b.z*M};this.cameraPosition(m,y,i)}return this},getBbox:function(e,n=()=>!0){let i=new ot.Box3,r=e.objects.filter(n);return r.length?(r.forEach(a=>i.expandByObject(a)),Object.assign(...["x","y","z"].map(a=>({[a]:[i.min[a],i.max[a]]})))):null},getScreenCoords:function(e,n,i,r){let a=new ot.Vector3(n,i,r);return a.project(this.camera()),{x:(a.x+1)*e.width/2,y:-(a.y-1)*e.height/2}},getSceneCoords:function(e,n,i,r=0){let a=new ot.Vector2(n/e.width*2-1,-(i/e.height)*2+1),o=new ot.Raycaster;return o.setFromCamera(a,e.camera),Object.assign({},o.ray.at(r,new ot.Vector3))},intersectingObjects:function(e,n,i){let r=new ot.Vector2(n/e.width*2-1,-(i/e.height)*2+1),a=new ot.Raycaster;return a.params.Line.threshold=e.lineHoverPrecision,a.params.Points.threshold=e.pointsHoverPrecision,a.setFromCamera(r,e.camera),a.intersectObjects(e.objects,!0)},renderer:e=>e.renderer,scene:e=>e.scene,camera:e=>e.camera,postProcessingComposer:e=>e.postProcessingComposer,controls:e=>e.controls,_destructor:function(e){ZU(e.scene),e.controls?.dispose(),e.renderer?.dispose(),e.postProcessingComposer?.dispose()}},stateInit:()=>({scene:new ot.Scene,camera:new ot.PerspectiveCamera,timer:new ot.Timer,tweenGroup:new ul,lastRaycasterCheck:0}),init(e,n,{controlType:i="trackball",useWebGPU:r=!1,rendererConfig:a={},extraRenderers:o=[],waitForLoadComplete:s=!0}={}){e.innerHTML="",e.appendChild(n.container=document.createElement("div")),n.container.className="scene-container",n.container.style.position="relative",n.container.appendChild(n.navInfo=document.createElement("div")),n.navInfo.className="scene-nav-info",n.navInfo.textContent={orbit:"Left-click: rotate, Mouse-wheel/middle-click: zoom, Right-click: pan",trackball:"Left-click: rotate, Mouse-wheel/middle-click: zoom, Right-click: pan",arcball:"Left-click: rotate, Mouse-wheel/middle-click: zoom, Right-click: pan",fly:"WASD: move, R|F: up | down, Q|E: roll, up|down: pitch, left|right: yaw"}[i]||"",n.navInfo.style.display=n.showNavInfo?null:"none",n.tooltip=new Gu(n.container),n.pointerPos=new ot.Vector2,n.pointerPos.x=-2,n.pointerPos.y=-2,["pointermove","pointerdown"].forEach(l=>n.container.addEventListener(l,c=>{if(l==="pointerdown"&&(n.isPointerPressed=!0),!n.isPointerDragging&&c.type==="pointermove"&&(c.pressure>0||n.isPointerPressed)&&(c.pointerType==="mouse"||c.movementX===void 0||[c.movementX,c.movementY].some(d=>Math.abs(d)>1))&&(n.isPointerDragging=!0),n.enablePointerInteraction){let d=u(n.container);n.pointerPos.x=c.pageX-d.left,n.pointerPos.y=c.pageY-d.top}function u(d){let p=d.getBoundingClientRect(),g=window.pageXOffset||document.documentElement.scrollLeft,h=window.pageYOffset||document.documentElement.scrollTop;return{top:p.top+h,left:p.left+g}}},{passive:!0})),n.container.addEventListener("pointerup",l=>{n.isPointerPressed&&(n.isPointerPressed=!1,!(n.isPointerDragging&&(n.isPointerDragging=!1,!n.clickAfterDrag))&&requestAnimationFrame(()=>{l.button===0&&n.onClick(n.hoverObj||null,l,n.intersection),l.button===2&&n.onRightClick&&n.onRightClick(n.hoverObj||null,l,n.intersection)}))},{passive:!0,capture:!0}),n.container.addEventListener("contextmenu",l=>{n.onRightClick&&l.preventDefault()}),n.renderer=new(r?A1.WebGPURenderer:ot.WebGLRenderer)(Object.assign({antialias:!0,alpha:!0},a)),n.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio)),n.container.appendChild(n.renderer.domElement),n.extraRenderers=o,n.extraRenderers.forEach(l=>{l.domElement.style.position="absolute",l.domElement.style.top="0px",l.domElement.style.pointerEvents="none",n.container.appendChild(l.domElement)}),n.postProcessingComposer=new Tu(n.renderer),n.postProcessingComposer.addPass(new wu(n.scene,n.camera)),n.controls=new(KU(i)?i:{trackball:gu,arcball:vu,orbit:yu,fly:xu}[i])(n.camera,n.renderer.domElement),i==="fly"&&(n.controls.movementSpeed=300,n.controls.rollSpeed=Math.PI/6,n.controls.dragToLook=!0),(i==="trackball"||i==="arcball"||i==="orbit")&&(n.controls.minDistance=.1,n.controls.maxDistance=n.skyRadius,n.controls.addEventListener("start",()=>{n.controlsEngaged=!0}),n.controls.addEventListener("change",()=>{n.controlsEngaged&&(n.controlsDragging=!0)}),n.controls.addEventListener("end",()=>{n.controlsEngaged=!1,n.controlsDragging=!1}),n.renderer.domElement.style.cursor=null),[n.renderer,n.postProcessingComposer,...n.extraRenderers].forEach(l=>l.setSize(n.width,n.height)),n.camera.aspect=n.width/n.height,n.camera.updateProjectionMatrix(),n.camera.position.z=1e3,n.scene.add(n.skysphere=new ot.Mesh),n.skysphere.visible=!1,n.loadComplete=n.scene.visible=!s,window.scene=n.scene},update(e,n){if(e.width&&e.height&&(n.hasOwnProperty("width")||n.hasOwnProperty("height"))){let r=e.width,a=e.height;e.container.style.width=`${r}px`,e.container.style.height=`${a}px`,[e.renderer,e.postProcessingComposer,...e.extraRenderers].forEach(s=>s.setSize(r,a)),e.camera.aspect=r/a;let o=e.viewOffset.slice(0,2);o.some(s=>s)&&e.camera.setViewOffset(r,a,...o,r,a),e.camera.updateProjectionMatrix()}if(n.hasOwnProperty("viewOffset")){let r=e.width,a=e.height,o=e.viewOffset.slice(0,2);o.some(s=>s)?e.camera.setViewOffset(r,a,...o,r,a):e.camera.clearViewOffset()}if(n.hasOwnProperty("skyRadius")&&e.skyRadius&&(e.controls.hasOwnProperty("maxDistance")&&n.skyRadius&&(e.controls.maxDistance=Math.min(e.controls.maxDistance,e.skyRadius)),e.camera.far=e.skyRadius*2.5,e.camera.updateProjectionMatrix(),e.skysphere.geometry=new ot.SphereGeometry(e.skyRadius)),n.hasOwnProperty("backgroundColor")){let r=Yr(e.backgroundColor).alpha;r===void 0&&(r=1),e.renderer.setClearColor(new ot.Color(n1(1,e.backgroundColor)),r)}n.hasOwnProperty("backgroundImageUrl")&&(e.backgroundImageUrl?new ot.TextureLoader().load(e.backgroundImageUrl,r=>{r.colorSpace=ot.SRGBColorSpace,e.skysphere.material=new ot.MeshBasicMaterial({map:r,side:ot.BackSide}),e.skysphere.visible=!0,e.onBackgroundImageLoaded&&setTimeout(e.onBackgroundImageLoaded),!e.loadComplete&&i()}):(e.skysphere.visible=!1,e.skysphere.material.map=null,!e.loadComplete&&i())),n.hasOwnProperty("showNavInfo")&&(e.navInfo.style.display=e.showNavInfo?null:"none"),n.hasOwnProperty("lights")&&((n.lights||[]).forEach(r=>e.scene.remove(r)),e.lights.forEach(r=>e.scene.add(r))),n.hasOwnProperty("objects")&&((n.objects||[]).forEach(r=>e.scene.remove(r)),e.objects.forEach(r=>e.scene.add(r)));function i(){e.loadComplete=e.scene.visible=!0}}});function KU(e){return typeof e=="function"&&Function.prototype.toString.call(e).startsWith("class")}function QU(e,n){n===void 0&&(n={});var i=n.insertAt;if(!(typeof document>"u")){var r=document.head||document.getElementsByTagName("head")[0],a=document.createElement("style");a.type="text/css",i==="top"&&r.firstChild?r.insertBefore(a,r.firstChild):r.appendChild(a),a.styleSheet?a.styleSheet.cssText=e:a.appendChild(document.createTextNode(e))}}var $U=`.graph-info-msg {
  top: 50%;
  width: 100%;
  text-align: center;
  color: lavender;
  opacity: 0.7;
  font-size: 22px;
  position: absolute;
  font-family: Sans-serif;
}

.scene-container .clickable {
  cursor: pointer;
}

.scene-container .grabbable {
  cursor: move;
  cursor: grab;
  cursor: -moz-grab;
  cursor: -webkit-grab;
}

.scene-container .grabbable:active {
  cursor: grabbing;
  cursor: -moz-grabbing;
  cursor: -webkit-grabbing;
}`;QU($U);function D1(e,n){let i=new n;return i._destructor&&i._destructor(),{linkProp:function(r){return{default:i[r](),onChange(a,o){o[e][r](a)},triggerUpdate:!1}},linkMethod:function(r){return function(a,...o){let s=a[e],l=s[r](...o);return l===s?this:l}}}}var Ep=window.THREE?window.THREE:{AmbientLight:C.AmbientLight,DirectionalLight:C.DirectionalLight,REVISION:f.REVISION},JU=170,O1=D1("forceGraph",jh),e4=Object.assign(...["jsonUrl","graphData","numDimensions","dagMode","dagLevelDistance","dagNodeFilter","onDagError","nodeRelSize","nodeId","nodeVal","nodeResolution","nodeColor","nodeAutoColorBy","nodeOpacity","nodeVisibility","nodeThreeObject","nodeThreeObjectExtend","nodePositionUpdate","linkSource","linkTarget","linkVisibility","linkColor","linkAutoColorBy","linkOpacity","linkWidth","linkResolution","linkCurvature","linkCurveRotation","linkMaterial","linkThreeObject","linkThreeObjectExtend","linkPositionUpdate","linkDirectionalArrowLength","linkDirectionalArrowColor","linkDirectionalArrowRelPos","linkDirectionalArrowResolution","linkDirectionalParticles","linkDirectionalParticleSpeed","linkDirectionalParticleOffset","linkDirectionalParticleWidth","linkDirectionalParticleColor","linkDirectionalParticleResolution","linkDirectionalParticleThreeObject","forceEngine","d3AlphaDecay","d3VelocityDecay","d3AlphaMin","ngraphPhysics","warmupTicks","cooldownTicks","cooldownTime","onEngineTick","onEngineStop"].map(e=>({[e]:O1.linkProp(e)}))),t4=Object.assign(...["refresh","getGraphBbox","d3Force","d3ReheatSimulation","emitParticle"].map(e=>({[e]:O1.linkMethod(e)}))),Hu=D1("renderObjs",Sp),n4=Object.assign(...["width","height","backgroundColor","showNavInfo","enablePointerInteraction"].map(e=>({[e]:Hu.linkProp(e)}))),i4=Object.assign(...["lights","cameraPosition","postProcessingComposer"].map(e=>({[e]:Hu.linkMethod(e)})),{graph2ScreenCoords:Hu.linkMethod("getScreenCoords"),screen2GraphCoords:Hu.linkMethod("getSceneCoords")}),P1=Oi({props:{nodeLabel:{default:"name",triggerUpdate:!1},linkLabel:{default:"name",triggerUpdate:!1},linkHoverPrecision:{default:1,onChange:(e,n)=>n.renderObjs.lineHoverPrecision(e),triggerUpdate:!1},enableNavigationControls:{default:!0,onChange(e,n){let i=n.renderObjs.controls();i&&(i.enabled=e,e&&i.domElement&&i.domElement.dispatchEvent(new PointerEvent("pointerup")))},triggerUpdate:!1},enableNodeDrag:{default:!0,triggerUpdate:!1},onNodeDrag:{default:()=>{},triggerUpdate:!1},onNodeDragEnd:{default:()=>{},triggerUpdate:!1},onNodeClick:{triggerUpdate:!1},onNodeRightClick:{triggerUpdate:!1},onNodeHover:{triggerUpdate:!1},onLinkClick:{triggerUpdate:!1},onLinkRightClick:{triggerUpdate:!1},onLinkHover:{triggerUpdate:!1},onBackgroundClick:{triggerUpdate:!1},onBackgroundRightClick:{triggerUpdate:!1},showPointerCursor:{default:!0,triggerUpdate:!1},...e4,...n4},methods:{zoomToFit:function(e,n,i,...r){return e.renderObjs.fitToBbox(e.forceGraph.getGraphBbox(...r),n,i),this},pauseAnimation:function(e){return e.animationFrameRequestId!==null&&(cancelAnimationFrame(e.animationFrameRequestId),e.animationFrameRequestId=null),this},resumeAnimation:function(e){return e.animationFrameRequestId===null&&this._animationCycle(),this},_animationCycle(e){e.enablePointerInteraction&&(this.renderer().domElement.style.cursor=null),e.forceGraph.tickFrame(),e.renderObjs.tick(),e.animationFrameRequestId=requestAnimationFrame(this._animationCycle)},scene:e=>e.renderObjs.scene(),camera:e=>e.renderObjs.camera(),renderer:e=>e.renderObjs.renderer(),controls:e=>e.renderObjs.controls(),_destructor:function(e){this.pauseAnimation(),this.graphData({nodes:[],links:[]}),e.forceGraph._destructor?.(),e.renderObjs._destructor()},...t4,...i4},stateInit:({controlType:e,rendererConfig:n,extraRenderers:i})=>{let r=new jh;return{forceGraph:r,renderObjs:Sp({controlType:e,rendererConfig:n,extraRenderers:i}).objects([r]).lights([new Ep.AmbientLight(13421772,Math.PI),new Ep.DirectionalLight(16777215,.6*Math.PI)])}},init:function(e,n){e.innerHTML="",e.appendChild(n.container=document.createElement("div")),n.container.style.position="relative";let i=document.createElement("div");n.container.appendChild(i),n.renderObjs(i);let r=n.renderObjs.camera(),a=n.renderObjs.renderer(),o=n.renderObjs.controls();o.enabled=!!n.enableNavigationControls,n.lastSetCameraZ=r.position.z;let s;n.container.appendChild(s=document.createElement("div")),s.className="graph-info-msg",s.textContent="",n.forceGraph.onLoading(()=>{s.textContent="Loading..."}).onFinishLoading(()=>{s.textContent=""}).onUpdate(()=>{n.graphData=n.forceGraph.graphData(),r.position.x===0&&r.position.y===0&&r.position.z===n.lastSetCameraZ&&n.graphData.nodes.length&&(r.lookAt(n.forceGraph.position),n.lastSetCameraZ=r.position.z=Math.cbrt(n.graphData.nodes.length)*JU)}).onFinishUpdate(()=>{if(n._dragControls){let l=n.graphData.nodes.find(c=>c.__initialFixedPos&&!c.__disposeControlsAfterDrag);l?l.__disposeControlsAfterDrag=!0:n._dragControls.dispose(),n._dragControls=void 0}if(n.enableNodeDrag&&n.enablePointerInteraction&&n.forceEngine==="d3"){let l=n._dragControls=new Ic(n.graphData.nodes.map(c=>c.__threeObj).filter(c=>c),r,a.domElement);l.addEventListener("dragstart",function(c){let u=dr(c.object);if(!u)return;o.enabled=!1,c.object.__initialPos=c.object.position.clone(),c.object.__prevPos=c.object.position.clone();let d=u.__data;!d.__initialFixedPos&&(d.__initialFixedPos={fx:d.fx,fy:d.fy,fz:d.fz}),!d.__initialPos&&(d.__initialPos={x:d.x,y:d.y,z:d.z}),["x","y","z"].forEach(p=>d[`f${p}`]=d[p]),a.domElement.classList.add("grabbable")}),l.addEventListener("drag",function(c){let u=dr(c.object);if(!u)return;if(!c.object.hasOwnProperty("__graphObjType")){let h=c.object.__initialPos,y=c.object.__prevPos,M=c.object.position;u.position.add(M.clone().sub(y)),y.copy(M),M.copy(h)}let d=u.__data,p=u.position,g={x:p.x-d.x,y:p.y-d.y,z:p.z-d.z};["x","y","z"].forEach(h=>d[`f${h}`]=d[h]=p[h]),n.forceGraph.d3AlphaTarget(.3).resetCountdown(),d.__dragged=!0,n.onNodeDrag(d,g)}),l.addEventListener("dragend",function(c){let u=dr(c.object);if(!u)return;delete c.object.__initialPos,delete c.object.__prevPos;let d=u.__data;d.__disposeControlsAfterDrag&&(l.dispose(),delete d.__disposeControlsAfterDrag);let p=d.__initialFixedPos,g=d.__initialPos,h={x:g.x-d.x,y:g.y-d.y,z:g.z-d.z};p&&(["x","y","z"].forEach(y=>{let M=`f${y}`;p[M]===void 0&&delete d[M]}),delete d.__initialFixedPos,delete d.__initialPos,d.__dragged&&(delete d.__dragged,n.onNodeDragEnd(d,h))),n.forceGraph.d3AlphaTarget(0).resetCountdown(),n.enableNavigationControls&&(o.enabled=!0,o._status&&o._onPointerCancel?.()),a.domElement.classList.remove("grabbable")})}}),Ep.REVISION<155&&(n.renderObjs.renderer().useLegacyLights=!1),n.renderObjs.hoverOrderComparator((l,c)=>{let u=dr(l);if(!u)return 1;let d=dr(c);if(!d)return-1;let p=g=>g.__graphObjType==="node";return p(d)-p(u)}).tooltipContent(l=>{let c=dr(l);return c&&Ce(n[`${c.__graphObjType}Label`])(c.__data)||""}).hoverDuringDrag(!1).onHover(l=>{let c=dr(l);if(c!==n.hoverObj){let u=n.hoverObj?n.hoverObj.__graphObjType:null,d=n.hoverObj?n.hoverObj.__data:null,p=c?c.__graphObjType:null,g=c?c.__data:null;if(u&&u!==p){let h=n[`on${u==="node"?"Node":"Link"}Hover`];h&&h(null,d)}if(p){let h=n[`on${p==="node"?"Node":"Link"}Hover`];h&&h(g,u===p?d:null)}a.domElement.classList[(c&&n[`on${p==="node"?"Node":"Link"}Click`]||!c&&n.onBackgroundClick)&&Ce(n.showPointerCursor)(g)?"add":"remove"]("clickable"),n.hoverObj=c}}).clickAfterDrag(!1).onClick((l,c)=>{let u=dr(l);if(u){let d=n[`on${u.__graphObjType==="node"?"Node":"Link"}Click`];d&&d(u.__data,c)}else n.onBackgroundClick&&n.onBackgroundClick(c)}).onRightClick((l,c)=>{let u=dr(l);if(u){let d=n[`on${u.__graphObjType==="node"?"Node":"Link"}RightClick`];d&&d(u.__data,c)}else n.onBackgroundRightClick&&n.onBackgroundRightClick(c)}),this._animationCycle()}});function dr(e){let n=e;for(;n&&!n.hasOwnProperty("__graphObjType");)n=n.parent;return n}var G=fi(Mp(),1),Vu={width:G.default.number,height:G.default.number,graphData:G.default.shape({nodes:G.default.arrayOf(G.default.object).isRequired,links:G.default.arrayOf(G.default.object).isRequired}),backgroundColor:G.default.string,nodeRelSize:G.default.number,nodeId:G.default.string,nodeLabel:G.default.oneOfType([G.default.string,G.default.func]),nodeVal:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),nodeVisibility:G.default.oneOfType([G.default.bool,G.default.string,G.default.func]),nodeColor:G.default.oneOfType([G.default.string,G.default.func]),nodeAutoColorBy:G.default.oneOfType([G.default.string,G.default.func]),onNodeHover:G.default.func,onNodeClick:G.default.func,linkSource:G.default.string,linkTarget:G.default.string,linkLabel:G.default.oneOfType([G.default.string,G.default.func]),linkVisibility:G.default.oneOfType([G.default.bool,G.default.string,G.default.func]),linkColor:G.default.oneOfType([G.default.string,G.default.func]),linkAutoColorBy:G.default.oneOfType([G.default.string,G.default.func]),linkWidth:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkCurvature:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkDirectionalArrowLength:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkDirectionalArrowColor:G.default.oneOfType([G.default.string,G.default.func]),linkDirectionalArrowRelPos:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkDirectionalParticles:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkDirectionalParticleSpeed:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkDirectionalParticleOffset:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkDirectionalParticleWidth:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkDirectionalParticleColor:G.default.oneOfType([G.default.string,G.default.func]),onLinkHover:G.default.func,onLinkClick:G.default.func,dagMode:G.default.oneOf(["td","bu","lr","rl","zin","zout","radialin","radialout"]),dagLevelDistance:G.default.number,dagNodeFilter:G.default.func,onDagError:G.default.func,d3AlphaMin:G.default.number,d3AlphaDecay:G.default.number,d3VelocityDecay:G.default.number,warmupTicks:G.default.number,cooldownTicks:G.default.number,cooldownTime:G.default.number,onEngineTick:G.default.func,onEngineStop:G.default.func,getGraphBbox:G.default.func},k1={zoomToFit:G.default.func,onNodeRightClick:G.default.func,onNodeDrag:G.default.func,onNodeDragEnd:G.default.func,onLinkRightClick:G.default.func,linkHoverPrecision:G.default.number,onBackgroundClick:G.default.func,onBackgroundRightClick:G.default.func,showPointerCursor:G.default.oneOfType([G.default.bool,G.default.func]),enablePointerInteraction:G.default.bool,enableNodeDrag:G.default.bool},Tp={showNavInfo:G.default.bool,nodeOpacity:G.default.number,nodeResolution:G.default.number,nodeThreeObject:G.default.oneOfType([G.default.object,G.default.string,G.default.func]),nodeThreeObjectExtend:G.default.oneOfType([G.default.bool,G.default.string,G.default.func]),nodePositionUpdate:G.default.func,linkOpacity:G.default.number,linkResolution:G.default.number,linkCurveRotation:G.default.oneOfType([G.default.number,G.default.string,G.default.func]),linkMaterial:G.default.oneOfType([G.default.object,G.default.string,G.default.func]),linkThreeObject:G.default.oneOfType([G.default.object,G.default.string,G.default.func]),linkThreeObjectExtend:G.default.oneOfType([G.default.bool,G.default.string,G.default.func]),linkPositionUpdate:G.default.func,linkDirectionalArrowResolution:G.default.number,linkDirectionalParticleResolution:G.default.number,linkDirectionalParticleThreeObject:G.default.oneOfType([G.default.object,G.default.string,G.default.func]),forceEngine:G.default.oneOf(["d3","ngraph"]),ngraphPhysics:G.default.object,numDimensions:G.default.oneOf([1,2,3])};Object.assign({},Vu,k1,{linkLineDash:G.default.oneOfType([G.default.arrayOf(G.default.number),G.default.string,G.default.func]),nodeCanvasObjectMode:G.default.oneOfType([G.default.string,G.default.func]),nodeCanvasObject:G.default.func,nodePointerAreaPaint:G.default.func,linkCanvasObjectMode:G.default.oneOfType([G.default.string,G.default.func]),linkCanvasObject:G.default.func,linkPointerAreaPaint:G.default.func,linkDirectionalParticleCanvasObject:G.default.func,autoPauseRedraw:G.default.bool,minZoom:G.default.number,maxZoom:G.default.number,enableZoomInteraction:G.default.oneOfType([G.default.bool,G.default.func]),enablePanInteraction:G.default.oneOfType([G.default.bool,G.default.func]),onZoom:G.default.func,onZoomEnd:G.default.func,onRenderFramePre:G.default.func,onRenderFramePost:G.default.func});var o4=Object.assign({},Vu,k1,Tp,{enableNavigationControls:G.default.bool,controlType:G.default.oneOf(["trackball","orbit","fly"]),rendererConfig:G.default.object,extraRenderers:G.default.arrayOf(G.default.shape({render:G.default.func.isRequired}))});Object.assign({},Vu,Tp,{nodeDesc:G.default.oneOfType([G.default.string,G.default.func]),linkDesc:G.default.oneOfType([G.default.string,G.default.func])});Object.assign({},Vu,Tp,{markerAttrs:G.default.object,yOffset:G.default.number,glScale:G.default.number});var ju=Ac(P1,{methodNames:["emitParticle","d3Force","d3ReheatSimulation","stopAnimation","pauseAnimation","resumeAnimation","cameraPosition","zoomToFit","getGraphBbox","screen2GraphCoords","graph2ScreenCoords","postProcessingComposer","lights","scene","camera","renderer","controls","refresh"],initPropNames:["controlType","rendererConfig","extraRenderers"]});ju.displayName="ForceGraph3D";ju.propTypes=o4;var Rt=fi(Os()),nT=fi(wp()),iT=fi(_2());var I6={passive:!1},mc={capture:!0,passive:!1};function a0(e){e.stopImmediatePropagation()}function ws(e){e.preventDefault(),e.stopImmediatePropagation()}function s0(e){var n=e.document.documentElement,i=wn(e).on("dragstart.drag",ws,mc);"onselectstart"in n?i.on("selectstart.drag",ws,mc):(n.__noselect=n.style.MozUserSelect,n.style.MozUserSelect="none")}function l0(e,n){var i=e.document.documentElement,r=wn(e).on("dragstart.drag",null);n&&(r.on("click.drag",ws,mc),setTimeout(function(){r.on("click.drag",null)},0)),"onselectstart"in i?r.on("selectstart.drag",null):(i.style.MozUserSelect=i.__noselect,delete i.__noselect)}var xd=e=>()=>e;function o0(e,{sourceEvent:n,subject:i,target:r,identifier:a,active:o,x:s,y:l,dx:c,dy:u,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},subject:{value:i,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:a,enumerable:!0,configurable:!0},active:{value:o,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:l,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:u,enumerable:!0,configurable:!0},_:{value:d}})}o0.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function z6(e){return!e.ctrlKey&&!e.button}function F6(){return this.parentNode}function B6(e,n){return n??{x:e.x,y:e.y}}function k6(){return navigator.maxTouchPoints||"ontouchstart"in this}function v2(){var e=z6,n=F6,i=B6,r=k6,a={},o=sr("start","drag","end"),s=0,l,c,u,d,p=0;function g(x){x.on("mousedown.drag",h).filter(r).on("touchstart.drag",b).on("touchmove.drag",m,I6).on("touchend.drag touchcancel.drag",_).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(x,E){if(!(d||!e.call(this,x,E))){var A=S(this,n.call(this,x,E),x,E,"mouse");A&&(wn(x.view).on("mousemove.drag",y,mc).on("mouseup.drag",M,mc),s0(x.view),a0(x),u=!1,l=x.clientX,c=x.clientY,A("start",x))}}function y(x){if(ws(x),!u){var E=x.clientX-l,A=x.clientY-c;u=E*E+A*A>p}a.mouse("drag",x)}function M(x){wn(x.view).on("mousemove.drag mouseup.drag",null),l0(x.view,u),ws(x),a.mouse("end",x)}function b(x,E){if(e.call(this,x,E)){var A=x.changedTouches,v=n.call(this,x,E),T=A.length,I,O;for(I=0;I<T;++I)(O=S(this,v,x,E,A[I].identifier,A[I]))&&(a0(x),O("start",x,A[I]))}}function m(x){var E=x.changedTouches,A=E.length,v,T;for(v=0;v<A;++v)(T=a[E[v].identifier])&&(ws(x),T("drag",x,E[v]))}function _(x){var E=x.changedTouches,A=E.length,v,T;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),v=0;v<A;++v)(T=a[E[v].identifier])&&(a0(x),T("end",x,E[v]))}function S(x,E,A,v,T,I){var O=o.copy(),U=Kn(I||A,E),B,W,w;if((w=i.call(x,new o0("beforestart",{sourceEvent:A,target:g,identifier:T,active:s,x:U[0],y:U[1],dx:0,dy:0,dispatch:O}),v))!=null)return B=w.x-U[0]||0,W=w.y-U[1]||0,function L(P,F,te){var X=U,ee;switch(P){case"start":a[T]=L,ee=s++;break;case"end":delete a[T],--s;case"drag":U=Kn(te||F,E),ee=s;break}O.call(P,x,new o0(P,{sourceEvent:F,subject:w,target:g,identifier:T,active:ee,x:U[0]+B,y:U[1]+W,dx:U[0]-X[0],dy:U[1]-X[1],dispatch:O}),v)}}return g.filter=function(x){return arguments.length?(e=typeof x=="function"?x:xd(!!x),g):e},g.container=function(x){return arguments.length?(n=typeof x=="function"?x:xd(x),g):n},g.subject=function(x){return arguments.length?(i=typeof x=="function"?x:xd(x),g):i},g.touchable=function(x){return arguments.length?(r=typeof x=="function"?x:xd(!!x),g):r},g.on=function(){var x=o.on.apply(o,arguments);return x===o?g:x},g.clickDistance=function(x){return arguments.length?(p=(x=+x)*x,g):Math.sqrt(p)},g}function y2(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var c0=3,kH=(function e(n){n=+n;function i(r){return Math.pow(r,n)}return i.exponent=e,i})(c0),GH=(function e(n){n=+n;function i(r){return 1-Math.pow(1-r,n)}return i.exponent=e,i})(c0),HH=(function e(n){n=+n;function i(r){return((r*=2)<=1?Math.pow(r,n):2-Math.pow(2-r,n))/2}return i.exponent=e,i})(c0),G6=Math.PI,VH=G6/2;function Sd(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var b2=4/11,jH=6/11,qH=8/11,XH=3/4,WH=9/11,YH=10/11,ZH=15/16,KH=21/22,QH=63/64,$H=1/b2/b2;var u0=1.70158,JH=(function e(n){n=+n;function i(r){return(r=+r)*r*(n*(r-1)+r)}return i.overshoot=e,i})(u0),eV=(function e(n){n=+n;function i(r){return--r*r*((r+1)*n+r)+1}return i.overshoot=e,i})(u0),tV=(function e(n){n=+n;function i(r){return((r*=2)<1?r*r*((n+1)*r-n):(r-=2)*r*((n+1)*r+n)+2)/2}return i.overshoot=e,i})(u0),As=2*Math.PI,f0=1,d0=.3,nV=(function e(n,i){var r=Math.asin(1/(n=Math.max(1,n)))*(i/=As);function a(o){return n*Sd(- --o)*Math.sin((r-o)/i)}return a.amplitude=function(o){return e(o,i*As)},a.period=function(o){return e(n,o)},a})(f0,d0),iV=(function e(n,i){var r=Math.asin(1/(n=Math.max(1,n)))*(i/=As);function a(o){return 1-n*Sd(o=+o)*Math.sin((o+r)/i)}return a.amplitude=function(o){return e(o,i*As)},a.period=function(o){return e(n,o)},a})(f0,d0),rV=(function e(n,i){var r=Math.asin(1/(n=Math.max(1,n)))*(i/=As);function a(o){return((o=o*2-1)<0?n*Sd(-o)*Math.sin((r-o)/i):2-n*Sd(o)*Math.sin((r+o)/i))/2}return a.amplitude=function(o){return e(o,i*As)},a.period=function(o){return e(n,o)},a})(f0,d0);var H6=sr("start","end","cancel","interrupt"),V6=[],E2=0,x2=1,h0=2,Ed=3,S2=4,p0=5,Md=6;function Td(e,n,i,r,a,o){var s=e.__transition;if(!s)e.__transition={};else if(i in s)return;j6(e,i,{name:n,index:r,group:a,on:H6,tween:V6,time:o.time,delay:o.delay,duration:o.duration,ease:o.ease,timer:null,state:E2})}function m0(e,n){var i=Gi(e,n);if(i.state>E2)throw new Error("too late; already scheduled");return i}function ir(e,n){var i=Gi(e,n);if(i.state>Ed)throw new Error("too late; already running");return i}function Gi(e,n){var i=e.__transition;if(!i||!(i=i[n]))throw new Error("transition not found");return i}function j6(e,n,i){var r=e.__transition,a;r[n]=i,i.timer=js(o,0,i.time);function o(u){i.state=x2,i.timer.restart(s,i.delay,i.time),i.delay<=u&&s(u-i.delay)}function s(u){var d,p,g,h;if(i.state!==x2)return c();for(d in r)if(h=r[d],h.name===i.name){if(h.state===Ed)return sh(s);h.state===S2?(h.state=Md,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete r[d]):+d<n&&(h.state=Md,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete r[d])}if(sh(function(){i.state===Ed&&(i.state=S2,i.timer.restart(l,i.delay,i.time),l(u))}),i.state=h0,i.on.call("start",e,e.__data__,i.index,i.group),i.state===h0){for(i.state=Ed,a=new Array(g=i.tween.length),d=0,p=-1;d<g;++d)(h=i.tween[d].value.call(e,e.__data__,i.index,i.group))&&(a[++p]=h);a.length=p+1}}function l(u){for(var d=u<i.duration?i.ease.call(null,u/i.duration):(i.timer.restart(c),i.state=p0,1),p=-1,g=a.length;++p<g;)a[p].call(e,d);i.state===p0&&(i.on.call("end",e,e.__data__,i.index,i.group),c())}function c(){i.state=Md,i.timer.stop(),delete r[n];for(var u in r)return;delete e.__transition}}function gc(e,n){var i=e.__transition,r,a,o=!0,s;if(i){n=n==null?null:n+"";for(s in i){if((r=i[s]).name!==n){o=!1;continue}a=r.state>h0&&r.state<p0,r.state=Md,r.timer.stop(),r.on.call(a?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete i[s]}o&&delete e.__transition}}function q6(e){return this.each(function(){gc(this,e)})}function X6(e,n){var i,r;return function(){var a=ir(this,e),o=a.tween;if(o!==i){r=i=o;for(var s=0,l=r.length;s<l;++s)if(r[s].name===n){r=r.slice(),r.splice(s,1);break}}a.tween=r}}function W6(e,n,i){var r,a;if(typeof i!="function")throw new Error;return function(){var o=ir(this,e),s=o.tween;if(s!==r){a=(r=s).slice();for(var l={name:n,value:i},c=0,u=a.length;c<u;++c)if(a[c].name===n){a[c]=l;break}c===u&&a.push(l)}o.tween=a}}function Y6(e,n){var i=this._id;if(e+="",arguments.length<2){for(var r=Gi(this.node(),i).tween,a=0,o=r.length,s;a<o;++a)if((s=r[a]).name===e)return s.value;return null}return this.each((n==null?X6:W6)(i,e,n))}function g0(e,n,i){var r=e._id;return e.each(function(){var a=ir(this,r);(a.value||(a.value={}))[n]=i.apply(this,arguments)}),function(a){return Gi(a,r).value[n]}}function M2(e,n){var i;return(typeof n=="number"?cr:n instanceof Ga?Bh:(i=Ga(n))?(n=i,Bh):hy)(e,n)}function Z6(e){return function(){this.removeAttribute(e)}}function K6(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Q6(e,n,i){var r,a=i+"",o;return function(){var s=this.getAttribute(e);return s===a?null:s===r?o:o=n(r=s,i)}}function $6(e,n,i){var r,a=i+"",o;return function(){var s=this.getAttributeNS(e.space,e.local);return s===a?null:s===r?o:o=n(r=s,i)}}function J6(e,n,i){var r,a,o;return function(){var s,l=i(this),c;return l==null?void this.removeAttribute(e):(s=this.getAttribute(e),c=l+"",s===c?null:s===r&&c===a?o:(a=c,o=n(r=s,l)))}}function eI(e,n,i){var r,a,o;return function(){var s,l=i(this),c;return l==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),c=l+"",s===c?null:s===r&&c===a?o:(a=c,o=n(r=s,l)))}}function tI(e,n){var i=fl(e),r=i==="transform"?_y:M2;return this.attrTween(e,typeof n=="function"?(i.local?eI:J6)(i,r,g0(this,"attr."+e,n)):n==null?(i.local?K6:Z6)(i):(i.local?$6:Q6)(i,r,n))}function nI(e,n){return function(i){this.setAttribute(e,n.call(this,i))}}function iI(e,n){return function(i){this.setAttributeNS(e.space,e.local,n.call(this,i))}}function rI(e,n){var i,r;function a(){var o=n.apply(this,arguments);return o!==r&&(i=(r=o)&&iI(e,o)),i}return a._value=n,a}function aI(e,n){var i,r;function a(){var o=n.apply(this,arguments);return o!==r&&(i=(r=o)&&nI(e,o)),i}return a._value=n,a}function oI(e,n){var i="attr."+e;if(arguments.length<2)return(i=this.tween(i))&&i._value;if(n==null)return this.tween(i,null);if(typeof n!="function")throw new Error;var r=fl(e);return this.tween(i,(r.local?rI:aI)(r,n))}function sI(e,n){return function(){m0(this,e).delay=+n.apply(this,arguments)}}function lI(e,n){return n=+n,function(){m0(this,e).delay=n}}function cI(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?sI:lI)(n,e)):Gi(this.node(),n).delay}function uI(e,n){return function(){ir(this,e).duration=+n.apply(this,arguments)}}function fI(e,n){return n=+n,function(){ir(this,e).duration=n}}function dI(e){var n=this._id;return arguments.length?this.each((typeof e=="function"?uI:fI)(n,e)):Gi(this.node(),n).duration}function hI(e,n){if(typeof n!="function")throw new Error;return function(){ir(this,e).ease=n}}function pI(e){var n=this._id;return arguments.length?this.each(hI(n,e)):Gi(this.node(),n).ease}function mI(e,n){return function(){var i=n.apply(this,arguments);if(typeof i!="function")throw new Error;ir(this,e).ease=i}}function gI(e){if(typeof e!="function")throw new Error;return this.each(mI(this._id,e))}function _I(e){typeof e!="function"&&(e=cp(e));for(var n=this._groups,i=n.length,r=new Array(i),a=0;a<i;++a)for(var o=n[a],s=o.length,l=r[a]=[],c,u=0;u<s;++u)(c=o[u])&&e.call(c,c.__data__,u,o)&&l.push(c);return new Nr(r,this._parents,this._name,this._id)}function vI(e){if(e._id!==this._id)throw new Error;for(var n=this._groups,i=e._groups,r=n.length,a=i.length,o=Math.min(r,a),s=new Array(r),l=0;l<o;++l)for(var c=n[l],u=i[l],d=c.length,p=s[l]=new Array(d),g,h=0;h<d;++h)(g=c[h]||u[h])&&(p[h]=g);for(;l<r;++l)s[l]=n[l];return new Nr(s,this._parents,this._name,this._id)}function bI(e){return(e+"").trim().split(/^|\s+/).every(function(n){var i=n.indexOf(".");return i>=0&&(n=n.slice(0,i)),!n||n==="start"})}function yI(e,n,i){var r,a,o=bI(n)?m0:ir;return function(){var s=o(this,e),l=s.on;l!==r&&(a=(r=l).copy()).on(n,i),s.on=a}}function xI(e,n){var i=this._id;return arguments.length<2?Gi(this.node(),i).on.on(e):this.each(yI(i,e,n))}function SI(e){return function(){var n=this.parentNode;for(var i in this.__transition)if(+i!==e)return;n&&n.removeChild(this)}}function EI(){return this.on("end.remove",SI(this._id))}function MI(e){var n=this._name,i=this._id;typeof e!="function"&&(e=Pu(e));for(var r=this._groups,a=r.length,o=new Array(a),s=0;s<a;++s)for(var l=r[s],c=l.length,u=o[s]=new Array(c),d,p,g=0;g<c;++g)(d=l[g])&&(p=e.call(d,d.__data__,g,l))&&("__data__"in d&&(p.__data__=d.__data__),u[g]=p,Td(u[g],n,i,g,u,Gi(d,i)));return new Nr(o,this._parents,n,i)}function TI(e){var n=this._name,i=this._id;typeof e!="function"&&(e=lp(e));for(var r=this._groups,a=r.length,o=[],s=[],l=0;l<a;++l)for(var c=r[l],u=c.length,d,p=0;p<u;++p)if(d=c[p]){for(var g=e.call(d,d.__data__,p,c),h,y=Gi(d,i),M=0,b=g.length;M<b;++M)(h=g[M])&&Td(h,n,i,M,g,y);o.push(g),s.push(d)}return new Nr(o,s,n,i)}var wI=Xa.prototype.constructor;function AI(){return new wI(this._groups,this._parents)}function CI(e,n){var i,r,a;return function(){var o=qa(this,e),s=(this.style.removeProperty(e),qa(this,e));return o===s?null:o===i&&s===r?a:a=n(i=o,r=s)}}function T2(e){return function(){this.style.removeProperty(e)}}function RI(e,n,i){var r,a=i+"",o;return function(){var s=qa(this,e);return s===a?null:s===r?o:o=n(r=s,i)}}function DI(e,n,i){var r,a,o;return function(){var s=qa(this,e),l=i(this),c=l+"";return l==null&&(c=l=(this.style.removeProperty(e),qa(this,e))),s===c?null:s===r&&c===a?o:(a=c,o=n(r=s,l))}}function OI(e,n){var i,r,a,o="style."+n,s="end."+o,l;return function(){var c=ir(this,e),u=c.on,d=c.value[o]==null?l||(l=T2(n)):void 0;(u!==i||a!==d)&&(r=(i=u).copy()).on(s,a=d),c.on=r}}function PI(e,n,i){var r=(e+="")=="transform"?gy:M2;return n==null?this.styleTween(e,CI(e,r)).on("end.style."+e,T2(e)):typeof n=="function"?this.styleTween(e,DI(e,r,g0(this,"style."+e,n))).each(OI(this._id,e)):this.styleTween(e,RI(e,r,n),i).on("end.style."+e,null)}function LI(e,n,i){return function(r){this.style.setProperty(e,n.call(this,r),i)}}function NI(e,n,i){var r,a;function o(){var s=n.apply(this,arguments);return s!==a&&(r=(a=s)&&LI(e,s,i)),r}return o._value=n,o}function UI(e,n,i){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(n==null)return this.tween(r,null);if(typeof n!="function")throw new Error;return this.tween(r,NI(e,n,i??""))}function II(e){return function(){this.textContent=e}}function zI(e){return function(){var n=e(this);this.textContent=n??""}}function FI(e){return this.tween("text",typeof e=="function"?zI(g0(this,"text",e)):II(e==null?"":e+""))}function BI(e){return function(n){this.textContent=e.call(this,n)}}function kI(e){var n,i;function r(){var a=e.apply(this,arguments);return a!==i&&(n=(i=a)&&BI(a)),n}return r._value=e,r}function GI(e){var n="text";if(arguments.length<1)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,kI(e))}function HI(){for(var e=this._name,n=this._id,i=w2(),r=this._groups,a=r.length,o=0;o<a;++o)for(var s=r[o],l=s.length,c,u=0;u<l;++u)if(c=s[u]){var d=Gi(c,n);Td(c,e,i,u,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Nr(r,this._parents,e,i)}function VI(){var e,n,i=this,r=i._id,a=i.size();return new Promise(function(o,s){var l={value:s},c={value:function(){--a===0&&o()}};i.each(function(){var u=ir(this,r),d=u.on;d!==e&&(n=(e=d).copy(),n._.cancel.push(l),n._.interrupt.push(l),n._.end.push(c)),u.on=n}),a===0&&o()})}var jI=0;function Nr(e,n,i,r){this._groups=e,this._parents=n,this._name=i,this._id=r}function qI(e){return Xa().transition(e)}function w2(){return++jI}var Lr=Xa.prototype;Nr.prototype=qI.prototype={constructor:Nr,select:MI,selectAll:TI,selectChild:Lr.selectChild,selectChildren:Lr.selectChildren,filter:_I,merge:vI,selection:AI,transition:HI,call:Lr.call,nodes:Lr.nodes,node:Lr.node,size:Lr.size,empty:Lr.empty,each:Lr.each,on:xI,attr:tI,attrTween:oI,style:PI,styleTween:UI,text:FI,textTween:GI,remove:EI,tween:Y6,delay:cI,duration:dI,ease:pI,easeVarying:gI,end:VI,[Symbol.iterator]:Lr[Symbol.iterator]};var XI={time:null,delay:0,duration:250,ease:y2};function WI(e,n){for(var i;!(i=e.__transition)||!(i=i[n]);)if(!(e=e.parentNode))throw new Error(`transition ${n} not found`);return i}function YI(e){var n,i;e instanceof Nr?(n=e._id,e=e._name):(n=w2(),(i=XI).time=Hc(),e=e==null?null:e+"");for(var r=this._groups,a=r.length,o=0;o<a;++o)for(var s=r[o],l=s.length,c,u=0;u<l;++u)(c=s[u])&&Td(c,e,n,u,s,i||WI(c,n));return new Nr(r,this._parents,e,n)}Xa.prototype.interrupt=q6;Xa.prototype.transition=YI;var wd=e=>()=>e;function ZI(e,{sourceEvent:n,target:i,transform:r,dispatch:a}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:n,enumerable:!0,configurable:!0},target:{value:i,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:a}})}function Ur(e,n,i){this.k=e,this.x=n,this.y=i}Ur.prototype={constructor:Ur,scale:function(e){return e===1?this:new Ur(this.k*e,this.x,this.y)},translate:function(e,n){return e===0&n===0?this:new Ur(this.k,this.x+this.k*e,this.y+this.k*n)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var v0=new Ur(1,0,0);Hi.prototype=Ur.prototype;function Hi(e){for(;!e.__zoom;)if(!(e=e.parentNode))return v0;return e.__zoom}function _0(e){e.stopImmediatePropagation()}function _c(e){e.preventDefault(),e.stopImmediatePropagation()}function KI(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function QI(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function A2(){return this.__zoom||v0}function $I(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function JI(){return navigator.maxTouchPoints||"ontouchstart"in this}function e9(e,n,i){var r=e.invertX(n[0][0])-i[0][0],a=e.invertX(n[1][0])-i[1][0],o=e.invertY(n[0][1])-i[0][1],s=e.invertY(n[1][1])-i[1][1];return e.translate(a>r?(r+a)/2:Math.min(0,r)||Math.max(0,a),s>o?(o+s)/2:Math.min(0,o)||Math.max(0,s))}function C2(){var e=KI,n=QI,i=e9,r=$I,a=JI,o=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],l=250,c=vy,u=sr("start","zoom","end"),d,p,g,h=500,y=150,M=0,b=10;function m(w){w.property("__zoom",A2).on("wheel.zoom",T,{passive:!1}).on("mousedown.zoom",I).on("dblclick.zoom",O).filter(a).on("touchstart.zoom",U).on("touchmove.zoom",B).on("touchend.zoom touchcancel.zoom",W).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}m.transform=function(w,L,P,F){var te=w.selection?w.selection():w;te.property("__zoom",A2),w!==te?E(w,L,P,F):te.interrupt().each(function(){A(this,arguments).event(F).start().zoom(null,typeof L=="function"?L.apply(this,arguments):L).end()})},m.scaleBy=function(w,L,P,F){m.scaleTo(w,function(){var te=this.__zoom.k,X=typeof L=="function"?L.apply(this,arguments):L;return te*X},P,F)},m.scaleTo=function(w,L,P,F){m.transform(w,function(){var te=n.apply(this,arguments),X=this.__zoom,ee=P==null?x(te):typeof P=="function"?P.apply(this,arguments):P,q=X.invert(ee),ne=typeof L=="function"?L.apply(this,arguments):L;return i(S(_(X,ne),ee,q),te,s)},P,F)},m.translateBy=function(w,L,P,F){m.transform(w,function(){return i(this.__zoom.translate(typeof L=="function"?L.apply(this,arguments):L,typeof P=="function"?P.apply(this,arguments):P),n.apply(this,arguments),s)},null,F)},m.translateTo=function(w,L,P,F,te){m.transform(w,function(){var X=n.apply(this,arguments),ee=this.__zoom,q=F==null?x(X):typeof F=="function"?F.apply(this,arguments):F;return i(v0.translate(q[0],q[1]).scale(ee.k).translate(typeof L=="function"?-L.apply(this,arguments):-L,typeof P=="function"?-P.apply(this,arguments):-P),X,s)},F,te)};function _(w,L){return L=Math.max(o[0],Math.min(o[1],L)),L===w.k?w:new Ur(L,w.x,w.y)}function S(w,L,P){var F=L[0]-P[0]*w.k,te=L[1]-P[1]*w.k;return F===w.x&&te===w.y?w:new Ur(w.k,F,te)}function x(w){return[(+w[0][0]+ +w[1][0])/2,(+w[0][1]+ +w[1][1])/2]}function E(w,L,P,F){w.on("start.zoom",function(){A(this,arguments).event(F).start()}).on("interrupt.zoom end.zoom",function(){A(this,arguments).event(F).end()}).tween("zoom",function(){var te=this,X=arguments,ee=A(te,X).event(F),q=n.apply(te,X),ne=P==null?x(q):typeof P=="function"?P.apply(te,X):P,de=Math.max(q[1][0]-q[0][0],q[1][1]-q[0][1]),Y=te.__zoom,ce=typeof L=="function"?L.apply(te,X):L,ue=c(Y.invert(ne).concat(de/Y.k),ce.invert(ne).concat(de/ce.k));return function(Me){if(Me===1)Me=ce;else{var V=ue(Me),$=de/V[2];Me=new Ur($,ne[0]-V[0]*$,ne[1]-V[1]*$)}ee.zoom(null,Me)}})}function A(w,L,P){return!P&&w.__zooming||new v(w,L)}function v(w,L){this.that=w,this.args=L,this.active=0,this.sourceEvent=null,this.extent=n.apply(w,L),this.taps=0}v.prototype={event:function(w){return w&&(this.sourceEvent=w),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(w,L){return this.mouse&&w!=="mouse"&&(this.mouse[1]=L.invert(this.mouse[0])),this.touch0&&w!=="touch"&&(this.touch0[1]=L.invert(this.touch0[0])),this.touch1&&w!=="touch"&&(this.touch1[1]=L.invert(this.touch1[0])),this.that.__zoom=L,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(w){var L=wn(this.that).datum();u.call(w,this.that,new ZI(w,{sourceEvent:this.sourceEvent,target:m,transform:this.that.__zoom,dispatch:u}),L)}};function T(w,...L){if(!e.apply(this,arguments))return;var P=A(this,L).event(w),F=this.__zoom,te=Math.max(o[0],Math.min(o[1],F.k*Math.pow(2,r.apply(this,arguments)))),X=Kn(w);if(P.wheel)(P.mouse[0][0]!==X[0]||P.mouse[0][1]!==X[1])&&(P.mouse[1]=F.invert(P.mouse[0]=X)),clearTimeout(P.wheel);else{if(F.k===te)return;P.mouse=[X,F.invert(X)],gc(this),P.start()}_c(w),P.wheel=setTimeout(ee,y),P.zoom("mouse",i(S(_(F,te),P.mouse[0],P.mouse[1]),P.extent,s));function ee(){P.wheel=null,P.end()}}function I(w,...L){if(g||!e.apply(this,arguments))return;var P=w.currentTarget,F=A(this,L,!0).event(w),te=wn(w.view).on("mousemove.zoom",ne,!0).on("mouseup.zoom",de,!0),X=Kn(w,P),ee=w.clientX,q=w.clientY;s0(w.view),_0(w),F.mouse=[X,this.__zoom.invert(X)],gc(this),F.start();function ne(Y){if(_c(Y),!F.moved){var ce=Y.clientX-ee,ue=Y.clientY-q;F.moved=ce*ce+ue*ue>M}F.event(Y).zoom("mouse",i(S(F.that.__zoom,F.mouse[0]=Kn(Y,P),F.mouse[1]),F.extent,s))}function de(Y){te.on("mousemove.zoom mouseup.zoom",null),l0(Y.view,F.moved),_c(Y),F.event(Y).end()}}function O(w,...L){if(e.apply(this,arguments)){var P=this.__zoom,F=Kn(w.changedTouches?w.changedTouches[0]:w,this),te=P.invert(F),X=P.k*(w.shiftKey?.5:2),ee=i(S(_(P,X),F,te),n.apply(this,L),s);_c(w),l>0?wn(this).transition().duration(l).call(E,ee,F,w):wn(this).call(m.transform,ee,F,w)}}function U(w,...L){if(e.apply(this,arguments)){var P=w.touches,F=P.length,te=A(this,L,w.changedTouches.length===F).event(w),X,ee,q,ne;for(_0(w),ee=0;ee<F;++ee)q=P[ee],ne=Kn(q,this),ne=[ne,this.__zoom.invert(ne),q.identifier],te.touch0?!te.touch1&&te.touch0[2]!==ne[2]&&(te.touch1=ne,te.taps=0):(te.touch0=ne,X=!0,te.taps=1+!!d);d&&(d=clearTimeout(d)),X&&(te.taps<2&&(p=ne[0],d=setTimeout(function(){d=null},h)),gc(this),te.start())}}function B(w,...L){if(this.__zooming){var P=A(this,L).event(w),F=w.changedTouches,te=F.length,X,ee,q,ne;for(_c(w),X=0;X<te;++X)ee=F[X],q=Kn(ee,this),P.touch0&&P.touch0[2]===ee.identifier?P.touch0[0]=q:P.touch1&&P.touch1[2]===ee.identifier&&(P.touch1[0]=q);if(ee=P.that.__zoom,P.touch1){var de=P.touch0[0],Y=P.touch0[1],ce=P.touch1[0],ue=P.touch1[1],Me=(Me=ce[0]-de[0])*Me+(Me=ce[1]-de[1])*Me,V=(V=ue[0]-Y[0])*V+(V=ue[1]-Y[1])*V;ee=_(ee,Math.sqrt(Me/V)),q=[(de[0]+ce[0])/2,(de[1]+ce[1])/2],ne=[(Y[0]+ue[0])/2,(Y[1]+ue[1])/2]}else if(P.touch0)q=P.touch0[0],ne=P.touch0[1];else return;P.zoom("touch",i(S(ee,q,ne),P.extent,s))}}function W(w,...L){if(this.__zooming){var P=A(this,L).event(w),F=w.changedTouches,te=F.length,X,ee;for(_0(w),g&&clearTimeout(g),g=setTimeout(function(){g=null},h),X=0;X<te;++X)ee=F[X],P.touch0&&P.touch0[2]===ee.identifier?delete P.touch0:P.touch1&&P.touch1[2]===ee.identifier&&delete P.touch1;if(P.touch1&&!P.touch0&&(P.touch0=P.touch1,delete P.touch1),P.touch0)P.touch0[1]=this.__zoom.invert(P.touch0[0]);else if(P.end(),P.taps===2&&(ee=Kn(ee,this),Math.hypot(p[0]-ee[0],p[1]-ee[1])<b)){var q=wn(this).on("dblclick.zoom");q&&q.apply(this,arguments)}}}return m.wheelDelta=function(w){return arguments.length?(r=typeof w=="function"?w:wd(+w),m):r},m.filter=function(w){return arguments.length?(e=typeof w=="function"?w:wd(!!w),m):e},m.touchable=function(w){return arguments.length?(a=typeof w=="function"?w:wd(!!w),m):a},m.extent=function(w){return arguments.length?(n=typeof w=="function"?w:wd([[+w[0][0],+w[0][1]],[+w[1][0],+w[1][1]]]),m):n},m.scaleExtent=function(w){return arguments.length?(o[0]=+w[0],o[1]=+w[1],m):[o[0],o[1]]},m.translateExtent=function(w){return arguments.length?(s[0][0]=+w[0][0],s[1][0]=+w[1][0],s[0][1]=+w[0][1],s[1][1]=+w[1][1],m):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},m.constrain=function(w){return arguments.length?(i=w,m):i},m.duration=function(w){return arguments.length?(l=+w,m):l},m.interpolate=function(w){return arguments.length?(c=w,m):c},m.on=function(){var w=u.on.apply(u,arguments);return w===u?m:w},m.clickDistance=function(w){return arguments.length?(M=(w=+w)*w,m):Math.sqrt(M)},m.tapDistance=function(w){return arguments.length?(b=+w,m):b},m}var t9="Expected a function";function n9(e,n,i){var r=!0,a=!0;if(typeof e!="function")throw new TypeError(t9);return Ia(i)&&(r="leading"in i?!!i.leading:r,a="trailing"in i?!!i.trailing:a),Yc(e,n,{leading:r,maxWait:n,trailing:a})}var b0=n9;function y0(e,n){(n==null||n>e.length)&&(n=e.length);for(var i=0,r=Array(n);i<n;i++)r[i]=e[i];return r}function i9(e){if(Array.isArray(e))return y0(e)}function P2(e,n,i){if(typeof e=="function"?e===n:e.has(n))return arguments.length<3?n:i;throw new TypeError("Private element is not present on this object")}function r9(e,n){if(n.has(e))throw new TypeError("Cannot initialize the same private elements twice on an object")}function a9(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}function Ai(e,n){return e.get(P2(e,n))}function R2(e,n,i){r9(e,n),n.set(e,i)}function D2(e,n,i){return e.set(P2(e,n),i),i}function o9(e,n){for(var i=0;i<n.length;i++){var r=n[i];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,d9(r.key),r)}}function s9(e,n,i){return n&&o9(e.prototype,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function l9(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function c9(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function u9(e){return i9(e)||l9(e)||h9(e)||c9()}function f9(e,n){if(typeof e!="object"||!e)return e;var i=e[Symbol.toPrimitive];if(i!==void 0){var r=i.call(e,n);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}function d9(e){var n=f9(e,"string");return typeof n=="symbol"?n:n+""}function h9(e,n){if(e){if(typeof e=="string")return y0(e,n);var i={}.toString.call(e).slice(8,-1);return i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set"?Array.from(e):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?y0(e,n):void 0}}var p9=123,m9=function(n){return"#".concat(Math.min(n,Math.pow(2,24)).toString(16).padStart(6,"0"))},L2=function(n,i,r){return(n<<16)+(i<<8)+r},g9=function(n){var i=Le(n).toRgb(),r=i.r,a=i.g,o=i.b;return L2(r,a,o)},O2=function(n,i){return n*p9%Math.pow(2,i)},mo=new WeakMap,Ir=new WeakMap,N2=(function(){function e(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:6;a9(this,e),R2(this,mo,void 0),R2(this,Ir,void 0),D2(Ir,this,n),this.reset()}return s9(e,[{key:"reset",value:function(){D2(mo,this,["__reserved for background__"])}},{key:"register",value:function(i){if(Ai(mo,this).length>=Math.pow(2,24-Ai(Ir,this)))return null;var r=Ai(mo,this).length,a=O2(r,Ai(Ir,this)),o=m9(r+(a<<24-Ai(Ir,this)));return Ai(mo,this).push(i),o}},{key:"lookup",value:function(i){if(!i)return null;var r=typeof i=="string"?g9(i):L2.apply(void 0,u9(i));if(!r)return null;var a=r&Math.pow(2,24-Ai(Ir,this))-1,o=r>>24-Ai(Ir,this)&Math.pow(2,Ai(Ir,this))-1;return O2(a,Ai(Ir,this))!==o||a>=Ai(mo,this).length?null:Ai(mo,this)[a]}}])})();var{abs:vc,cos:zr,sin:Cs,acos:_9,atan2:bc,sqrt:Ca,pow:Ci}=Math;function yc(e){return e<0?-Ci(-e,1/3):Ci(e,1/3)}var U2=Math.PI,Ad=2*U2,Ra=U2/2,v9=1e-6,x0=Number.MAX_SAFE_INTEGER||9007199254740991,S0=Number.MIN_SAFE_INTEGER||-9007199254740991,b9={x:0,y:0,z:0},pe={Tvalues:[-.06405689286260563,.06405689286260563,-.1911188674736163,.1911188674736163,-.3150426796961634,.3150426796961634,-.4337935076260451,.4337935076260451,-.5454214713888396,.5454214713888396,-.6480936519369755,.6480936519369755,-.7401241915785544,.7401241915785544,-.820001985973903,.820001985973903,-.8864155270044011,.8864155270044011,-.9382745520027328,.9382745520027328,-.9747285559713095,.9747285559713095,-.9951872199970213,.9951872199970213],Cvalues:[.12793819534675216,.12793819534675216,.1258374563468283,.1258374563468283,.12167047292780339,.12167047292780339,.1155056680537256,.1155056680537256,.10744427011596563,.10744427011596563,.09761865210411388,.09761865210411388,.08619016153195327,.08619016153195327,.0733464814110803,.0733464814110803,.05929858491543678,.05929858491543678,.04427743881741981,.04427743881741981,.028531388628933663,.028531388628933663,.0123412297999872,.0123412297999872],arcfn:function(e,n){let i=n(e),r=i.x*i.x+i.y*i.y;return typeof i.z<"u"&&(r+=i.z*i.z),Ca(r)},compute:function(e,n,i){if(e===0)return n[0].t=0,n[0];let r=n.length-1;if(e===1)return n[r].t=1,n[r];let a=1-e,o=n;if(r===0)return n[0].t=e,n[0];if(r===1){let l={x:a*o[0].x+e*o[1].x,y:a*o[0].y+e*o[1].y,t:e};return i&&(l.z=a*o[0].z+e*o[1].z),l}if(r<4){let l=a*a,c=e*e,u,d,p,g=0;r===2?(o=[o[0],o[1],o[2],b9],u=l,d=a*e*2,p=c):r===3&&(u=l*a,d=l*e*3,p=a*c*3,g=e*c);let h={x:u*o[0].x+d*o[1].x+p*o[2].x+g*o[3].x,y:u*o[0].y+d*o[1].y+p*o[2].y+g*o[3].y,t:e};return i&&(h.z=u*o[0].z+d*o[1].z+p*o[2].z+g*o[3].z),h}let s=JSON.parse(JSON.stringify(n));for(;s.length>1;){for(let l=0;l<s.length-1;l++)s[l]={x:s[l].x+(s[l+1].x-s[l].x)*e,y:s[l].y+(s[l+1].y-s[l].y)*e},typeof s[l].z<"u"&&(s[l].z=s[l].z+(s[l+1].z-s[l].z)*e);s.splice(s.length-1,1)}return s[0].t=e,s[0]},computeWithRatios:function(e,n,i,r){let a=1-e,o=i,s=n,l=o[0],c=o[1],u=o[2],d=o[3],p;if(l*=a,c*=e,s.length===2)return p=l+c,{x:(l*s[0].x+c*s[1].x)/p,y:(l*s[0].y+c*s[1].y)/p,z:r?(l*s[0].z+c*s[1].z)/p:!1,t:e};if(l*=a,c*=2*a,u*=e*e,s.length===3)return p=l+c+u,{x:(l*s[0].x+c*s[1].x+u*s[2].x)/p,y:(l*s[0].y+c*s[1].y+u*s[2].y)/p,z:r?(l*s[0].z+c*s[1].z+u*s[2].z)/p:!1,t:e};if(l*=a,c*=1.5*a,u*=3*a,d*=e*e*e,s.length===4)return p=l+c+u+d,{x:(l*s[0].x+c*s[1].x+u*s[2].x+d*s[3].x)/p,y:(l*s[0].y+c*s[1].y+u*s[2].y+d*s[3].y)/p,z:r?(l*s[0].z+c*s[1].z+u*s[2].z+d*s[3].z)/p:!1,t:e}},derive:function(e,n){let i=[];for(let r=e,a=r.length,o=a-1;a>1;a--,o--){let s=[];for(let l=0,c;l<o;l++)c={x:o*(r[l+1].x-r[l].x),y:o*(r[l+1].y-r[l].y)},n&&(c.z=o*(r[l+1].z-r[l].z)),s.push(c);i.push(s),r=s}return i},between:function(e,n,i){return n<=e&&e<=i||pe.approximately(e,n)||pe.approximately(e,i)},approximately:function(e,n,i){return vc(e-n)<=(i||v9)},length:function(e){let i=pe.Tvalues.length,r=0;for(let a=0,o;a<i;a++)o=.5*pe.Tvalues[a]+.5,r+=pe.Cvalues[a]*pe.arcfn(o,e);return .5*r},map:function(e,n,i,r,a){let o=i-n,s=a-r,l=e-n,c=l/o;return r+s*c},lerp:function(e,n,i){let r={x:n.x+e*(i.x-n.x),y:n.y+e*(i.y-n.y)};return n.z!==void 0&&i.z!==void 0&&(r.z=n.z+e*(i.z-n.z)),r},pointToString:function(e){let n=e.x+"/"+e.y;return typeof e.z<"u"&&(n+="/"+e.z),n},pointsToString:function(e){return"["+e.map(pe.pointToString).join(", ")+"]"},copy:function(e){return JSON.parse(JSON.stringify(e))},angle:function(e,n,i){let r=n.x-e.x,a=n.y-e.y,o=i.x-e.x,s=i.y-e.y,l=r*s-a*o,c=r*o+a*s;return bc(l,c)},round:function(e,n){let i=""+e,r=i.indexOf(".");return parseFloat(i.substring(0,r+1+n))},dist:function(e,n){let i=e.x-n.x,r=e.y-n.y;return Ca(i*i+r*r)},closest:function(e,n){let i=Ci(2,63),r,a;return e.forEach(function(o,s){a=pe.dist(n,o),a<i&&(i=a,r=s)}),{mdist:i,mpos:r}},abcratio:function(e,n){if(n!==2&&n!==3)return!1;if(typeof e>"u")e=.5;else if(e===0||e===1)return e;let i=Ci(e,n)+Ci(1-e,n),r=i-1;return vc(r/i)},projectionratio:function(e,n){if(n!==2&&n!==3)return!1;if(typeof e>"u")e=.5;else if(e===0||e===1)return e;let i=Ci(1-e,n),r=Ci(e,n)+i;return i/r},lli8:function(e,n,i,r,a,o,s,l){let c=(e*r-n*i)*(a-s)-(e-i)*(a*l-o*s),u=(e*r-n*i)*(o-l)-(n-r)*(a*l-o*s),d=(e-i)*(o-l)-(n-r)*(a-s);return d==0?!1:{x:c/d,y:u/d}},lli4:function(e,n,i,r){let a=e.x,o=e.y,s=n.x,l=n.y,c=i.x,u=i.y,d=r.x,p=r.y;return pe.lli8(a,o,s,l,c,u,d,p)},lli:function(e,n){return pe.lli4(e,e.c,n,n.c)},makeline:function(e,n){return new go(e.x,e.y,(e.x+n.x)/2,(e.y+n.y)/2,n.x,n.y)},findbbox:function(e){let n=x0,i=x0,r=S0,a=S0;return e.forEach(function(o){let s=o.bbox();n>s.x.min&&(n=s.x.min),i>s.y.min&&(i=s.y.min),r<s.x.max&&(r=s.x.max),a<s.y.max&&(a=s.y.max)}),{x:{min:n,mid:(n+r)/2,max:r,size:r-n},y:{min:i,mid:(i+a)/2,max:a,size:a-i}}},shapeintersections:function(e,n,i,r,a){if(!pe.bboxoverlap(n,r))return[];let o=[],s=[e.startcap,e.forward,e.back,e.endcap],l=[i.startcap,i.forward,i.back,i.endcap];return s.forEach(function(c){c.virtual||l.forEach(function(u){if(u.virtual)return;let d=c.intersects(u,a);d.length>0&&(d.c1=c,d.c2=u,d.s1=e,d.s2=i,o.push(d))})}),o},makeshape:function(e,n,i){let r=n.points.length,a=e.points.length,o=pe.makeline(n.points[r-1],e.points[0]),s=pe.makeline(e.points[a-1],n.points[0]),l={startcap:o,forward:e,back:n,endcap:s,bbox:pe.findbbox([o,e,n,s])};return l.intersections=function(c){return pe.shapeintersections(l,l.bbox,c,c.bbox,i)},l},getminmax:function(e,n,i){if(!i)return{min:0,max:0};let r=x0,a=S0,o,s;i.indexOf(0)===-1&&(i=[0].concat(i)),i.indexOf(1)===-1&&i.push(1);for(let l=0,c=i.length;l<c;l++)o=i[l],s=e.get(o),s[n]<r&&(r=s[n]),s[n]>a&&(a=s[n]);return{min:r,mid:(r+a)/2,max:a,size:a-r}},align:function(e,n){let i=n.p1.x,r=n.p1.y,a=-bc(n.p2.y-r,n.p2.x-i),o=function(s){return{x:(s.x-i)*zr(a)-(s.y-r)*Cs(a),y:(s.x-i)*Cs(a)+(s.y-r)*zr(a)}};return e.map(o)},roots:function(e,n){n=n||{p1:{x:0,y:0},p2:{x:1,y:0}};let i=e.length-1,r=pe.align(e,n),a=function(v){return 0<=v&&v<=1};if(i===2){let v=r[0].y,T=r[1].y,I=r[2].y,O=v-2*T+I;if(O!==0){let U=-Ca(T*T-v*I),B=-v+T,W=-(U+B)/O,w=-(-U+B)/O;return[W,w].filter(a)}else if(T!==I&&O===0)return[(2*T-I)/(2*T-2*I)].filter(a);return[]}let o=r[0].y,s=r[1].y,l=r[2].y,c=r[3].y,u=-o+3*s-3*l+c,d=3*o-6*s+3*l,p=-3*o+3*s,g=o;if(pe.approximately(u,0)){if(pe.approximately(d,0))return pe.approximately(p,0)?[]:[-g/p].filter(a);let v=Ca(p*p-4*d*g),T=2*d;return[(v-p)/T,(-p-v)/T].filter(a)}d/=u,p/=u,g/=u;let h=(3*p-d*d)/3,y=h/3,M=(2*d*d*d-9*d*p+27*g)/27,b=M/2,m=b*b+y*y*y,_,S,x,E,A;if(m<0){let v=-h/3,T=v*v*v,I=Ca(T),O=-M/(2*I),U=O<-1?-1:O>1?1:O,B=_9(U),W=yc(I),w=2*W;return x=w*zr(B/3)-d/3,E=w*zr((B+Ad)/3)-d/3,A=w*zr((B+2*Ad)/3)-d/3,[x,E,A].filter(a)}else{if(m===0)return _=b<0?yc(-b):-yc(b),x=2*_-d/3,E=-_-d/3,[x,E].filter(a);{let v=Ca(m);return _=yc(-b+v),S=yc(b+v),[_-S-d/3].filter(a)}}},droots:function(e){if(e.length===3){let n=e[0],i=e[1],r=e[2],a=n-2*i+r;if(a!==0){let o=-Ca(i*i-n*r),s=-n+i,l=-(o+s)/a,c=-(-o+s)/a;return[l,c]}else if(i!==r&&a===0)return[(2*i-r)/(2*(i-r))];return[]}if(e.length===2){let n=e[0],i=e[1];return n!==i?[n/(n-i)]:[]}return[]},curvature:function(e,n,i,r,a){let o,s,l,c,u=0,d=0,p=pe.compute(e,n),g=pe.compute(e,i),h=p.x*p.x+p.y*p.y;if(r?(o=Ca(Ci(p.y*g.z-g.y*p.z,2)+Ci(p.z*g.x-g.z*p.x,2)+Ci(p.x*g.y-g.x*p.y,2)),s=Ci(h+p.z*p.z,3/2)):(o=p.x*g.y-p.y*g.x,s=Ci(h,3/2)),o===0||s===0)return{k:0,r:0};if(u=o/s,d=s/o,!a){let y=pe.curvature(e-.001,n,i,r,!0).k,M=pe.curvature(e+.001,n,i,r,!0).k;c=(M-u+(u-y))/2,l=(vc(M-u)+vc(u-y))/2}return{k:u,r:d,dk:c,adk:l}},inflections:function(e){if(e.length<4)return[];let n=pe.align(e,{p1:e[0],p2:e.slice(-1)[0]}),i=n[2].x*n[1].y,r=n[3].x*n[1].y,a=n[1].x*n[2].y,o=n[3].x*n[2].y,s=18*(-3*i+2*r+3*a-o),l=18*(3*i-r-3*a),c=18*(a-i);if(pe.approximately(s,0)){if(!pe.approximately(l,0)){let g=-c/l;if(0<=g&&g<=1)return[g]}return[]}let u=2*s;if(pe.approximately(u,0))return[];let d=l*l-4*s*c;if(d<0)return[];let p=Math.sqrt(d);return[(p-l)/u,-(l+p)/u].filter(function(g){return 0<=g&&g<=1})},bboxoverlap:function(e,n){let i=["x","y"],r=i.length;for(let a=0,o,s,l,c;a<r;a++)if(o=i[a],s=e[o].mid,l=n[o].mid,c=(e[o].size+n[o].size)/2,vc(s-l)>=c)return!1;return!0},expandbox:function(e,n){n.x.min<e.x.min&&(e.x.min=n.x.min),n.y.min<e.y.min&&(e.y.min=n.y.min),n.z&&n.z.min<e.z.min&&(e.z.min=n.z.min),n.x.max>e.x.max&&(e.x.max=n.x.max),n.y.max>e.y.max&&(e.y.max=n.y.max),n.z&&n.z.max>e.z.max&&(e.z.max=n.z.max),e.x.mid=(e.x.min+e.x.max)/2,e.y.mid=(e.y.min+e.y.max)/2,e.z&&(e.z.mid=(e.z.min+e.z.max)/2),e.x.size=e.x.max-e.x.min,e.y.size=e.y.max-e.y.min,e.z&&(e.z.size=e.z.max-e.z.min)},pairiteration:function(e,n,i){let r=e.bbox(),a=n.bbox(),o=1e5,s=i||.5;if(r.x.size+r.y.size<s&&a.x.size+a.y.size<s)return[(o*(e._t1+e._t2)/2|0)/o+"/"+(o*(n._t1+n._t2)/2|0)/o];let l=e.split(.5),c=n.split(.5),u=[{left:l.left,right:c.left},{left:l.left,right:c.right},{left:l.right,right:c.right},{left:l.right,right:c.left}];u=u.filter(function(p){return pe.bboxoverlap(p.left.bbox(),p.right.bbox())});let d=[];return u.length===0||(u.forEach(function(p){d=d.concat(pe.pairiteration(p.left,p.right,s))}),d=d.filter(function(p,g){return d.indexOf(p)===g})),d},getccenter:function(e,n,i){let r=n.x-e.x,a=n.y-e.y,o=i.x-n.x,s=i.y-n.y,l=r*zr(Ra)-a*Cs(Ra),c=r*Cs(Ra)+a*zr(Ra),u=o*zr(Ra)-s*Cs(Ra),d=o*Cs(Ra)+s*zr(Ra),p=(e.x+n.x)/2,g=(e.y+n.y)/2,h=(n.x+i.x)/2,y=(n.y+i.y)/2,M=p+l,b=g+c,m=h+u,_=y+d,S=pe.lli8(p,g,M,b,h,y,m,_),x=pe.dist(S,e),E=bc(e.y-S.y,e.x-S.x),A=bc(n.y-S.y,n.x-S.x),v=bc(i.y-S.y,i.x-S.x),T;return E<v?((E>A||A>v)&&(E+=Ad),E>v&&(T=v,v=E,E=T)):v<A&&A<E?(T=v,v=E,E=T):v+=Ad,S.s=E,S.e=v,S.r=x,S},numberSort:function(e,n){return e-n}};var Rs=class e{constructor(n){this.curves=[],this._3d=!1,n&&(this.curves=n,this._3d=this.curves[0]._3d)}valueOf(){return this.toString()}toString(){return"["+this.curves.map(function(n){return pe.pointsToString(n.points)}).join(", ")+"]"}addCurve(n){this.curves.push(n),this._3d=this._3d||n._3d}length(){return this.curves.map(function(n){return n.length()}).reduce(function(n,i){return n+i})}curve(n){return this.curves[n]}bbox(){let n=this.curves;for(var i=n[0].bbox(),r=1;r<n.length;r++)pe.expandbox(i,n[r].bbox());return i}offset(n){let i=[];return this.curves.forEach(function(r){i.push(...r.offset(n))}),new e(i)}};var{abs:xc,min:I2,max:z2,cos:y9,sin:x9,acos:S9,sqrt:Sc}=Math,E9=Math.PI;var go=class e{constructor(n){let i=n&&n.forEach?n:Array.from(arguments).slice(),r=!1;if(typeof i[0]=="object"){r=i.length;let h=[];i.forEach(function(y){["x","y","z"].forEach(function(M){typeof y[M]<"u"&&h.push(y[M])})}),i=h}let a=!1,o=i.length;if(r){if(r>4){if(arguments.length!==1)throw new Error("Only new Bezier(point[]) is accepted for 4th and higher order curves");a=!0}}else if(o!==6&&o!==8&&o!==9&&o!==12&&arguments.length!==1)throw new Error("Only new Bezier(point[]) is accepted for 4th and higher order curves");let s=this._3d=!a&&(o===9||o===12)||n&&n[0]&&typeof n[0].z<"u",l=this.points=[];for(let h=0,y=s?3:2;h<o;h+=y){var c={x:i[h],y:i[h+1]};s&&(c.z=i[h+2]),l.push(c)}let u=this.order=l.length-1,d=this.dims=["x","y"];s&&d.push("z"),this.dimlen=d.length;let p=pe.align(l,{p1:l[0],p2:l[u]}),g=pe.dist(l[0],l[u]);this._linear=p.reduce((h,y)=>h+xc(y.y),0)<g/50,this._lut=[],this._t1=0,this._t2=1,this.update()}static quadraticFromPoints(n,i,r,a){if(typeof a>"u"&&(a=.5),a===0)return new e(i,i,r);if(a===1)return new e(n,i,i);let o=e.getABC(2,n,i,r,a);return new e(n,o.A,r)}static cubicFromPoints(n,i,r,a,o){typeof a>"u"&&(a=.5);let s=e.getABC(3,n,i,r,a);typeof o>"u"&&(o=pe.dist(i,s.C));let l=o*(1-a)/a,c=pe.dist(n,r),u=(r.x-n.x)/c,d=(r.y-n.y)/c,p=o*u,g=o*d,h=l*u,y=l*d,M={x:i.x-p,y:i.y-g},b={x:i.x+h,y:i.y+y},m=s.A,_={x:m.x+(M.x-m.x)/(1-a),y:m.y+(M.y-m.y)/(1-a)},S={x:m.x+(b.x-m.x)/a,y:m.y+(b.y-m.y)/a},x={x:n.x+(_.x-n.x)/a,y:n.y+(_.y-n.y)/a},E={x:r.x+(S.x-r.x)/(1-a),y:r.y+(S.y-r.y)/(1-a)};return new e(n,x,E,r)}static getUtils(){return pe}getUtils(){return e.getUtils()}static get PolyBezier(){return Rs}valueOf(){return this.toString()}toString(){return pe.pointsToString(this.points)}toSVG(){if(this._3d)return!1;let n=this.points,i=n[0].x,r=n[0].y,a=["M",i,r,this.order===2?"Q":"C"];for(let o=1,s=n.length;o<s;o++)a.push(n[o].x),a.push(n[o].y);return a.join(" ")}setRatios(n){if(n.length!==this.points.length)throw new Error("incorrect number of ratio values");this.ratios=n,this._lut=[]}verify(){let n=this.coordDigest();n!==this._print&&(this._print=n,this.update())}coordDigest(){return this.points.map(function(n,i){return""+i+n.x+n.y+(n.z?n.z:0)}).join("")}update(){this._lut=[],this.dpoints=pe.derive(this.points,this._3d),this.computedirection()}computedirection(){let n=this.points,i=pe.angle(n[0],n[this.order],n[1]);this.clockwise=i>0}length(){return pe.length(this.derivative.bind(this))}static getABC(n=2,i,r,a,o=.5){let s=pe.projectionratio(o,n),l=1-s,c={x:s*i.x+l*a.x,y:s*i.y+l*a.y},u=pe.abcratio(o,n);return{A:{x:r.x+(r.x-c.x)/u,y:r.y+(r.y-c.y)/u},B:r,C:c,S:i,E:a}}getABC(n,i){i=i||this.get(n);let r=this.points[0],a=this.points[this.order];return e.getABC(this.order,r,i,a,n)}getLUT(n){if(this.verify(),n=n||100,this._lut.length===n+1)return this._lut;this._lut=[],n++,this._lut=[];for(let i=0,r,a;i<n;i++)a=i/(n-1),r=this.compute(a),r.t=a,this._lut.push(r);return this._lut}on(n,i){i=i||5;let r=this.getLUT(),a=[];for(let o=0,s,l=0;o<r.length;o++)s=r[o],pe.dist(s,n)<i&&(a.push(s),l+=o/r.length);return a.length?t/=a.length:!1}project(n){let i=this.getLUT(),r=i.length-1,a=pe.closest(i,n),o=a.mpos,s=(o-1)/r,l=(o+1)/r,c=.1/r,u=a.mdist,d=s,p=d,g;u+=1;for(let h;d<l+c;d+=c)g=this.compute(d),h=pe.dist(n,g),h<u&&(u=h,p=d);return p=p<0?0:p>1?1:p,g=this.compute(p),g.t=p,g.d=u,g}get(n){return this.compute(n)}point(n){return this.points[n]}compute(n){return this.ratios?pe.computeWithRatios(n,this.points,this.ratios,this._3d):pe.compute(n,this.points,this._3d,this.ratios)}raise(){let n=this.points,i=[n[0]],r=n.length;for(let a=1,o,s;a<r;a++)o=n[a],s=n[a-1],i[a]={x:(r-a)/r*o.x+a/r*s.x,y:(r-a)/r*o.y+a/r*s.y};return i[r]=n[r-1],new e(i)}derivative(n){return pe.compute(n,this.dpoints[0],this._3d)}dderivative(n){return pe.compute(n,this.dpoints[1],this._3d)}align(){let n=this.points;return new e(pe.align(n,{p1:n[0],p2:n[n.length-1]}))}curvature(n){return pe.curvature(n,this.dpoints[0],this.dpoints[1],this._3d)}inflections(){return pe.inflections(this.points)}normal(n){return this._3d?this.__normal3(n):this.__normal2(n)}__normal2(n){let i=this.derivative(n),r=Sc(i.x*i.x+i.y*i.y);return{t:n,x:-i.y/r,y:i.x/r}}__normal3(n){let i=this.derivative(n),r=this.derivative(n+.01),a=Sc(i.x*i.x+i.y*i.y+i.z*i.z),o=Sc(r.x*r.x+r.y*r.y+r.z*r.z);i.x/=a,i.y/=a,i.z/=a,r.x/=o,r.y/=o,r.z/=o;let s={x:r.y*i.z-r.z*i.y,y:r.z*i.x-r.x*i.z,z:r.x*i.y-r.y*i.x},l=Sc(s.x*s.x+s.y*s.y+s.z*s.z);s.x/=l,s.y/=l,s.z/=l;let c=[s.x*s.x,s.x*s.y-s.z,s.x*s.z+s.y,s.x*s.y+s.z,s.y*s.y,s.y*s.z-s.x,s.x*s.z-s.y,s.y*s.z+s.x,s.z*s.z];return{t:n,x:c[0]*i.x+c[1]*i.y+c[2]*i.z,y:c[3]*i.x+c[4]*i.y+c[5]*i.z,z:c[6]*i.x+c[7]*i.y+c[8]*i.z}}hull(n){let i=this.points,r=[],a=[],o=0;for(a[o++]=i[0],a[o++]=i[1],a[o++]=i[2],this.order===3&&(a[o++]=i[3]);i.length>1;){r=[];for(let s=0,l,c=i.length-1;s<c;s++)l=pe.lerp(n,i[s],i[s+1]),a[o++]=l,r.push(l);i=r}return a}split(n,i){if(n===0&&i)return this.split(i).left;if(i===1)return this.split(n).right;let r=this.hull(n),a={left:this.order===2?new e([r[0],r[3],r[5]]):new e([r[0],r[4],r[7],r[9]]),right:this.order===2?new e([r[5],r[4],r[2]]):new e([r[9],r[8],r[6],r[3]]),span:r};return a.left._t1=pe.map(0,0,1,this._t1,this._t2),a.left._t2=pe.map(n,0,1,this._t1,this._t2),a.right._t1=pe.map(n,0,1,this._t1,this._t2),a.right._t2=pe.map(1,0,1,this._t1,this._t2),i?(i=pe.map(i,n,1,0,1),a.right.split(i).left):a}extrema(){let n={},i=[];return this.dims.forEach(function(r){let a=function(s){return s[r]},o=this.dpoints[0].map(a);n[r]=pe.droots(o),this.order===3&&(o=this.dpoints[1].map(a),n[r]=n[r].concat(pe.droots(o))),n[r]=n[r].filter(function(s){return s>=0&&s<=1}),i=i.concat(n[r].sort(pe.numberSort))}.bind(this)),n.values=i.sort(pe.numberSort).filter(function(r,a){return i.indexOf(r)===a}),n}bbox(){let n=this.extrema(),i={};return this.dims.forEach(function(r){i[r]=pe.getminmax(this,r,n[r])}.bind(this)),i}overlaps(n){let i=this.bbox(),r=n.bbox();return pe.bboxoverlap(i,r)}offset(n,i){if(typeof i<"u"){let r=this.get(n),a=this.normal(n),o={c:r,n:a,x:r.x+a.x*i,y:r.y+a.y*i};return this._3d&&(o.z=r.z+a.z*i),o}if(this._linear){let r=this.normal(0),a=this.points.map(function(o){let s={x:o.x+n*r.x,y:o.y+n*r.y};return o.z&&r.z&&(s.z=o.z+n*r.z),s});return[new e(a)]}return this.reduce().map(function(r){return r._linear?r.offset(n)[0]:r.scale(n)})}simple(){if(this.order===3){let a=pe.angle(this.points[0],this.points[3],this.points[1]),o=pe.angle(this.points[0],this.points[3],this.points[2]);if(a>0&&o<0||a<0&&o>0)return!1}let n=this.normal(0),i=this.normal(1),r=n.x*i.x+n.y*i.y;return this._3d&&(r+=n.z*i.z),xc(S9(r))<E9/3}reduce(){let n,i=0,r=0,a=.01,o,s=[],l=[],c=this.extrema().values;for(c.indexOf(0)===-1&&(c=[0].concat(c)),c.indexOf(1)===-1&&c.push(1),i=c[0],n=1;n<c.length;n++)r=c[n],o=this.split(i,r),o._t1=i,o._t2=r,s.push(o),i=r;return s.forEach(function(u){for(i=0,r=0;r<=1;)for(r=i+a;r<=1+a;r+=a)if(o=u.split(i,r),!o.simple()){if(r-=a,xc(i-r)<a)return[];o=u.split(i,r),o._t1=pe.map(i,0,1,u._t1,u._t2),o._t2=pe.map(r,0,1,u._t1,u._t2),l.push(o),i=r;break}i<1&&(o=u.split(i,1),o._t1=pe.map(i,0,1,u._t1,u._t2),o._t2=u._t2,l.push(o))}),l}translate(n,i,r){r=typeof r=="number"?r:i;let a=this.order,o=this.points.map((s,l)=>(1-l/a)*i+l/a*r);return new e(this.points.map((s,l)=>({x:s.x+n.x*o[l],y:s.y+n.y*o[l]})))}scale(n){let i=this.order,r=!1;if(typeof n=="function"&&(r=n),r&&i===2)return this.raise().scale(r);let a=this.clockwise,o=this.points;if(this._linear)return this.translate(this.normal(0),r?r(0):n,r?r(1):n);let s=r?r(0):n,l=r?r(1):n,c=[this.offset(0,10),this.offset(1,10)],u=[],d=pe.lli4(c[0],c[0].c,c[1],c[1].c);if(!d)throw new Error("cannot scale this curve. Try reducing it first.");return[0,1].forEach(function(p){let g=u[p*i]=pe.copy(o[p*i]);g.x+=(p?l:s)*c[p].n.x,g.y+=(p?l:s)*c[p].n.y}),r?([0,1].forEach(function(p){if(!(i===2&&p)){var g=o[p+1],h={x:g.x-d.x,y:g.y-d.y},y=r?r((p+1)/i):n;r&&!a&&(y=-y);var M=Sc(h.x*h.x+h.y*h.y);h.x/=M,h.y/=M,u[p+1]={x:g.x+y*h.x,y:g.y+y*h.y}}}),new e(u)):([0,1].forEach(p=>{if(i===2&&p)return;let g=u[p*i],h=this.derivative(p),y={x:g.x+h.x,y:g.y+h.y};u[p+1]=pe.lli4(g,y,d,o[p+1])}),new e(u))}outline(n,i,r,a){if(i=i===void 0?n:i,this._linear){let E=this.normal(0),A=this.points[0],v=this.points[this.points.length-1],T,I,O;r===void 0&&(r=n,a=i),T={x:A.x+E.x*n,y:A.y+E.y*n},O={x:v.x+E.x*r,y:v.y+E.y*r},I={x:(T.x+O.x)/2,y:(T.y+O.y)/2};let U=[T,I,O];T={x:A.x-E.x*i,y:A.y-E.y*i},O={x:v.x-E.x*a,y:v.y-E.y*a},I={x:(T.x+O.x)/2,y:(T.y+O.y)/2};let B=[O,I,T],W=pe.makeline(B[2],U[0]),w=pe.makeline(U[2],B[0]),L=[W,new e(U),w,new e(B)];return new Rs(L)}let o=this.reduce(),s=o.length,l=[],c=[],u,d=0,p=this.length(),g=typeof r<"u"&&typeof a<"u";function h(E,A,v,T,I){return function(O){let U=T/v,B=(T+I)/v,W=A-E;return pe.map(O,0,1,E+U*W,E+B*W)}}o.forEach(function(E){let A=E.length();g?(l.push(E.scale(h(n,r,p,d,A))),c.push(E.scale(h(-i,-a,p,d,A)))):(l.push(E.scale(n)),c.push(E.scale(-i))),d+=A}),c=c.map(function(E){return u=E.points,u[3]?E.points=[u[3],u[2],u[1],u[0]]:E.points=[u[2],u[1],u[0]],E}).reverse();let y=l[0].points[0],M=l[s-1].points[l[s-1].points.length-1],b=c[s-1].points[c[s-1].points.length-1],m=c[0].points[0],_=pe.makeline(b,y),S=pe.makeline(M,m),x=[_].concat(l).concat([S]).concat(c);return new Rs(x)}outlineshapes(n,i,r){i=i||n;let a=this.outline(n,i).curves,o=[];for(let s=1,l=a.length;s<l/2;s++){let c=pe.makeshape(a[s],a[l-s],r);c.startcap.virtual=s>1,c.endcap.virtual=s<l/2-1,o.push(c)}return o}intersects(n,i){return n?n.p1&&n.p2?this.lineIntersects(n):(n instanceof e&&(n=n.reduce()),this.curveintersects(this.reduce(),n,i)):this.selfintersects(i)}lineIntersects(n){let i=I2(n.p1.x,n.p2.x),r=I2(n.p1.y,n.p2.y),a=z2(n.p1.x,n.p2.x),o=z2(n.p1.y,n.p2.y);return pe.roots(this.points,n).filter(s=>{var l=this.get(s);return pe.between(l.x,i,a)&&pe.between(l.y,r,o)})}selfintersects(n){let i=this.reduce(),r=i.length-2,a=[];for(let o=0,s,l,c;o<r;o++)l=i.slice(o,o+1),c=i.slice(o+2),s=this.curveintersects(l,c,n),a.push(...s);return a}curveintersects(n,i,r){let a=[];n.forEach(function(s){i.forEach(function(l){s.overlaps(l)&&a.push({left:s,right:l})})});let o=[];return a.forEach(function(s){let l=pe.pairiteration(s.left,s.right,r);l.length>0&&(o=o.concat(l))}),o}arcs(n){return n=n||.5,this._iterate(n,[])}_error(n,i,r,a){let o=(a-r)/4,s=this.get(r+o),l=this.get(a-o),c=pe.dist(n,i),u=pe.dist(n,s),d=pe.dist(n,l);return xc(u-c)+xc(d-c)}_iterate(n,i){let r=0,a=1,o;do{o=0,a=1;let s=this.get(r),l,c,u,d,p=!1,g=!1,h,y=a,M=1,b=0;do if(g=p,d=u,y=(r+a)/2,b++,l=this.get(y),c=this.get(a),u=pe.getccenter(s,l,c),u.interval={start:r,end:a},p=this._error(u,s,r,a)<=n,h=g&&!p,h||(M=a),p){if(a>=1){if(u.interval.end=M=1,d=u,a>1){let _={x:u.x+u.r*y9(u.e),y:u.y+u.r*x9(u.e)};u.e+=pe.angle({x:u.x,y:u.y},_,this.get(1))}break}a=a+(a-r)/2}else a=y;while(!h&&o++<100);if(o>=100)break;d=d||u,i.push(d),r=M}while(a<1);return i}};function E0(e,n){(n==null||n>e.length)&&(n=e.length);for(var i=0,r=Array(n);i<n;i++)r[i]=e[i];return r}function M9(e){if(Array.isArray(e))return e}function T9(e){if(Array.isArray(e))return E0(e)}function w9(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function A9(e,n){var i=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(i!=null){var r,a,o,s,l=[],c=!0,u=!1;try{if(o=(i=i.call(e)).next,n!==0)for(;!(c=(r=o.call(i)).done)&&(l.push(r.value),l.length!==n);c=!0);}catch(d){u=!0,a=d}finally{try{if(!c&&i.return!=null&&(s=i.return(),Object(s)!==s))return}finally{if(u)throw a}}return l}}function C9(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function R9(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function D9(e,n){if(e==null)return{};var i,r,a=O9(e,n);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(r=0;r<o.length;r++)i=o[r],n.includes(i)||{}.propertyIsEnumerable.call(e,i)&&(a[i]=e[i])}return a}function O9(e,n){if(e==null)return{};var i={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(n.includes(r))continue;i[r]=e[r]}return i}function P9(e,n){return M9(e)||A9(e,n)||F2(e,n)||C9()}function L9(e){return T9(e)||w9(e)||F2(e)||R9()}function N9(e,n){if(typeof e!="object"||!e)return e;var i=e[Symbol.toPrimitive];if(i!==void 0){var r=i.call(e,n);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}function U9(e){var n=N9(e,"string");return typeof n=="symbol"?n:n+""}function F2(e,n){if(e){if(typeof e=="string")return E0(e,n);var i={}.toString.call(e).slice(8,-1);return i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set"?Array.from(e):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?E0(e,n):void 0}}var B2=(function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,a=(n instanceof Array?n.length?n:[void 0]:[n]).map(function(l){return{keyAccessor:l,isProp:!(l instanceof Function)}}),o=e.reduce(function(l,c){var u=l,d=c;return a.forEach(function(p,g){var h=p.keyAccessor,y=p.isProp,M;if(y){var b=d,m=b[h],_=D9(b,[h].map(U9));M=m,d=_}else M=h(d,g);g+1<a.length?(u.hasOwnProperty(M)||(u[M]={}),u=u[M]):i?(u.hasOwnProperty(M)||(u[M]=[]),u[M].push(d)):u[M]=d}),l},{});i instanceof Function&&(function l(c){var u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1;u===a.length?Object.keys(c).forEach(function(d){return c[d]=i(c[d])}):Object.values(c).forEach(function(d){return l(d,u+1)})})(o);var s=o;return r&&(s=[],(function l(c){var u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[];u.length===a.length?s.push({keys:u,vals:c}):Object.entries(c).forEach(function(d){var p=P9(d,2),g=p[0],h=p[1];return l(h,[].concat(L9(u),[g]))})})(o),n instanceof Array&&n.length===0&&s.length===1&&(s[0].keys=[])),s});function I9(e,n){n===void 0&&(n={});var i=n.insertAt;if(!(typeof document>"u")){var r=document.head||document.getElementsByTagName("head")[0],a=document.createElement("style");a.type="text/css",i==="top"&&r.firstChild?r.insertBefore(a,r.firstChild):r.appendChild(a),a.styleSheet?a.styleSheet.cssText=e:a.appendChild(document.createTextNode(e))}}var z9=`.force-graph-container canvas {
  display: block;
  user-select: none;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}

.force-graph-container .clickable {
  cursor: pointer;
}

.force-graph-container .grabbable {
  cursor: move;
  cursor: grab;
  cursor: -moz-grab;
  cursor: -webkit-grab;
}

.force-graph-container .grabbable:active {
  cursor: grabbing;
  cursor: -moz-grabbing;
  cursor: -webkit-grabbing;
}
`;I9(z9);var F9=rl(au);function k2(e,n,i){!n||typeof i!="string"||e.filter(r=>!r[i]).forEach(r=>{r[i]=F9(n(r))})}function B9({nodes:e,links:n},i,{nodeFilter:r=()=>!0,onLoopError:a=o=>{throw`Invalid DAG structure! Found cycle in node path: ${o.join(" -> ")}.`}}={}){let o={};e.forEach(u=>o[i(u)]={data:u,out:[],depth:-1,skip:!r(u)}),n.forEach(({source:u,target:d})=>{let p=M(u),g=M(d);if(!o.hasOwnProperty(p))throw`Missing source node with id: ${p}`;if(!o.hasOwnProperty(g))throw`Missing target node with id: ${g}`;let h=o[p],y=o[g];h.out.push(y);function M(b){return typeof b=="object"?i(b):b}});let s=[];return c(Object.values(o)),Object.assign({},...Object.entries(o).filter(([,u])=>!u.skip).map(([u,d])=>({[u]:d.depth})));function c(u,d=[],p=0){for(let g=0,h=u.length;g<h;g++){let y=u[g];if(d.indexOf(y)!==-1){let M=[...d.slice(d.indexOf(y)),y].map(b=>i(b.data));s.some(b=>b.length===M.length&&b.every((m,_)=>m===M[_]))||(s.push(M),a(M));continue}p>y.depth&&(y.depth=p,c(y.out,[...d,y],p+(y.skip?0:1)))}}}var k9=2,xn=(e,n)=>n.onNeedsRedraw&&n.onNeedsRedraw(),G2=(e,n)=>{if(!n.isShadow){let i=Ce(n.linkDirectionalParticles);n.graphData.links.forEach(r=>{let a=Math.round(Math.abs(i(r)));a?r.__photons=[...Array(a)].map(()=>({})):delete r.__photons})}},Cd=Oi({props:{graphData:{default:{nodes:[],links:[]},onChange(e,n){n.engineRunning=!1,G2(e,n)}},dagMode:{onChange(e,n){!e&&(n.graphData.nodes||[]).forEach(i=>i.fx=i.fy=void 0)}},dagLevelDistance:{},dagNodeFilter:{default:e=>!0},onDagError:{triggerUpdate:!1},nodeRelSize:{default:4,triggerUpdate:!1,onChange:xn},nodeId:{default:"id"},nodeVal:{default:"val",triggerUpdate:!1,onChange:xn},nodeColor:{default:"color",triggerUpdate:!1,onChange:xn},nodeAutoColorBy:{},nodeCanvasObject:{triggerUpdate:!1,onChange:xn},nodeCanvasObjectMode:{default:()=>"replace",triggerUpdate:!1,onChange:xn},nodeVisibility:{default:!0,triggerUpdate:!1,onChange:xn},linkSource:{default:"source"},linkTarget:{default:"target"},linkVisibility:{default:!0,triggerUpdate:!1,onChange:xn},linkColor:{default:"color",triggerUpdate:!1,onChange:xn},linkAutoColorBy:{},linkLineDash:{triggerUpdate:!1,onChange:xn},linkWidth:{default:1,triggerUpdate:!1,onChange:xn},linkCurvature:{default:0,triggerUpdate:!1,onChange:xn},linkSelfCurveRotation:{default:0,triggerUpdate:!1,onChange:xn},linkCanvasObject:{triggerUpdate:!1,onChange:xn},linkCanvasObjectMode:{default:()=>"replace",triggerUpdate:!1,onChange:xn},linkDirectionalArrowLength:{default:0,triggerUpdate:!1,onChange:xn},linkDirectionalArrowColor:{triggerUpdate:!1,onChange:xn},linkDirectionalArrowRelPos:{default:.5,triggerUpdate:!1,onChange:xn},linkDirectionalParticles:{default:0,triggerUpdate:!1,onChange:G2},linkDirectionalParticleSpeed:{default:.01,triggerUpdate:!1},linkDirectionalParticleOffset:{default:0,triggerUpdate:!1},linkDirectionalParticleWidth:{default:4,triggerUpdate:!1},linkDirectionalParticleColor:{triggerUpdate:!1},linkDirectionalParticleCanvasObject:{triggerUpdate:!1},globalScale:{default:1,triggerUpdate:!1},d3AlphaMin:{default:0,triggerUpdate:!1},d3AlphaDecay:{default:.0228,triggerUpdate:!1,onChange(e,n){n.forceLayout.alphaDecay(e)}},d3AlphaTarget:{default:0,triggerUpdate:!1,onChange(e,n){n.forceLayout.alphaTarget(e)}},d3VelocityDecay:{default:.4,triggerUpdate:!1,onChange(e,n){n.forceLayout.velocityDecay(e)}},warmupTicks:{default:0,triggerUpdate:!1},cooldownTicks:{default:1/0,triggerUpdate:!1},cooldownTime:{default:15e3,triggerUpdate:!1},onUpdate:{default:()=>{},triggerUpdate:!1},onFinishUpdate:{default:()=>{},triggerUpdate:!1},onEngineTick:{default:()=>{},triggerUpdate:!1},onEngineStop:{default:()=>{},triggerUpdate:!1},onNeedsRedraw:{triggerUpdate:!1},isShadow:{default:!1,triggerUpdate:!1}},methods:{d3Force:function(e,n,i){return i===void 0?e.forceLayout.force(n):(e.forceLayout.force(n,i),this)},d3ReheatSimulation:function(e){return e.forceLayout.alpha(1),this.resetCountdown(),this},resetCountdown:function(e){return e.cntTicks=0,e.startTickTime=new Date,e.engineRunning=!0,this},isEngineRunning:e=>!!e.engineRunning,tickFrame:function(e){return!e.isShadow&&n(),r(),!e.isShadow&&a(),!e.isShadow&&o(),i(),this;function n(){e.engineRunning&&(++e.cntTicks>e.cooldownTicks||new Date-e.startTickTime>e.cooldownTime||e.d3AlphaMin>0&&e.forceLayout.alpha()<e.d3AlphaMin?(e.engineRunning=!1,e.onEngineStop()):(e.forceLayout.tick(),e.onEngineTick()))}function i(){let s=Ce(e.nodeVisibility),l=Ce(e.nodeVal),c=Ce(e.nodeColor),u=Ce(e.nodeCanvasObjectMode),d=e.ctx,p=e.isShadow/e.globalScale,g=e.graphData.nodes.filter(s);d.save(),g.forEach(h=>{let y=u(h);if(e.nodeCanvasObject&&(y==="before"||y==="replace")&&(e.nodeCanvasObject(h,d,e.globalScale),y==="replace")){d.restore();return}let M=Math.sqrt(Math.max(0,l(h)||1))*e.nodeRelSize+p;d.beginPath(),d.arc(h.x,h.y,M,0,2*Math.PI,!1),d.fillStyle=c(h)||"rgba(31, 120, 180, 0.92)",d.fill(),e.nodeCanvasObject&&y==="after"&&e.nodeCanvasObject(h,e.ctx,e.globalScale)}),d.restore()}function r(){let s=Ce(e.linkVisibility),l=Ce(e.linkColor),c=Ce(e.linkWidth),u=Ce(e.linkLineDash),d=Ce(e.linkCurvature),p=Ce(e.linkSelfCurveRotation),g=Ce(e.linkCanvasObjectMode),h=e.ctx,y=e.isShadow*2,M=e.graphData.links.filter(s);M.forEach(x);let b=[],m=[],_=M;if(e.linkCanvasObject){let E=[],A=[];M.forEach(v=>({before:b,after:m,replace:E}[g(v)]||A).push(v)),_=[...b,...m,...A],b=b.concat(E)}h.save(),b.forEach(E=>e.linkCanvasObject(E,h,e.globalScale)),h.restore();let S=B2(_,[l,c,u]);h.save(),Object.entries(S).forEach(([E,A])=>{let v=!E||E==="undefined"?"rgba(0,0,0,0.15)":E;Object.entries(A).forEach(([T,I])=>{let O=(T||1)/e.globalScale+y;Object.entries(I).forEach(([U,B])=>{let W=u(B[0]);h.beginPath(),B.forEach(w=>{let L=w.source,P=w.target;if(!L||!P||!L.hasOwnProperty("x")||!P.hasOwnProperty("x"))return;h.moveTo(L.x,L.y);let F=w.__controlPoints;F?h[F.length===2?"quadraticCurveTo":"bezierCurveTo"](...F,P.x,P.y):h.lineTo(P.x,P.y)}),h.strokeStyle=v,h.lineWidth=O,h.setLineDash(W||[]),h.stroke()})})}),h.restore(),h.save(),m.forEach(E=>e.linkCanvasObject(E,h,e.globalScale)),h.restore();function x(E){let A=d(E);if(!A){E.__controlPoints=null;return}let v=E.source,T=E.target;if(!v||!T||!v.hasOwnProperty("x")||!T.hasOwnProperty("x"))return;let I=Math.sqrt(Math.pow(T.x-v.x,2)+Math.pow(T.y-v.y,2));if(I>0){let O=Math.atan2(T.y-v.y,T.x-v.x),U=I*A,B={x:(v.x+T.x)/2+U*Math.cos(O-Math.PI/2),y:(v.y+T.y)/2+U*Math.sin(O-Math.PI/2)};E.__controlPoints=[B.x,B.y]}else{let O=A*70,U=(p(E)||0)*Math.PI/180,B=U-Math.PI/2,W=U;E.__controlPoints=[T.x+O*Math.cos(B),T.y+O*Math.sin(B),T.x+O*Math.cos(W),T.y+O*Math.sin(W)]}}}function a(){let c=Ce(e.linkDirectionalArrowLength),u=Ce(e.linkDirectionalArrowRelPos),d=Ce(e.linkVisibility),p=Ce(e.linkDirectionalArrowColor||e.linkColor),g=Ce(e.nodeVal),h=e.ctx;h.save(),e.graphData.links.filter(d).forEach(y=>{let M=c(y);if(!M||M<0)return;let b=y.source,m=y.target;if(!b||!m||!b.hasOwnProperty("x")||!m.hasOwnProperty("x"))return;let _=Math.sqrt(Math.max(0,g(b)||1))*e.nodeRelSize,S=Math.sqrt(Math.max(0,g(m)||1))*e.nodeRelSize,x=Math.min(1,Math.max(0,u(y))),E=p(y)||"rgba(0,0,0,0.28)",A=M/1.6/2,v=y.__controlPoints&&new go(b.x,b.y,...y.__controlPoints,m.x,m.y),T=v?L=>v.get(L):L=>({x:b.x+(m.x-b.x)*L||0,y:b.y+(m.y-b.y)*L||0}),I=v?v.length():Math.sqrt(Math.pow(m.x-b.x,2)+Math.pow(m.y-b.y,2)),O=_+M+(I-_-S-M)*x,U=T(O/I),B=T((O-M)/I),W=T((O-M*(1-.2))/I),w=Math.atan2(U.y-B.y,U.x-B.x)-Math.PI/2;h.beginPath(),h.moveTo(U.x,U.y),h.lineTo(B.x+A*Math.cos(w),B.y+A*Math.sin(w)),h.lineTo(W.x,W.y),h.lineTo(B.x-A*Math.cos(w),B.y-A*Math.sin(w)),h.fillStyle=E,h.fill()}),h.restore()}function o(){let s=Ce(e.linkDirectionalParticles),l=Ce(e.linkDirectionalParticleSpeed),c=Ce(e.linkDirectionalParticleOffset),u=Ce(e.linkDirectionalParticleWidth),d=Ce(e.linkVisibility),p=Ce(e.linkDirectionalParticleColor||e.linkColor),g=e.ctx;g.save(),e.graphData.links.filter(d).forEach(h=>{let y=s(h);if(!h.hasOwnProperty("__photons")||!h.__photons.length)return;let M=h.source,b=h.target;if(!M||!b||!M.hasOwnProperty("x")||!b.hasOwnProperty("x"))return;let m=l(h),_=Math.abs(c(h)),S=h.__photons||[],x=Math.max(0,u(h)/2)/Math.sqrt(e.globalScale),E=p(h)||"rgba(0,0,0,0.28)";g.fillStyle=E;let A=h.__controlPoints?new go(M.x,M.y,...h.__controlPoints,b.x,b.y):null,v=0,T=!1;S.forEach(I=>{let O=!!I.__singleHop;if(I.hasOwnProperty("__progressRatio")||(I.__progressRatio=O?m<0?1:0:(v+_)/y),!O&&v++,I.__progressRatio+=m,I.__progressRatio>=1||I.__progressRatio<0)if(!O)I.__progressRatio=I.__progressRatio%1,I.__progressRatio<0&&I.__progressRatio++;else{T=!0;return}let U=I.__progressRatio,B=A?A.get(U):{x:M.x+(b.x-M.x)*U||0,y:M.y+(b.y-M.y)*U||0};e.linkDirectionalParticleCanvasObject?e.linkDirectionalParticleCanvasObject(B.x,B.y,h,g,e.globalScale):(g.beginPath(),g.arc(B.x,B.y,x,0,2*Math.PI,!1),g.fill())}),T&&(h.__photons=h.__photons.filter(I=>!I.__singleHop||I.__progressRatio<=1&&I.__progressRatio>=0))}),g.restore()}},emitParticle:function(e,n){return n&&(!n.__photons&&(n.__photons=[]),n.__photons.push({__singleHop:!0})),this}},stateInit:()=>({forceLayout:qs().force("link",Bs()).force("charge",Xs()).force("center",Is()).force("dagRadial",null).stop(),engineRunning:!1}),init(e,n){n.ctx=e},update(e,n){e.engineRunning=!1,e.onUpdate(),e.nodeAutoColorBy!==null&&k2(e.graphData.nodes,Ce(e.nodeAutoColorBy),e.nodeColor),e.linkAutoColorBy!==null&&k2(e.graphData.links,Ce(e.linkAutoColorBy),e.linkColor),e.graphData.links.forEach(s=>{s.source=s[e.linkSource],s.target=s[e.linkTarget]}),e.forceLayout.stop().alpha(1).nodes(e.graphData.nodes);let i=e.forceLayout.force("link");i&&i.id(s=>s[e.nodeId]).links(e.graphData.links);let r=e.dagMode&&B9(e.graphData,s=>s[e.nodeId],{nodeFilter:e.dagNodeFilter,onLoopError:e.onDagError||void 0}),a=Math.max(...Object.values(r||[])),o=e.dagLevelDistance||e.graphData.nodes.length/(a||1)*k9*(["radialin","radialout"].indexOf(e.dagMode)!==-1?.7:1);if(["lr","rl","td","bu"].includes(n.dagMode)){let s=["lr","rl"].includes(n.dagMode)?"fx":"fy";e.graphData.nodes.filter(e.dagNodeFilter).forEach(l=>delete l[s])}if(["lr","rl","td","bu"].includes(e.dagMode)){let s=["rl","bu"].includes(e.dagMode),l=u=>(r[u[e.nodeId]]-a/2)*o*(s?-1:1),c=["lr","rl"].includes(e.dagMode)?"fx":"fy";e.graphData.nodes.filter(e.dagNodeFilter).forEach(u=>u[c]=l(u))}e.forceLayout.force("dagRadial",["radialin","radialout"].indexOf(e.dagMode)!==-1?Ws(s=>{let l=r[s[e.nodeId]]||-1;return(e.dagMode==="radialin"?a-l:l)*o}).strength(s=>e.dagNodeFilter(s)?1:0):null);for(let s=0;s<e.warmupTicks&&!(e.d3AlphaMin>0&&e.forceLayout.alpha()<e.d3AlphaMin);s++)e.forceLayout.tick();this.resetCountdown(),e.onFinishUpdate()}});function V2(e,n){let i=e instanceof Array?e:[e],r=new n;return r._destructor&&r._destructor(),{linkProp:function(a){return{default:r[a](),onChange(o,s){i.forEach(l=>s[l][a](o))},triggerUpdate:!1}},linkMethod:function(a){return function(o,...s){let l=[];return i.forEach(c=>{let u=o[c],d=u[a](...s);d!==u&&l.push(d)}),l.length?l[0]:this}}}}var G9=800,H9=4,V9=5,j2=V2("forceGraph",Cd),j9=V2(["forceGraph","shadowGraph"],Cd),q9=Object.assign(...["nodeColor","nodeAutoColorBy","nodeCanvasObject","nodeCanvasObjectMode","linkColor","linkAutoColorBy","linkLineDash","linkWidth","linkCanvasObject","linkCanvasObjectMode","linkDirectionalArrowLength","linkDirectionalArrowColor","linkDirectionalArrowRelPos","linkDirectionalParticles","linkDirectionalParticleSpeed","linkDirectionalParticleOffset","linkDirectionalParticleWidth","linkDirectionalParticleColor","linkDirectionalParticleCanvasObject","dagMode","dagLevelDistance","dagNodeFilter","onDagError","d3AlphaMin","d3AlphaDecay","d3VelocityDecay","warmupTicks","cooldownTicks","cooldownTime","onEngineTick","onEngineStop"].map(e=>({[e]:j2.linkProp(e)})),...["nodeRelSize","nodeId","nodeVal","nodeVisibility","linkSource","linkTarget","linkVisibility","linkCurvature","linkSelfCurveRotation"].map(e=>({[e]:j9.linkProp(e)}))),X9=Object.assign(...["d3Force","d3ReheatSimulation","emitParticle"].map(e=>({[e]:j2.linkMethod(e)})));function M0(e){if(e.canvas){let n=e.canvas.width,i=e.canvas.height;n===300&&i===150&&(n=i=0);let r=window.devicePixelRatio;n/=r,i/=r,[e.canvas,e.shadowCanvas].forEach(o=>{o.style.width=`${e.width}px`,o.style.height=`${e.height}px`,o.width=e.width*r,o.height=e.height*r,!n&&!i&&o.getContext("2d").scale(r,r)});let a=Hi(e.canvas).k;e.zoom.translateBy(e.zoom.__baseElem,(e.width-n)/2/a,(e.height-i)/2/a),e.needsRedraw=!0}}function q2(e){let n=window.devicePixelRatio;e.setTransform(n,0,0,n,0,0)}function H2(e,n,i){e.save(),q2(e),e.clearRect(0,0,n,i),e.restore()}var X2=Oi({props:{width:{default:window.innerWidth,onChange:(e,n)=>M0(n),triggerUpdate:!1},height:{default:window.innerHeight,onChange:(e,n)=>M0(n),triggerUpdate:!1},graphData:{default:{nodes:[],links:[]},onChange:(e,n)=>{[e.nodes,e.links].every(r=>(r||[]).every(a=>!a.hasOwnProperty("__indexColor")))&&n.colorTracker.reset(),[{type:"Node",objs:e.nodes},{type:"Link",objs:e.links}].forEach(i),n.forceGraph.graphData(e),n.shadowGraph.graphData(e);function i({type:r,objs:a}){a.filter(o=>{if(!o.hasOwnProperty("__indexColor"))return!0;let s=n.colorTracker.lookup(o.__indexColor);return!s||!s.hasOwnProperty("d")||s.d!==o}).forEach(o=>{o.__indexColor=n.colorTracker.register({type:r,d:o})})}},triggerUpdate:!1},backgroundColor:{onChange(e,n){n.canvas&&e&&(n.canvas.style.background=e)},triggerUpdate:!1},nodeLabel:{default:"name",triggerUpdate:!1},nodePointerAreaPaint:{onChange(e,n){n.shadowGraph.nodeCanvasObject(e?(i,r,a)=>e(i,i.__indexColor,r,a):null),n.flushShadowCanvas&&n.flushShadowCanvas()},triggerUpdate:!1},linkPointerAreaPaint:{onChange(e,n){n.shadowGraph.linkCanvasObject(e?(i,r,a)=>e(i,i.__indexColor,r,a):null),n.flushShadowCanvas&&n.flushShadowCanvas()},triggerUpdate:!1},linkLabel:{default:"name",triggerUpdate:!1},linkHoverPrecision:{default:4,triggerUpdate:!1},minZoom:{default:.01,onChange(e,n){n.zoom.scaleExtent([e,n.zoom.scaleExtent()[1]])},triggerUpdate:!1},maxZoom:{default:1e3,onChange(e,n){n.zoom.scaleExtent([n.zoom.scaleExtent()[0],e])},triggerUpdate:!1},enableNodeDrag:{default:!0,triggerUpdate:!1},enableZoomInteraction:{default:!0,triggerUpdate:!1},enablePanInteraction:{default:!0,triggerUpdate:!1},enableZoomPanInteraction:{default:!0,triggerUpdate:!1},enablePointerInteraction:{default:!0,onChange(e,n){n.hoverObj=null},triggerUpdate:!1},autoPauseRedraw:{default:!0,triggerUpdate:!1},onNodeDrag:{default:()=>{},triggerUpdate:!1},onNodeDragEnd:{default:()=>{},triggerUpdate:!1},onNodeClick:{triggerUpdate:!1},onNodeRightClick:{triggerUpdate:!1},onNodeHover:{triggerUpdate:!1},onLinkClick:{triggerUpdate:!1},onLinkRightClick:{triggerUpdate:!1},onLinkHover:{triggerUpdate:!1},onBackgroundClick:{triggerUpdate:!1},onBackgroundRightClick:{triggerUpdate:!1},showPointerCursor:{default:!0,triggerUpdate:!1},onZoom:{triggerUpdate:!1},onZoomEnd:{triggerUpdate:!1},onRenderFramePre:{triggerUpdate:!1},onRenderFramePost:{triggerUpdate:!1},...q9},aliases:{stopAnimation:"pauseAnimation"},methods:{graph2ScreenCoords:function(e,n,i){let r=Hi(e.canvas);return{x:n*r.k+r.x,y:i*r.k+r.y}},screen2GraphCoords:function(e,n,i){let r=Hi(e.canvas);return{x:(n-r.x)/r.k,y:(i-r.y)/r.k}},centerAt:function(e,n,i,r){if(!e.canvas)return null;if(n!==void 0||i!==void 0){let s=Object.assign({},n!==void 0?{x:n}:{},i!==void 0?{y:i}:{});return r?e.tweenGroup.add(new Uo(a()).to(s,r).easing(zi.Quadratic.Out).onUpdate(o).onComplete(function(){e.tweenGroup.remove(this)}).start()):o(s),this}return a();function a(){let s=Hi(e.canvas);return{x:(e.width/2-s.x)/s.k,y:(e.height/2-s.y)/s.k}}function o({x:s,y:l}){e.zoom.translateTo(e.zoom.__baseElem,s===void 0?a().x:s,l===void 0?a().y:l),e.needsRedraw=!0}},zoom:function(e,n,i){if(!e.canvas)return null;if(n!==void 0)return i?e.tweenGroup.add(new Uo({k:r()}).to({k:n},i).easing(zi.Quadratic.Out).onUpdate(({k:o})=>a(o)).onComplete(function(){e.tweenGroup.remove(this)}).start()):a(n),this;return r();function r(){return Hi(e.canvas).k}function a(o){e.zoom.scaleTo(e.zoom.__baseElem,o),e.needsRedraw=!0}},zoomToFit:function(e,n=0,i=10,...r){let a=this.getGraphBbox(...r);if(a){let o={x:(a.x[0]+a.x[1])/2,y:(a.y[0]+a.y[1])/2},s=Math.max(1e-12,Math.min(1e12,(e.width-i*2)/(a.x[1]-a.x[0]),(e.height-i*2)/(a.y[1]-a.y[0])));this.centerAt(o.x,o.y,n),this.zoom(s,n)}return this},getGraphBbox:function(e,n=()=>!0){let i=Ce(e.nodeVal),r=o=>Math.sqrt(Math.max(0,i(o)||1))*e.nodeRelSize,a=e.graphData.nodes.filter(n).map(o=>({x:o.x,y:o.y,r:r(o)}));return a.length?{x:[Js(a,o=>o.x-o.r),$s(a,o=>o.x+o.r)],y:[Js(a,o=>o.y-o.r),$s(a,o=>o.y+o.r)]}:null},pauseAnimation:function(e){return e.animationFrameRequestId&&(cancelAnimationFrame(e.animationFrameRequestId),e.animationFrameRequestId=null),this},resumeAnimation:function(e){return e.animationFrameRequestId||this._animationCycle(),this},_destructor:function(){this.pauseAnimation(),this.graphData({nodes:[],links:[]})},...X9},stateInit:()=>({lastSetZoom:1,zoom:C2(),forceGraph:new Cd,shadowGraph:new Cd().cooldownTicks(0).nodeColor("__indexColor").linkColor("__indexColor").isShadow(!0),colorTracker:new N2,tweenGroup:new ul}),init:function(e,n){e.innerHTML="";let i=document.createElement("div");i.classList.add("force-graph-container"),i.style.position="relative",e.appendChild(i),n.canvas=document.createElement("canvas"),n.backgroundColor&&(n.canvas.style.background=n.backgroundColor),i.appendChild(n.canvas),n.shadowCanvas=document.createElement("canvas");let r=n.canvas.getContext("2d"),a=n.shadowCanvas.getContext("2d",{willReadFrequently:!0}),o={x:-1e12,y:-1e12},s=()=>{let c=null,u=window.devicePixelRatio,d=o.x>0&&o.y>0?a.getImageData(o.x*u,o.y*u,1,1):null;return d&&(c=n.colorTracker.lookup(d.data)),c};wn(n.canvas).call(v2().subject(()=>{if(!n.enableNodeDrag)return null;let c=s();return c&&c.type==="Node"?c.d:null}).on("start",c=>{let u=c.subject;u.__initialDragPos={x:u.x,y:u.y,fx:u.fx,fy:u.fy},c.active||(u.fx=u.x,u.fy=u.y),n.canvas.classList.add("grabbable")}).on("drag",c=>{let u=c.subject,d=u.__initialDragPos,p=c,g=Hi(n.canvas).k,h={x:d.x+(p.x-d.x)/g-u.x,y:d.y+(p.y-d.y)/g-u.y};["x","y"].forEach(y=>u[`f${y}`]=u[y]=d[y]+(p[y]-d[y])/g),!(!u.__dragged&&V9>=Math.sqrt(Nb(["x","y"].map(y=>(c[y]-d[y])**2))))&&(n.forceGraph.d3AlphaTarget(.3).resetCountdown(),n.isPointerDragging=!0,u.__dragged=!0,n.onNodeDrag(u,h))}).on("end",c=>{let u=c.subject,d=u.__initialDragPos,p={x:u.x-d.x,y:u.y-d.y};d.fx===void 0&&(u.fx=void 0),d.fy===void 0&&(u.fy=void 0),delete u.__initialDragPos,n.forceGraph.d3AlphaTarget()&&n.forceGraph.d3AlphaTarget(0).resetCountdown(),n.canvas.classList.remove("grabbable"),n.isPointerDragging=!1,u.__dragged&&(delete u.__dragged,n.onNodeDragEnd(u,p))})),n.zoom(n.zoom.__baseElem=wn(n.canvas)),n.zoom.__baseElem.on("dblclick.zoom",null),n.zoom.filter(c=>!c.button&&n.enableZoomPanInteraction&&(c.type!=="wheel"||Ce(n.enableZoomInteraction)(c))&&(c.type==="wheel"||Ce(n.enablePanInteraction)(c))).on("zoom",c=>{let u=c.transform;[r,a].forEach(d=>{q2(d),d.translate(u.x,u.y),d.scale(u.k,u.k)}),n.isPointerDragging=!0,n.onZoom&&n.onZoom({...u,...this.centerAt()}),n.needsRedraw=!0}).on("end",c=>{n.isPointerDragging=!1,n.onZoomEnd&&n.onZoomEnd({...c.transform,...this.centerAt()})}),M0(n),n.forceGraph.onNeedsRedraw(()=>n.needsRedraw=!0).onFinishUpdate(()=>{Hi(n.canvas).k===n.lastSetZoom&&n.graphData.nodes.length&&(n.zoom.scaleTo(n.zoom.__baseElem,n.lastSetZoom=H9/Math.cbrt(n.graphData.nodes.length)),n.needsRedraw=!0)}),n.tooltip=new Gu(i),["pointermove","pointerdown"].forEach(c=>i.addEventListener(c,u=>{c==="pointerdown"&&(n.isPointerPressed=!0,n.pointerDownEvent=u),!n.isPointerDragging&&u.type==="pointermove"&&n.onBackgroundClick&&(u.pressure>0||n.isPointerPressed)&&(u.pointerType==="mouse"||u.movementX===void 0||[u.movementX,u.movementY].some(g=>Math.abs(g)>1))&&(n.isPointerDragging=!0);let d=p(i);o.x=u.pageX-d.left,o.y=u.pageY-d.top;function p(g){let h=g.getBoundingClientRect(),y=window.pageXOffset||document.documentElement.scrollLeft,M=window.pageYOffset||document.documentElement.scrollTop;return{top:h.top+M,left:h.left+y}}},{passive:!0})),i.addEventListener("pointerup",c=>{if(!n.isPointerPressed)return;if(n.isPointerPressed=!1,n.isPointerDragging){n.isPointerDragging=!1;return}let u=[c,n.pointerDownEvent];requestAnimationFrame(()=>{if(c.button===0)if(n.hoverObj){let d=n[`on${n.hoverObj.type}Click`];d&&d(n.hoverObj.d,...u)}else n.onBackgroundClick&&n.onBackgroundClick(...u);if(c.button===2)if(n.hoverObj){let d=n[`on${n.hoverObj.type}RightClick`];d&&d(n.hoverObj.d,...u)}else n.onBackgroundRightClick&&n.onBackgroundRightClick(...u)})},{passive:!0}),i.addEventListener("contextmenu",c=>!n.onBackgroundRightClick&&!n.onNodeRightClick&&!n.onLinkRightClick?!0:(c.preventDefault(),!1)),n.forceGraph(r),n.shadowGraph(a);let l=b0(()=>{H2(a,n.width,n.height),n.shadowGraph.linkWidth(u=>Ce(n.linkWidth)(u)+n.linkHoverPrecision);let c=Hi(n.canvas);n.shadowGraph.globalScale(c.k).tickFrame()},G9);n.flushShadowCanvas=l.flush,(this._animationCycle=function c(){let u=!n.autoPauseRedraw||!!n.needsRedraw||n.forceGraph.isEngineRunning()||n.graphData.links.some(d=>d.__photons&&d.__photons.length);if(n.needsRedraw=!1,n.enablePointerInteraction){let d=n.isPointerDragging?null:s();if(d!==n.hoverObj){let p=n.hoverObj,g=p?p.type:null,h=d?d.type:null;if(g&&g!==h){let y=n[`on${g}Hover`];y&&y(null,p.d)}if(h){let y=n[`on${h}Hover`];y&&y(d.d,g===h?p.d:null)}n.tooltip.content(d&&Ce(n[`${d.type.toLowerCase()}Label`])(d.d)||null),n.canvas.classList[(d&&n[`on${h}Click`]||!d&&n.onBackgroundClick)&&Ce(n.showPointerCursor)(d?.d)?"add":"remove"]("clickable"),n.hoverObj=d}u&&l()}if(u){H2(r,n.width,n.height);let d=Hi(n.canvas).k;n.onRenderFramePre&&n.onRenderFramePre(r,d),n.forceGraph.globalScale(d).tickFrame(),n.onRenderFramePost&&n.onRenderFramePost(r,d)}n.tweenGroup.update(),n.animationFrameRequestId=requestAnimationFrame(c)})()},update:function(n){}});var H=fi(Mp(),1),Rd={width:H.default.number,height:H.default.number,graphData:H.default.shape({nodes:H.default.arrayOf(H.default.object).isRequired,links:H.default.arrayOf(H.default.object).isRequired}),backgroundColor:H.default.string,nodeRelSize:H.default.number,nodeId:H.default.string,nodeLabel:H.default.oneOfType([H.default.string,H.default.func]),nodeVal:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),nodeVisibility:H.default.oneOfType([H.default.bool,H.default.string,H.default.func]),nodeColor:H.default.oneOfType([H.default.string,H.default.func]),nodeAutoColorBy:H.default.oneOfType([H.default.string,H.default.func]),onNodeHover:H.default.func,onNodeClick:H.default.func,linkSource:H.default.string,linkTarget:H.default.string,linkLabel:H.default.oneOfType([H.default.string,H.default.func]),linkVisibility:H.default.oneOfType([H.default.bool,H.default.string,H.default.func]),linkColor:H.default.oneOfType([H.default.string,H.default.func]),linkAutoColorBy:H.default.oneOfType([H.default.string,H.default.func]),linkWidth:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkCurvature:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkDirectionalArrowLength:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkDirectionalArrowColor:H.default.oneOfType([H.default.string,H.default.func]),linkDirectionalArrowRelPos:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkDirectionalParticles:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkDirectionalParticleSpeed:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkDirectionalParticleOffset:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkDirectionalParticleWidth:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkDirectionalParticleColor:H.default.oneOfType([H.default.string,H.default.func]),onLinkHover:H.default.func,onLinkClick:H.default.func,dagMode:H.default.oneOf(["td","bu","lr","rl","zin","zout","radialin","radialout"]),dagLevelDistance:H.default.number,dagNodeFilter:H.default.func,onDagError:H.default.func,d3AlphaMin:H.default.number,d3AlphaDecay:H.default.number,d3VelocityDecay:H.default.number,warmupTicks:H.default.number,cooldownTicks:H.default.number,cooldownTime:H.default.number,onEngineTick:H.default.func,onEngineStop:H.default.func,getGraphBbox:H.default.func},W2={zoomToFit:H.default.func,onNodeRightClick:H.default.func,onNodeDrag:H.default.func,onNodeDragEnd:H.default.func,onLinkRightClick:H.default.func,linkHoverPrecision:H.default.number,onBackgroundClick:H.default.func,onBackgroundRightClick:H.default.func,showPointerCursor:H.default.oneOfType([H.default.bool,H.default.func]),enablePointerInteraction:H.default.bool,enableNodeDrag:H.default.bool},T0={showNavInfo:H.default.bool,nodeOpacity:H.default.number,nodeResolution:H.default.number,nodeThreeObject:H.default.oneOfType([H.default.object,H.default.string,H.default.func]),nodeThreeObjectExtend:H.default.oneOfType([H.default.bool,H.default.string,H.default.func]),nodePositionUpdate:H.default.func,linkOpacity:H.default.number,linkResolution:H.default.number,linkCurveRotation:H.default.oneOfType([H.default.number,H.default.string,H.default.func]),linkMaterial:H.default.oneOfType([H.default.object,H.default.string,H.default.func]),linkThreeObject:H.default.oneOfType([H.default.object,H.default.string,H.default.func]),linkThreeObjectExtend:H.default.oneOfType([H.default.bool,H.default.string,H.default.func]),linkPositionUpdate:H.default.func,linkDirectionalArrowResolution:H.default.number,linkDirectionalParticleResolution:H.default.number,linkDirectionalParticleThreeObject:H.default.oneOfType([H.default.object,H.default.string,H.default.func]),forceEngine:H.default.oneOf(["d3","ngraph"]),ngraphPhysics:H.default.object,numDimensions:H.default.oneOf([1,2,3])},W9=Object.assign({},Rd,W2,{linkLineDash:H.default.oneOfType([H.default.arrayOf(H.default.number),H.default.string,H.default.func]),nodeCanvasObjectMode:H.default.oneOfType([H.default.string,H.default.func]),nodeCanvasObject:H.default.func,nodePointerAreaPaint:H.default.func,linkCanvasObjectMode:H.default.oneOfType([H.default.string,H.default.func]),linkCanvasObject:H.default.func,linkPointerAreaPaint:H.default.func,linkDirectionalParticleCanvasObject:H.default.func,autoPauseRedraw:H.default.bool,minZoom:H.default.number,maxZoom:H.default.number,enableZoomInteraction:H.default.oneOfType([H.default.bool,H.default.func]),enablePanInteraction:H.default.oneOfType([H.default.bool,H.default.func]),onZoom:H.default.func,onZoomEnd:H.default.func,onRenderFramePre:H.default.func,onRenderFramePost:H.default.func});Object.assign({},Rd,W2,T0,{enableNavigationControls:H.default.bool,controlType:H.default.oneOf(["trackball","orbit","fly"]),rendererConfig:H.default.object,extraRenderers:H.default.arrayOf(H.default.shape({render:H.default.func.isRequired}))});Object.assign({},Rd,T0,{nodeDesc:H.default.oneOfType([H.default.string,H.default.func]),linkDesc:H.default.oneOfType([H.default.string,H.default.func])});Object.assign({},Rd,T0,{markerAttrs:H.default.object,yOffset:H.default.number,glScale:H.default.number});var Dd=Ac(X2,{methodNames:["emitParticle","d3Force","d3ReheatSimulation","stopAnimation","pauseAnimation","resumeAnimation","centerAt","zoom","zoomToFit","getGraphBbox","screen2GraphCoords","graph2ScreenCoords"]});Dd.displayName="ForceGraph2D";Dd.propTypes=W9;function Y9(e){let n=Math.sin(e*4.1),i=Math.cos(e*4.1),r=.026*(1-Math.cos(e*8.2));return[[.31,-.85],[.43,-.8],[.47,-.68],[.39,-.55],[.24,-.55],[.16,-.68],[.14,-.43],[.02,-.18],[-.12,.07],[.4+.12*n,-.3+.07*i],[.58+.14*n,-.52-.08*i],[-.23-.13*n,-.2-.07*i],[-.51-.15*n,-.4+.06*i],[.36-.18*n,.18-.09*i],[.2+.21*n,.63+.08*i],[.41+.19*n,.67+.09*i],[-.44+.13*n,.41+.1*i],[-.73-.11*n,.15-.07*i],[-.85-.09*n,.23-.06*i],[.19,-.79]].map(([a,o])=>[a,o-r])}var Y2=[{id:"heart-monitor",points:[[0,.77],[-.49,.36],[-.82,.01],[-.91,-.33],[-.77,-.63],[-.48,-.75],[-.2,-.67],[0,-.47],[.2,-.67],[.48,-.75],[.77,-.63],[.91,-.33],[.82,.01],[.49,.36],[-.62,-.12],[-.31,-.12],[-.17,-.37],[.02,.19],[.22,-.12],[.62,-.12]],strokes:[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,0],[14,15,16,17,18,19]]},{id:"running-person",pose:Y9,strokes:[[0,1,2,3,4,5,19,0],[6,7,8],[10,9,6,11,12],[15,14,13,8,16,17,18]]},{id:"digital-record",points:[[-.67,.85],[-.67,-.86],[.36,-.86],[.67,-.55],[.67,.85],[.36,-.55],[-.15,-.35],[-.15,-.57],[.08,-.35],[-.15,-.13],[-.38,-.35],[-.38,.1],[.02,.1],[.42,.1],[-.38,.33],[-.08,.33],[.22,.33],[-.38,.56],[-.01,.56],[.36,.56]],strokes:[[0,1,2,3,4,0],[2,5,3],[7,6,9],[10,6,8],[11,12,13],[14,15,16],[17,18,19]]},{id:"connected-care",points:[[-.25,-.83],[.25,-.83],[.25,-.25],[.83,-.25],[.83,.25],[.25,.25],[.25,.83],[-.25,.83],[-.25,.25],[-.83,.25],[-.83,-.25],[-.25,-.25],[.48,-.51],[.78,-.79],[-.48,-.51],[-.78,-.79],[.48,.51],[.78,.79],[-.48,.51],[-.78,.79]],strokes:[[0,1,2,3,4,5,6,7,8,9,10,11,0],[2,12,13],[11,14,15],[5,16,17],[8,18,19]]}];var Fr=fi(w0()),C0=null,Q9=2400,$9=5400,$2=1e3,J2=1450;function J9(){try{let e=document.createElement("canvas").getContext("webgl2",{antialias:!1});return e?(e.getExtension("WEBGL_lose_context")?.loseContext(),!0):!1}catch{return!1}}var e7={clinical:["Rehabilitation","Clinical Education","Patient Care"],norsked:["Therapist directory","Appointment requests","Practice calendar"],scheduling:["Follow-ups","Travel distance"],qa:["Acceptance Testing","Defect Triage","Release Checks"],agent:["Costing","Apps Script","Small business"],opd:["Treatment census"],grading:["Paperless assessment"],feedback:["Rotation feedback"],norti:["Clinical question bank"]},Pd=document.getElementById("graph-index"),eT=[...Pd.querySelectorAll("[data-node]")].map(e=>({id:e.dataset.node,label:e.textContent.trim(),target:e.hash,color:e.style.getPropertyValue("--branch-color").trim(),featured:e.dataset.node==="norsked",topics:e7[e.dataset.node]}));function t7(){let e=[{id:"adrian",label:"Adrian",target:"#about",x:0,y:0,z:0,color:"#F8FAFC",core:!0}],n=[];eT.forEach(({topics:r,...a},o)=>{let s=o*2*Math.PI/eT.length-Math.PI/2,l=Math.cos(s)*100,c=Math.sin(s)*100,u=(o%2?-1:1)*(19+o*8);e.push({...a,x:l,y:c,z:u}),n.push({source:"adrian",target:a.id,distance:103}),r.forEach((d,p)=>{let g=`${a.id}-${p}`,h=s+(p-(r.length-1)/2)*.69;e.push({id:g,label:d,color:a.color,x:l+Math.cos(h)*54,y:c+Math.sin(h)*54,z:u+(p-(r.length-1)/2)*38}),n.push({source:a.id,target:g,distance:43})})});for(let[r,a]of[["qa","agent"],["qa","norsked"],["scheduling","clinical"],["scheduling","opd"],["grading","feedback"],["grading","norti"]])n.push({source:r,target:a,distance:131,crosslink:!0});let i=Y2.map(r=>{let a=r.strokes.flatMap(d=>d.slice(1).map((p,g)=>[d[g],p])),o=(r.points??r.pose(0)).length,s=e.length-o,l=new Map;for(let d=0;d<s;d++){let p=Math.floor(d*a.length/s),g=l.get(p)??[];g.push(o+d),l.set(p,g)}let c=[],u={...r,additions:c};return a.forEach(([d,p],g)=>{let h=l.get(g)??[];h.forEach((M,b)=>{c[M-o]=[d,p,(b+1)/(h.length+1)]});let y=[d,...h,p];for(let M=1;M<y.length;M++)n.push({source:e[y[M-1]].id,target:e[y[M]].id,symbol:u})}),u});for(let r of e)r.anchor={x:r.x,y:r.y,z:r.z};return{nodes:e,links:n,symbols:i}}function rT(e){return e.symbol?0:e.crosslink?.08:.35}function aT(e){return e.core?-100:e.target?-46:-22}function Ec(e,n){e.d3Force("link").strength(n?rT:0),e.d3Force("charge").strength(n?aT:0)}function A0(e){for(let n of e)n.vx=n.vy=n.vz=0}function n7(e,n){if(n){let{position:r}=e.camera(),a=e.controls().target,o=r.clone().sub(a);return s=>r.copy(a).addScaledVector(o,s)}let i=e.zoom();return r=>e.zoom(i/r)}function i7(e,n,i,r,a,o){let s=Math.max(.68,Math.min(2,n.width/n.height)),l=n.width/2,c=n.height/2,u=Math.min(n.width,n.height),d=u*.19,p=u*.32,g=n.width<=680,h=g&&o?-Math.atan2(o.y,o.x):0,y=Math.cos(h),M=Math.sin(h),b=g?0:n.width*.23,m=(n.symbolTop+n.symbolBottom)/2-c,_=g?(n.symbolBottom-n.symbolTop)*1.08:n.height*.52,S=Math.min(n.width*(g?.78:.42),_,440)/2;return()=>{if(r.cameraIntro||r.fitted&&!r.enabled)return;let x=i?a.camera().position.distanceTo(a.controls().target):void 0,E=a.screen2GraphCoords(l,c,x),A=a.screen2GraphCoords(l+1,c,x),v=a.screen2GraphCoords(l,c+1,x),T=r.symbol,I=T?.pose?.(r.phase)??T?.points,O=I&&[...I,...T.additions.map(([W,w,L])=>{let[P,F]=I[W],[te,X]=I[w];return[P+(te-P)*L,F+(X-F)*L]})],U=r.pointer,B=r.fitted?T?3:11:0;for(let[W,w]of e.entries()){let L=r.phase+W*.86,P=O?E.x:(w.anchor.x*y-w.anchor.y*M)*s*1.32,F=O?E.y:(w.anchor.x*M+w.anchor.y*y)*1.23,te=O?E.z:w.anchor.z,X=Math.sin(L)*B,ee=Math.cos(L*.78)*B;if(O)X+=b+O[W][0]*S,ee+=m+O[W][1]*S;else if(U&&r.fitted){let de=a.graph2ScreenCoords(P,F,te),Y=U.x-de.x,ce=U.y-de.y,ue=Math.hypot(Y,ce),Me=1/(1+(ue/p)**2),V=w.core?.7:w.target?.84:1,$=Math.min(ue*.66,d*(.22+.78*Me))*V/Math.max(1,ue);X+=Y*$,ee+=ce*$}let q=P+X*(A.x-E.x)+ee*(v.x-E.x),ne=F+X*(A.y-E.y)+ee*(v.y-E.y);if(w.vx+=(q-w.x)*.14,w.vy+=(ne-w.y)*.14,i){let de=te+X*(A.z-E.z)+ee*(v.z-E.z);w.vz+=(de-w.z)*.14}}}}function tT(e){return typeof e=="object"?e.id:e}function oT(e,n,i){return i?(e.core?7:e.target?5:3.8)/Math.max(n,.7):e.core?23/Math.max(n,.7):(e.featured?8:e.target?5.7:2.9)/Math.max(n,.85)}function R0(e,n,i,r){e.beginPath(),e.arc(n,i,r,0,2*Math.PI)}function r7(e,n,i,r,a,o){let{x:s,y:l}=e,c=oT(e,i,a),u=e.id===r;if(n.save(),R0(n,s,l,c),n.fillStyle=e.color,n.globalAlpha=e.target?1:.59,n.fill(),u&&(R0(n,s,l,c+3/i),n.strokeStyle="#F8FAFC",n.lineWidth=1.25/i,n.stroke()),!a&&!o&&(e.target||u)){let d=(e.core||u?14:13)/i;n.globalAlpha=1,n.font=`${e.target?650:500} ${d}px Inter, system-ui, sans-serif`,n.textAlign="center",n.textBaseline="top",n.lineJoin="round",n.strokeStyle="#0F172A",n.lineWidth=3.5/i;let p=l+c+(u?7:4)/i;n.strokeText(e.label,s,p),n.fillStyle="#F8FAFC",n.fillText(e.label,s,p)}n.restore()}function a7(e,n,i,r,a){let o=(e.target?14:9)/r;R0(i,e.x,e.y,Math.max(oT(e,r,a),o)),i.fillStyle=n,i.fill()}function o7({stage:e,hero:n}){let i=(0,Rt.useRef)(),r=(0,Rt.useRef)(null),a=(0,Rt.useRef)(null),o=(0,Rt.useRef)(null),s=(0,Rt.useRef)({pointer:null,held:null,enabled:!1,fitted:!1,fitTicks:0,cameraIntro:null,featuredUntil:0,lastInput:0,lastFrame:0,phase:0,symbol:null,outline:null,changedAt:0}),[l]=(0,Rt.useState)(()=>!!C0&&J9()),[c]=(0,Rt.useState)(t7),u=(0,Rt.useMemo)(()=>c.nodes.find(V=>V.featured),[c]),[d,p]=(0,Rt.useState)(null),[g,h]=(0,Rt.useState)(null),[y,M]=(0,Rt.useState)(""),[b,m]=(0,Rt.useState)(""),[_,S]=(0,Rt.useState)(""),x=_||b||y,E=c.nodes.find(V=>V.id===x),[A,v]=(0,Rt.useState)(()=>matchMedia("(prefers-reduced-motion: reduce)").matches),T=!A,I=l?.32:.44,O=(0,Rt.useMemo)(()=>V=>(V.symbol||null)===g,[g]);(0,Rt.useEffect)(()=>{let V=matchMedia("(prefers-reduced-motion: reduce)"),$=()=>v(V.matches);return V.addEventListener("change",$),()=>V.removeEventListener("change",$)},[]),(0,Rt.useEffect)(()=>{function V(){s.current.browsing=Pd.dataset.open==="true",s.current.lastInput=performance.now(),m(Pd.dataset.preview||"")}let $=new MutationObserver(V);return $.observe(Pd,{attributes:!0,attributeFilter:["data-open","data-preview"]}),V(),()=>$.disconnect()},[]),(0,Rt.useEffect)(()=>{let V=n.querySelector(".hero-copy"),$=n.querySelector(".hero-actions"),Ge=new ResizeObserver(()=>{let Re=e.getBoundingClientRect(),je=Math.floor(Re.width),Be=Math.floor(Re.height);if(!je||!Be)return;let Ve=je<=680,ht=Ve?V.offsetTop+V.offsetHeight+12:0,Tt=Ve?$.offsetTop-12:Be;p(Ht=>Ht?.width===je&&Ht.height===Be&&Ht.symbolTop===ht&&Ht.symbolBottom===Tt?Ht:{width:je,height:Be,symbolTop:ht,symbolBottom:Tt})});return Ge.observe(e),Ge.observe(V),Ge.observe($),()=>Ge.disconnect()},[n,e]);let U=!!d;(0,Rt.useEffect)(()=>{if(!U)return;let V=i.current;if(V.d3Force("link").distance($=>$.distance||0).strength(rT),V.d3Force("charge").strength(aT),V.d3Force("center",null),l){let $=V.controls();$.enableZoom=!1,$.enablePan=!1,$.enableDamping=!1,$.autoRotateSpeed=.56,V.renderer().setPixelRatio(Math.min(window.devicePixelRatio,1.5))}},[U,l]);function B(){if(l&&i.current){let V=s.current;i.current.controls().autoRotate=V.enabled&&V.fitted&&V.held===null}}function W(){s.current.pointer=null}function w(){s.current.featuredUntil=0,a.current&&(a.current.hidden=!0)}function L(V){let $=a.current;if(!$||!u)return;let{x:Ge,y:Re}=V.graph2ScreenCoords(u.x,u.y,u.z);!Number.isFinite(Ge)||!Number.isFinite(Re)||($.style.transform=`translate(${Ge}px, ${Re}px)`,$.hidden=!1)}function P(V){let $=o.current;if(!$)return;let Ge=E===u&&s.current.featuredUntil;if(!E||!s.current.fitted||Ge){$.hidden=!0;return}let{x:Re,y:je}=V.graph2ScreenCoords(E.x,E.y,E.z);if(!(Re>=0&&Re<=d.width&&je>=0&&je<=d.height)){$.hidden=!0;return}let{position:Be,fov:Ve}=V.camera(),ht=Math.hypot(Be.x-E.x,Be.y-E.y,Be.z-E.z),Tt=d.height/(2*ht*Math.tan(Ve*Math.PI/360)),Ht=Math.min(56,Math.max(24,15*Tt)),Dt=Math.min(d.width-90,Math.max(90,Re));$.style.setProperty("--node-cue-size",`${Ht}px`),$.style.setProperty("--node-label-offset",`${Dt-Re}px`),$.toggleAttribute("data-label-above",je>d.height*.72),$.style.transform=`translate(${Re}px, ${je}px)`,$.hidden=!1}(0,Rt.useEffect)(()=>{l&&i.current&&P(i.current)},[E,d,l]);function F(V,$){$.cameraIntro=null,$.fitted=!0,$.lastInput=$.lastFrame=performance.now(),Ec(V,$.enabled),$.enabled||A0(c.nodes),B()}(0,Rt.useEffect)(()=>{if(!U)return;let V=i.current,$=s.current;function Ge(){$.enabled=T&&!n.hidden,$.lastFrame=$.lastInput=performance.now(),$.enabled||w(),n.hidden?($.cameraIntro&&($.cameraIntro.move(1),F(V,$)),$.held=null,r.current=null,W(),V.pauseAnimation()):($.fitted&&(Ec(V,$.enabled&&!$.symbol),$.enabled||A0(c.nodes)),V.resumeAnimation(),V.d3ReheatSimulation()),B()}function Re(Be){$.held===Be.pointerId&&($.held=null,$.lastInput=$.lastFrame=performance.now(),B())}let je=new MutationObserver(Ge);return je.observe(n,{attributes:!0,attributeFilter:["hidden"]}),window.addEventListener("pointerup",Re,!0),window.addEventListener("pointercancel",Re,!0),T||W(),Ge(),()=>{je.disconnect(),window.removeEventListener("pointerup",Re,!0),window.removeEventListener("pointercancel",Re,!0)}},[U,n,l,T,c.nodes]),(0,Rt.useEffect)(()=>{if(!d)return;let V=i.current,$=s.current;w(),$.cameraIntro&&($.cameraIntro.move(1),$.cameraIntro=null,n.dispatchEvent(new Event("graph-intro-cancel"))),$.fitted=!1,$.fitTicks=0,$.lastInput=performance.now(),$.symbol=$.outline=null,h(null),Ec(V,!0),V.d3Force("layout",i7(c.nodes,d,l,$,V,u?.anchor)),V.d3ReheatSimulation(),B()},[d,c.nodes,l,u]);function te(){let V=i.current,$=s.current,Ge=performance.now();if($.cameraIntro){let Be=$.cameraIntro,Ve=$.enabled&&n.dataset.homeIntro==="pullback",ht=Ve?Math.min(1,(Ge-Be.startedAt)/$2):1,Tt=ht*ht*(3-2*ht);Be.move(I**(1-Tt)),ht===1&&(F(V,$),Ve&&($.featuredUntil=Ge+J2,L(V),n.dispatchEvent(new Event("graph-intro-finish"))));return}if(!$.fitted){if(++$.fitTicks===18)if(V.zoomToFit(0,Math.min(82,d.width*.12,d.height*.22)),$.enabled&&n.dataset.homeIntro==="waiting"){Ec(V,!1),A0(c.nodes);let Be=n7(V,l);Be(I),$.cameraIntro={move:Be,startedAt:Ge},n.dispatchEvent(new CustomEvent("graph-intro-start",{detail:$2}))}else F(V,$);return}if(l&&P(V),$.featuredUntil&&(Ge>=$.featuredUntil?w():L(V)),!$.enabled||$.held!==null)return;$.phase+=Math.min(36,Ge-$.lastFrame)*.0018,$.lastFrame=Ge;let Re=$.browsing?-1:Ge-$.lastInput-Q9,je=Re<0?null:c.symbols[Math.floor(Re/$9)%c.symbols.length];je!==$.symbol&&($.symbol=je,$.changedAt=Ge,Ec(V,!je)),$.outline!==$.symbol&&Ge-$.changedAt>=210&&($.outline=$.symbol,h($.outline))}function X(V){return x&&(tT(V.source)===x||tT(V.target)===x)}function ee(V){return X(V)?"#F8FAFC":V.symbol?"#84c4c7":V.crosslink?"#43576d":"#758fa9"}function q(V){!V.isPrimary||V.target.closest("a")||(s.current.held=V.pointerId,B(),l&&V.pointerType==="touch"&&(r.current={id:V.pointerId,x:V.clientX,y:V.clientY}))}function ne(V){r.current&&de(V)&&(r.current=null);let $=s.current;if(!T||V.pointerType==="touch"||$.held!==null)return;let Ge=V.currentTarget.getBoundingClientRect();$.pointer={x:Math.max(0,Math.min(Ge.width,V.clientX-Ge.left)),y:Math.max(0,Math.min(Ge.height,V.clientY-Ge.top))},$.lastInput=performance.now()}function de(V){let $=r.current;return!$||$.id!==V.pointerId||Math.hypot(V.clientX-$.x,V.clientY-$.y)>10}function Y(V){V?.target&&n.dispatchEvent(new CustomEvent("graph-navigate",{detail:V.target}))}function ce(V){let $=!de(V);if(r.current=null,!$||!i.current)return;let Ge=V.currentTarget.getBoundingClientRect(),Re,je=20;for(let Be of c.nodes){if(!Be.target)continue;let Ve=i.current.graph2ScreenCoords(Be.x,Be.y,Be.z),ht=Math.hypot(Ge.left+Ve.x-V.clientX,Ge.top+Ve.y-V.clientY);ht<je&&(Re=Be,je=ht)}Re&&requestAnimationFrame(()=>Y(Re))}let ue=l?C0:Dd,Me=l?{controlType:"orbit",showNavInfo:!1,nodeVal:V=>g?V.target?1:.65:V.core?4:V.featured?3.1:V.target?1.9:.7,nodeRelSize:4.5,nodeOpacity:1,nodeResolution:12,linkOpacity:g?.86:.6,linkWidth:V=>X(V)?1.35:g?.72:0}:{nodeCanvasObject:(V,$,Ge)=>r7(V,$,Ge,x,g,V===u&&!!s.current.featuredUntil),nodePointerAreaPaint:(V,$,Ge,Re)=>a7(V,$,Ge,Re,g),linkWidth:V=>V.symbol?1.8:V.crosslink?.65:1,enableZoomInteraction:!1};return U&&(0,nT.createPortal)((0,Fr.jsxs)("div",{className:"graph-canvas","data-graph-mode":l?"3d":"2d","data-graph-pattern":g?.id||"network","data-dragging":_||void 0,"aria-hidden":"true",onPointerDownCapture:q,onPointerMove:ne,onPointerLeave:W,onPointerCancel:()=>{r.current=null},onPointerUp:ce,children:[(0,Fr.jsx)(ue,{...Me,ref:i,graphData:c,width:d.width,height:d.height,backgroundColor:"rgba(0,0,0,0)",warmupTicks:12,cooldownTicks:T?1/0:25,cooldownTime:1/0,d3AlphaDecay:0,linkVisibility:O,linkColor:ee,nodeLabel:l?()=>"":"label",onNodeHover:V=>M(V?.id||""),onNodeClick:(V,$)=>{(!l||$?.pointerType!=="touch")&&Y(V)},onNodeDrag:V=>S(V.id),onNodeDragEnd:()=>S(""),onEngineTick:te,enableNodeDrag:!0}),l&&(0,Fr.jsx)("span",{className:"graph-selection",ref:o,hidden:!0,children:(0,Fr.jsx)("span",{children:E?.label})}),u&&(0,Fr.jsx)("span",{className:"graph-spotlight",ref:a,style:{"--spotlight-time":`${J2}ms`},hidden:!0,children:(0,Fr.jsx)("a",{href:u.target,tabIndex:-1,children:u.label})})]}),e)}function sT(e=null){C0=e;let n=document.getElementById("hero-motion-root"),i=document.getElementById("graph-stage"),r=n?.closest(".hero");if(!n||!i||!r)return;let a=new MutationObserver(o);a.observe(r,{attributes:!0,attributeFilter:["hidden"]}),o();function o(){r.hidden||(a.disconnect(),(0,iT.createRoot)(n).render((0,Fr.jsx)(o7,{stage:i,hero:r})))}}sT(ju);})();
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

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lodash-es/lodash.js:
  (**
   * @license
   * Lodash (Custom Build) <https://lodash.com/>
   * Build: `lodash modularize exports="es" --repo lodash/lodash#4.18.1 -o ./`
   * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
   * Released under MIT license <https://lodash.com/license>
   * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
   * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
   *)
*/
